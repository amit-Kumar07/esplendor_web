import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ArrowRight, MapPin, Phone, Mail, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { PROJECTS } from '../data/mockData';

interface GetInTouchSectionProps {
  initialSelectedProject?: string;
}

export function GetInTouchSection({ initialSelectedProject }: GetInTouchSectionProps) {
  // Mode: simple newsletter subscribe OR full private viewing enquiry
  const [activeTab, setActiveTab] = useState<'subscribe' | 'enquiry'>('subscribe');

  // Newsletter form state
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);
  const [subscribeSubmitting, setSubscribeSubmitting] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');

  // Comprehensive enquiry form state
  const [enquiry, setEnquiry] = useState({
    name: '',
    email: '',
    phone: '',
    project: initialSelectedProject || 'ord',
    timeline: 'Within 3 Months',
    message: ''
  });
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquirySubmitting, setEnquirySubmitting] = useState(false);
  const [enquiryError, setEnquiryError] = useState('');

  const handleSubscribeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribeError('');

    if (!subscriberEmail || !subscriberEmail.includes('@')) {
      setSubscribeError('Please enter a valid email address.');
      return;
    }
    if (!agreedPrivacy) {
      setSubscribeError('Please accept the Privacy Policy to proceed.');
      return;
    }

    setSubscribeSubmitting(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: subscriberEmail.trim(),
          agreedToPrivacy: agreedPrivacy,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setSubscribeError(data.error || 'Unable to subscribe. Please try again.');
        return;
      }

      setSubscribeSuccess(true);
      setSubscriberEmail('');
      setAgreedPrivacy(false);
    } catch (err) {
      console.error('Subscription error:', err);
      setSubscribeError('Network error connecting to subscription registry. Please try again.');
    } finally {
      setSubscribeSubmitting(false);
    }
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryError('');

    if (!enquiry.name.trim() || !enquiry.email.trim()) {
      setEnquiryError('Please provide your name and email address.');
      return;
    }

    setEnquirySubmitting(true);
    try {
      const compositeMessage = enquiry.message.trim() 
        ? `${enquiry.message.trim()} (Preferred Timeline: ${enquiry.timeline})`
        : `Interested in private site walkthrough. Preferred Timeline: ${enquiry.timeline}`;

      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: enquiry.name.trim(),
          email: enquiry.email.trim(),
          phone: enquiry.phone.trim() || undefined,
          targetProject: enquiry.project,
          message: compositeMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setEnquiryError(data.error || 'Submission failed. Please try again.');
        return;
      }

      setEnquirySuccess(true);
      setEnquiry({
        name: '',
        email: '',
        phone: '',
        project: 'ord',
        timeline: 'Within 3 Months',
        message: ''
      });
    } catch (err) {
      console.error('Enquiry submission error:', err);
      setEnquiryError('Network error connecting to inquiry desk. Please contact us directly at +91 93552 20066.');
    } finally {
      setEnquirySubmitting(false);
    }
  };

  return (
    <section 
      id="get-in-touch-section" 
      className="py-24 sm:py-32 relative overflow-hidden border-t border-[#E8E4DC]"
    >
      {/* Subtle ambient light gradient in official gold */}
      <div 
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-[#AE793B]/10 blur-[140px] pointer-events-none" 
        aria-hidden="true"
      />
      <div 
        className="absolute left-1/4 bottom-0 w-[400px] h-[400px] rounded-full bg-[#99B17B]/10 blur-[120px] pointer-events-none" 
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (5 cols): Editorial Authority & Concierge Details */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full pt-2">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[1.5px] bg-[#AE793B]" />
                <span 
                  className="text-xs uppercase tracking-[0.35em] text-[#AE793B] font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Stay Informed
                </span>
              </div>

              <h2
                className="text-4xl sm:text-5xl lg:text-6xl text-[#111111] tracking-tight leading-[1.08]"
                style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
              >
                Get In Touch
              </h2>

              <p 
                className="mt-5 text-sm sm:text-base text-[#555555] max-w-md font-normal leading-relaxed"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Receive private portfolio releases, architectural monographs, and discreet off-market announcements in North Goa.
              </p>
            </div>

            {/* Atelier & Concierge Touchpoints */}
            <div className="mt-12 sm:mt-16 pt-8 border-t border-[#E8E4DC] space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-[#E8E4DC] flex items-center justify-center shrink-0 shadow-sm text-[#AE793B]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 
                    className="text-xs uppercase tracking-widest text-[#111111] font-semibold"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Corporate Office
                  </h4>
                  <p 
                    className="text-xs sm:text-sm text-[#555555] mt-0.5 font-normal leading-relaxed"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    A-21, 1st Floor, Pushpanjali Enclave, Pitampura, New Delhi – 110034, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-[#E8E4DC] flex items-center justify-center shrink-0 shadow-sm text-[#AE793B]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 
                    className="text-xs uppercase tracking-widest text-[#111111] font-semibold"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Direct Client Advisory
                  </h4>
                  <p 
                    className="text-xs sm:text-sm text-[#555555] mt-0.5 font-normal"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    <a href="tel:+919355220066" className="hover:text-[#AE793B] transition-colors font-medium text-[#111111]">
                      +91 93552 20066
                    </a>
                    &nbsp;•&nbsp;
                    <a href="mailto:abhinav@esplendorhomes.in" className="hover:text-[#AE793B] transition-colors font-medium text-[#111111]">
                      abhinav@esplendorhomes.in
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-[#E8E4DC] flex items-center justify-center shrink-0 shadow-sm text-[#4B7643]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 
                    className="text-xs uppercase tracking-widest text-[#111111] font-semibold"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Discreet Previews
                  </h4>
                  <p 
                    className="text-xs sm:text-sm text-[#555555] mt-0.5 font-normal"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Site walkthroughs arranged strictly by advance appointment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Refined Architectural Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-[#E8E4DC] shadow-xl shadow-stone-900/5 p-7 sm:p-10 transition-all">
              
              {/* Refined Luxury Mode Tabs */}
              <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-5 mb-8">
                <div className="flex items-center gap-3 sm:gap-6">
                  <button
                    id="tab-newsletter-btn"
                    onClick={() => setActiveTab('subscribe')}
                    className={`text-xs sm:text-sm uppercase tracking-wider font-semibold pb-2 -mb-[21px] transition-all cursor-pointer relative ${
                      activeTab === 'subscribe'
                        ? 'text-[#AE793B]'
                        : 'text-[#555555] hover:text-[#111111]'
                    }`}
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    01 / Newsletter Dispatch
                    {activeTab === 'subscribe' && (
                      <motion.span 
                        layoutId="activeTabUnderline" 
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#AE793B]" 
                      />
                    )}
                  </button>

                  <button
                    id="tab-enquiry-btn"
                    onClick={() => setActiveTab('enquiry')}
                    className={`text-xs sm:text-sm uppercase tracking-wider font-semibold pb-2 -mb-[21px] transition-all cursor-pointer relative ${
                      activeTab === 'enquiry'
                        ? 'text-[#AE793B]'
                        : 'text-[#555555] hover:text-[#111111]'
                    }`}
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    02 / Private Viewing
                    {activeTab === 'enquiry' && (
                      <motion.span 
                        layoutId="activeTabUnderline" 
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#AE793B]" 
                      />
                    )}
                  </button>
                </div>

                <span 
                  className="hidden sm:inline-block text-[11px] text-[#555555] tracking-wider uppercase font-medium"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Confidential
                </span>
              </div>

              {/* Tab 1: Newsletter Dispatch */}
              {activeTab === 'subscribe' && (
                <motion.div
                  key="subscribe-panel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-7">
                    <h3 
                      className="text-2xl sm:text-3xl text-[#111111] tracking-tight"
                      style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
                    >
                      Quarterly Monograph Dispatch
                    </h3>
                    <p 
                      className="text-xs sm:text-sm text-[#555555] mt-1.5 font-normal leading-relaxed"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      Curated architectural essays, site photography, and confidential off-market estate announcements.
                    </p>
                  </div>

                  {subscribeSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-6 bg-[#FAF8F5] border border-[#4B7643]/30 rounded-2xl flex items-center gap-4 text-[#111111]"
                    >
                      <CheckCircle2 className="w-6 h-6 shrink-0 text-[#4B7643]" />
                      <div>
                        <h4 
                          className="text-lg font-bold"
                          style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
                        >
                          Thank you for subscribing
                        </h4>
                        <p 
                          className="text-xs text-[#555555] mt-0.5 font-normal"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          You will receive our next architectural monograph and private estate release notes.
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubscribeSubmit} className="space-y-6">
                      {/* Integrated Luxury Input */}
                      <div>
                        <label 
                          htmlFor="newsletter-email-input" 
                          className="block text-[11px] uppercase tracking-widest text-[#111111] mb-2 font-semibold"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          Your Private Email Address
                        </label>
                        <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <input
                            id="newsletter-email-input"
                            type="email"
                            value={subscriberEmail}
                            onChange={(e) => setSubscriberEmail(e.target.value)}
                            placeholder="name@domain.com"
                            className="flex-1 bg-[#FAF8F5] hover:bg-white focus:bg-white border border-[#E8E4DC] focus:border-[#AE793B] rounded-xl px-4 py-3.5 text-sm text-[#111111] placeholder-[#555555] focus:outline-none focus:ring-1 focus:ring-[#AE793B]/30 transition-all"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                            required
                          />

                          <button
                            id="newsletter-subscribe-btn"
                            type="submit"
                            disabled={subscribeSubmitting}
                            className="px-7 py-3.5 rounded-xl bg-[#AE793B] hover:bg-[#AE793B]/90 text-white text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md shadow-[#AE793B]/25 hover:shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-60"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            <span>{subscribeSubmitting ? 'Subscribing...' : 'Subscribe'}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-white" />
                          </button>
                        </div>
                      </div>

                      {/* Clean Privacy Checkbox */}
                      <div className="flex items-start gap-3 pt-1">
                        <input
                          id="privacy-checkbox"
                          type="checkbox"
                          checked={agreedPrivacy}
                          onChange={(e) => setAgreedPrivacy(e.target.checked)}
                          className="w-4 h-4 mt-0.5 rounded border-[#E8E4DC] text-[#AE793B] focus:ring-[#AE793B] cursor-pointer accent-[#AE793B]"
                        />
                        <label 
                          htmlFor="privacy-checkbox" 
                          className="text-xs text-[#555555] select-none cursor-pointer leading-relaxed"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          I agree to receive architectural monographs and accept the{' '}
                          <span className="text-[#AE793B] underline underline-offset-2 hover:text-[#111111] font-medium">
                            Privacy Policy
                          </span>. We respect your confidentiality.
                        </label>
                      </div>

                      {subscribeError && (
                        <p className="text-xs text-red-600 font-medium">{subscribeError}</p>
                      )}

                      {/* Editorial Privileges Bar */}
                      <div 
                        className="pt-6 border-t border-[#E8E4DC] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#555555] uppercase tracking-wider font-normal"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#AE793B]" />
                          Quarterly Print Releases
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#AE793B]" />
                          Off-Market Previews
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4B7643]" />
                          Discreet Unsubscribe Anytime
                        </span>
                      </div>
                    </form>
                  )}
                </motion.div>
              )}

              {/* Tab 2: Private Viewing Concierge */}
              {activeTab === 'enquiry' && (
                <motion.div
                  key="enquiry-panel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-7">
                    <h3 
                      className="text-2xl sm:text-3xl text-[#111111] tracking-tight"
                      style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
                    >
                      Schedule a Private Site Walkthrough
                    </h3>
                    <p 
                      className="text-xs sm:text-sm text-[#555555] mt-1.5 font-normal leading-relaxed"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      Accompanied personally by our principal architects and client directors in North Goa.
                    </p>
                  </div>

                  {enquirySuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-8 bg-[#FAF8F5] border border-[#4B7643]/30 rounded-2xl text-center space-y-3 text-[#111111]"
                    >
                      <CheckCircle2 className="w-10 h-10 mx-auto text-[#4B7643]" />
                      <h4 
                        className="text-2xl font-bold"
                        style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
                      >
                        Inquiry Received
                      </h4>
                      <p 
                        className="text-sm max-w-md mx-auto text-[#555555] font-normal"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        Our private client concierge will contact you within 4 business hours to arrange your discreet estate tour in Goa.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleEnquirySubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label 
                            className="block text-[11px] uppercase tracking-wider text-[#111111] mb-1.5 font-semibold"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            Full Name *
                          </label>
                          <input
                            type="text"
                            value={enquiry.name}
                            onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                            placeholder="e.g. Vikram Singhania"
                            required
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] hover:bg-white focus:bg-white border border-[#E8E4DC] text-sm text-[#111111] focus:outline-none focus:border-[#AE793B] focus:ring-1 focus:ring-[#AE793B]/30 transition-all"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          />
                        </div>

                        <div>
                          <label 
                            className="block text-[11px] uppercase tracking-wider text-[#111111] mb-1.5 font-semibold"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            Email Address *
                          </label>
                          <input
                            type="email"
                            value={enquiry.email}
                            onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                            placeholder="vikram@domain.com"
                            required
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] hover:bg-white focus:bg-white border border-[#E8E4DC] text-sm text-[#111111] focus:outline-none focus:border-[#AE793B] focus:ring-1 focus:ring-[#AE793B]/30 transition-all"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label 
                            className="block text-[11px] uppercase tracking-wider text-[#111111] mb-1.5 font-semibold"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            value={enquiry.phone}
                            onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                            placeholder="+91 93552 20066"
                            required
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] hover:bg-white focus:bg-white border border-[#E8E4DC] text-sm text-[#111111] focus:outline-none focus:border-[#AE793B] focus:ring-1 focus:ring-[#AE793B]/30 transition-all"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          />
                        </div>

                        <div>
                          <label 
                            className="block text-[11px] uppercase tracking-wider text-[#111111] mb-1.5 font-semibold"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            Preferred Estate
                          </label>
                          <select
                            value={enquiry.project}
                            onChange={(e) => setEnquiry({ ...enquiry, project: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] hover:bg-white focus:bg-white border border-[#E8E4DC] text-sm text-[#111111] focus:outline-none focus:border-[#AE793B] focus:ring-1 focus:ring-[#AE793B]/30 transition-all"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            {PROJECTS.map((proj) => (
                              <option key={proj.id} value={proj.id}>
                                {proj.title} ({proj.location.split('—')[1]?.trim() || proj.location})
                              </option>
                            ))}
                            <option value="capital-investment">Capital Investment / Syndicate Allocation</option>
                            <option value="custom">Bespoke Architectural Commission</option>
                          </select>
                        </div>

                        <div>
                          <label 
                            className="block text-[11px] uppercase tracking-wider text-[#111111] mb-1.5 font-semibold"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            Timeline
                          </label>
                          <select
                            value={enquiry.timeline}
                            onChange={(e) => setEnquiry({ ...enquiry, timeline: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] hover:bg-white focus:bg-white border border-[#E8E4DC] text-sm text-[#111111] focus:outline-none focus:border-[#AE793B] focus:ring-1 focus:ring-[#AE793B]/30 transition-all"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            <option value="Immediate / Ready">Immediate / Ready</option>
                            <option value="Within 3 Months">Within 3 Months</option>
                            <option value="6-12 Months">6–12 Months</option>
                            <option value="Exploring Investment">Exploring Investment</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label 
                          className="block text-[11px] uppercase tracking-wider text-[#111111] mb-1.5 font-semibold"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          Architectural Inquiries or Preferred Dates
                        </label>
                        <textarea
                          rows={2}
                          value={enquiry.message}
                          onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                          placeholder="Specific requests, preferred dates for site visit in North Goa, or investment questions..."
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] hover:bg-white focus:bg-white border border-[#E8E4DC] text-sm text-[#111111] focus:outline-none focus:border-[#AE793B] focus:ring-1 focus:ring-[#AE793B]/30 transition-all"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        />
                      </div>

                      {enquiryError && (
                        <div className="p-3.5 bg-red-50/80 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
                          {enquiryError}
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                        <span 
                          className="text-[11px] text-[#555555]"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          Strict confidentiality guaranteed under non-disclosure protocol.
                        </span>
                        <button
                          type="submit"
                          disabled={enquirySubmitting}
                          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#AE793B] hover:bg-[#AE793B]/90 text-white text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md shadow-[#AE793B]/25 hover:shadow-lg cursor-pointer disabled:opacity-50"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          <span>{enquirySubmitting ? 'Transmitting...' : 'Request Private Tour'}</span>
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
