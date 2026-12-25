import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export type ProjectStatus = 'FOR SALE' | 'COMING SOON' | 'SOLD OUT';

export interface ProjectCardData {
  id: string;
  name: string;
  slug: string;
  location: string;
  status: ProjectStatus;
  image: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
}

// Single source of truth for project cards data with clear [PLACEHOLDER] identifiers
// Note: Footer "Other Links" has "ORD · Assagao" while reference layout has "ORO · Siolim"
export const PROJECTS_LIST: ProjectCardData[] = [
  {
    id: 'project-palma',
    name: 'Palma',
    slug: 'palma',
    location: 'Assagao, Goa [PLACEHOLDER]',
    status: 'FOR SALE',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Palma luxury private villa in Assagao with Portuguese-Goan verandas and lush courtyard garden [PLACEHOLDER]',
    shortDescription: "Badem rests in the gentle fold of Assagao's hills, where mornings bloom with soft light and the whisper of palm trees. [PLACEHOLDER]",
    fullDescription: "Badem rests in the gentle fold of Assagao's hills, where mornings bloom with soft light and the whisper of palm trees. Conceived with deep Portuguese-Goan verandas, sheltered central courtyards, and natural limestone textures, Palma offers five private ensuite bedroom suites opening into private tropical gardens and a heated stone reflection pool. [PLACEHOLDER]"
  },
  {
    id: 'project-oro',
    name: 'ORO',
    slug: 'ord', // Mapped to footer's 'ord' slug for seamless routing consistency
    location: 'Siolim, Goa [PLACEHOLDER]',
    status: 'SOLD OUT',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'ORO illuminated night villa pavilion in Siolim with private pool terrace [PLACEHOLDER]',
    shortDescription: "A curated collection of luxury sanctuary villas in Siolim, set within one of North Goa's most established residential enclaves. [PLACEHOLDER]",
    fullDescription: "A curated collection of luxury sanctuary villas in Siolim, set within one of North Goa's most established residential enclaves. Rising across multi-tiered levels with custom teak millwork, expansive glass walls, and a private rooftop stargazing lounge, ORO balances quiet coastal intimacy with panoramic views across the Chapora River basin. [PLACEHOLDER]"
  },
  {
    id: 'project-house-of-floating-gardens',
    name: 'House Of Floating Gardens',
    slug: 'house-of-floating-gardens',
    location: 'Assagao, Goa [PLACEHOLDER]',
    status: 'COMING SOON',
    image: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'House Of Floating Gardens contemporary biophilic residence with cascading garden terraces [PLACEHOLDER]',
    shortDescription: "Badem, one of North Goa's most desirable residential locations, carries a charm that feels both timeless and evolving. [PLACEHOLDER]",
    fullDescription: "Badem, one of North Goa's most desirable residential locations, carries a charm that feels both timeless and evolving. Suspended on gentle terraced contours, House Of Floating Gardens integrates triple-cantilevered living pavilions, landscaped rooftop biophilic gardens, and quiet courtyards designed for privacy, light, and natural coastal breezes. [PLACEHOLDER]"
  }
];

interface ProjectsPageProps {
  onNavigateHome: () => void;
  onNavigateSection: (section: 'home' | 'projects' | 'about' | 'blog' | 'contact' | 'capital-investment') => void;
  onSelectProject?: (slug: string) => void;
}

export function ProjectsPage({ onNavigateHome: _onNavigateHome, onNavigateSection: _onNavigateSection, onSelectProject }: ProjectsPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleExpand = (slug: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [slug]: !prev[slug]
    }));
  };

  // SEO: Update page title, meta description, and ItemList JSON-LD structured data on mount
  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Projects | Esplendor Luxury Real Estate & Villas in Goa';

    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Discover Esplendor projects in North Goa: Palma, ORO, and House Of Floating Gardens. Design-led private villas shaped for peaceful luxury living.'
      );
    }

    // JSON-LD ItemList Schema
    const scriptId = 'projects-json-ld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      scriptEl.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Esplendor Luxury Residences & Villas in Goa',
        description: 'Curated collection of limited-edition luxury private estates and architectural villas in North Goa.',
        itemListElement: PROJECTS_LIST.map((proj, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'RealEstateListing',
            name: proj.name,
            description: proj.shortDescription,
            image: proj.image,
            address: {
              '@type': 'PostalAddress',
              addressLocality: proj.location.replace(' [PLACEHOLDER]', ''),
              addressRegion: 'Goa',
              addressCountry: 'IN'
            }
          }
        }))
      });
      document.head.appendChild(scriptEl);
    }

    return () => {
      document.title = originalTitle;
      if (metaDesc) metaDesc.setAttribute('content', originalDesc);
      const existingScript = document.getElementById(scriptId);
      if (existingScript) existingScript.remove();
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

  // Motion variants for cards grid stagger
  const gridContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.14,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.21, 0.47, 0.32, 0.98] as const,
      },
    },
  };

  // Helper function to return ribbon tokens and WCAG contrast-compliant colors
  const getRibbonConfig = (status: ProjectStatus) => {
    switch (status) {
      case 'FOR SALE':
        return {
          bg: 'bg-[#AE793B]', // Official Gold
          text: 'text-[#0D0D0D]', // Near-black text provides 5.25:1 contrast against #AE793B (passes WCAG AA)
          border: 'border-[#AE793B]'
        };
      case 'COMING SOON':
        return {
          bg: 'bg-[#F2DC92]', // Light Gold
          text: 'text-[#0D0D0D]', // Near-black text provides 14.5:1 contrast against #F2DC92 (passes WCAG AAA)
          border: 'border-[#F2DC92]'
        };
      case 'SOLD OUT':
      default:
        return {
          bg: 'bg-[#0D0D0D]', // Black token
          text: 'text-[#FAF8F5]', // Ivory text provides 18.8:1 contrast against #0D0D0D (passes WCAG AAA)
          border: 'border-[#0D0D0D]'
        };
    }
  };

  return (
    <div className="bg-[#FAF8F5] text-[#111111] min-h-screen selection:bg-[#AE793B] selection:text-white">
      
      {/* =========================================================================
          SECTION 1: Full-Bleed Hero (Reference: Screenshot 1)
          Full-viewport image, edge to edge, with title "Projects" at bottom-left in white.
          Generous left margin. Soft dark bottom gradient ensures >4.5:1 contrast.
          ========================================================================= */}
      <section
        ref={heroSectionRef}
        id="projects-hero"
        aria-label="Projects Hero"
        className="relative h-screen min-h-[640px] w-full overflow-hidden flex items-end select-none"
      >
        {/* Parallax Background Image Container with Villa-at-Dusk Placeholder */}
        <div
          ref={heroImageRef}
          className="absolute inset-0 -top-[10%] -bottom-[10%] w-full h-[120%] will-change-transform"
        >
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2560&q=85"
            alt="Esplendor architectural sanctuary villa at dusk with warm ambient illumination, teak verandas, and tranquil reflection waters [PLACEHOLDER: Hero Image]"
            className="w-full h-full object-cover object-center"
            loading="eager"
            width={2560}
            height={1440}
          />
        </div>

        {/* Soft Dark Bottom Gradient Overlay: Guarantees >4.5:1 WCAG contrast for white headline */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 z-10 pointer-events-none"
          aria-hidden="true"
        />

        {/* Title "Projects" positioned at bottom-left with generous margin */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-12 sm:pb-16 lg:pb-20">
          <motion.h1
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-[#F2DC92] text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.25rem] tracking-tight leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]"
            style={{
              fontFamily: '"Baloo 2", cursive, sans-serif',
              fontWeight: 600,
            }}
          >
            Projects
          </motion.h1>
        </div>
      </section>


      {/* =========================================================================
          SECTION 2: Project Cards Grid (Reference: Screenshot 2)
          Color Journey Top Zone: Ivory background with soft light green wash (#99B17B at ~10% opacity)
          Grid: 3 columns desktop, 2 columns tablet, 1 column mobile. Equal height cards with aligned tops.
          Diagonal corner ribbons, location pin, project name, clamped description, Show More toggle.
          ========================================================================= */}
      <section
        id="project-cards-section"
        aria-label="Featured Projects Portfolio"
        className="relative py-16 sm:py-24 lg:py-32 overflow-hidden border-t border-[#E8E4DC]"
        style={{
          backgroundColor: '#FAF8F5',
          backgroundImage: 'linear-gradient(180deg, rgba(153, 177, 123, 0.08) 0%, rgba(153, 177, 123, 0.03) 60%, rgba(250, 248, 245, 0.0) 100%)'
        }}
      >
        {/* Ambient Subtle Green Aura in Top Zone */}
        <div
          className="absolute -right-24 top-12 w-[550px] h-[550px] bg-[#99B17B]/12 blur-[150px] rounded-full pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
          
          {/* Project Cards List (Semantic UL for screen readers & SEO) */}
          <motion.ul
            variants={gridContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 lg:gap-10 items-stretch list-none p-0 m-0"
          >
            {PROJECTS_LIST.map((project) => {
              const ribbon = getRibbonConfig(project.status);
              const isExpanded = !!expandedCards[project.slug];

              return (
                <motion.li
                  key={project.id}
                  variants={cardVariants}
                  className="h-full flex flex-col"
                >
                  <article
                    className="group bg-[#FAF8F5] rounded-2xl sm:rounded-3xl border border-[#AE793B]/20 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] md:hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full overflow-hidden p-4 sm:p-5"
                  >
                    {/* Fixed 4:3 Image Container with Diagonal Status Ribbon */}
                    <div className="relative aspect-[4/3] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#E8E4DC] shrink-0">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover object-center md:group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                        loading="lazy"
                        width={800}
                        height={600}
                      />

                      {/* Diagonal Corner Ribbon: Top-Right of Image */}
                      <div
                        className="absolute top-0 right-0 w-28 h-28 overflow-hidden pointer-events-none z-10"
                        aria-label={`Status: ${project.status}`}
                      >
                        <div
                          className={`absolute top-5 -right-7 w-32 py-1 text-center font-bold text-[10px] sm:text-[11px] uppercase tracking-[0.14em] shadow-sm transform rotate-45 select-none ${ribbon.bg} ${ribbon.text}`}
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          {project.status}
                        </div>
                      </div>
                    </div>

                    {/* Card Content Column: Aligned Structure */}
                    <div className="flex flex-col flex-grow pt-4 sm:pt-5 px-1 sm:px-2">
                      
                      {/* Location line with Green Pin Icon */}
                      <div className="flex items-center gap-1.5 text-xs sm:text-[13px] text-[#111111] mb-2">
                        <MapPin
                          className="w-3.5 h-3.5 text-[#4B7643] shrink-0 stroke-[1.75]"
                          aria-hidden="true"
                        />
                        <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
                          {project.location}
                        </span>
                      </div>

                      {/* Project Name in Primary Font (Baloo 2 SemiBold 600) in Gold */}
                      <h3
                        className="text-2xl sm:text-[28px] text-[#AE793B] leading-snug mb-3"
                        style={{
                          fontFamily: '"Baloo 2", cursive, sans-serif',
                          fontWeight: 600,
                          letterSpacing: '0.01em',
                        }}
                      >
                        {project.name}
                      </h3>

                      {/* Description with Inline Expand Animation */}
                      <div className="flex-grow mb-4">
                        <AnimatePresence mode="wait" initial={false}>
                          {!isExpanded ? (
                            <motion.p
                              key="short-desc"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              id={`desc-${project.slug}`}
                              className="text-sm sm:text-[14.5px] text-[#111111]/80 leading-relaxed line-clamp-3"
                              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
                            >
                              {project.shortDescription}
                            </motion.p>
                          ) : (
                            <motion.p
                              key="full-desc"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              id={`desc-${project.slug}`}
                              className="text-sm sm:text-[14.5px] text-[#111111]/80 leading-relaxed"
                              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
                            >
                              {project.fullDescription}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Card Footer: Show More / Show Less Toggle Link with Gold Underline */}
                      <div className="pt-2 border-t border-[#AE793B]/10 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => toggleExpand(project.slug)}
                          aria-expanded={isExpanded}
                          aria-controls={`desc-${project.slug}`}
                          data-href={`/projects/${project.slug}`}
                          className="inline-flex items-center text-xs sm:text-sm font-medium text-[#111111] hover:text-[#AE793B] transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#AE793B]/50 rounded-sm"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          <span className="border-b border-[#AE793B] pb-0.5">
                            {isExpanded ? 'Show Less' : 'Show More'}
                          </span>
                        </button>

                        {/* Optional detail modal launcher if wired */}
                        {onSelectProject && (
                          <button
                            type="button"
                            onClick={() => onSelectProject(project.slug)}
                            className="text-[11px] sm:text-xs text-[#555555] hover:text-[#AE793B] transition-colors"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            Overview →
                          </button>
                        )}
                      </div>

                    </div>
                  </article>
                </motion.li>
              );
            })}
          </motion.ul>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: Text Block (Warm Zone Journey)
          Reference: Screenshot 3
          Color Journey: Ivory with warm wash of light gold (#F2DC92 ~18-22%)
          Transition: Smooth gradient bridge flowing seamlessly from the soft green top zone into this warm zone, and then into the footer
          Typography:
            - Heading: Baloo 2 ExtraBold, large at top-left
            - Measure: max 72-75 characters per line (~680px), generous leading
            - Copy: Staggered reveal on scroll (whileInView, once: true)
      ───────────────────────────────────────────────────────────── */}
      <section
        id="projects-philosophy"
        aria-labelledby="philosophy-heading"
        className="relative overflow-hidden pt-12 pb-24 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36 border-t border-[#E8E4DC]"
        style={{
          // Neutral surface #F5F3EF with subtle gold #F2DC92 accent wash (keeps gold as an accent)
          background: 'linear-gradient(180deg, rgba(242, 220, 146, 0.06) 0%, rgba(242, 220, 146, 0.12) 100%), #F5F3EF',
        }}
      >
        {/* Subtle decorative architectural grid lines in brand gold (aria-hidden) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035] bg-[radial-gradient(#AE793B_1px,transparent_1px)] [background-size:28px_28px]"
        />

        {/* Responsive Container matching Section 1 Hero and Section 2 Cards Grid */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
          {/* 
            Editorial Layout matching Reference Screenshot:
            Left: Prominent Statement Heading
            Right: Narrative Prose in comfortable reading measure
          */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">
            
            {/* Left Column: Heading (Col-span 5 on lg, 6 on xl) */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 xl:col-span-5 lg:sticky lg:top-28"
            >
              <h2
                id="philosophy-heading"
                className="text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] xl:text-[52px] text-[#0D0D0D] leading-[1.14] tracking-tight"
                style={{
                  fontFamily: '"Baloo 2", cursive, sans-serif',
                  fontWeight: 600,
                  letterSpacing: '0.005em',
                }}
              >
                Homes designed for a slower,{' '}
                <span className="text-[#AE793B]">
                  more spacious way of life.
                </span>
              </h2>

              {/* Subtle decorative architectural hallmark indicator */}
              <div className="hidden lg:flex items-center gap-3 mt-10">
                <span className="w-8 h-[2px] bg-[#4B7643]" aria-hidden="true" />
                <span 
                  className="text-xs uppercase tracking-[0.2em] text-[#4B7643]"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                >
                  Philosophy
                </span>
              </div>
            </motion.div>

            {/* Right Column: Paragraph Narrative (Col-span 7) */}
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: prefersReducedMotion ? 0 : 0.14,
                    delayChildren: prefersReducedMotion ? 0 : 0.1,
                  },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="lg:col-span-7 xl:col-span-7 space-y-6 sm:space-y-7 xl:space-y-8 text-[#111111]"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {/* Paragraph 1 */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="text-base sm:text-lg lg:text-[18px] xl:text-[19px] leading-[1.85] text-[#111111]/85 font-normal"
              >
                Goa has a way of making you slow down. Days feel unhurried, time is spent outdoors, and home becomes the place where you truly switch off. Esplendor villas are designed with this way of living in mind.
              </motion.p>

              {/* Paragraph 2 */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="text-base sm:text-lg lg:text-[18px] xl:text-[19px] leading-[1.85] text-[#111111]/85 font-normal"
              >
                Our luxury villas in North Goa are set in quiet, sought-after neighbourhoods, away from the busiest stretches yet close to beaches, cafes, and local favourites.
              </motion.p>

              {/* Paragraph 3 */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="text-base sm:text-lg lg:text-[18px] xl:text-[19px] leading-[1.85] text-[#111111]/85 font-normal"
              >
                Whether you are looking for a villa for sale in Goa as a family home or a private retreat for weekends and holidays, each residence is shaped around privacy, greenery, and generous space.
              </motion.p>

              {/* Paragraph 4 */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="text-base sm:text-lg lg:text-[18px] xl:text-[19px] leading-[1.85] text-[#111111]/85 font-normal"
              >
                Thoughtful architecture, honest materials, and calm outdoor living come together in every Esplendor home. Explore our projects and find the one that feels like yours.
              </motion.p>

              {/* Hallmark border line inside right column or bottom */}
              <div className="pt-6 sm:pt-8 border-t border-[#AE793B]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#555555]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#4B7643]" aria-hidden="true" />
                  <span className="uppercase tracking-[0.16em] font-semibold text-[#111111]">
                    Crafted Private Residences • North Goa
                  </span>
                </div>
                <span className="tracking-wide text-[#555555]">
                  Shaped by privacy, proportion & natural light
                </span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}
