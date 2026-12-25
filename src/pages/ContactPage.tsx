import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, CheckCircle2, Loader2, ArrowRight, MapPin, Phone, Mail, MessageCircle, Clock, ExternalLink } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Editable array of discovery source options [PLACEHOLDER: Source Options]
export const DISCOVERY_SOURCES = [
  'Instagram',
  'Facebook',
  'YouTube',
  'Google Search',
  'Friend or Referral',
  'Hoarding or Print',
  'Other'
] as const;

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  message: string;
  source: string;
  consent: boolean;
  honeypot: string; // Anti-spam bot trap
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  location?: string;
  source?: string;
  consent?: string;
}

interface ContactPageProps {
  onNavigateHome: () => void;
  onNavigateSection: (section: 'home' | 'projects' | 'about' | 'blog' | 'contact' | 'capital-investment') => void;
}

export function ContactPage({ onNavigateHome: _onNavigateHome, onNavigateSection: _onNavigateSection }: ContactPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);

  // Form state
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    location: '',
    message: '',
    source: '',
    consent: false,
    honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  // Explicit form field refs for focusing first invalid element
  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const locationRef = useRef<HTMLInputElement>(null);
  const sourceRef = useRef<HTMLSelectElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  // Section 4 Map Lazy-loading & Error states
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [isMapVisible, setIsMapVisible] = useState(false);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [mapLoadError, setMapLoadError] = useState(false);

  // Lazy load Google Maps embed only when nearing viewport (Privacy & Performance)
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry && entry.isIntersecting) {
          setIsMapVisible(true);
          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin: '250px',
        threshold: 0.05,
      }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  // SEO metadata & Structured Data
  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Get In Touch | Esplendor Luxury Real Estate & Villas in Goa';

    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Connect with the Esplendor atelier in North Goa. Enquire about our private villas in Assagao and Siolim, schedule a private consultation, or visit our studio.'
      );
    }

    // JSON-LD LocalBusiness Schema
    const scriptId = 'contact-json-ld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      scriptEl.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'RealEstateAgent',
        name: 'Esplendor Luxury Real Estate',
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
        telephone: '+919355220066',
        email: 'abhinav@esplendorhomes.in',
        url: window.location.origin + '/contact',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'A-21, 1st Floor, Pushpanjali Enclave, Pitampura',
          addressLocality: 'Pitampura, New Delhi',
          postalCode: '110034',
          addressRegion: 'Delhi',
          addressCountry: 'IN'
        },
        description: 'Bespoke architectural estates and private luxury residential residences.'
      });
      document.head.appendChild(scriptEl);
    }

    return () => {
      document.title = originalTitle;
      if (metaDesc) metaDesc.setAttribute('content', originalDesc);
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
    };
  }, []);

  // Section 1: GSAP Parallax scrub on hero image transform only
  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroImageRef.current && heroSectionRef.current) {
        gsap.to(heroImageRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Validation helper functions
  const validateField = (name: keyof FormState, value: any): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!value || typeof value !== 'string' || value.trim().length < 2) {
          return 'Please enter your full name (at least 2 characters).';
        }
        break;
      case 'phone': {
        const cleanPhone = (value || '').replace(/[\s\-]/g, '');
        // Accepts Indian mobile numbers with optional +91 prefix
        const phoneRegex = /^(\+91)?[6789]\d{9}$/;
        if (!cleanPhone) {
          return 'Phone number is required.';
        }
        if (!phoneRegex.test(cleanPhone)) {
          return 'Please enter a valid 10-digit Indian phone number (e.g. +91 93552 20066).';
        }
        break;
      }
      case 'email': {
        const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
        if (!value || !emailRegex.test(value.trim())) {
          return 'Please provide a valid email address.';
        }
        break;
      }
      case 'location':
        if (!value || typeof value !== 'string' || value.trim().length < 2) {
          return 'Please enter your current city or location.';
        }
        break;
      case 'source':
        if (!value || value === '') {
          return 'Please select how you discovered Esplendor.';
        }
        break;
      case 'consent':
        if (!value) {
          return 'You must accept the Privacy Policy to proceed.';
        }
        break;
      default:
        break;
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormErrors) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: keyof FormState, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam honeypot trap: if filled by a bot, silently halt
    if (formData.honeypot) {
      console.warn('Bot detected via honeypot field');
      return;
    }

    // Validate all fields
    const newErrors: FormErrors = {
      fullName: validateField('fullName', formData.fullName),
      phone: validateField('phone', formData.phone),
      email: validateField('email', formData.email),
      location: validateField('location', formData.location),
      source: validateField('source', formData.source),
      consent: validateField('consent', formData.consent),
    };

    // Filter undefined errors
    const activeErrors: FormErrors = {};
    let firstErrorKey: keyof FormErrors | null = null;

    for (const key of Object.keys(newErrors) as (keyof FormErrors)[]) {
      if (newErrors[key]) {
        activeErrors[key] = newErrors[key];
        if (!firstErrorKey) {
          firstErrorKey = key;
        }
      }
    }

    setErrors(activeErrors);
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      location: true,
      source: true,
      consent: true,
    });

    // If invalid, focus first erroneous input and announce via aria-live
    if (firstErrorKey) {
      const fieldElementMap: Record<keyof FormErrors, HTMLElement | null> = {
        fullName: fullNameRef.current,
        phone: phoneRef.current,
        email: emailRef.current,
        location: locationRef.current,
        source: sourceRef.current,
        consent: consentRef.current,
      };

      const errorField = fieldElementMap[firstErrorKey];
      if (errorField) {
        errorField.focus();
      }
      setStatusMessage('Please review and correct the highlighted fields in the enquiry form.');
      return;
    }

    // Normalize phone number (strip whitespace and hyphens)
    const normalizedPhone = formData.phone.replace(/[\s\-]/g, '');

    setIsSubmitting(true);
    setStatusMessage('');

    try {
      // Prepared for backend integration; testing payload with client validation
      // Uses existing /api/inquiry endpoint with graceful fallback
      const payload = {
        name: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: normalizedPhone,
        location: formData.location.trim(),
        message: formData.message.trim() || `Enquiry from ${formData.fullName.trim()} (${formData.location.trim()}) via Contact Page. Discovered via: ${formData.source}.`,
        source: formData.source,
        consent: formData.consent,
        targetProject: 'General Advisory & Portfolio Enquiry'
      };

      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Server rejected submission');
      }

      setIsSubmitted(true);
      setStatusMessage('Thank you. Our team will be in touch shortly [PLACEHOLDER: response time].');
    } catch (err: any) {
      console.error('Backend submission status:', err.message);
      setStatusMessage(err.message || 'Unable to submit your enquiry at this moment. Please check your details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      location: '',
      message: '',
      source: '',
      consent: false,
      honeypot: '',
    });
    setErrors({});
    setTouched({});
    setIsSubmitted(false);
    setStatusMessage('');
  };

  return (
    <div className="bg-[#FAF8F5] text-[#0D0D0D] min-h-screen selection:bg-[#AE793B] selection:text-white">

      {/* =========================================================================
          SECTION 1: Full-Bleed Hero (Reference: Screenshot 1)
          Full-viewport image, edge to edge, title "Get In Touch" at bottom-left in white.
          Consistent with Projects and About inner page hero patterns.
          ========================================================================= */}
      <section
        ref={heroSectionRef}
        id="contact-hero"
        aria-label="Contact Page Hero"
        className="relative h-screen min-h-[640px] w-full overflow-hidden flex items-end select-none"
      >
        {/* Parallax Background Image Container with Calm Welcoming Studio Exterior */}
        <div
          ref={heroImageRef}
          className="absolute inset-0 -top-[10%] -bottom-[10%] w-full h-[120%] will-change-transform"
        >
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2560&q=85"
            alt="Esplendor architectural studio and private sanctuary courtyard in North Goa with peaceful ambient lighting [PLACEHOLDER: Hero Image]"
            className="w-full h-full object-cover object-center"
            loading="eager"
            width={2560}
            height={1440}
          />
        </div>

        {/* Soft Dark Bottom Gradient Overlay: Guarantees >4.5:1 WCAG contrast for white headline */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 z-10 pointer-events-none"
          aria-hidden="true"
        />

        {/* Title "Get In Touch" positioned at bottom-left with generous margin */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-12 sm:pb-16 lg:pb-20">
          <motion.h1
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-[#F2DC92] text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.25rem] tracking-tight leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]"
            style={{
              fontFamily: '"Baloo 2", cursive, sans-serif',
              fontWeight: 600,
            }}
          >
            Get In Touch
          </motion.h1>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: Enquire Now (Reference: Screenshot 2)
          Color Journey Top Zone: Ivory (#FAF8F5) with soft light green wash (#99B17B at ~10% opacity)
          Two columns on desktop: LEFT form, RIGHT sticky rounded image.
          Underline form fields with real visible labels, 2px gold focus ring, accessible markup.
          ========================================================================= */}
      <section
        id="enquire-now-section"
        aria-label="Enquire Now"
        className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, rgba(153, 177, 123, 0.10) 0%, rgba(250, 248, 245, 0.70) 60%, #FAF8F5 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

            {/* LEFT COLUMN: Eyebrow, Heading, Form (lg:col-span-7) */}
            <div className="lg:col-span-7 order-2 lg:order-1">

              {/* Eyebrow Label with Green Rule */}
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#4B7643]"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  ENQUIRE NOW
                </span>
                <span className="w-12 h-px bg-[#4B7643]" aria-hidden="true" />
              </div>

              {/* Section Heading: Primary font (Baloo 2) SemiBold (600) in Gold */}
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl text-[#AE793B] tracking-tight mb-3"
                style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
              >
                Begin a Conversation
              </h2>

              <p
                className="text-sm sm:text-base text-[#0D0D0D]/75 leading-relaxed mb-8 max-w-xl"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Whether you seek an architectural retreat in Assagao, a riverfront sanctuary in Siolim, or a bespoke private commission, share your vision with our private client desk.
              </p>

              {/* Accessible Live Region for Screen Readers */}
              <div
                aria-live="polite"
                aria-atomic="true"
                className="sr-only"
                id="form-status-announcement"
              >
                {statusMessage}
              </div>

              {/* State A: Submission Success Confirmation Card */}
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-[#FAF8F5] border border-[#AE793B]/40 rounded-2xl p-8 sm:p-10 shadow-sm text-center"
                  role="status"
                >
                  <div className="w-14 h-14 rounded-full bg-[#99B17B]/20 text-[#4B7643] flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl text-[#AE793B] mb-3"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                  >
                    Enquiry Registered
                  </h3>

                  <p
                    className="text-sm sm:text-base text-[#0D0D0D]/80 leading-relaxed max-w-md mx-auto mb-6"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Thank you. Our team will be in touch shortly <span className="font-medium text-[#AE793B]">[PLACEHOLDER: response time]</span>.
                  </p>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#AE793B] hover:bg-[#F2DC92] text-[#0D0D0D] text-sm font-semibold tracking-wide transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                /* State B: Active Enquiry Form */
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Private Villa Enquiry Form"
                  className="space-y-6"
                >
                  {/* Real Server Feedback Banner */}
                  {statusMessage && !isSubmitted && (
                    <div
                      className="p-4 rounded-xl bg-[#FAF8F5] border border-[#AE793B] text-[#0D0D0D] text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-sm"
                      role="alert"
                    >
                      <AlertCircle className="w-4 h-4 text-[#AE793B] shrink-0" aria-hidden="true" />
                      <span>{statusMessage}</span>
                    </div>
                  )}
                  {/* Anti-Spam Honeypot Field (Offscreen for users, traps bots) */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-9999px',
                      top: 'auto',
                      width: '1px',
                      height: '1px',
                      overflow: 'hidden'
                    }}
                    aria-hidden="true"
                  >
                    <label htmlFor="form-honeypot-input">Do not fill this field</label>
                    <input
                      id="form-honeypot-input"
                      type="text"
                      name="company_website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={e => handleChange('honeypot', e.target.value)}
                    />
                  </div>

                  {/* 1. Full Name */}
                  <div className="relative">
                    <label
                      htmlFor="enquiry-fullName"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] mb-1.5"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      Full Name
                      <span className="text-[#AE793B] ml-1" aria-hidden="true">*</span>
                      <span className="sr-only"> (required)</span>
                    </label>

                    <input
                      ref={fullNameRef}
                      id="enquiry-fullName"
                      name="fullName"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={errors.fullName ? 'true' : 'false'}
                      aria-describedby={errors.fullName ? 'enquiry-fullName-error' : undefined}
                      value={formData.fullName}
                      onChange={e => handleChange('fullName', e.target.value)}
                      onBlur={() => handleBlur('fullName')}
                      placeholder="e.g. Rohini Singhania"
                      className={`w-full bg-transparent py-2.5 px-0 text-base text-[#0D0D0D] placeholder-[#0D0D0D]/35 border-0 border-b ${
                        errors.fullName ? 'border-b-2 border-[#AE793B]' : 'border-b border-[#AE793B]/60 focus:border-[#AE793B]'
                      } focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2 transition-colors`}
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    />

                    {errors.fullName && (
                      <p
                        id="enquiry-fullName-error"
                        className="text-xs text-[#0D0D0D] font-medium flex items-center gap-1.5 mt-1.5"
                        role="alert"
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-[#AE793B] shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* 2-Column Grid: Phone & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    {/* 2. Phone No */}
                    <div className="relative">
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] mb-1.5"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        Phone No
                        <span className="text-[#AE793B] ml-1" aria-hidden="true">*</span>
                        <span className="sr-only"> (required)</span>
                      </label>

                      <input
                        ref={phoneRef}
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        required
                        aria-required="true"
                        aria-invalid={errors.phone ? 'true' : 'false'}
                        aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                        value={formData.phone}
                        onChange={e => handleChange('phone', e.target.value)}
                        onBlur={() => handleBlur('phone')}
                        placeholder="+91 93552 20066"
                        className={`w-full bg-transparent py-2.5 px-0 text-base text-[#0D0D0D] placeholder-[#0D0D0D]/35 border-0 border-b ${
                          errors.phone ? 'border-b-2 border-[#AE793B]' : 'border-b border-[#AE793B]/60 focus:border-[#AE793B]'
                        } focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2 transition-colors`}
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      />

                      {errors.phone && (
                        <p
                          id="enquiry-phone-error"
                          className="text-xs text-[#0D0D0D] font-medium flex items-center gap-1.5 mt-1.5"
                          role="alert"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-[#AE793B] shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* 3. Your Email */}
                    <div className="relative">
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] mb-1.5"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        Your Email
                        <span className="text-[#AE793B] ml-1" aria-hidden="true">*</span>
                        <span className="sr-only"> (required)</span>
                      </label>

                      <input
                        ref={emailRef}
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        aria-required="true"
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                        value={formData.email}
                        onChange={e => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        placeholder="you@domain.com"
                        className={`w-full bg-transparent py-2.5 px-0 text-base text-[#0D0D0D] placeholder-[#0D0D0D]/35 border-0 border-b ${
                          errors.email ? 'border-b-2 border-[#AE793B]' : 'border-b border-[#AE793B]/60 focus:border-[#AE793B]'
                        } focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2 transition-colors`}
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      />

                      {errors.email && (
                        <p
                          id="enquiry-email-error"
                          className="text-xs text-[#0D0D0D] font-medium flex items-center gap-1.5 mt-1.5"
                          role="alert"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-[#AE793B] shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                  </div>

                  {/* 2-Column Grid: Location & Discovery Source */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    {/* 4. Location */}
                    <div className="relative">
                      <label
                        htmlFor="enquiry-location"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] mb-1.5"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        Location
                        <span className="text-[#AE793B] ml-1" aria-hidden="true">*</span>
                        <span className="sr-only"> (required)</span>
                      </label>

                      <input
                        ref={locationRef}
                        id="enquiry-location"
                        name="location"
                        type="text"
                        required
                        aria-required="true"
                        aria-invalid={errors.location ? 'true' : 'false'}
                        aria-describedby={errors.location ? 'enquiry-location-error' : undefined}
                        value={formData.location}
                        onChange={e => handleChange('location', e.target.value)}
                        onBlur={() => handleBlur('location')}
                        placeholder="e.g. Mumbai, Delhi, London"
                        className={`w-full bg-transparent py-2.5 px-0 text-base text-[#0D0D0D] placeholder-[#0D0D0D]/35 border-0 border-b ${
                          errors.location ? 'border-b-2 border-[#AE793B]' : 'border-b border-[#AE793B]/60 focus:border-[#AE793B]'
                        } focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2 transition-colors`}
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      />

                      {errors.location && (
                        <p
                          id="enquiry-location-error"
                          className="text-xs text-[#0D0D0D] font-medium flex items-center gap-1.5 mt-1.5"
                          role="alert"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-[#AE793B] shrink-0" aria-hidden="true" />
                          <span>{errors.location}</span>
                        </p>
                      )}
                    </div>

                    {/* 5. How did you get to know about us? */}
                    <div className="relative">
                      <label
                        htmlFor="enquiry-source"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] mb-1.5"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        How did you hear about us?
                        <span className="text-[#AE793B] ml-1" aria-hidden="true">*</span>
                        <span className="sr-only"> (required)</span>
                      </label>

                      <select
                        ref={sourceRef}
                        id="enquiry-source"
                        name="source"
                        required
                        aria-required="true"
                        aria-invalid={errors.source ? 'true' : 'false'}
                        aria-describedby={errors.source ? 'enquiry-source-error' : undefined}
                        value={formData.source}
                        onChange={e => handleChange('source', e.target.value)}
                        onBlur={() => handleBlur('source')}
                        className={`w-full bg-transparent py-2.5 px-0 text-base text-[#0D0D0D] border-0 border-b ${
                          errors.source ? 'border-b-2 border-[#AE793B]' : 'border-b border-[#AE793B]/60 focus:border-[#AE793B]'
                        } focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2 cursor-pointer transition-colors`}
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        <option value="" disabled className="bg-[#FAF8F5] text-[#0D0D0D]/60">
                          Select Discovery Channel
                        </option>
                        {DISCOVERY_SOURCES.map(srcOption => (
                          <option key={srcOption} value={srcOption} className="bg-[#FAF8F5] text-[#0D0D0D]">
                            {srcOption}
                          </option>
                        ))}
                      </select>

                      {errors.source && (
                        <p
                          id="enquiry-source-error"
                          className="text-xs text-[#0D0D0D] font-medium flex items-center gap-1.5 mt-1.5"
                          role="alert"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-[#AE793B] shrink-0" aria-hidden="true" />
                          <span>{errors.source}</span>
                        </p>
                      )}
                    </div>

                  </div>

                  {/* 6. Message (Optional) */}
                  <div className="relative">
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] mb-1.5"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      Message <span className="text-xs font-normal text-[#0D0D0D]/50">(Optional)</span>
                    </label>

                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={e => handleChange('message', e.target.value)}
                      placeholder="Tell us about your preferred timing, architectural preferences, or specific inquiries..."
                      className="w-full bg-transparent py-2.5 px-0 text-base text-[#0D0D0D] placeholder-[#0D0D0D]/35 border-0 border-b border-[#AE793B]/60 focus:border-[#AE793B] focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2 transition-colors resize-y"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    />
                  </div>

                  {/* 7. Privacy Policy Consent Checkbox */}
                  <div className="pt-2">
                    <div className="flex items-start gap-3">
                      <input
                        ref={consentRef}
                        id="enquiry-consent"
                        name="consent"
                        type="checkbox"
                        required
                        aria-required="true"
                        aria-invalid={errors.consent ? 'true' : 'false'}
                        aria-describedby={errors.consent ? 'enquiry-consent-error' : undefined}
                        checked={formData.consent}
                        onChange={e => handleChange('consent', e.target.checked)}
                        onBlur={() => handleBlur('consent')}
                        className="mt-1 w-4 h-4 rounded border-[#AE793B] text-[#AE793B] accent-[#AE793B] focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2 cursor-pointer"
                      />

                      <label
                        htmlFor="enquiry-consent"
                        className="text-xs sm:text-sm text-[#0D0D0D]/80 leading-snug cursor-pointer select-none"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        I agree to the{' '}
                        <a
                          href="/privacy-policy"
                          onClick={(e) => {
                            // Note: flagged to user as per ground rules since dedicated /privacy-policy route is pending
                            e.preventDefault();
                            alert('Esplendor Privacy Policy: We hold all private inquiry data in strict confidence and never share personal information with third parties.');
                          }}
                          className="font-medium text-[#AE793B] underline hover:text-[#0D0D0D] transition-colors"
                        >
                          Privacy Policy
                        </a>{' '}
                        and consent to receiving private concierge correspondence.
                        <span className="text-[#AE793B] ml-1" aria-hidden="true">*</span>
                      </label>
                    </div>

                    {errors.consent && (
                      <p
                        id="enquiry-consent-error"
                        className="text-xs text-[#0D0D0D] font-medium flex items-center gap-1.5 mt-2"
                        role="alert"
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-[#AE793B] shrink-0" aria-hidden="true" />
                        <span>{errors.consent}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-3.5 rounded-full bg-[#AE793B] hover:bg-[#F2DC92] text-[#0D0D0D] text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-[#0D0D0D]" aria-hidden="true" />
                          <span>Registering Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Enquiry</span>
                          <ArrowRight className="w-4 h-4 text-[#0D0D0D]" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>


            {/* RIGHT COLUMN: Sticky Rounded Feature Image (lg:col-span-5) */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="lg:sticky lg:top-28">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-[3/4] max-h-[300px] sm:max-h-[380px] lg:max-h-[580px] shadow-[0_16px_40px_rgba(0,0,0,0.08)] border border-[#AE793B]/20">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
                    alt="Esplendor villa courtyard at twilight showcasing natural laterite stone textures and biophilic landscaping [PLACEHOLDER: Form Image]"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                    width={1600}
                    height={1200}
                  />

                  {/* Subtle overlay vignette for luxury tonal harmony */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Architectural Tag in Bottom Left */}
                  <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 text-white">
                    <p
                      className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-[#99B17B]"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      Private Client Office
                    </p>
                    <p
                      className="text-base sm:text-lg tracking-tight text-[#F2DC92] drop-shadow"
                      style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                    >
                      North Goa Atelier
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: Contact Us (Minimal Editorial Redesign)
          Warm zone: Ivory (#FAF8F5) flowing gently into soft light gold (#F2DC92)
          Two columns on desktop: LEFT heading + WhatsApp CTA, RIGHT quiet ledger.
          ========================================================================= */}
      <section
        id="contact-details-section"
        aria-label="Contact Us"
        className="relative py-20 sm:py-28 lg:py-32 border-t border-[#E8E4DC]"
        style={{
          background: 'linear-gradient(180deg, #FAF8F5 0%, #F5F3EF 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">

            {/* LEFT COLUMN: Eyebrow, Heading, Short Line, Minimal WhatsApp Link */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#4B7643]"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Contact Us
                </span>
                <span className="w-10 h-px bg-[#4B7643]" aria-hidden="true" />
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.75rem] text-[#AE793B] tracking-tight leading-[1.12] mb-4"
                style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
              >
                We'd love to hear from you.
              </h2>

              <p
                className="text-sm sm:text-base text-[#0D0D0D]/75 leading-relaxed max-w-sm mb-8"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
              >
                Reach out and let us help you find the home that feels like yours.
              </p>

              <a
                href="https://wa.me/919355220066?text=Hello%20Esplendor%20Concierge%2C%20I%20would%20like%20to%20enquire%20about%20your%20luxury%20villas%20in%20Goa."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#AE793B]/60 bg-[#FAF8F5] text-[#0D0D0D] hover:bg-[#AE793B] hover:border-[#AE793B] hover:text-[#0D0D0D] transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2"
                style={{ fontFamily: 'Poppins, sans-serif' }}
                aria-label="Chat on WhatsApp with Esplendor Concierge at +91 93552 20066"
              >
                <MessageCircle className="w-4 h-4 text-[#4B7643] group-hover:text-[#0D0D0D] transition-colors stroke-[1.7]" aria-hidden="true" />
                <span className="text-sm font-medium tracking-wide">
                  Chat on WhatsApp
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </a>
            </motion.div>

            {/* RIGHT COLUMN: Quiet Hairline-Divided Contact Ledger */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 lg:col-start-7"
            >
              <dl
                className="border-t border-[#E8E4DC]"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {/* Row 1: Office Address */}
                <div className="py-6 border-b border-[#E8E4DC]">
                  <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#0D0D0D]/65 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#4B7643] stroke-[1.6]" aria-hidden="true" />
                    <span>Office</span>
                  </dt>
                  <dd className="text-base sm:text-[17px] font-normal text-[#0D0D0D] leading-relaxed max-w-lg">
                    A-21, 1st Floor, Pushpanjali Enclave, Pitampura, New Delhi – 110034, India
                  </dd>
                </div>

                {/* Row 2: Phone & Email side-by-side */}
                <div className="py-6 border-b border-[#E8E4DC] grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                  <div>
                    <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#0D0D0D]/65 mb-2">
                      <Phone className="w-3.5 h-3.5 text-[#4B7643] stroke-[1.6]" aria-hidden="true" />
                      <span>Phone</span>
                    </dt>
                    <dd>
                      <a
                        href="tel:+919355220066"
                        className="text-base sm:text-[17px] font-normal text-[#0D0D0D] hover:text-[#AE793B] transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2"
                      >
                        +91 93552 20066
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#0D0D0D]/65 mb-2">
                      <Mail className="w-3.5 h-3.5 text-[#4B7643] stroke-[1.6]" aria-hidden="true" />
                      <span>Email</span>
                    </dt>
                    <dd>
                      <a
                        href="mailto:abhinav@esplendorhomes.in"
                        className="text-base sm:text-[17px] font-normal text-[#0D0D0D] hover:text-[#AE793B] transition-colors break-all sm:break-normal rounded-sm focus:outline-none focus:ring-2 focus:ring-[#AE793B] focus:ring-offset-2"
                      >
                        abhinav@esplendorhomes.in
                      </a>
                    </dd>
                  </div>
                </div>

                {/* Row 3: Hours */}
                <div className="py-6 border-b border-[#E8E4DC]">
                  <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#0D0D0D]/65 mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#4B7643] stroke-[1.6]" aria-hidden="true" />
                    <span>Hours</span>
                  </dt>
                  <dd className="text-base sm:text-[17px] font-normal text-[#0D0D0D]">
                    Mon – Sat, 10:00 AM – 7:00 PM IST
                    <span className="block sm:inline sm:ml-2.5 text-xs sm:text-sm font-normal text-[#0D0D0D]/60">
                      Sundays by appointment
                    </span>
                  </dd>
                </div>
              </dl>
            </motion.div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: Atelier Studio Map (Reference: Screenshot 3 Bottom)
          Full-width interactive map embed for Assagao, North Goa studio address.
          Lazy-loaded with IntersectionObserver for privacy & performance.
          Custom styled Google Maps buttons: "Open in Google Maps" and "Get Directions".
          CSS filter softening map palette with hover removal for complete usability.
          Smooth transitional threshold into existing #915858 footer.
          ========================================================================= */}
      <section
        id="atelier-map-section"
        aria-label="Atelier Location Map"
        className="relative pt-0 pb-0 overflow-hidden bg-[#FAF8F5]"
      >
        {/* Full-width Map Container (Edge to edge, 320px mobile, 440-480px desktop) */}
        <div
          ref={mapContainerRef}
          className="relative w-full h-[320px] sm:h-[420px] lg:h-[480px] bg-[#F5F3EF] overflow-hidden"
        >
          {/* Static Ivory Placeholder: Displayed before viewport intersection or during load */}
          {(!isMapVisible || !isMapLoaded || mapLoadError) && (
            <div
              className={`absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#FAF8F5] p-6 text-center transition-opacity duration-500 ${
                isMapLoaded && !mapLoadError ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-[#99B17B]/15 border border-[#4B7643]/30 text-[#4B7643] flex items-center justify-center mb-3">
                <MapPin className="w-6 h-6 stroke-[1.5]" />
              </div>

              <h4
                className="text-lg sm:text-xl text-[#AE793B] mb-1"
                style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
              >
                Esplendor Corporate & Atelier Office
              </h4>

              <p
                className="text-xs sm:text-sm text-[#0D0D0D]/75 max-w-md mb-4 font-medium"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                A-21, 1st Floor, Pushpanjali Enclave, Pitampura, New Delhi - 110034, India
              </p>

              {!isMapVisible ? (
                <button
                  type="button"
                  onClick={() => setIsMapVisible(true)}
                  className="px-5 py-2 rounded-full bg-[#FAF8F5] border border-[#AE793B] text-[#0D0D0D] text-xs font-semibold hover:bg-[#AE793B] hover:text-white transition-colors cursor-pointer"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Load Interactive Map
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs text-[#0D0D0D]/60">
                  <Loader2 className="w-4 h-4 animate-spin text-[#AE793B]" />
                  <span>Loading satellite & cartography tiles...</span>
                </div>
              )}
            </div>
          )}

          {/* Lazy-Loaded Google Maps Iframe with Palette Softening CSS Filter */}
          {isMapVisible && (
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.848990543419!2d77.10723797571268!3d28.69416352563075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03fa8f749ecf%3A0x92cd7d17df1b6531!2sPushpanjali%20Enclave%2C%20Pitampura%2C%20Delhi%2C%20110034!5e0!3m2!1sen!2sin!4v1794048756082!5m2!1sen!2sin"
              title="A-21, 1st Floor, Pushpanjali Enclave, Pitampura, New Delhi - 110034, India"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setIsMapLoaded(true)}
              onError={() => setMapLoadError(true)}
              className="w-full h-full border-0 transition-[filter] duration-500 filter grayscale-[35%] sepia-[15%] contrast-[95%] hover:filter-none focus:filter-none"
            />
          )}
        </div>

        {/* Subtle neutral bottom divider */}
        <div
          className="w-full h-px bg-[#E8E4DC] pointer-events-none"
          aria-hidden="true"
        />
      </section>

    </div>
  );
}
