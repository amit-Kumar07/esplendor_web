import { motion, useReducedMotion } from 'motion/react';
import { Shield, Sparkles, Compass, Award } from 'lucide-react';
import { EsplendorLogo } from './EsplendorLogo';
import { ParallaxImage } from './ParallaxImage';

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const initialY = prefersReduced ? 0 : 20;

  return (
    <section id="about-section" className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Editorial Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-start mb-12 sm:mb-16">
          
          <motion.div
            initial={{ opacity: 0, y: initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: prefersReduced ? 0.2 : 0.6 }}
            className="lg:col-span-6 space-y-5 lg:space-y-6 text-left pt-1 sm:pt-2"
          >
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.1rem] text-[#AE793B] leading-[1.15] tracking-tight text-left"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              We Build Sanctuary, Not Speculation
            </h2>
            <p 
              className="text-base sm:text-lg text-[#111111]/90 leading-relaxed font-normal text-left"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Founded on the belief that a home in Goa should be an enduring sanctuary rather than a transient holiday box, Esplendor unites master masons, structural engineers, and visionary landscape architects.
            </p>
            <p 
              className="text-sm sm:text-base text-[#555555] leading-relaxed font-normal text-left"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              We acquire only exceptional land parcels—sheltered ridge-lines, quiet riverine valleys, and ancient village peripheries in North Goa—and design strictly 3 to 4 estates per year to ensure artisanal perfection.
            </p>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-stone-900/10 border border-[#E8E4DC]">
              <ParallaxImage
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Esplendor Architecture Atelier"
                aspectRatio="aspect-[16/11] sm:aspect-[16/10]"
                speed={0.25}
                overlay={
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end p-6 sm:p-8">
                    <div className="text-white text-left">
                      <p 
                        className="text-xl sm:text-2xl tracking-tight text-[#F2DC92]"
                        style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                      >
                        Assagao Valley Estate
                      </p>
                      <p 
                        className="text-xs text-[#99B17B] uppercase tracking-widest mt-1"
                        style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                      >
                        Preserved 100-Year Old Trees & Natural Contours
                      </p>
                    </div>
                  </div>
                }
              />
            </div>
          </div>

        </div>

        {/* Core Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#E8E4DC]">
          <motion.div
            initial={{ opacity: 0, y: initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: prefersReduced ? 0.2 : 0.6, delay: prefersReduced ? 0 : 0.1 }}
            className="p-8 rounded-2xl bg-white border border-[#E8E4DC] space-y-4 shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-[#99B17B]/15 flex items-center justify-center text-[#4B7643]">
              <Compass className="w-6 h-6" />
            </div>
            <h3 
              className="text-xl text-[#AE793B] tracking-tight"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              Site-Sensitive Geometry
            </h3>
            <p 
              className="text-xs sm:text-sm text-[#555555] leading-relaxed font-normal"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Our designs strictly adapt to natural hill grades, tree clusters, and ocean wind channels without flattening the topography.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: prefersReduced ? 0.2 : 0.6, delay: prefersReduced ? 0 : 0.2 }}
            className="p-8 rounded-2xl bg-white border border-[#E8E4DC] space-y-4 shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-[#99B17B]/15 flex items-center justify-center text-[#4B7643]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 
              className="text-xl text-[#AE793B] tracking-tight"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              Monsoon Resilience
            </h3>
            <p 
              className="text-xs sm:text-sm text-[#555555] leading-relaxed font-normal"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Engineered with multi-barrier vapor barriers, capillary breathability, and deep roof overhangs that conquer tropical downpours effortlessly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: prefersReduced ? 0.2 : 0.6, delay: prefersReduced ? 0 : 0.3 }}
            className="p-8 rounded-2xl bg-white border border-[#E8E4DC] space-y-4 shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-[#99B17B]/15 flex items-center justify-center text-[#4B7643]">
              <Award className="w-6 h-6" />
            </div>
            <h3 
              className="text-xl text-[#AE793B] tracking-tight"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              Turnkey Concierge
            </h3>
            <p 
              className="text-xs sm:text-sm text-[#555555] leading-relaxed font-normal"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Fully furnished by top interior designers with custom Italian fixtures, integrated home automation, and dedicated estate management teams.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
