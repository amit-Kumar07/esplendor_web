import { pgTable, serial, text, timestamp, boolean } from 'drizzle-orm/pg-core';

// 1. Users table (MANDATORY for Cloud SQL + Firebase Auth integration)
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 2. Newsletter Subscribers table
export const newsletterSubscribers = pgTable('newsletter_subscribers', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  subscribedAt: timestamp('subscribed_at').defaultNow().notNull(),
  agreedToPrivacy: boolean('agreed_to_privacy').default(true).notNull(),
  ipAddress: text('ip_address'),
});

// 3. Contact Submissions & Private Viewing Inquiries table
export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  message: text('message').notNull(),
  targetProject: text('target_project'),
  submittedAt: timestamp('submitted_at').defaultNow().notNull(),
  notificationStatus: text('notification_status').default('logged').notNull(),
  ipAddress: text('ip_address'),
});
