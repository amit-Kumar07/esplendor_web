import { motion } from 'motion/react';
import { 
  Landmark, 
  ShieldCheck, 
  Key, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';

interface CapitalInvestmentSectionProps {
  onEnquireCapital?: () => void;
}

export function CapitalInvestmentSection({ onEnquireCapital }: CapitalInvestmentSectionProps) {
  const metrics = [
    {
      icon: <Landmark className="w-5 h-5 text-[#4B7643]" strokeWidth={1.8} />,
      value: '8% – 11%',
      label: 'NET MANAGED RENTAL YIELD',
      description: 'Turnkey private villa hospitality concierge delivering sustained, premium rental yields to owners.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#4B7643]" strokeWidth={1.8} />,
      value: '100%',
      label: 'CLEAN TITLE DUE DILIGENCE',
      description: 'Rigorous legal pedigree verification, heritage zoning compliance, and transparent transaction structures.'
    },
    {
      icon: <Key className="w-5 h-5 text-[#4B7643]" strokeWidth={1.8} />,
      value: 'Bespoke',
      label: 'PRIVATE WEALTH STRUCTURING',
      description: 'Customized acquisition frameworks for family offices, NRIs, and private trusts with dedicated legal counsel.'
    }
  ];

  const confidentialPoints = [
    'Strict limitation of 3–4 signature estates developed annually to protect rarity',
    'Dedicated estate stewardship and 365-day property preservation team',
    'Pre-vetted institutional leasing demand with verified HNW private guests',
    'Comprehensive quarterly asset audits and digital owner portal transparency'
  ];

  return (
    <section 
      id="capital-investment-section" 
      className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Top Header */}
        <div className="max-w-3xl mb-8 sm:mb-10 lg:mb-12 text-left">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-[#AE793B] leading-[1.12] tracking-tight mb-4 text-left"
            style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
          >
            Capital Investment in Architectural Goa
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-[#555555] font-normal leading-relaxed text-left"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Beyond residential tranquility, Esplendor properties represent prime real estate assets designed for long-term wealth preservation. We blend architectural restraint with rigorous institutional due diligence to deliver peerless risk-adjusted returns.
          </motion.p>
        </div>

        {/* 3 Metric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 sm:mb-10 lg:mb-12">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E8E4DC] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Icon square badge */}
                <div className="w-12 h-12 rounded-xl bg-[#99B17B]/12 border border-[#4B7643]/20 flex items-center justify-center mb-6">
                  {metric.icon}
                </div>

                {/* Big Metric Value */}
                <div 
                  className="text-2xl sm:text-3xl lg:text-[2rem] text-[#AE793B] leading-none mb-2"
                  style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                >
                  {metric.value}
                </div>

                {/* Uppercase Metric Label */}
                <div 
                  className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#111111] mb-3"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                >
                  {metric.label}
                </div>

                {/* Description Text */}
                <p 
                  className="text-xs sm:text-[13px] text-[#555555] font-normal leading-relaxed"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
                >
                  {metric.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Confidential Memorandum Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl bg-[#0D0D0D] text-white p-6 sm:p-8 lg:p-10 overflow-hidden border border-[#AE793B]/25 shadow-xl"
        >
          {/* Subtle Ambient Gold Glow */}
          <div 
            className="absolute right-0 top-0 w-96 h-96 rounded-full bg-[#AE793B]/10 blur-[130px] pointer-events-none" 
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8 text-left">
              <h3 
                className="text-2xl sm:text-3xl lg:text-4xl text-[#F2DC92] tracking-tight leading-snug mb-3 text-left"
                style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
              >
                Inquire With Our Private Capital Desk
              </h3>

              <p 
                className="text-sm sm:text-base text-white/80 font-normal leading-relaxed mb-6 max-w-2xl text-left"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
              >
                Receive our comprehensive Capital Investment Memorandum detailing historical yield benchmarks, valuation trajectories in Assagao and Siolim, and off-market opportunities.
              </p>

              {/* 2x2 Bullet Points Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {confidentialPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#99B17B] shrink-0 mt-0.5" />
                    <span 
                      className="text-xs sm:text-[13px] text-white/90 leading-relaxed"
                      style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
                    >
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Action Column */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center pt-4 lg:pt-0">
              <button
                id="request-investment-dossier-btn"
                onClick={onEnquireCapital}
                className="group px-8 py-4 rounded-full bg-[#AE793B] hover:bg-[#F2DC92] text-[#0D0D0D] font-semibold text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <span>Request Investment Dossier</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <p 
                className="text-xs text-white/50 text-left lg:text-right mt-3 max-w-xs leading-normal"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Direct consultation with Managing Director & Capital Advisory
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
