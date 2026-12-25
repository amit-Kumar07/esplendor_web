import { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FloatingControlsProps {
  onScrollToTop: () => void;
}

export function FloatingControls({ onScrollToTop }: FloatingControlsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = '919355220066';
    const text = encodeURIComponent(
      chatMessage || 'Hello Esplendor Concierge, I would like to enquire about your luxury villas in Goa.'
    );
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
    setIsWhatsAppOpen(false);
    setChatMessage('');
  };

  return (
    <>
      {/* Right Edge: Luxury "Go To Top" Action Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed right-6 sm:right-8 bottom-22 sm:bottom-25 z-40 flex items-center justify-center w-13 sm:w-14"
          >
            <button
              id="go-to-top-btn"
              onClick={onScrollToTop}
              className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#111111]/95 hover:bg-[#AE793B] text-[#F2DC92] hover:text-white backdrop-blur-md border border-[#AE793B]/40 hover:border-[#AE793B] shadow-[0_8px_20px_rgba(0,0,0,0.4)] transition-all duration-300 cursor-pointer active:scale-95"
              aria-label="Scroll back to top"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" />
              
              {/* Refined luxury hover pill label */}
              <span 
                className="absolute right-full mr-3 px-2.5 py-1 rounded-full bg-[#111111]/95 text-[#F2DC92] border border-[#AE793B]/35 text-[10px] uppercase tracking-widest font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-md"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Top
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Action Button on Bottom Right matching reference screenshot exactly */}
      <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40">
        {/* WhatsApp Popup Card */}
        <AnimatePresence>
          {isWhatsAppOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="absolute bottom-16 right-0 w-80 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden mb-2"
            >
              <div className="bg-[#4B7643] p-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
                  >
                    E
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold leading-tight">Esplendor Concierge</h4>
                    <span className="text-[11px] text-white/85 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-white inline-block animate-pulse" />
                      Typically responds in minutes
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsWhatsAppOpen(false)}
                  className="text-white/80 hover:text-white p-1 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 bg-[#FAF8F5] space-y-3 max-h-60 overflow-y-auto">
                <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm text-xs text-stone-800 max-w-[88%] border border-[#E8E4DC]">
                  Welcome to Esplendor. How may our architectural team assist you today regarding our bespoke villas in Goa?
                  <span className="block text-[9px] text-stone-400 text-right mt-1">Just now</span>
                </div>
              </div>

              <form onSubmit={handleSendWhatsApp} className="p-3 bg-white border-t border-[#E8E4DC] flex items-center gap-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Type your inquiry..."
                  className="flex-1 text-xs px-3 py-2 bg-stone-100 rounded-full focus:outline-none focus:ring-1 focus:ring-[#4B7643]"
                />
                <button
                  type="submit"
                  className="w-8 h-8 rounded-full bg-[#4B7643] hover:bg-[#3D6036] text-white flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
                  aria-label="Send WhatsApp message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp Action Button in Esplendor Deep Green (#4B7643) with iconic receiver outline */}
        <button
          id="floating-whatsapp-btn"
          onClick={() => setIsWhatsAppOpen(!isWhatsAppOpen)}
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#4B7643] hover:bg-[#3D6036] text-white flex items-center justify-center shadow-2xl shadow-black/30 cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 border border-white/20"
          aria-label="Chat on WhatsApp with Esplendor"
        >
          {/* Official WhatsApp Outline Icon */}
          <svg className="w-6 h-6 sm:w-7 sm:h-7 fill-white" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </button>
      </div>
    </>
  );
}
