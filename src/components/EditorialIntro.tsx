import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export function EditorialIntro() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const initialY = prefersReduced ? 0 : 20;

  // Differential scroll parallax linkage for luxury architectural media
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const videoParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0px', '0px'] : ['36px', '-36px']
  );
  const videoParallaxScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReduced ? [1, 1, 1] : [0.98, 1, 0.98]
  );
  const watermarkParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0px', '0px'] : ['-40px', '40px']
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Pause video when covered by Section 3 or before entering view
  React.useEffect(() => {
    const video = videoRef.current;
    const section = containerRef.current;
    if (!video || !section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const isVisible = rect.bottom > 80 && rect.top < window.innerHeight - 80;
      if (!isVisible) {
        if (!video.paused) {
          video.pause();
          setIsPlaying(false);
        }
      } else {
        if (video.paused && !document.hidden) {
          video.play().catch(() => {});
          setIsPlaying(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={containerRef}
      id="editorial-intro" 
      className="py-8 sm:py-12 lg:py-16 xl:py-20 bg-transparent relative overflow-hidden w-full flex items-center justify-center min-h-full"
    >
      {/* Subtle Background Watermark Contour in official nature green accent with subtle parallax drift */}
      <motion.div 
        style={{ y: watermarkParallaxY }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#99B17B]/15 blur-3xl pointer-events-none will-change-transform" 
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          
          {/* Left Column: Clean Minimalist Editorial Layout with strict left-alignment */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 lg:space-y-7 text-left">
            
            {/* Primary Headline: Baloo 2 SemiBold (600) in Gold (#AE793B) */}
            <motion.h2
              initial={{ opacity: 0, y: initialY }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: prefersReduced ? 0.2 : 0.7 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] xl:text-[2.85rem] text-[#AE793B] leading-[1.18] tracking-tight text-left"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              We craft private sanctuaries built not to impose, but to endure.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: initialY }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: prefersReduced ? 0.2 : 0.7, delay: prefersReduced ? 0 : 0.1 }}
              className="text-xs sm:text-sm lg:text-[15px] xl:text-base text-[#555555] font-normal leading-relaxed text-left"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Every Esplendor estate begins with an intimate dialogue between climate, vernacular masonry, and modern spatial clarity. Hand-hewn laterite, seamless glass volumes, and shaded courtyard verandas dissolve the threshold between wild Goan greenery and domestic peace.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: initialY }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: prefersReduced ? 0.2 : 0.7, delay: prefersReduced ? 0 : 0.2 }}
              className="pl-4 sm:pl-5 border-l-2 border-[#AE793B] space-y-2 text-left"
            >
              <p 
                className="text-xs sm:text-sm text-[#111111]/90 font-normal leading-relaxed"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                For those who seek more than square footage—a rare cadence of light, privacy, and architectural soul in North Goa.
              </p>
              <p 
                className="text-xs sm:text-sm text-[#111111]/90 font-normal leading-relaxed hidden sm:block"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Crafted in limited annual editions, each home stands as a lasting legacy designed to mature with dignity across generations.
              </p>
            </motion.div>

            {/* Architectural Pedigree Stats */}
            <motion.div
              initial={{ opacity: 0, y: initialY }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: prefersReduced ? 0.2 : 0.7, delay: prefersReduced ? 0 : 0.3 }}
              className="grid grid-cols-3 gap-4 sm:gap-6 pt-3 sm:pt-4 border-t border-[#E8E4DC] text-left"
            >
              <div>
                <span 
                  className="block text-2xl sm:text-3xl lg:text-4xl text-[#AE793B]"
                  style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                >
                  03
                </span>
                <span 
                  className="text-[10px] sm:text-xs uppercase tracking-wider text-[#555555] block mt-0.5"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                >
                  Private Estates / Year
                </span>
              </div>
              <div>
                <span 
                  className="block text-2xl sm:text-3xl lg:text-4xl text-[#4B7643]"
                  style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                >
                  100%
                </span>
                <span 
                  className="text-[10px] sm:text-xs uppercase tracking-wider text-[#555555] block mt-0.5"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                >
                  Biophilic Enclaves
                </span>
              </div>
              <div>
                <span 
                  className="block text-2xl sm:text-3xl lg:text-4xl text-[#AE793B]"
                  style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                >
                  45%
                </span>
                <span 
                  className="text-[10px] sm:text-xs uppercase tracking-wider text-[#555555] block mt-0.5"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                >
                  Passive Climate Design
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: ONLY the Architectural Video (with smooth continuous scroll parallax) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: prefersReduced ? 0.2 : 0.8 }}
              style={{ y: videoParallaxY, scale: videoParallaxScale }}
              className="relative w-full max-w-md lg:max-w-[430px] xl:max-w-[470px] aspect-[16/10] lg:aspect-[4/5] h-[220px] sm:h-[280px] lg:h-[500px] xl:h-[540px] overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl shadow-stone-950/20 border border-[#E8E4DC] bg-[#111111] group will-change-transform"
            >
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="https://i.pinimg.com/videos/thumbnails/originals/14/29/24/1429241453bc004ad76a81bc6577facb.0000000.jpg"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                {/* Video from Pinterest architectural curation */}
                <source
                  src="https://v1.pinimg.com/videos/iht/expMp4/14/29/24/1429241453bc004ad76a81bc6577facb_720w.mp4"
                  type="video/mp4"
                />
                <source
                  src="https://risaia.com/wp-content/uploads/2026/07/Risaia_website-section2.mp4"
                  type="video/mp4"
                />
              </video>

              {/* Subtle Luxury Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 pointer-events-none" />

              {/* Architectural Film Tag */}
              <div className="absolute top-4 sm:top-5 left-4 sm:left-5 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-[10px] tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                <span>Architectural Film</span>
              </div>

              {/* Video Player Controls */}
              <div className="absolute top-4 sm:top-5 right-4 sm:right-5 z-20 flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
                  aria-label={isPlaying ? 'Pause film' : 'Play film'}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
                  aria-label={isMuted ? 'Unmute film' : 'Mute film'}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 bg-white/95 backdrop-blur-md px-4 py-3 rounded-xl text-xs text-charcoal-base flex items-center justify-between border border-[#E8E4DC] z-20 shadow-md">
                <span className="font-heading text-sm tracking-wide text-[#111111]" style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}>Inner Glass Sanctuary Walkthrough</span>
                <span className="text-[#4B7643] font-mono text-[11px] tracking-wider font-semibold">PARRA VALLEY</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

 
