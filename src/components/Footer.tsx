import { Instagram, Facebook, Youtube, Mail, ArrowUp } from 'lucide-react';
import { EsplendorLogo } from './EsplendorLogo';

interface FooterProps {
  onNavigate: (section: 'home' | 'projects' | 'about' | 'blog' | 'contact' | 'capital-investment') => void;
  onSelectProjectBySlug: (slug: string) => void;
  onScrollToTop: () => void;
}

export function Footer({
  onNavigate,
  onSelectProjectBySlug,
  onScrollToTop
}: FooterProps) {
  return (
    <footer 
      id="main-footer" 
      className="relative bg-[#915858] text-white pt-14 sm:pt-16 pb-10 border-t border-white/15"
    >
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 z-10">
        
        {/* Proportional Grid: Col 1 has 4 spans so contact numbers never wrap */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/15 items-start">
          
          {/* Column 1: Brand & Contact Info (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div 
              onClick={() => onNavigate('home')} 
              className="cursor-pointer inline-block"
            >
              <EsplendorLogo variant="gold" layout="stacked" size="md" />
            </div>

            <p 
              className="text-xs sm:text-[13px] text-white/85 leading-relaxed max-w-xs"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Limited-edition private residential estates crafted across North Goa.
            </p>

            <div 
              className="space-y-2.5 text-xs sm:text-sm text-white pt-1"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <p className="flex items-center flex-wrap gap-x-2 gap-y-0.5">
                <span className="text-white font-semibold tracking-wide whitespace-nowrap">
                  Sales & Advisory:
                </span>
                <a 
                  href="tel:+919355220066" 
                  className="font-medium tracking-wide hover:underline transition-all text-white whitespace-nowrap"
                >
                  +91 93552 20066
                </a>
              </p>
              <p className="flex items-center gap-2 pt-0.5">
                <Mail className="w-3.5 h-3.5 text-white/90 shrink-0" />
                <a 
                  href="mailto:abhinav@esplendorhomes.in" 
                  className="hover:underline transition-all tracking-wide text-white whitespace-nowrap"
                >
                  abhinav@esplendorhomes.in
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 
              className="text-sm sm:text-base uppercase tracking-[0.16em] text-white font-semibold"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
            >
              Quick links
            </h4>
            <ul 
              className="space-y-2.5 text-xs sm:text-sm text-white"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('projects')}
                  className="text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('capital-investment')}
                  className="text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  Capital Investment
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog')}
                  className="text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Estates (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 
              className="text-sm sm:text-base uppercase tracking-[0.16em] text-white font-semibold"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
            >
              Featured Estates
            </h4>
            <ul 
              className="space-y-2.5 text-xs sm:text-sm text-white"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <li>
                <button
                  onClick={() => onSelectProjectBySlug('ord')}
                  className="text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  ORD · Assagao
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectProjectBySlug('palma')}
                  className="text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  Palma · Parra
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectProjectBySlug('house-of-floating-gardens')}
                  className="text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  House of Floating Gardens
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('projects')}
                  className="text-white/80 hover:text-white hover:translate-x-1 hover:underline transition-all cursor-pointer inline-block"
                >
                  View All Residences →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us & Back to Top (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 
              className="text-sm sm:text-base uppercase tracking-[0.16em] text-white font-semibold"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
            >
              Follow Us On
            </h4>
            
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                id="footer-fb-link"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/30 border border-white/25 flex items-center justify-center text-white transition-all shadow-sm"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                id="footer-yt-link"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/30 border border-white/25 flex items-center justify-center text-white transition-all shadow-sm"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                id="footer-ig-link"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/30 border border-white/25 flex items-center justify-center text-white transition-all shadow-sm"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
            </div>

            <div className="pt-2">
              <button
                onClick={onScrollToTop}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white hover:underline transition-all cursor-pointer group"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <span>Return to Summit</span>
                <ArrowUp className="w-3.5 h-3.5 text-white transition-transform group-hover:-translate-y-1" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Legal Links */}
        <div 
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/90"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          <p>
            Esplendor © 2026. All rights reserved.
          </p>
          <div className="flex items-center gap-5 sm:gap-6 text-white/90">
            <span className="hover:underline transition-all cursor-pointer">Privacy Policy</span>
            <span className="hover:underline transition-all cursor-pointer">Terms of Architecture</span>
            <span className="hover:underline transition-all cursor-pointer">RERA Disclosures</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
