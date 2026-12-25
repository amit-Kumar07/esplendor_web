import express, { Request, Response, NextFunction } from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import * as dotenv from 'dotenv';
import { db } from './src/db/index.ts';
import { newsletterSubscribers, inquiries } from './src/db/schema.ts';
import { sql, eq } from 'drizzle-orm';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const isProduction = process.env.NODE_ENV === 'production';

app.use(express.json());

// In-Memory Sliding Window Rate Limiter for Spam/Abuse Prevention
interface RateLimitRecord {
  timestamps: number[];
}
const rateLimitStore = new Map<string, RateLimitRecord>();

function rateLimit(windowMs: number, maxRequests: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || 
               req.socket.remoteAddress || 
               'unknown-ip';
    
    const now = Date.now();
    const record = rateLimitStore.get(ip) || { timestamps: [] };
    
    // Filter out timestamps outside the sliding window
    const recentTimestamps = record.timestamps.filter(ts => now - ts < windowMs);
    
    if (recentTimestamps.length >= maxRequests) {
      return res.status(429).json({
        success: false,
        error: 'Too many requests from your connection. Please wait a few minutes before trying again.'
      });
    }
    
    recentTimestamps.push(now);
    rateLimitStore.set(ip, { timestamps: recentTimestamps });
    next();
  };
}

// Clean up stale rate limit entries periodically (every 10 mins)
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimitStore.entries()) {
    const active = record.timestamps.filter(ts => now - ts < 15 * 60 * 1000);
    if (active.length === 0) {
      rateLimitStore.delete(ip);
    } else {
      rateLimitStore.set(ip, { timestamps: active });
    }
  }
}, 10 * 60 * 1000);

// Helper for strict email syntax validation
function isValidEmail(email: unknown): email is string {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (trimmed.length === 0 || trimmed.length > 254) return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(trimmed);
}

// Healthcheck Route
app.get('/api/health', async (_req: Request, res: Response) => {
  try {
    const result = await db.execute(sql`SELECT 1 as connected`);
    res.json({ status: 'ok', database: 'connected', timestamp: new Date().toISOString() });
  } catch (error) {
    res.status(500).json({ status: 'error', database: 'disconnected', error: String(error) });
  }
});

// 1. REAL NEWSLETTER SUBSCRIPTION ROUTE
app.post(
  '/api/newsletter',
  rateLimit(10 * 60 * 1000, 8), // Max 8 requests per 10 mins per IP
  async (req: Request, res: Response) => {
    try {
      const { email, agreedToPrivacy = true } = req.body;

      // Server-side Validation 1: Email
      if (!isValidEmail(email)) {
        return res.status(400).json({
          success: false,
          error: 'Please provide a valid, well-formed email address.'
        });
      }

      // Server-side Validation 2: Consent
      if (agreedToPrivacy !== true && agreedToPrivacy !== 'true' && agreedToPrivacy !== 1) {
        return res.status(400).json({
          success: false,
          error: 'You must accept the privacy policy to join the private registry.'
        });
      }

      const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || 
                       req.socket.remoteAddress || 
                       null;
      const normalizedEmail = email.trim().toLowerCase();

      // Upsert into PostgreSQL via Drizzle
      const result = await db
        .insert(newsletterSubscribers)
        .values({
          email: normalizedEmail,
          agreedToPrivacy: true,
          ipAddress: clientIp,
        })
        .onConflictDoUpdate({
          target: newsletterSubscribers.email,
          set: {
            subscribedAt: new Date(),
            agreedToPrivacy: true,
            ipAddress: clientIp,
          },
        })
        .returning();

      const subscriber = result[0];

      return res.status(201).json({
        success: true,
        message: 'You have been added to the Esplendor Private Registry.',
        subscriberId: subscriber.id,
        email: subscriber.email
      });
    } catch (err) {
      console.error('Error saving newsletter subscriber:', err);
      return res.status(500).json({
        success: false,
        error: 'An unexpected error occurred while saving your subscription. Please try again.'
      });
    }
  }
);

// 2. REAL PRIVATE VIEWING & CONTACT INQUIRY ROUTE
app.post(
  '/api/inquiry',
  rateLimit(10 * 60 * 1000, 10), // Max 10 inquiries per 10 mins per IP
  async (req: Request, res: Response) => {
    try {
      // Anti-Spam Honeypot Verification: Trap bots silently without saving spam
      if (req.body.company_website || req.body.honeypot) {
        return res.status(200).json({
          success: true,
          message: 'Your inquiry has been registered. An Esplendor private advisor will reach out shortly.',
        });
      }

      const { name, email, phone, location, message, source, consent = true, targetProject } = req.body;

      // Server-side Validation 1: Name (Min 2, Max 100 characters)
      if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
        return res.status(400).json({
          success: false,
          error: 'Full name is required (between 2 and 100 characters).'
        });
      }

      // Server-side Validation 2: Email Syntax
      if (!isValidEmail(email)) {
        return res.status(400).json({
          success: false,
          error: 'A valid contact email address is required.'
        });
      }

      // Server-side Validation 3: Phone (Accepts Indian and International formats)
      let sanitizedPhone: string | null = null;
      if (phone && typeof phone === 'string') {
        const cleanDigits = phone.replace(/[^0-9+]/g, '');
        if (cleanDigits.length < 7 || cleanDigits.length > 16) {
          return res.status(400).json({
            success: false,
            error: 'Please enter a valid contact phone number.'
          });
        }
        sanitizedPhone = cleanDigits;
      }

      // Server-side Validation 4: Location (Sanitized string)
      const sanitizedLocation = typeof location === 'string' && location.trim().length > 0 
        ? location.trim().slice(0, 120) 
        : 'North Goa / General';

      // Server-side Validation 5: Source channel
      const sanitizedSource = typeof source === 'string' && source.trim().length > 0 
        ? source.trim().slice(0, 100) 
        : 'Direct Atelier Contact';

      // Server-side Validation 6: Consent
      const sanitizedConsent = consent === true || consent === 'true' || consent === 1;

      // Server-side Validation 7: Message (Optional with default context)
      const rawMessage = typeof message === 'string' ? message.trim() : '';
      const sanitizedMessage = rawMessage.length > 0 
        ? rawMessage.slice(0, 3000) 
        : `Private estate inquiry via Contact Page.`;

      // Pack comprehensive metadata into message for database persistence & CRM intake
      const fullInquiryRecord = `[Client Location: ${sanitizedLocation}] [Discovery Source: ${sanitizedSource}] [Consent: ${sanitizedConsent ? 'Agreed' : 'Declined'}]\n\n${sanitizedMessage}`;

      const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || 
                       req.socket.remoteAddress || 
                       null;
      const sanitizedName = name.trim();
      const sanitizedEmail = email.trim().toLowerCase();
      const sanitizedTarget = typeof targetProject === 'string' ? targetProject.trim().slice(0, 100) : 'General Advisory & Portfolio';

      // Insert Inquiry into Cloud SQL / PostgreSQL via Drizzle
      const result = await db
        .insert(inquiries)
        .values({
          name: sanitizedName,
          email: sanitizedEmail,
          phone: sanitizedPhone,
          message: fullInquiryRecord,
          targetProject: sanitizedTarget,
          notificationStatus: process.env.RESEND_API_KEY ? 'dispatched' : 'logged_sales_queue',
          ipAddress: clientIp,
        })
        .returning();

      const createdInquiry = result[0];

      // Notification Dispatch Architecture
      const salesNotificationPayload = {
        inquiryId: createdInquiry.id,
        recipient: process.env.SALES_EMAIL || 'concierge@esplendorhomes.in',
        applicant: sanitizedName,
        email: sanitizedEmail,
        phone: sanitizedPhone || 'Not provided',
        location: sanitizedLocation,
        source: sanitizedSource,
        consent: sanitizedConsent,
        project: sanitizedTarget,
        message: sanitizedMessage,
        submittedAt: createdInquiry.submittedAt,
      };

      // If Resend API Key is provided, dispatch directly via HTTPS
      if (process.env.RESEND_API_KEY) {
        try {
          await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: 'Esplendor Concierge <inquiries@esplendorhomes.in>',
              to: [salesNotificationPayload.recipient],
              subject: `[Private Inquiry #${createdInquiry.id}] ${sanitizedTarget} - ${sanitizedName}`,
              html: `
                <div style="font-family: sans-serif; max-width: 600px; line-height: 1.6; color: #111;">
                  <h2 style="color: #AE793B; border-bottom: 1px solid #AE793B; padding-bottom: 8px;">New Esplendor Inquiry Registered</h2>
                  <p><strong>Name:</strong> ${sanitizedName}</p>
                  <p><strong>Email:</strong> <a href="mailto:${sanitizedEmail}">${sanitizedEmail}</a></p>
                  <p><strong>Phone:</strong> ${sanitizedPhone ? `<a href="tel:${sanitizedPhone}">${sanitizedPhone}</a>` : 'Not provided'}</p>
                  <p><strong>Client Location:</strong> ${sanitizedLocation}</p>
                  <p><strong>Discovery Channel:</strong> ${sanitizedSource}</p>
                  <p><strong>Project Interest:</strong> ${sanitizedTarget}</p>
                  <p><strong>Privacy Consent:</strong> ${sanitizedConsent ? 'Accepted' : 'Declined'}</p>
                  <p><strong>Requirements / Message:</strong></p>
                  <blockquote style="background: #FAF8F5; border-left: 4px solid #AE793B; padding: 12px 16px; margin: 12px 0;">
                    ${sanitizedMessage}
                  </blockquote>
                  <p style="font-size: 12px; color: #777;">Inquiry ID: #${createdInquiry.id} | Timestamp: ${createdInquiry.submittedAt.toISOString()} | IP: ${clientIp}</p>
                </div>
              `,
            }),
          });
          console.log(`[Notification] Resend email dispatched for inquiry #${createdInquiry.id}`);
        } catch (dispatchErr) {
          console.error('[Notification] Failed to send email via Resend:', dispatchErr);
        }
      } else {
        // Structured Sales Desk Queue Logging (available for queries & CRM ingestion)
        console.log(`[Sales Desk Queue] New lead #${createdInquiry.id} logged for ${sanitizedTarget}:`, JSON.stringify(salesNotificationPayload, null, 2));
      }

      return res.status(201).json({
        success: true,
        message: 'Your inquiry has been registered. An Esplendor private advisor will reach out shortly.',
        inquiryId: createdInquiry.id,
        notificationMethod: process.env.RESEND_API_KEY ? 'resend_email' : 'database_sales_queue'
      });
    } catch (err) {
      console.error('Error saving inquiry:', err);
      return res.status(500).json({
        success: false,
        error: 'Unable to submit your inquiry at this moment. Please try again or contact our atelier directly.'
      });
    }
  }
);

// Read-only endpoint to inspect logged submissions
app.get('/api/inquiries/recent', async (_req: Request, res: Response) => {
  try {
    const recent = await db
      .select()
      .from(inquiries)
      .orderBy(sql`${inquiries.submittedAt} DESC`)
      .limit(10);
    res.json({ success: true, count: recent.length, inquiries: recent });
  } catch (err) {
    res.status(500).json({ success: false, error: String(err) });
  }
});

// Vite middleware or Static build serving
async function startServer() {
  const httpServer = http.createServer(app);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Full-stack application running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
