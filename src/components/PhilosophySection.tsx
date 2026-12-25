import { motion } from 'motion/react';
import { ParallaxImage } from './ParallaxImage';

export function PhilosophySection() {
  return (
    <section 
      id="philosophy-section" 
      className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-transparent relative overflow-hidden flex items-center justify-center min-h-[calc(100vh-60px)] lg:min-h-screen"
    >
      {/* Delicate Botanical Frond Watermark Silhouette in official brand green */}
      <div 
        className="absolute -right-16 top-10 w-[500px] h-[600px] pointer-events-none opacity-10 bg-no-repeat bg-contain"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 500' fill='%234B7643'%3E%3Cpath d='M250 480 C240 380 200 240 100 150 C180 180 220 220 250 300 C280 220 320 180 400 150 C300 240 260 380 250 480 Z M250 300 C210 200 120 110 20 80 C110 100 180 160 230 240 Z M250 300 C290 200 380 110 480 80 C390 100 320 160 270 240 Z M250 200 C220 120 160 50 80 10 C140 40 200 90 240 160 Z M250 200 C280 120 340 50 420 10 C360 40 300 90 260 160 Z'/%3E%3C/svg%3E")`
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 xl:gap-16 items-center">
          
          {/* Left Column: Aerial Villa Photography with parallax feel */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl shadow-stone-800/10 group border border-[#E8E4DC]"
            >
              <ParallaxImage
                src="https://i.pinimg.com/736x/36/a1/e5/36a1e52d887407031ede985cc3a6e4bb.jpg"
                alt="Esplendor Architecture Shaped by Silence & Precision"
                aspectRatio="aspect-[4/3] sm:aspect-[16/11]"
                speed={0.22}
              />

              {/* Floating Architectural Note */}
              <div className="absolute top-4 right-4 bg-[#111111]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[11px] text-white/90 tracking-widest uppercase z-20 font-mono">
                Site-Responsive Topography
              </div>
            </motion.div>
          </div>

          {/* Right Column: Philosophy Narrative */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5 lg:space-y-6 lg:pl-2 text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] xl:text-[2.85rem] text-[#AE793B] leading-[1.18] tracking-tight text-left"
                style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
              >
                Architecture Shaped by Silence & Precision
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xs sm:text-sm lg:text-[15px] xl:text-base text-[#111111]/90 font-normal leading-relaxed text-left"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              At Esplendor, true luxury is never proclaimed through ostentation; it is felt through spatial calm, thermal ease, and the quiet dignity of honest materials. We design homes that breathe with the Goan monsoon, shelter from the midday sun, and welcome the gentle arrival of evening light.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xs sm:text-sm lg:text-[15px] xl:text-base text-[#555555] font-normal leading-relaxed text-left"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              From seasoned teak millwork and hand-dressed laterite to acoustic thermal glazing and expansive cantilevered eaves, every detail is engineered to mature gracefully with time. This is an architecture measured not in ephemeral trends, but in decades of effortless serenity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-1 text-left"
            >
              <div className="p-4 sm:p-5 lg:p-6 rounded-xl bg-white/90 backdrop-blur-sm border border-[#E8E4DC] border-l-2 border-l-[#4B7643] shadow-sm text-left">
                <p 
                  className="text-base sm:text-lg lg:text-xl text-[#111111] leading-relaxed font-semibold text-left"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                >
                  “A rare, whispered luxury—not crafted to impress the passerby, but to nourish the life lived within.”
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
