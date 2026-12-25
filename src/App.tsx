import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { FullscreenMenu } from './components/FullscreenMenu';
import { HeroSection } from './components/HeroSection';
import { EditorialIntro } from './components/EditorialIntro';
import { PhilosophySection } from './components/PhilosophySection';
import { ModernArchitectureSection } from './components/ModernArchitectureSection';
import { ProjectsGrid } from './components/ProjectsGrid';
import { FaqSection } from './components/FaqSection';
import { SocialMediaSection } from './components/SocialMediaSection';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { BlogSection } from './components/BlogSection';
import { AboutSection } from './components/AboutSection';
import { CapitalInvestmentSection } from './components/CapitalInvestmentSection';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { Project } from './types';
import { PROJECTS } from './data/mockData';
import { Preloader } from './components/Preloader';
import { PreloaderIsolationView } from './components/PreloaderIsolationView';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // Preloader Isolation Review mode (accessible if explicitly requested via ?preview=preloader or #preloader)
  const [isIsolationMode, setIsIsolationMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('preview') === 'preloader' || window.location.hash === '#preloader';
    }
    return false;
  });

  // Site load preloader: displays once per session, never replays on route changes
  const [showSessionPreloader, setShowSessionPreloader] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('esplendor_preloader_seen');
    }
    return true;
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'home' | 'projects' | 'about' | 'blog' | 'contact' | 'capital-investment'>(() => {
    if (location.pathname === '/about') return 'about';
    if (location.pathname === '/projects') return 'projects';
    if (location.pathname === '/contact') return 'contact';
    if (location.pathname === '/blog' || location.pathname.startsWith('/blog/')) return 'blog';
    return 'home';
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const mainContentRef = useRef<HTMLElement>(null);
  const scrollingContainerRef = useRef<HTMLDivElement>(null);

  // Sync activeSection with route
  useEffect(() => {
    if (location.pathname === '/about') {
      setActiveSection('about');
    } else if (location.pathname === '/projects') {
      setActiveSection('projects');
    } else if (location.pathname === '/contact') {
      setActiveSection('contact');
    } else if (location.pathname === '/blog' || location.pathname.startsWith('/blog/')) {
      setActiveSection('blog');
    } else if (location.pathname === '/') {
      setActiveSection('home');
    }
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // GSAP ScrollTrigger: High-performance section reveals for homepage
  useEffect(() => {
    if (location.pathname !== '/') return;

    // Respect user's preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    const ctx = gsap.context(() => {
      const sectionElements = gsap.utils.toArray<HTMLElement>('.gsap-reveal-section');

      // Optimized Section Entrance Animations
      sectionElements.forEach((section) => {
        if (!prefersReducedMotion) {
          gsap.fromTo(
            section,
            {
              opacity: 0,
              y: 28,
              willChange: 'opacity, transform',
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: 'power2.out',
              clearProps: 'transform,willChange',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                end: 'bottom 15%',
                toggleActions: 'play none none none',
                fastScrollEnd: true,
                once: true,
              },
            }
          );
        }

        // Synchronize section position with background color transition
        const targetColor = section.getAttribute('data-bg-color');
        if (targetColor && scrollingContainerRef.current) {
          ScrollTrigger.create({
            trigger: section,
            start: 'top 70%',
            end: 'bottom 30%',
            fastScrollEnd: true,
            onEnter: () => {
              if (scrollingContainerRef.current) {
                gsap.to(scrollingContainerRef.current, {
                  backgroundColor: targetColor,
                  duration: 0.75,
                  ease: 'power1.out',
                  overwrite: 'auto',
                });
              }
            },
            onEnterBack: () => {
              if (scrollingContainerRef.current) {
                gsap.to(scrollingContainerRef.current, {
                  backgroundColor: targetColor,
                  duration: 0.75,
                  ease: 'power1.out',
                  overwrite: 'auto',
                });
              }
            },
          });
        }
      });

      const refreshTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);

      return () => clearTimeout(refreshTimeout);
    }, mainContentRef);

    return () => ctx.revert();
  }, [location.pathname]);

  // Smooth scroll to top
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Section navigation supporting both routing (/about) and on-page anchors
  const handleNavigate = (section: 'home' | 'projects' | 'about' | 'blog' | 'contact' | 'capital-investment') => {
    setActiveSection(section);
    setIsMenuOpen(false);

    // Route to /about
    if (section === 'about') {
      if (location.pathname !== '/about') {
        navigate('/about');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // Route to /projects
    if (section === 'projects') {
      if (location.pathname !== '/projects') {
        navigate('/projects');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // Route to /contact
    if (section === 'contact') {
      if (location.pathname !== '/contact') {
        navigate('/contact');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // Route to /blog
    if (section === 'blog') {
      if (location.pathname !== '/blog') {
        navigate('/blog');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // Navigate to homepage or home anchor
    if (location.pathname !== '/') {
      navigate('/');
      if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setTimeout(() => {
          const targetId = section === 'capital-investment' 
            ? 'capital-investment-section' 
            : `${section}-section`;
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 120);
      }
      return;
    }

    // Already on homepage
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const targetId = section === 'capital-investment' 
        ? 'capital-investment-section' 
        : `${section}-section`;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleSelectProjectBySlug = (slug: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const project = PROJECTS.find((p) => p.slug === slug);
        if (project) setSelectedProject(project);
      }, 100);
    } else {
      const project = PROJECTS.find((p) => p.slug === slug);
      if (project) {
        setSelectedProject(project);
      }
    }
  };

  const handleEnquireFromProject = (_project: Project) => {
    const footerEl = document.getElementById('main-footer');
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isAboutRoute = location.pathname === '/about';
  const isProjectsRoute = location.pathname === '/projects';
  const isContactRoute = location.pathname === '/contact';
  const isBlogRoute = location.pathname === '/blog' || location.pathname.startsWith('/blog/');
  const blogSlug = location.pathname.startsWith('/blog/')
    ? location.pathname.slice('/blog/'.length).replace(/\/$/, '') || null
    : null;

  return (
    <div 
      className="min-h-screen text-charcoal-base relative selection:bg-brand-gold selection:text-white bg-[#FAF8F5]"
    >
      {/* Top Navbar (Reused exactly as in current code) */}
      <Navbar
        onOpenMenu={() => setIsMenuOpen(true)}
        onNavigate={handleNavigate}
        activeSection={activeSection}
        isOverDarkHero={true}
      />

      {/* Fullscreen Navigation Menu (Reused exactly as in current code) */}
      <FullscreenMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Route Views with Short Subtle Fade Transition */}
      <AnimatePresence mode="wait">
        {isAboutRoute ? (
          <motion.div
            key="about-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <AboutPage
              onNavigateHome={() => handleNavigate('home')}
              onNavigateSection={handleNavigate}
            />
          </motion.div>
        ) : isProjectsRoute ? (
          <motion.div
            key="projects-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <ProjectsPage
              onNavigateHome={() => handleNavigate('home')}
              onNavigateSection={handleNavigate}
              onSelectProject={handleSelectProjectBySlug}
            />
          </motion.div>
        ) : isContactRoute ? (
          <motion.div
            key="contact-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <ContactPage
              onNavigateHome={() => handleNavigate('home')}
              onNavigateSection={handleNavigate}
            />
          </motion.div>
        ) : isBlogRoute ? (
          <motion.div
            key="blog-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <BlogPage
              initialSlug={blogSlug}
              onNavigateArticle={(slug) => navigate(slug ? `/blog/${slug}` : '/blog')}
              onNavigateSection={handleNavigate}
            />
          </motion.div>
        ) : (
          <motion.main 
            key="home-page"
            ref={mainContentRef} 
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {/* 1. Hero Section: Fixed/Sticky at top while scrolling */}
            <div className="sticky top-0 h-screen w-full z-0 overflow-hidden">
              <HeroSection
                onExploreClick={() => {
                  const el = document.getElementById('editorial-intro');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                onEnquireClick={() => {
                  const el = document.getElementById('main-footer');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            </div>

            {/* 2. Editorial Section: Pinned Curtain Layer over Hero (z-10), then covered by Philosophy Section (z-20) */}
            <div 
              id="editorial-intro-wrapper" 
              className="sticky top-0 h-screen w-full z-10 shadow-[0_-30px_70px_rgba(0,0,0,0.35)] bg-[#FAF8F5] flex items-center justify-center overflow-hidden gsap-reveal-section" 
              data-bg-color="#FAF8F5"
            >
              <EditorialIntro />
            </div>

            {/* 3. Scrolling Sections (Philosophy Section onwards): Pinned Curtain Layer over Editorial Intro with luxury shadow */}
            <div
              ref={scrollingContainerRef}
              className="relative z-20 shadow-[0_-35px_80px_rgba(0,0,0,0.35)] will-change-[background-color]"
              style={{ backgroundColor: '#FAF8F5' }}
            >
              {/* 3. Philosophy Section: Clean Ivory Base */}
              <div 
                id="philosophy-section-wrapper" 
                className="gsap-reveal-section relative" 
                data-bg-color="#FAF8F5"
              >
                <PhilosophySection />
              </div>

              {/* 4. Modern Architecture In Goa: Clean Ivory Base */}
              <div className="gsap-reveal-section" data-bg-color="#FAF8F5">
                <ModernArchitectureSection
                  onExploreProjects={() => {
                    const el = document.getElementById('projects-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              </div>

              {/* 6. Featured Estates Portfolio: Clean Ivory Base */}
              <div className="gsap-reveal-section" data-bg-color="#FAF8F5">
                <ProjectsGrid
                  onSelectProject={(project) => setSelectedProject(project)}
                />
              </div>

              {/* 7. Capital Investment: Private Syndicates & Advisory */}
              <div className="gsap-reveal-section" data-bg-color="#FAF8F5">
                <CapitalInvestmentSection
                  onEnquireCapital={() => {
                    const el = document.getElementById('main-footer');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              </div>

              {/* 7. About Atelier & Principles: Subtle Warm Ivory Surface */}
              <div className="gsap-reveal-section" data-bg-color="#F5F3EF">
                <AboutSection />
              </div>

              {/* 8. Frequently Asked Questions: Clean Ivory Base */}
              <div className="gsap-reveal-section" data-bg-color="#FAF8F5">
                <FaqSection />
              </div>

              {/* 9. Architectural Essays / Blog Section: Subtle Warm Ivory Surface */}
              <div className="gsap-reveal-section" data-bg-color="#F5F3EF">
                <BlogSection />
              </div>

              {/* 10. Social Media Section: Clean Ivory Base */}
              <div className="gsap-reveal-section" data-bg-color="#FAF8F5">
                <SocialMediaSection />
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer: Reused exactly as in current code */}
      <Footer
        onNavigate={handleNavigate}
        onSelectProjectBySlug={handleSelectProjectBySlug}
        onScrollToTop={handleScrollToTop}
      />

      {/* Floating Controls: Reused exactly as in current code */}
      <FloatingControls
        onScrollToTop={handleScrollToTop}
      />

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onEnquire={handleEnquireFromProject}
      />

      {/* 1. Isolation Review Mode (Review ring animation, timing, and easing in isolation) */}
      {isIsolationMode && (
        <PreloaderIsolationView
          onExitIsolation={() => {
            setIsIsolationMode(false);
            sessionStorage.setItem('esplendor_isolation_reviewed', 'true');
            if (window.location.hash === '#preloader' || window.location.search.includes('preview=preloader')) {
              history.replaceState(null, '', window.location.pathname);
            }
          }}
        />
      )}

      {/* 2. Live Homepage Gating Preloader (Plays once on initial site load of session) */}
      {!isIsolationMode && showSessionPreloader && (
        <Preloader
          onComplete={() => {
            sessionStorage.setItem('esplendor_preloader_seen', 'true');
            setShowSessionPreloader(false);
          }}
        />
      )}
    </div>
  );
}
