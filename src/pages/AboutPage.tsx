import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutHeroPin from '../assets/images/about_hero_pin.jpg';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  specialty?: string;
}

// Editable team data array with clear placeholder identifiers
const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: '[Name - Principal Architect]',
    role: '[Role - Lead Architecture]',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    specialty: 'Vernacular Stonecraft & Lightwells'
  },
  {
    id: 'team-2',
    name: '[Name - Landscape Director]',
    role: '[Role - Biophilic Ecology]',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    specialty: 'Native Coastal Flora & Water Catchment'
  },
  {
    id: 'team-3',
    name: '[Name - Structural Master]',
    role: '[Role - Engineering & Craft]',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    specialty: 'Hand-Hewn Laterite & Teak Timbering'
  },
  {
    id: 'team-4',
    name: '[Name - Managing Partner]',
    role: '[Role - Private Client Office]',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    specialty: 'Estate Stewardship & Title Diligence'
  },
];

interface AboutPageProps {
  onNavigateHome: () => void;
  onNavigateSection: (section: 'home' | 'projects' | 'about' | 'blog' | 'contact' | 'capital-investment') => void;
}

export function AboutPage({ onNavigateHome, onNavigateSection }: AboutPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);

  // SEO: Update page title and meta description on mount
  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'About Us | Esplendor Luxury Real Estate & Villas';
    
    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Learn about Esplendor: limited-edition residential sanctuaries sculpted across North Goa, shaped by nature and crafted for peaceful luxury living.'
      );
    }

    return () => {
      document.title = originalTitle;
      if (metaDesc) metaDesc.setAttribute('content', originalDesc);
    };
  }, []);

  // Section 1: Subtle GSAP parallax scrub on hero image transform only
  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroImageRef.current && heroSectionRef.current) {
        gsap.to(heroImageRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Motion variants for staggered paragraphs and cards
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.16,
      },
    },
  };

  const textItemVariants = {
    hidden: { 
      opacity: 0, 
      y: prefersReducedMotion ? 0 : 16 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.7, 
        ease: [0.21, 0.47, 0.32, 0.98] as const
      } 
    },
  };

  const cardItemVariants = {
    hidden: { 
      opacity: 0, 
      y: prefersReducedMotion ? 0 : 22 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.75, 
        ease: [0.21, 0.47, 0.32, 0.98] as const
      } 
    },
  };

  return (
    <div className="bg-[#FAF8F5] text-[#111111] min-h-screen selection:bg-[#AE793B] selection:text-white">
      
      {/* =========================================================================
          SECTION 1: Full-bleed Hero
          Panoramic North Goa luxury terraced villa estate at golden hour
          with wide extended all-caps typography "SHAPED BY THE LAND."
          ========================================================================= */}
      <section
        ref={heroSectionRef}
        id="about-hero"
        aria-label="About Us Hero"
        className="relative h-screen min-h-[640px] w-full overflow-hidden flex items-center justify-center select-none"
      >
        {/* Parallax Background Image Container */}
        <div
          ref={heroImageRef}
          className="absolute inset-0 -top-[10%] -bottom-[10%] w-full h-[120%] will-change-transform"
        >
          <img
            src={aboutHeroPin}
            alt="Contemporary luxury villa with glass facades, timber cladding, stone terraces, and infinity pool overlooking hills and water at sunset"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
            loading="eager"
            width={1200}
            height={675}
          />
        </div>

        {/* Cinematic Vignette Overlay: Balances contrast across golden sunset sky and green hillside */}
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/35 to-black/45 z-10 pointer-events-none" 
          aria-hidden="true"
        />

        {/* Large Centered Headline: Primary Font Baloo 2 SemiBold (600) in Light Gold (#F2DC92) */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 text-center w-full flex items-center justify-center">
          <motion.h1
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20, filter: 'blur(6px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-[#F2DC92] uppercase text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[84px] leading-[1.15] drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]"
            style={{ 
              fontFamily: '"Baloo 2", cursive, sans-serif',
              fontWeight: 600,
              letterSpacing: '0.04em'
            }}
          >
            SHAPED BY THE LAND.
          </motion.h1>
        </div>
      </section>


      {/* =========================================================================
          SECTION 2: About Us Split (50/50 Desktop, Stacks on Mobile)
          Neutral Ivory (#FAF8F5) background with subtle Green (#99B17B) nature accent
          Left: Ivory background, Gold Heading (Baloo 2 SemiBold) + 4 Body Paragraphs (Poppins Regular)
          Right: Full-height Courtyard Image
          ========================================================================= */}
      <section
        id="about-split"
        aria-label="About Us Narrative"
        className="relative bg-[#FAF8F5] border-t border-[#E8E4DC] overflow-hidden"
      >
        {/* Subtle Botanical Green Accent Aura (#99B17B) */}
        <div 
          className="absolute -left-20 top-1/4 w-[500px] h-[500px] bg-[#99B17B]/10 blur-[140px] rounded-full pointer-events-none" 
          aria-hidden="true" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[720px] lg:min-h-screen items-stretch relative z-10">
          
          {/* Left Column: Clean Ivory Content Column (Mobile: order-2, Desktop: order-1) */}
          <div className="order-2 lg:order-1 px-6 sm:px-12 md:px-16 lg:px-20 xl:px-24 py-16 sm:py-20 lg:py-28 flex flex-col justify-center bg-[#FAF8F5]/90 backdrop-blur-[1px]">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="max-w-xl space-y-6 sm:space-y-7"
            >
              {/* Heading: Primary font (Baloo 2) with semi-bold weight (600) in Gold (#AE793B) */}
              <motion.div variants={textItemVariants} className="mb-2 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#4B7643]" aria-hidden="true" />
                <h2
                  className="text-2xl sm:text-3xl md:text-[34px] uppercase text-[#AE793B] leading-tight"
                  style={{ 
                    fontFamily: '"Baloo 2", cursive, sans-serif',
                    fontWeight: 600,
                    letterSpacing: '0.02em'
                  }}
                >
                  ABOUT US
                </h2>
              </motion.div>

              {/* Body copy: Secondary font with regular weight -> Poppins Regular */}
              <motion.p
                variants={textItemVariants}
                className="text-[#111111] text-sm sm:text-[15px] leading-[1.8]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
              >
                At Esplendor, we create homes designed for the way you want to live.
              </motion.p>

              {/* Paragraph 2 */}
              <motion.p
                variants={textItemVariants}
                className="text-[#111111]/85 text-sm sm:text-[15px] leading-[1.8]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
              >
                Each villa is shaped by thoughtful architecture and honest materials, with spaces that open to light, greenery, and quiet.
              </motion.p>

              {/* Paragraph 3 */}
              <motion.p
                variants={textItemVariants}
                className="text-[#111111]/85 text-sm sm:text-[15px] leading-[1.8]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
              >
                We work with architects and landscape designers so that every project feels crafted, calm, and connected to its setting in North Goa.
              </motion.p>

              {/* Paragraph 4 */}
              <motion.p
                variants={textItemVariants}
                className="text-[#111111]/85 text-sm sm:text-[15px] leading-[1.8]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
              >
                From the first vision to the day you receive your keys, our focus is a peaceful lifestyle and the pride that comes with an Esplendor home.
              </motion.p>
            </motion.div>
          </div>

          {/* Right Column: Full-height architectural image (Mobile: order-1, Desktop: order-2) */}
          <div className="order-1 lg:order-2 relative w-full h-[380px] sm:h-[480px] md:h-[540px] lg:h-full min-h-full overflow-hidden bg-[#F5F3EF]">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full relative"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85"
                alt="Light-filled private courtyard of an Esplendor estate connecting indoor living with lush tropical palms"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                width={1800}
                height={1350}
              />
            </motion.div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 3: What We Do Split (Mirrored, 50/50 Desktop, Stacks on Mobile)
          Neutral Surface (#F5F3EF) with subtle Gold (#F2DC92) & Green (#99B17B) accents
          Left: Full-height Pavilion Living Image
          Right: Light neutral background, Gold Heading (Baloo 2 SemiBold) + 2 Paragraphs (Poppins Regular) + Stats
          ========================================================================= */}
      <section
        id="what-we-do-split"
        aria-label="What We Do Architecture"
        className="relative bg-[#F5F3EF] border-t border-[#E8E4DC] overflow-hidden"
      >
        {/* Subtle Gold Accent Aura (#F2DC92) */}
        <div 
          className="absolute -right-20 top-1/4 w-[500px] h-[500px] bg-[#F2DC92]/12 blur-[140px] rounded-full pointer-events-none" 
          aria-hidden="true" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[720px] lg:min-h-screen items-stretch relative z-10">
          
          {/* Left Column: Full-height Pavilion Living Image (Mobile: order-1, Desktop: order-1) */}
          <div className="order-1 lg:order-1 relative w-full h-[380px] sm:h-[480px] md:h-[540px] lg:h-full min-h-full overflow-hidden bg-[#FAF8F5]">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full relative"
            >
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
                alt="Expansive double-height living and dining pavilion with bespoke timber millwork opening to a garden pool"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                width={1800}
                height={1350}
              />
            </motion.div>
          </div>

          {/* Right Column: Light Neutral Content Column (Mobile: order-2, Desktop: order-2) */}
          <div className="order-2 lg:order-2 px-6 sm:px-12 md:px-16 lg:px-20 xl:px-24 py-16 sm:py-20 lg:py-28 flex flex-col justify-center bg-[#F5F3EF]/90 backdrop-blur-[1px]">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="max-w-xl space-y-6 sm:space-y-7"
            >
              {/* Heading: Primary font (Baloo 2) with semi-bold weight (600) in Gold (#AE793B) */}
              <motion.div variants={textItemVariants} className="mb-2 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#4B7643]" aria-hidden="true" />
                <h2
                  className="text-2xl sm:text-3xl md:text-[34px] uppercase text-[#AE793B] leading-tight"
                  style={{ 
                    fontFamily: '"Baloo 2", cursive, sans-serif',
                    fontWeight: 600,
                    letterSpacing: '0.02em'
                  }}
                >
                  WHAT WE DO
                </h2>
              </motion.div>

              {/* Body copy: Secondary font with regular weight -> Poppins Regular */}
              <motion.p
                variants={textItemVariants}
                className="text-[#111111] text-sm sm:text-[15px] leading-[1.8]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
              >
                We believe that refined living is found in the details. Every Esplendor villa is designed around natural light, proportion, and materials chosen for quality and longevity.
              </motion.p>

              {/* Paragraph 2 */}
              <motion.p
                variants={textItemVariants}
                className="text-[#111111]/85 text-sm sm:text-[15px] leading-[1.8]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
              >
                Our team guides you before, during, and after handover, so the experience of owning your home stays as considered as the home itself.
              </motion.p>

              {/* Structured Hallmark Slots: Sub headings use Poppins SemiBold */}
              <motion.div 
                variants={textItemVariants} 
                className="pt-6 sm:pt-8 border-t border-[#E8E4DC] grid grid-cols-2 gap-6 sm:gap-8"
              >
                <div>
                  <span 
                    className="block text-2xl sm:text-3xl text-[#AE793B]"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                  >
                    3 – 4
                  </span>
                  <span 
                    className="text-xs uppercase tracking-[0.12em] text-[#555555] block mt-1"
                    style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                  >
                    [PLACEHOLDER: Capped Annual Commissions]
                  </span>
                </div>
                <div>
                  <span 
                    className="block text-2xl sm:text-3xl text-[#4B7643]"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                  >
                    100%
                  </span>
                  <span 
                    className="text-xs uppercase tracking-[0.12em] text-[#555555] block mt-1"
                    style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                  >
                    [PLACEHOLDER: Freehold Clear Title Diligence]
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 4: Meet the Team (Official Black Foundation #0D0D0D)
          Secondary/Accent Black (#0D0D0D) with Gold (#AE793B / #F2DC92) headings & subtle Green (#4B7643 / #99B17B) botanical accent
          ========================================================================= */}
      <section
        id="meet-the-team"
        aria-label="Meet The Team"
        className="relative bg-[#0D0D0D] text-[#FAF8F5] py-20 sm:py-28 lg:py-36 border-t border-[#AE793B]/25 overflow-hidden"
      >
        {/* Subtle Ambient Gold & Botanical Green Watermark Glows */}
        <div 
          className="absolute left-1/4 -top-20 w-[600px] h-[350px] bg-[#AE793B]/12 blur-[140px] rounded-full pointer-events-none" 
          aria-hidden="true"
        />
        <div 
          className="absolute right-1/4 bottom-10 w-[550px] h-[320px] bg-[#4B7643]/15 blur-[150px] rounded-full pointer-events-none" 
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          
          {/* Centered Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20 lg:mb-24">
            <motion.h2
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#F2DC92] uppercase text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-5 leading-tight drop-shadow-sm"
              style={{ 
                fontFamily: '"Baloo 2", cursive, sans-serif',
                fontWeight: 600,
                letterSpacing: '0.04em'
              }}
            >
              MEET THE TEAM.
            </motion.h2>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
              className="text-[#FAF8F5]/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
            >
              Every Esplendor home is shaped by people who care deeply about craft, nature, and the way you live.
            </motion.p>
          </div>

          {/* Team Cards Grid: 4 cols desktop, 2 cols tablet, 1 col mobile */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7 lg:gap-8"
          >
            {TEAM_MEMBERS.map((member) => (
              <motion.div
                key={member.id}
                variants={cardItemVariants}
                className="group flex flex-col items-start cursor-pointer"
              >
                {/* 3:4 Portrait Image Container with Rounded Corners & Grayscale-to-Color Transition */}
                <div className="w-full aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#1A1A1A] border border-[#AE793B]/25 relative shadow-xl shadow-black/60 group-hover:border-[#F2DC92]/50 transition-colors duration-300">
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    className="w-full h-full object-cover object-top filter grayscale md:group-hover:grayscale-0 md:group-hover:scale-[1.03] transition-all duration-300 ease-out"
                    loading="lazy"
                    width={600}
                    height={800}
                  />

                  {/* Gradient shadow overlay on photo base */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-transparent opacity-70 pointer-events-none" 
                    aria-hidden="true"
                  />
                </div>

                {/* Name: Primary Font Baloo 2 SemiBold (600) in Gold accent */}
                <h3
                  className="mt-4 sm:mt-5 text-sm sm:text-base uppercase text-[#F2DC92] group-hover:text-white transition-colors duration-200"
                  style={{ 
                    fontFamily: '"Baloo 2", cursive, sans-serif',
                    fontWeight: 600,
                    letterSpacing: '0.04em'
                  }}
                >
                  {member.name}
                </h3>

                {/* Role: Sub heading -> Secondary font Poppins SemiBold (600) in Green (#99B17B) */}
                <p
                  className="mt-1 text-xs sm:text-[13px] uppercase tracking-[0.06em] text-[#99B17B]"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                >
                  {member.role}
                </p>

                {/* Architectural Specialty: Body copy -> Secondary font Poppins Regular (400) */}
                {member.specialty && (
                  <span 
                    className="mt-2 text-[11px] text-[#FAF8F5]/70 tracking-wider"
                    style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
                  >
                    {member.specialty}
                  </span>
                )}
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

    </div>
  );
}
