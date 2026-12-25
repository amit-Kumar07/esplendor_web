import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Link2, Check } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';

import blogHeroTwilight from '../assets/images/blog_hero_twilight_1797619708829.jpg';
import blogCoastalMaterials from '../assets/images/blog_coastal_materials_1797619449689.jpg';
import blogQuietLuxury from '../assets/images/blog_quiet_luxury_1797619451734.jpg';
import blogBiophilicCourtyard from '../assets/images/blog_biophilic_courtyard_1797619451947.jpg';
import blogAssagaoLand from '../assets/images/blog_assagao_land_1797619452293.jpg';
import blogMonsoonVerandah from '../assets/images/blog_monsoon_verandah_1797619452766.jpg';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  excerpt: string;
  pullQuote: string;
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
}

// Reuses the 3 existing BLOG_POSTS from mockData.ts and expands them with long-form essays + 2 new essays
const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: BLOG_POSTS[0].id,
    slug: BLOG_POSTS[0].slug,
    title: BLOG_POSTS[0].title,
    category: 'Architecture & Materiality',
    date: BLOG_POSTS[0].date,
    readTime: BLOG_POSTS[0].readTime,
    author: 'Esplendor Editorial',
    image: blogCoastalMaterials,
    imageAlt: 'Hand-dressed laterite stone wall meeting lime-washed plaster and weathered teak louvers in afternoon sunlight',
    imageCaption: 'Fig. 1 — Porous laterite stone, lime plaster, and weathered Burma teak engineered to weather coastal monsoons gracefully.',
    excerpt: BLOG_POSTS[0].excerpt,
    pullQuote: 'A house on the Konkan coast should never fight the monsoon; it should breathe, shed, and grow richer with every passing season.',
    sections: [
      {
        paragraphs: [
          BLOG_POSTS[0].content[0],
          BLOG_POSTS[0].content[1],
        ],
      },
      {
        heading: 'Overhangs, Drainage, and Thermal Rest',
        paragraphs: [
          BLOG_POSTS[0].content[2],
          'Beneath the surface, brass linear drains sit flush with honed Kota stone thresholds so wind-driven rain leaves verandahs dry within minutes. Every exterior junction is designed as a sacrificial, maintainable detail—allowing natural timber and stone to patina without trapping dampness inside structural masonry.',
          'Rather than sealing buildings behind synthetic paints that peel every third June, we specify mineral lime washes and unsealed natural stones whose microscopic pores regulate indoor humidity effortlessly throughout the year.',
        ],
      },
    ],
  },
  {
    id: BLOG_POSTS[1].id,
    slug: BLOG_POSTS[1].slug,
    title: BLOG_POSTS[1].title,
    category: 'Design Philosophy',
    date: BLOG_POSTS[1].date,
    readTime: BLOG_POSTS[1].readTime,
    author: 'Esplendor Editorial',
    image: blogQuietLuxury,
    imageAlt: 'Minimalist luxury villa living pavilion in North Goa with solid teak pivot door and raw linen seating',
    imageCaption: 'Fig. 2 — Fluted limestone, raw ivory linen, and a monumental teak pivot door frame quiet transitions between rooms.',
    excerpt: BLOG_POSTS[1].excerpt,
    pullQuote: 'True residential luxury is heard in the silence of a room and felt in the weight of a single timber door.',
    sections: [
      {
        paragraphs: [
          BLOG_POSTS[1].content[0],
          BLOG_POSTS[1].content[1],
        ],
      },
      {
        heading: 'Proportion Over Ornament',
        paragraphs: [
          'When ceilings rise generously and morning light washes evenly across matte plaster walls, rooms stop competing for attention. The eye rests naturally on the view beyond—a canopy of swaying palms, a stone bench warming slowly in the sun, or water rippling gently across a basalt trough.',
          'Every material decision is filtered through one simple question: will this surface feel more welcoming ten years from now? Honed travertine, lime mortar, hand-loomed textiles, and solid brass hardware all answer yes.',
        ],
      },
    ],
  },
  {
    id: BLOG_POSTS[2].id,
    slug: BLOG_POSTS[2].slug,
    title: BLOG_POSTS[2].title,
    category: 'Sustainable Living',
    date: BLOG_POSTS[2].date,
    readTime: BLOG_POSTS[2].readTime,
    author: 'Esplendor Editorial',
    image: blogBiophilicCourtyard,
    imageAlt: 'Open-to-sky central courtyard in a contemporary Goa home with a mature frangipani tree and dark basalt water basin',
    imageCaption: 'Fig. 3 — An open-to-sky courtyard draws warm air upward while filtering zenith sunlight across lime-washed colonnades.',
    excerpt: BLOG_POSTS[2].excerpt,
    pullQuote: 'When a residence is arranged around living trees and moving air, the garden ceases to be scenery and becomes the heart of the home.',
    sections: [
      {
        paragraphs: [
          BLOG_POSTS[2].content[0],
          BLOG_POSTS[2].content[1],
        ],
      },
      {
        heading: 'Designing Micro-Climates',
        paragraphs: [
          'Water bodies placed along the path of prevailing sea breezes act as quiet evaporative coolers. Paired with deep shaded verandahs and indigenous species—frangipani, heliconia, native ferns, and mature mango trees—outdoor courts stay noticeably cooler than exposed concrete terraces.',
          'Rainwater harvesting pits and permeable river-pebble beds recharge the local water table every monsoon, keeping the landscape lush and resilient through dry coastal summers with minimal intervention.',
        ],
      },
    ],
  },
  {
    id: 'assagao-sense-of-place',
    slug: 'living-with-the-land-in-assagao',
    title: 'Living With the Land: Why North Goa Villages Endure',
    category: 'Land & Place',
    date: 'May 12, 2026',
    readTime: '5 min read',
    author: 'Esplendor Editorial',
    image: blogAssagaoLand,
    imageAlt: 'Elevated golden hour view of Assagao village in North Goa with terracotta roofs nestled under coconut palms and green hills',
    imageCaption: 'Fig. 4 — Terracotta roofs sitting lightly beneath mature tree canopies define the low-rise rhythm of Assagao.',
    excerpt: 'Why village scale, tree-lined lanes, and low-density planning continue to draw discerning homeowners toward Assagao and Siolim.',
    pullQuote: 'The rarest amenity in contemporary real estate is not square footage—it is unhurried stillness beneath a living canopy.',
    sections: [
      {
        paragraphs: [
          'Across North Goa, the villages that feel most grounded share a quiet discipline. Homes step down rather than tower over the ridge; compound walls sit at a neighborly height; coconut groves and century-old banyans frame every lane.',
          'As coastal towns grow louder and denser, buyers are increasingly drawn to enclaves like Assagao, Parra, and Siolim—places where morning birdcalls still outnumber traffic and everyday routines unfold at a human pace.',
        ],
      },
      {
        heading: 'Preserving Context While Building New',
        paragraphs: [
          'Respecting the land starts long before drawings are finalized. Mapping existing contours, rainwater paths, and mature tree root zones allows architecture to nestle into a plot rather than erase it.',
          'For homeowners and long-term stewards alike, scarcity paired with contextual architecture protects both the lived experience of the neighborhood and the enduring character of the property.',
        ],
      },
    ],
  },
  {
    id: 'monsoon-balcao-rituals',
    slug: 'the-goan-balcao-and-monsoon-architecture',
    title: 'The Return of the Verandah: Designing for the Goan Monsoon',
    category: 'Architecture & Materiality',
    date: 'April 04, 2026',
    readTime: '4 min read',
    author: 'Esplendor Editorial',
    image: blogMonsoonVerandah,
    imageAlt: 'Sheltered Goan villa verandah with cane lounge chair and warm glowing lanterns overlooking a lush rainy garden',
    imageCaption: 'Fig. 5 — A deep sheltered balcao turns heavy monsoon downpours into a meditative daily ritual.',
    excerpt: 'Reinterpreting the traditional balcao so outdoor rooms remain inviting through bright coastal summers and four months of rain.',
    pullQuote: 'Between June and September, a well-proportioned verandah becomes the finest room in the house.',
    sections: [
      {
        paragraphs: [
          'For centuries, the Goan balcao served as both social threshold and climatic buffer—an intermediary room neither fully inside nor fully exposed to the sky. Contemporary glass boxes often forget this wisdom, trading livable shade for glare and heat gain.',
          'By reintroducing generous cantilevered eaves and deep seated thresholds, a modern villa recaptures the sensory pleasure of watching rain sweep across green gardens without shutting a single window.',
        ],
      },
      {
        heading: 'Warm Light Against Wet Stone',
        paragraphs: [
          'Dark honed stone underfoot catches reflections of soft brass lanterns while cane and teak furniture breathes cleanly in humid air. Even in the quietest weeks of August, the verandah invites slow coffee, long reading sessions, and unhurried conversation.',
        ],
      },
    ],
  },
];

const CATEGORIES = [
  'All',
  'Architecture & Materiality',
  'Design Philosophy',
  'Sustainable Living',
  'Land & Place',
] as const;

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  width?: number;
  height?: number;
}

function ResilientImage({ src, alt, className = '', loading = 'lazy', width, height }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center bg-[#F5F3EF] text-[#0D0D0D]/45 text-xs uppercase tracking-[0.2em] ${className}`}
        style={{ fontFamily: 'Poppins, sans-serif' }}
        role="img"
        aria-label={alt}
      >
        Esplendor Journal
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

interface BlogPageProps {
  initialSlug?: string | null;
  onNavigateArticle?: (slug: string | null) => void;
  onNavigateSection: (section: 'home' | 'projects' | 'about' | 'blog' | 'contact' | 'capital-investment') => void;
}

export function BlogPage({ initialSlug = null, onNavigateArticle, onNavigateSection }: BlogPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSlug, setActiveSlug] = useState<string | null>(initialSlug);
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync active article with URL slug changes
  useEffect(() => {
    setActiveSlug(initialSlug);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [initialSlug]);

  const activeArticle = useMemo(
    () => JOURNAL_ARTICLES.find((article) => article.slug === activeSlug) || null,
    [activeSlug]
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  const leadArticle = filteredArticles[0] || null;
  const secondaryArticles = filteredArticles.slice(1);

  const nextArticle = useMemo(() => {
    if (!activeArticle) return null;
    const idx = JOURNAL_ARTICLES.findIndex((a) => a.slug === activeArticle.slug);
    return JOURNAL_ARTICLES[(idx + 1) % JOURNAL_ARTICLES.length];
  }, [activeArticle]);

  // Reading progress bar for long-form article view
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  // SEO & Schema.org structured data
  useEffect(() => {
    const originalTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc?.getAttribute('content') || '';

    if (activeArticle) {
      document.title = `${activeArticle.title} | Esplendor Blog`;
      if (metaDesc) metaDesc.setAttribute('content', activeArticle.excerpt);
    } else {
      document.title = 'Blog | Esplendor Luxury Real Estate & Architecture in Goa';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Essays and notes from Esplendor on coastal architecture, honest materiality, biophilic living, and life in North Goa.'
        );
      }
    }

    const scriptId = 'blog-json-ld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const scriptEl = document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.type = 'application/ld+json';
    scriptEl.text = JSON.stringify(
      activeArticle
        ? {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: activeArticle.title,
            description: activeArticle.excerpt,
            datePublished: activeArticle.date,
            author: { '@type': 'Organization', name: activeArticle.author },
            publisher: { '@type': 'Organization', name: 'Esplendor' },
            mainEntityOfPage: `${window.location.origin}/blog/${activeArticle.slug}`,
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'Esplendor Blog',
            description: 'Architectural notes and essays on quiet coastal living in North Goa.',
            url: `${window.location.origin}/blog`,
            blogPost: JOURNAL_ARTICLES.map((post) => ({
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.excerpt,
              datePublished: post.date,
              url: `${window.location.origin}/blog/${post.slug}`,
            })),
          }
    );
    document.head.appendChild(scriptEl);

    return () => {
      document.title = originalTitle;
      if (metaDesc) metaDesc.setAttribute('content', originalDesc);
      const cleanupEl = document.getElementById(scriptId);
      if (cleanupEl) cleanupEl.remove();
    };
  }, [activeArticle]);

  // Hero GSAP Parallax scrub (transform only, disabled when reduced motion preferred)
  useEffect(() => {
    if (prefersReducedMotion || activeArticle) return;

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
  }, [prefersReducedMotion, activeArticle]);

  const handleOpenArticle = (slug: string) => {
    setCopiedLink(false);
    setActiveSlug(slug);
    if (onNavigateArticle) {
      onNavigateArticle(slug);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToIndex = () => {
    setCopiedLink(false);
    setActiveSlug(null);
    if (onNavigateArticle) {
      onNavigateArticle(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyShareLink = async () => {
    if (!activeArticle) return;
    const shareUrl = `${window.location.origin}/blog/${activeArticle.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(false);
    }
  };

  // =========================================================================
  // VIEW A: Long-Form Editorial Reading View (/blog/:slug)
  // =========================================================================
  if (activeArticle) {
    return (
      <article className="bg-[#FAF8F5] text-[#0D0D0D] min-h-screen selection:bg-[#AE793B] selection:text-white">
        {/* Reading Depth Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#AE793B] origin-left z-50 pointer-events-none"
          aria-hidden="true"
        />

        {/* Editorial Cover Banner (ensures crisp visibility for white navbar icon & gold logo) */}
        <header className="relative h-[62vh] min-h-[460px] max-h-[680px] w-full overflow-hidden flex items-end bg-[#0D0D0D]">
          <ResilientImage
            src={activeArticle.image}
            alt={activeArticle.imageAlt}
            loading="eager"
            width={1200}
            height={900}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/45 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-4xl mx-auto px-6 sm:px-10 pb-10 sm:pb-14">
            <div
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-white/80 mb-3"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <span className="font-semibold text-[#99B17B]">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeArticle.readTime}</span>
            </div>

            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-4xl md:text-5xl text-[#F2DC92] leading-[1.14] tracking-tight mb-4 text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              {activeArticle.title}
            </motion.h1>

            <p
              className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {activeArticle.excerpt}
            </p>
          </div>
        </header>

        {/* Quiet Utility Bar + Figure Caption */}
        <div className="max-w-4xl mx-auto px-6 sm:px-10 pt-6 pb-10 sm:pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#AE793B]/20">
            <button
              type="button"
              onClick={handleBackToIndex}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0D0D0D]/80 hover:text-[#AE793B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE793B] focus-visible:ring-offset-2 rounded-sm"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <ArrowLeft className="w-4 h-4 text-[#4B7643] stroke-[1.6]" aria-hidden="true" />
              <span>Back to Blog</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0D0D0D]/75 hover:text-[#AE793B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE793B] focus-visible:ring-offset-2 rounded-sm"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-[#4B7643] stroke-[1.8]" aria-hidden="true" />
                  <span className="text-[#4B7643]">Link copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-4 h-4 text-[#4B7643] stroke-[1.6]" aria-hidden="true" />
                  <span>Copy link</span>
                </>
              )}
            </button>
          </div>

          <p
            className="text-xs sm:text-[13px] text-[#0D0D0D]/60 italic mt-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            {activeArticle.imageCaption}
          </p>
        </div>

        {/* Optimal Reading Column (65–75ch) */}
        <div
          className="max-w-[68ch] mx-auto px-6 sm:px-10 pb-20 space-y-8 text-[15.5px] sm:text-base text-[#0D0D0D]/82 leading-[1.85]"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          {activeArticle.sections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-6">
              {section.heading && (
                <h2
                  className="text-2xl sm:text-3xl text-[#AE793B] tracking-tight leading-snug pt-4"
                  style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                >
                  {section.heading}
                </h2>
              )}

              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={
                    sIdx === 0 && pIdx === 0
                      ? 'first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#AE793B]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}

              {/* Insert centered hairline pull quote after first section */}
              {sIdx === 0 && (
                <blockquote className="my-10 py-8 border-y border-[#AE793B]/25 text-center">
                  <p
                    className="text-xl sm:text-2xl text-[#0D0D0D] leading-snug tracking-tight max-w-xl mx-auto text-balance"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                  >
                    “{activeArticle.pullQuote}”
                  </p>
                </blockquote>
              )}
            </div>
          ))}

          {/* Byline & Divider */}
          <div className="pt-8 border-t border-[#AE793B]/20 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#0D0D0D]/60">
            <span>Written by {activeArticle.author}</span>
            <span>Published {activeArticle.date}</span>
          </div>
        </div>

        {/* Next Essay Band */}
        {nextArticle && (
          <section
            aria-label="Next Essay"
            className="border-t border-[#E8E4DC] bg-[#F5F3EF] py-16 sm:py-20"
          >
            <div className="max-w-4xl mx-auto px-6 sm:px-10">
              <div
                className="text-xs font-semibold text-[#4B7643] mb-3"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Continue reading
              </div>
              <button
                type="button"
                onClick={() => handleOpenArticle(nextArticle.slug)}
                className="group w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE793B] focus-visible:ring-offset-4 rounded-xl"
              >
                <div className="space-y-2 max-w-xl">
                  <div
                    className="text-xs text-[#0D0D0D]/60"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    {nextArticle.category} · {nextArticle.readTime}
                  </div>
                  <h3
                    className="text-2xl sm:text-3xl text-[#AE793B] group-hover:text-[#0D0D0D] transition-colors leading-snug"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                  >
                    {nextArticle.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D0D0D] group-hover:text-[#AE793B] transition-colors whitespace-nowrap shrink-0">
                  <span>Read Essay</span>
                  <ArrowRight className="w-4 h-4 text-[#4B7643] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </button>
            </div>
          </section>
        )}
      </article>
    );
  }

  // =========================================================================
  // VIEW B: Editorial Blog Index (/blog)
  // =========================================================================
  return (
    <div className="bg-[#FAF8F5] text-[#0D0D0D] min-h-screen selection:bg-[#AE793B] selection:text-white">
      {/* SECTION 1: Full-Bleed Inner-Page Hero (Consistent with Projects, About & Contact) */}
      <section
        ref={heroSectionRef}
        id="blog-hero"
        aria-label="Blog Hero"
        className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-end select-none bg-[#0D0D0D]"
      >
        <div
          ref={heroImageRef}
          className="absolute inset-0 -top-[10%] -bottom-[10%] w-full h-[120%] will-change-transform"
        >
          <ResilientImage
            src={blogHeroTwilight}
            alt="Luxury contemporary villa with a warmly lit teak reading lounge, dark basalt walls, and reflecting pool under a deep blue-hour twilight sky in North Goa"
            loading="eager"
            width={1408}
            height={768}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Measured Gradient Scrim ensuring high contrast for bottom-left headline and top-right gold logo */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30 z-10 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-12 sm:pb-16 lg:pb-20">
          <motion.h1
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-[#F2DC92] text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] mb-3"
            style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
          >
            Blog
          </motion.h1>
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-white/88 max-w-xl leading-relaxed"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Essays on coastal architecture, honest materials, and the quiet rhythm of life in North Goa.
          </motion.p>
        </div>
      </section>

      {/* SECTION 2: Category Filter & 3-Tier Editorial Publication */}
      <section
        id="blog-articles"
        aria-label="Journal Articles"
        className="relative py-16 sm:py-24 lg:py-28 bg-[#FAF8F5]"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(153, 177, 123, 0.08) 0%, #FAF8F5 24%, #FAF8F5 78%, #F5F3EF 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="flex items-center gap-6 sm:gap-8 overflow-x-auto pb-4 mb-12 sm:mb-16 border-b border-[#AE793B]/20"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative pb-4 -mb-[17px] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE793B] focus-visible:ring-offset-2 rounded-sm ${
                    isActive
                      ? 'text-[#0D0D0D]'
                      : 'text-[#0D0D0D]/55 hover:text-[#0D0D0D]'
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId="active-blog-tab"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#AE793B]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Tier 1: Lead Featured Story */}
              {leadArticle && (
                <article
                  onClick={() => handleOpenArticle(leadArticle.slug)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenArticle(leadArticle.slug);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Read featured article: ${leadArticle.title}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 sm:pb-18 mb-14 sm:mb-18 border-b border-[#AE793B]/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE793B] focus-visible:ring-offset-4 rounded-2xl"
                >
                  <div className="lg:col-span-7 overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-[16/10] bg-[#F5F3EF]">
                    <ResilientImage
                      src={leadArticle.image}
                      alt={leadArticle.imageAlt}
                      loading="eager"
                      width={1200}
                      height={900}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <div
                      className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#0D0D0D]/60 mb-4"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      <span className="font-semibold text-[#4B7643]">{leadArticle.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{leadArticle.readTime}</span>
                    </div>

                    <h2
                      className="text-2xl sm:text-3xl lg:text-[2.25rem] text-[#AE793B] group-hover:text-[#0D0D0D] transition-colors duration-200 leading-[1.16] tracking-tight mb-4 text-balance"
                      style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                    >
                      {leadArticle.title}
                    </h2>

                    <p
                      className="text-sm sm:text-[15px] text-[#0D0D0D]/75 leading-relaxed mb-7 max-w-md"
                      style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
                    >
                      {leadArticle.excerpt}
                    </p>

                    <span
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D0D0D] group-hover:text-[#AE793B] transition-colors w-fit border-b border-[#AE793B] pb-1"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      <span>Read Essay</span>
                      <ArrowRight className="w-4 h-4 text-[#4B7643] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              )}

              {/* Tier 2: Secondary Essays Grid */}
              {secondaryArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14 sm:gap-y-16 mb-20">
                  {secondaryArticles.map((article) => (
                    <article
                      key={article.id}
                      onClick={() => handleOpenArticle(article.slug)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenArticle(article.slug);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Read article: ${article.title}`}
                      className="group flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE793B] focus-visible:ring-offset-4 rounded-2xl"
                    >
                      <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#F5F3EF] mb-6">
                        <ResilientImage
                          src={article.image}
                          alt={article.imageAlt}
                          loading="lazy"
                          width={1200}
                          height={900}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div
                        className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#0D0D0D]/60 mb-3"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        <span className="font-semibold text-[#4B7643]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.readTime}</span>
                      </div>

                      <h3
                        className="text-xl sm:text-2xl text-[#AE793B] group-hover:text-[#0D0D0D] transition-colors duration-200 leading-snug tracking-tight mb-3 text-balance"
                        style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                      >
                        {article.title}
                      </h3>

                      <p
                        className="text-sm text-[#0D0D0D]/75 leading-relaxed line-clamp-2 mb-5 max-w-lg"
                        style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
                      >
                        {article.excerpt}
                      </p>

                      <span
                        className="mt-auto inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D0D0D] group-hover:text-[#AE793B] transition-colors w-fit"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        <span>Read Essay</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#4B7643] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </article>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Tier 3: Quiet Editorial Archive Index */}
          <div className="pt-14 border-t border-[#E8E4DC]">
            <h2
              className="text-2xl sm:text-3xl text-[#AE793B] tracking-tight mb-8"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              All Essays
            </h2>

            <div className="border-t border-[#E8E4DC]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {JOURNAL_ARTICLES.map((article, idx) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => handleOpenArticle(article.slug)}
                  className="group w-full py-5 sm:py-6 border-b border-[#E8E4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-8 text-left cursor-pointer transition-colors hover:bg-[#F2DC92]/12 px-2 -mx-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE793B]"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="text-xs font-semibold text-[#4B7643] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-base sm:text-lg font-medium text-[#0D0D0D] group-hover:text-[#AE793B] transition-colors truncate">
                      {article.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-[#0D0D0D]/60 pl-8 sm:pl-0 shrink-0 whitespace-nowrap">
                    <span className="hidden md:inline">{article.category}</span>
                    <span className="tabular-nums">{article.readTime}</span>
                    <ArrowRight className="w-4 h-4 text-[#4B7643] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Closing CTA Band */}
          <div className="mt-20 sm:mt-24 pt-12 border-t border-[#E8E4DC] flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl text-[#AE793B] tracking-tight leading-snug mb-3 text-balance"
                style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
              >
                See these ideas built into stone and light.
              </h2>
              <p
                className="text-sm sm:text-base text-[#0D0D0D]/75 leading-relaxed"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
              >
                Explore our residences across North Goa or speak directly with our team to arrange a private viewing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <button
                type="button"
                onClick={() => onNavigateSection('projects')}
                className="px-7 py-3.5 rounded-full bg-[#AE793B] hover:bg-[#F2DC92] text-[#0D0D0D] text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE793B] focus-visible:ring-offset-2"
              >
                Explore Projects
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="px-7 py-3.5 rounded-full border border-[#AE793B]/70 hover:bg-[#FAF8F5] text-[#0D0D0D] text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE793B] focus-visible:ring-offset-2"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
