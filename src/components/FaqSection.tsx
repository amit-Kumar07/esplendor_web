import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_LIST: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What kind of properties does Esplendor offer in Goa?',
    answer: 'We offer luxury and fully furnished private residential villas in Goa in the most sought-after areas of North Goa, including Assagao, Parra, and Siolim.'
  },
  {
    id: 'faq-2',
    question: 'Does Esplendor offer private pool villas in Goa?',
    answer: 'Yes. Every Esplendor villa features an independent private swimming pool with automated salt-water/mineral purification, private sun decks, and lush indigenous landscape buffers ensuring absolute seclusion.'
  },
  {
    id: 'faq-3',
    question: 'Why is Esplendor different from other top builders in Goa?',
    answer: 'Unlike commercial builders who deploy repetitive templates, Esplendor operates as a private architectural atelier, intentionally capping output to 3–4 commissions annually. This ensures relentless on-site supervision, authentic vernacular laterite & teak craftsmanship, and passive bioclimatic cooling.'
  },
  {
    id: 'faq-4',
    question: 'How can I explore properties by Esplendor?',
    answer: 'You can schedule a discreet, private site preview through our dedicated Private Client Office, or request our confidential portfolio dossier with architectural schematics and projected yield benchmarks.'
  },
  {
    id: 'faq-5',
    question: 'What legal clearances and RERA compliance are provided?',
    answer: 'All Esplendor estates undergo comprehensive 30-year title diligence by senior advocates. Every home holds 100% freehold RERA registration, sanctioned Sanad conversion, clear demarcation certificates, and transparent transaction structures.'
  },
  {
    id: 'faq-6',
    question: 'Does Esplendor provide turnkey estate management post-handover?',
    answer: 'Yes. Through our Private Estate Management division, we provide 365-day property preservation, pool & landscape maintenance, 24/7 security, and optional turnkey rental yield management for global patrons.'
  }
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section 
      id="faq-section" 
      className="py-20 sm:py-24 md:py-28 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Full-Width Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-10 text-left"
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-[2.75rem] text-[#AE793B] leading-tight tracking-tight"
            style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
          >
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Full-Width Line-Divided Accordion List */}
        <div className="divide-y divide-[#E8E4DC] border-t border-b border-[#E8E4DC] w-full">
          {FAQ_LIST.map((faq, index) => {
            const isOpen = openIdx === index;

            return (
              <div key={faq.id} className="py-4.5 sm:py-5.5">
                {/* Trigger Button with + or — icon on the left */}
                <button
                  id={`faq-item-toggle-${faq.id}`}
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-start gap-3.5 sm:gap-4 text-left cursor-pointer group select-none transition-colors"
                  aria-expanded={isOpen}
                >
                  {/* Left Symbol (+ or —) in official Green */}
                  <span 
                    className="text-[#4B7643] font-semibold text-lg sm:text-xl leading-snug shrink-0 w-4 select-none"
                    aria-hidden="true"
                  >
                    {isOpen ? '—' : '+'}
                  </span>

                  {/* Question Text (Sub-heading: Poppins SemiBold 600) */}
                  <span 
                    className={`text-base sm:text-lg lg:text-xl leading-snug transition-colors flex-1 ${
                      isOpen ? 'text-[#AE793B]' : 'text-[#111111] group-hover:text-[#AE793B]'
                    }`}
                    style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                  >
                    {faq.question}
                  </span>
                </button>

                {/* Smooth Collapsible Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-item-answer-${faq.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p 
                        className="pt-3 pb-1 pl-7 sm:pl-8 text-sm sm:text-base text-[#555555] font-normal leading-relaxed max-w-4xl"
                        style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
                      >
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
