import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick?: () => void;
  onEnquireClick?: () => void;
  onOpenMenu?: () => void;
  onWhatsAppClick?: () => void;
}

export function HeroSection({
  onExploreClick,
  onEnquireClick,
  onOpenMenu,
  onWhatsAppClick
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Scroll linkage for luxury parallax depth
  const { scrollY } = useScroll();
  const videoScale = useTransform(scrollY, [0, 800], [1, 1.06]);
  const videoY = useTransform(scrollY, [0, 800], ['0%', '10%']);
  const contentY = useTransform(scrollY, [0, 600], ['0%', '-12%']);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0.4]);

  // Performance Optimization: IntersectionObserver & postMessage lifecycle to pause YouTube stream when offscreen or hidden
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const pauseYouTube = () => {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: 'pauseVideo', args: '' }),
        '*'
      );
    };

    const playYouTube = () => {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: 'playVideo', args: '' }),
        '*'
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry && entry.isIntersecting) {
          playYouTube();
        } else {
          pauseYouTube();
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.05,
      }
    );

    observer.observe(section);

    // Pause when user switches browser tabs
    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseYouTube();
      } else {
        const rect = section.getBoundingClientRect();
        const isInView = rect.bottom > 0 && rect.top < window.innerHeight;
        if (isInView) {
          playYouTube();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Pause video when covered by overlapping curtain sections (scrollY >= innerHeight)
    const handleScroll = () => {
      if (window.scrollY >= window.innerHeight * 0.95) {
        pauseYouTube();
      } else if (!document.hidden) {
        playYouTube();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="relative h-screen w-full overflow-hidden bg-[#0D0D0D] select-none"
    >
      {/* Background Video directly from YouTube Reference */}
      <motion.div
        style={{ scale: videoScale, y: videoY }}
        className="absolute inset-0 z-0 will-change-transform pointer-events-none"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <iframe
            ref={iframeRef}
            className={`w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none border-0 transition-opacity duration-1000 ${
              isVideoLoaded ? 'opacity-100' : 'opacity-90'
            }`}
            src="https://www.youtube-nocookie.com/embed/ghMQXugyyYo?autoplay=1&mute=1&controls=0&loop=1&playlist=ghMQXugyyYo&playsinline=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1&fs=0&modestbranding=1&enablejsapi=1"
            title="Hero Background Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            loading="eager"
            onLoad={() => setIsVideoLoaded(true)}
          />
        </div>

        {/* Fallback image background while video initializes */}
        {!isVideoLoaded && (
          <div
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-700 -z-10"
            style={{
              backgroundImage: `url('https://img.youtube.com/vi/ghMQXugyyYo/maxresdefault.jpg'), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')`
            }}
          />
        )}
      </motion.div>

      {/* Cinematic Gradient Overlays for pristine contrast matching reference */}
      {/* Top subtle vignette */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/65 via-black/25 to-transparent z-10 pointer-events-none" />

      {/* Bottom gradient for crisp text legibility */}
      <div className="absolute bottom-0 left-0 right-0 h-3/5 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10 pointer-events-none" />

      {/* Subtle full frame atmospheric vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/35 z-10 pointer-events-none" />

      {/* Main Content Overlay: exactly formatted to reference screenshot */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 h-full w-full flex flex-col justify-end px-6 sm:px-12 md:px-16 lg:px-20 pb-16 sm:pb-20 md:pb-24 will-change-transform"
      >
        {/* Bottom-left Typography Block */}
        <div className="max-w-2xl sm:max-w-3xl">
          {/* Subtle nature & luxury discipline tag */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-[#AE793B]/40 mb-4 text-[11px] uppercase tracking-[0.25em] text-[#F2DC92] font-medium"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#99B17B] animate-pulse" />
            <span>Refined Living in Goa</span>
          </motion.div>

          {/* Main Headline: "Naturally Distinguished" in Primary Font Baloo 2 SemiBold (600), Light Gold */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5rem] text-[#F2DC92] tracking-tight leading-[1.04] mb-5 sm:mb-6 drop-shadow-md"
            style={{
              fontFamily: '"Baloo 2", cursive, sans-serif',
              fontWeight: 600,
              letterSpacing: '-0.01em'
            }}
          >
            Naturally Distinguished
          </motion.h1>

          {/* Body copy in Secondary Font Poppins Regular */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base md:text-lg text-white/90 font-normal leading-relaxed max-w-2xl drop-shadow-sm"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 400,
              lineHeight: '1.75'
            }}
          >
            We develop premium properties in Goa, defined by elegant design, quality construction and a deep appreciation for their surroundings.
          </motion.p>
        </div>

        {/* Subtle Scroll Down Indicator in official gold */}
        <button
          onClick={onExploreClick}
          className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-white/70 hover:text-[#F2DC92] transition-colors cursor-pointer group"
          aria-label="Scroll down to explore"
        >
          <span 
            className="text-[10px] uppercase tracking-[0.3em] font-medium group-hover:tracking-[0.35em] transition-all text-white/80 group-hover:text-[#F2DC92]"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4 text-[#99B17B] group-hover:text-[#F2DC92] transition-colors" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
