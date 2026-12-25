import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface ModernArchitectureSectionProps {
  onExploreProjects: () => void;
}

export function ModernArchitectureSection({ onExploreProjects }: ModernArchitectureSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Parallax vertical movement
  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  const highlights = [
    'Clean lines and contemporary forms',
    'Open, breathable layouts',
    'Spaces shaped around light, landscape and everyday living',
    'A vision aligned with a new generation of homeowners'
  ];

  return (
    <section
      ref={containerRef}
      id="modern-architecture-section"
      className="relative flex items-center py-12 sm:py-16 lg:py-20 xl:py-24 bg-[#0D0D0D] overflow-hidden"
    >
      {/* Background Architectural & Palm Image with exact smooth parallax feel (video frame 00:32) */}
      <motion.div
        className="absolute inset-0 -top-[15%] -bottom-[15%] z-0 bg-cover bg-center opacity-45 will-change-transform"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2000&q=80')`,
          y: bgY
        }}
      />

      {/* Atmospheric Gradients */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/80 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0D0D0D]/90 via-transparent to-[#0D0D0D]/50" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 w-full">
        <div className="max-w-2xl space-y-6 sm:space-y-7 text-left">
          
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-[#F2DC92] leading-[1.12] tracking-tight text-left"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              Modern Architecture In Goa
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-white/85 font-normal leading-relaxed text-left"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Among the new generation of real estate developers in Goa, Esplendor takes a more considered approach to residential design. In a market often shaped by familiar architectural styles, our homes follow a global design language rooted in clean lines, proportion and a strong connection to their surroundings.
          </motion.p>

          {/* Bullet points matching brand guidelines */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3 pt-1 text-left"
          >
            {highlights.map((item, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-3.5 text-white/90 text-sm sm:text-base text-left"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#99B17B] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>

          {/* Explore Projects Button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-2 sm:pt-3 text-left"
          >
            <button
              id="explore-projects-cta-btn"
              onClick={onExploreProjects}
              className="group inline-flex items-center gap-3 text-white font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase border-b-2 border-[#AE793B] pb-2 hover:text-[#F2DC92] transition-colors cursor-pointer"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2 text-[#AE793B] group-hover:text-[#F2DC92]" />
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
