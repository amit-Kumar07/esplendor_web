import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useMotionValueEvent, animate, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { EsplendorLogo } from './EsplendorLogo';

export interface PreloaderProps {
  /**
   * Called when the preloader has finished its exit animation
   */
  onComplete?: () => void;
  /**
   * Optional duration in seconds (default: 2.2s)
   */
  duration?: number;
  /**
   * If true, forces the animation to replay regardless of session storage
   */
  forcePlay?: boolean;
  /**
   * If true, keeps the preloader visible after reaching 100% (for review mode)
   */
  freezeOnComplete?: boolean;
  /**
   * Callback for current progress (0-100) for review/inspectors
   */
  onProgressUpdate?: (progress: number) => void;
}

export function Preloader({
  onComplete,
  duration = 2.2,
  forcePlay = false,
  freezeOnComplete = false,
  onProgressUpdate
}: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  
  // Single motion value driving BOTH the SVG strokeDashoffset and the numeric counter in exact lockstep
  const progress = useMotionValue(0);

  // SVG Ring geometry: 320x320 viewport with 145px radius (compact luxury proportion)
  const radius = 145;
  const circumference = 2 * Math.PI * radius; // ~911.062px
  const strokeDashoffset = useTransform(progress, [0, 100], [circumference, 0]);

  // Direct DOM ref for counter text (displays "0 / 100" to "100 / 100" exactly like reference)
  const counterTextRef = useRef<HTMLSpanElement>(null);
  
  // Ref for GSAP smooth scaling & fade-in entrance animation
  const logoCircleRef = useRef<HTMLDivElement>(null);
  
  // State machine for cinematic phases
  const [phase, setPhase] = useState<'entering' | 'loading' | 'completed' | 'exiting' | 'done'>('entering');
  const [screenReaderAnnouncement, setScreenReaderAnnouncement] = useState('Loading Esplendor');

  // GSAP Smooth Entrance Animation for the Logo Circle: scales up gently as it fades in
  useEffect(() => {
    if (prefersReduced || !logoCircleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoCircleRef.current,
        {
          scale: 0.82,
          opacity: 0,
          y: 12,
          filter: 'blur(8px)'
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.05,
          ease: 'power3.out',
          clearProps: 'filter'
        }
      );
    }, logoCircleRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  // GSAP Exit Animation: scales up gently as it fades out
  useEffect(() => {
    if (phase === 'exiting' && logoCircleRef.current && !prefersReduced) {
      gsap.to(logoCircleRef.current, {
        scale: 1.06,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 0.58,
        ease: 'power2.inOut'
      });
    }
  }, [phase, prefersReduced]);

  // Lock body scroll while active
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    const originalDocOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
      document.documentElement.style.overflow = originalDocOverflow;
    };
  }, []);

  // Sync counter text ("X / 100") with motion value updates
  useMotionValueEvent(progress, 'change', (latest) => {
    if (counterTextRef.current) {
      const rounded = Math.min(100, Math.max(0, Math.round(latest)));
      counterTextRef.current.textContent = `${rounded} / 100`;
    }
    if (onProgressUpdate) {
      onProgressUpdate(latest);
    }
  });

  // Orchestrate the loading sequence
  useEffect(() => {
    let isCancelled = false;

    const runSequence = async () => {
      setScreenReaderAnnouncement('Loading');

      // Reduced motion bypass
      if (prefersReduced) {
        setPhase('loading');
        progress.set(100);
        if (counterTextRef.current) {
          counterTextRef.current.textContent = '100 / 100';
        }
        await new Promise((r) => setTimeout(r, 400));
        if (isCancelled) return;
        setScreenReaderAnnouncement('Loaded');
        if (!freezeOnComplete) {
          setPhase('exiting');
          await new Promise((r) => setTimeout(r, 400));
          if (isCancelled) return;
          setPhase('done');
          onComplete?.();
        } else {
          setPhase('completed');
        }
        return;
      }

      // Initial settling phase
      setPhase('entering');
      await new Promise((r) => setTimeout(r, 180));
      if (isCancelled) return;
      setPhase('loading');

      // Animate progress 0 -> 100 with architectural deceleration curve
      const controls = animate(progress, 100, {
        duration,
        ease: [0.22, 1, 0.36, 1], // Cubic-bezier easeOut
        onComplete: async () => {
          if (isCancelled) return;
          setPhase('completed');
          setScreenReaderAnnouncement('Loaded');

          if (freezeOnComplete) return;

          // Brief pause at 100 / 100 completion (exact reference beat)
          await new Promise((r) => setTimeout(r, 240));
          if (isCancelled) return;

          // Exit fade & subtle scale reveal
          setPhase('exiting');
          await new Promise((r) => setTimeout(r, 600));
          if (isCancelled) return;

          setPhase('done');
          onComplete?.();
        }
      });

      return () => {
        controls.stop();
      };
    };

    runSequence();

    return () => {
      isCancelled = true;
    };
  }, [duration, freezeOnComplete, prefersReduced]);

  if (phase === 'done' && !forcePlay) {
    return null;
  }

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="esplendor-circular-preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'exiting' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0D0D0D] select-none cursor-default overflow-hidden will-change-[opacity]"
        >
          {/* ARIA Live Region for Accessibility */}
          <div aria-live="polite" aria-atomic="true" className="sr-only">
            {screenReaderAnnouncement}
          </div>

          {/* Central Circular Stage matching user reference screenshot (driven by GSAP entrance animation) */}
          <div 
            ref={logoCircleRef}
            className="relative flex items-center justify-center will-change-transform"
            style={{ opacity: prefersReduced ? 1 : 0 }}
          >
            {/* 
              Responsive Compact Circular Container:
              On mobile: 230px x 230px
              On tablet/desktop: 280px-300px
            */}
            <div className="relative w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] md:w-[300px] md:h-[300px] flex items-center justify-center">
              
              {/* SVG Ring Layer */}
              <svg
                viewBox="0 0 320 320"
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                aria-hidden="true"
              >
                {/* 1. Static Circular Boundary / Background Guide Track (faint translucent white line) */}
                <circle
                  cx="160"
                  cy="160"
                  r={radius}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.16)"
                  strokeWidth="1.5"
                />

                {/* 2. Clockwise Animated Progress Arc (crisp pure white stroke from top 12 o'clock) */}
                <motion.circle
                  cx="160"
                  cy="160"
                  r={radius}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  style={{
                    strokeDashoffset: prefersReduced ? 0 : strokeDashoffset,
                    transformOrigin: '160px 160px',
                    transform: 'rotate(-90deg)' // Starts drawing clockwise precisely from 12 o'clock
                  }}
                  className="will-change-[stroke-dashoffset]"
                />
              </svg>

              {/* 
                Center Content Inside the Circle (Exactly formatted to reference screenshot):
                1. Website Logo
                2. Brand Name ("ESPLENDOR" matching "RGA")
                3. Progress Counter ("100 / 100")
              */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center px-3 max-w-[190px] sm:max-w-[220px]">
                
                {/* 1. Website Logo */}
                <div className="relative flex items-center justify-center mb-2 sm:mb-2.5">
                  <img
                    src="/logo.png"
                    alt="Esplendor"
                    className="h-11 sm:h-13 md:h-15 w-auto max-w-[140px] object-contain brightness-[1.18] contrast-[1.16] saturate-[1.06]"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallbackEl = document.getElementById('preloader-logo-vector');
                      if (fallbackEl) fallbackEl.style.display = 'block';
                    }}
                  />
                  <div id="preloader-logo-vector" style={{ display: 'none' }}>
                    <EsplendorLogo
                      variant="gold"
                      layout="icon-only"
                      size="sm"
                    />
                  </div>
                </div>

                {/* 2. Brand Wordmark (matching "RGA" in reference screenshot) */}
                <div 
                  className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-white/95 uppercase select-none mb-1 sm:mb-1.5"
                  style={{ letterSpacing: '0.3em', fontFamily: 'Poppins, sans-serif' }}
                >
                  ESPLENDOR
                </div>

                {/* 3. Numeric Counter (matching "100 / 100" in reference screenshot) */}
                <div 
                  className="text-[11px] sm:text-xs tracking-[0.16em] text-neutral-300 font-mono font-light select-none tabular-nums"
                  style={{ letterSpacing: '0.16em', fontFamily: 'Poppins, sans-serif' }}
                >
                  <span ref={counterTextRef}>0 / 100</span>
                </div>

              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
