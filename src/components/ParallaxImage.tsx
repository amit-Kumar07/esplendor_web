import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  speed?: number; // e.g., 0.15 for subtle, 0.3 for pronounced
  scaleEffect?: boolean;
  aspectRatio?: string;
  overlay?: React.ReactNode;
}

/**
 * Architectural Parallax Image Container
 * Emulates the exact smooth viewport-pinned parallax effect from Risaia:
 * The inner image translates vertically inside an overflow-hidden wrapper
 * with slight overscroll scale, creating a high-end luxury editorial feel.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  speed = 0.2,
  scaleEffect = true,
  aspectRatio = 'aspect-[4/3]',
  overlay
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Calculate parallax translation:
  // e.g. from -10% down to +10% relative to container height
  const yPercent = speed * 100;
  const y = useTransform(scrollYProgress, [0, 1], [`-${yPercent / 2}%`, `${yPercent / 2}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], scaleEffect ? [1.12, 1.06, 1.12] : [1, 1, 1]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${aspectRatio} ${containerClassName}`}
    >
      <motion.div
        style={{
          y,
          scale,
          height: `${100 + yPercent}%`,
          top: `-${yPercent / 2}%`
        }}
        className="absolute inset-x-0 w-full will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover object-center ${className}`}
          loading="lazy"
        />
      </motion.div>
      {overlay && <div className="relative z-10 w-full h-full pointer-events-none">{overlay}</div>}
    </div>
  );
}
