import { motion, useScroll, useTransform } from 'motion/react';
import { EsplendorLogo } from './EsplendorLogo';

interface NavbarProps {
  onOpenMenu: () => void;
  onNavigate: (section: 'home' | 'projects' | 'about' | 'blog' | 'contact' | 'capital-investment') => void;
  activeSection: string;
  isOverDarkHero?: boolean;
}

export function Navbar({
  onOpenMenu,
  onNavigate,
  activeSection,
  isOverDarkHero = true
}: NavbarProps) {
  const { scrollY } = useScroll();

  // Parallax: As user scrolls down, hamburger and logo translate upwards and fade out
  const headerY = useTransform(scrollY, [0, 450], [0, -130]);
  const headerOpacity = useTransform(scrollY, [0, 320], [1, 0]);

  return (
    <motion.header
      id="main-navbar"
      style={{ y: headerY, opacity: headerOpacity }}
      className="fixed top-0 left-0 right-0 z-40 py-5 sm:py-7 pointer-events-none will-change-transform"
    >
      <div className="w-full px-6 sm:px-12 md:px-16 lg:px-20 flex items-center justify-between">
        {/* Hamburger Menu Toggle on Top-Left */}
        <div className="flex items-center pointer-events-auto">
          <button
            id="hamburger-menu-toggle"
            onClick={onOpenMenu}
            className="flex flex-col justify-center items-start gap-1.5 p-2.5 -ml-2.5 rounded-lg transition-colors hover:bg-black/25 cursor-pointer group"
            aria-label="Open navigation menu"
          >
            <span
              className="w-7 sm:w-8 h-[2px] bg-white group-hover:bg-[#F2DC92] group-hover:scale-x-110 origin-left transition-all duration-300"
            />
            <span
              className="w-5 sm:w-6 h-[2px] bg-white group-hover:bg-[#AE793B] group-hover:scale-x-125 origin-left transition-all duration-300"
            />
          </button>
        </div>

        {/* Brand Logo on Top-Right */}
        <div className="flex items-center justify-end pointer-events-auto">
          <button
            id="navbar-logo-btn"
            onClick={() => onNavigate('home')}
            className="flex items-center text-right cursor-pointer transition-opacity hover:opacity-90"
            aria-label="Esplendor Home"
          >
            <EsplendorLogo
              variant="gold"
              layout="stacked"
              size="md"
            />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
