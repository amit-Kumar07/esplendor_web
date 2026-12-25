import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Wind, 
  Layers, 
  Trees, 
  ChevronRight, 
  ChevronLeft,
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import { PILLARS } from '../data/mockData';

export function PillarsSection() {
  const [activePillarId, setActivePillarId] = useState<string>(PILLARS[0].id);

  const activeIdx = PILLARS.findIndex((p) => p.id === activePillarId);
  const activePillar = PILLARS[activeIdx] || PILLARS[0];

  const handleNext = () => {
    const nextIdx = (activeIdx + 1) % PILLARS.length;
    setActivePillarId(PILLARS[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (activeIdx - 1 + PILLARS.length) % PILLARS.length;
    setActivePillarId(PILLARS[prevIdx].id);
  };

  const getPillarIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Wind className="w-4 h-4 text-[#AE793B]" />;
      case 1:
        return <Layers className="w-4 h-4 text-[#AE793B]" />;
      default:
        return <Trees className="w-4 h-4 text-[#99B17B]" />;
    }
  };

  return (
    <section 
      id="pillars-section" 
      className="py-20 sm:py-28 lg:py-32 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-[#8E5E25] font-semibold mb-3"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <Compass className="w-3.5 h-3.5 text-[#8E5E25]" />
              <span>Foundational Ethos · 03 Structural Disciplines</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-[#111111] leading-[1.12] tracking-tight"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
            >
              The Structural Creed of Esplendor
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 text-sm sm:text-base text-[#555555] font-normal leading-relaxed"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Where conventional builders impose arbitrary templates, we govern every commission by three non-negotiable architectural tenets.
            </motion.p>
          </div>

          {/* Quick Segmented Nav (Desktop and Mobile) */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <div className="bg-white/80 backdrop-blur-md p-1.5 rounded-xl border border-[#E8E4DC] flex items-center gap-1 shadow-sm">
              {PILLARS.map((p, idx) => {
                const isActive = p.id === activePillarId;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActivePillarId(p.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                      isActive 
                        ? 'bg-[#111111] text-[#F2DC92] shadow-sm font-semibold' 
                        : 'text-[#111111] hover:text-[#AE793B] hover:bg-white/60'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Prev / Next controls */}
            <div className="flex items-center gap-1.5 ml-2">
              <button
                onClick={handlePrev}
                aria-label="Previous Principle"
                className="w-9 h-9 rounded-xl bg-white/80 hover:bg-white border border-[#E8E4DC] flex items-center justify-center text-[#111111] hover:text-[#AE793B] transition-colors cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next Principle"
                className="w-9 h-9 rounded-xl bg-white/80 hover:bg-white border border-[#E8E4DC] flex items-center justify-center text-[#111111] hover:text-[#AE793B] transition-colors cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* DESKTOP & TABLET: Expanding Architectural Triptych Canvas      */}
        {/* ============================================================== */}
        <div className="hidden md:flex gap-4 lg:gap-5 h-[580px] lg:h-[620px] transition-all duration-700 ease-out">
          {PILLARS.map((pillar, idx) => {
            const isExpanded = pillar.id === activePillarId;
            const formattedNum = String(idx + 1).padStart(2, '0');

            return (
              <motion.div
                key={pillar.id}
                layout
                onClick={() => setActivePillarId(pillar.id)}
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-out border shadow-xl ${
                  isExpanded
                    ? 'flex-[2.8] border-[#AE793B] shadow-2xl shadow-black/25'
                    : 'flex-1 border-[#E8E4DC] hover:border-[#AE793B]/60 shadow-stone-800/10 opacity-90 hover:opacity-100'
                }`}
              >
                {/* Background Image with Zoom */}
                <motion.img
                  src={pillar.image}
                  alt={pillar.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out"
                  style={{
                    transform: isExpanded ? 'scale(1.02)' : 'scale(1.08)',
                  }}
                />

                {/* Atmospheric Dark Gradient Scrim */}
                <div 
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isExpanded 
                      ? 'bg-gradient-to-t from-black/92 via-black/50 to-black/20' 
                      : 'bg-gradient-to-t from-black/88 via-black/55 to-black/35 group-hover:from-black/75'
                  }`} 
                />

                {/* Top Blueprint Coordinates Header */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-white/80 z-20">
                  <div className="inline-flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-[11px] font-mono tracking-widest uppercase">
                    <span className="text-[#F2DC92] font-semibold">{formattedNum}</span>
                    <span className="text-white/30">/</span>
                    <span className="text-white/90">{pillar.tag || 'Discipline'}</span>
                  </div>

                  {isExpanded && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="hidden lg:flex items-center gap-2 text-[10px] uppercase tracking-widest font-mono text-white/80 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#99B17B] animate-pulse" />
                      <span>{pillar.coordinates || 'ESPLENDOR STANDARD'}</span>
                    </motion.div>
                  )}
                </div>

                {/* Content Area */}
                {isExpanded ? (
                  // EXPANDED STATE: Full architectural monograph
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="absolute inset-x-0 bottom-0 p-6 lg:p-8 z-20 space-y-4 max-w-3xl"
                  >
                    <div>
                      <span 
                        className="text-xs uppercase tracking-[0.25em] text-[#F2DC92] font-semibold block mb-1"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        {pillar.subtitle}
                      </span>
                      <h3
                        className="text-2xl sm:text-3xl lg:text-4xl text-white leading-tight tracking-tight"
                        style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
                      >
                        {pillar.title}
                      </h3>
                    </div>

                    <p 
                      className="text-xs sm:text-sm lg:text-[15px] text-white/85 font-normal leading-relaxed max-w-2xl line-clamp-3 lg:line-clamp-none"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {pillar.description}
                    </p>

                    {/* 3 Architectural Specifications Strip */}
                    {pillar.specs && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                        {pillar.specs.map((spec, sIdx) => (
                          <div 
                            key={sIdx}
                            className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3 text-left space-y-1"
                          >
                            <div className="flex items-center gap-1.5">
                              {getPillarIcon(sIdx)}
                              <span 
                                className="text-[11px] font-semibold text-white tracking-wide truncate"
                                style={{ fontFamily: 'Poppins, sans-serif' }}
                              >
                                {spec.label}
                              </span>
                            </div>
                            <p 
                              className="text-[10px] text-white/70 font-normal leading-snug line-clamp-2"
                              style={{ fontFamily: 'Poppins, sans-serif' }}
                            >
                              {spec.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ) : (
                  // COLLAPSED STATE: Elegant vertical title peek
                  <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6 z-20 flex flex-col justify-end h-full">
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-widest text-[#F2DC92] font-mono block">
                        Discipline {formattedNum}
                      </span>
                      <h3
                        className="text-xl lg:text-2xl text-white leading-snug tracking-tight"
                        style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
                      >
                        {pillar.title}
                      </h3>
                      <div 
                        className="pt-2 flex items-center gap-1.5 text-[11px] text-white/70 tracking-wider font-sans group-hover:text-[#F2DC92] transition-colors"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        <span>Explore discipline</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ============================================================== */}
        {/* MOBILE VIEW: Luxury Panoramic Card Deck with Fluid Controls    */}
        {/* ============================================================== */}
        <div className="block md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-2xl overflow-hidden border border-[#AE793B]/50 shadow-xl bg-black"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={activePillar.image}
                  alt={activePillar.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                
                {/* Mobile Top Tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                  <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 font-mono uppercase text-[10px] tracking-wider text-[#F2DC92]">
                    0{activeIdx + 1} / {activePillar.tag}
                  </span>
                  <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 text-[10px] uppercase tracking-wider text-white/80">
                    Esplendor Standard
                  </span>
                </div>
              </div>

              {/* Mobile Content Block */}
              <div className="p-5 sm:p-6 bg-[#111111] text-white space-y-4">
                <div>
                  <span 
                    className="text-[11px] uppercase tracking-widest text-[#F2DC92] font-semibold block mb-1"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    {activePillar.subtitle}
                  </span>
                  <h3
                    className="text-2xl text-white leading-tight tracking-tight"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
                  >
                    {activePillar.title}
                  </h3>
                </div>

                <p 
                  className="text-xs text-white/85 font-normal leading-relaxed"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {activePillar.description}
                </p>

                {/* Mobile Specs */}
                {activePillar.specs && (
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    {activePillar.specs.map((spec, sIdx) => (
                      <div 
                        key={sIdx}
                        className="bg-white/5 border border-white/10 rounded-xl p-3 space-y-0.5"
                      >
                        <div className="flex items-center gap-2">
                          {getPillarIcon(sIdx)}
                          <span 
                            className="text-xs font-semibold text-white"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            {spec.label}
                          </span>
                        </div>
                        <p 
                          className="text-[11px] text-white/70 font-normal pl-6"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          {spec.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Mobile Swipe Pagination Footer */}
                <div className="pt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {PILLARS.map((p, idx) => (
                      <button
                        key={p.id}
                        onClick={() => setActivePillarId(p.id)}
                        aria-label={`Jump to principle ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === activeIdx ? 'w-6 bg-[#AE793B]' : 'w-1.5 bg-white/30'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs flex items-center gap-1 transition-colors"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Prev</span>
                    </button>
                    <button
                      onClick={handleNext}
                      className="px-3 py-1.5 rounded-lg bg-[#AE793B] text-black text-xs font-semibold flex items-center gap-1 transition-colors"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Architectural Credo Strip */}
        <div className="mt-12 sm:mt-16 p-5 sm:p-7 rounded-2xl bg-white/80 backdrop-blur-md border border-[#E8E4DC] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 max-w-2xl">
            <div 
              className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8E5E25] font-semibold"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <ShieldCheck className="w-4 h-4 text-[#4B7643]" />
              <span>Architectural Rigor · Capped Annual Output</span>
            </div>
            <p 
              className="text-xs sm:text-sm text-[#111111] font-normal leading-relaxed"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Every Esplendor residence is limited to an annual release of only 3 to 4 commissions, ensuring uncompromised architectural oversight from contour grading to final teak millwork.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono tracking-wider text-[#555555] uppercase">
            <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E8E4DC]">Passive Thermal Comfort</span>
            <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E8E4DC]">Monsoon Envelope</span>
            <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E8E4DC]">Freehold Provenance</span>
          </div>
        </div>

      </div>
    </section>
  );
}

