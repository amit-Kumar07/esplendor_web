import { motion, AnimatePresence } from 'motion/react';
import { X, Instagram, Facebook, Youtube, Phone, ArrowRight } from 'lucide-react';
import { EsplendorLogo } from './EsplendorLogo';

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onNavigate: (section: 'home' | 'projects' | 'about' | 'blog' | 'contact' | 'capital-investment') => void;
}

export function FullscreenMenu({
  isOpen,
  onClose,
  activeSection,
  onNavigate
}: FullscreenMenuProps) {
  const menuItems: { id: 'home' | 'projects' | 'about' | 'contact' | 'capital-investment'; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'projects', label: 'Projects' },
    { id: 'capital-investment', label: 'Capital Investment' },
    { id: 'contact', label: 'Get In Touch' },
  ];

  const handleItemClick = (id: 'home' | 'projects' | 'about' | 'contact' | 'capital-investment') => {
    onNavigate(id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Subtle Dimmed Backdrop for Seamless Depth */}
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Left-Side Drawer Menu: 60% width on desktop/tablet (right 40% reveals dimmed page), full width on mobile */}
          <motion.div
            key="fullscreen-menu-container"
            id="fullscreen-menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{
              duration: 0.72,
              ease: [0.76, 0, 0.24, 1], // Quintessential luxury architectural ease
            }}
            className="fixed inset-y-0 left-0 w-full md:w-[60vw] z-50 flex flex-col justify-between bg-[#485E46] text-white px-6 sm:px-10 md:px-12 lg:px-16 py-6 sm:py-8 md:py-10 overflow-y-auto shadow-[30px_0_90px_rgba(0,0,0,0.65)] will-change-transform"
          >
            {/* Ambient luxury watermark glow in official gold */}
            <div 
              className="absolute right-0 top-1/4 w-[450px] h-[450px] rounded-full bg-[#AE793B]/10 blur-[140px] pointer-events-none" 
              aria-hidden="true"
            />

            {/* Top Bar: Close Button on the LEFT, Logo on the RIGHT */}
            <motion.div 
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.32, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-between w-full relative z-10"
            >
              {/* Left Side: Close Toggle Button with high-contrast pure white and hover state */}
              <button
                id="close-menu-btn"
                onClick={onClose}
                className="group flex items-center gap-2.5 text-white hover:text-[#F2DC92] transition-colors cursor-pointer p-2 -ml-2 rounded-full hover:bg-white/10"
                aria-label="Close menu"
              >
                <X className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:rotate-90 stroke-[1.8] text-white group-hover:text-[#F2DC92]" />
                <span className="hidden md:inline text-xs font-semibold tracking-[0.25em] uppercase text-white group-hover:text-[#F2DC92]">
                  Close
                </span>
              </button>

              {/* Right Side: Brand Logo (Always on the RIGHT, min-size enforced) */}
              <div 
                onClick={() => handleItemClick('home')}
                className="cursor-pointer flex items-center justify-end"
              >
                <EsplendorLogo 
                  variant="gold" 
                  layout="stacked" 
                  size="md" 
                />
              </div>
            </motion.div>

            {/* Navigation Links in official Baloo 2 ExtraBold */}
            <div className="my-auto py-6 sm:py-10 md:py-12 flex flex-col items-center md:items-start justify-center w-full md:pl-8 lg:pl-14 xl:pl-20 relative z-10">
              <nav className="flex flex-col items-center md:items-start justify-center space-y-3.5 sm:space-y-4 md:space-y-4 lg:space-y-5 w-full text-center md:text-left">
                {menuItems.map((item, index) => {
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ 
                        delay: 0.36 + index * 0.05, 
                        duration: 0.5, 
                        ease: [0.16, 1, 0.3, 1] 
                      }}
                      className="w-full flex justify-center md:justify-start"
                    >
                      <button
                        id={`menu-link-${item.id}`}
                        onClick={() => handleItemClick(item.id)}
                        className="group relative flex flex-col items-center md:items-start cursor-pointer transition-all duration-300 active:scale-[0.99] py-1"
                      >
                        <div className="flex items-center gap-3 transition-transform duration-300 md:group-hover:translate-x-2">
                          <span
                            className="text-[30px] sm:text-[34px] md:text-[40px] lg:text-[46px] font-extrabold leading-[1.2] tracking-tight transition-all duration-300 text-white/95 group-hover:text-[#F2DC92]"
                            style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
                          >
                            {item.label}
                          </span>

                          {/* Subtle gold indicator dot on hover for desktop */}
                          <span 
                            aria-hidden="true"
                            className="hidden md:inline-block w-2 h-2 rounded-full bg-[#AE793B] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(174,121,59,0.8)]"
                          />
                        </div>

                        {/* Restrained subtle golden hairline underline drawing in on hover */}
                        <span 
                          aria-hidden="true"
                          className="h-[2px] bg-gradient-to-r from-[#F2DC92] via-[#AE793B] to-transparent transition-all duration-300 ease-out mt-1 w-0 group-hover:w-full"
                        />
                      </button>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Bar:
                - Mobile View: Centered Social Icons
                - Desktop View: Left-Aligned Social Icons (aligned under navigation items)
            */}
            <motion.div 
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.62, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-white/15 pt-6 pb-2 w-full relative z-10"
            >
              <div className="flex items-center justify-center md:justify-start gap-10 sm:gap-14 md:gap-8 w-full md:pl-8 lg:pl-14 xl:pl-20">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  id="menu-instagram-link"
                  className="text-white hover:text-[#F2DC92] transition-colors p-2"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  id="menu-facebook-link"
                  className="text-white hover:text-[#F2DC92] transition-colors p-2"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  id="menu-youtube-link"
                  className="text-white hover:text-[#F2DC92] transition-colors p-2"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
