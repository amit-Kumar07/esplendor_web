import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Heart, 
  ExternalLink, 
  X, 
  ArrowUpRight
} from 'lucide-react';
import { SOCIAL_POSTS } from '../data/mockData';
import { SocialPost } from '../types';

export function SocialMediaSection() {
  const [posts] = useState<SocialPost[]>(SOCIAL_POSTS);
  const [activeModalPost, setActiveModalPost] = useState<SocialPost | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Clean, concise titles for each study (no long paragraphs)
  const getPostDetails = (post: SocialPost, index: number) => {
    const titles = [
      { name: 'ORD Estate', location: 'Assagao', label: 'Sunset Courtyard' },
      { name: 'Palma Sanctuary', location: 'Parra', label: 'Glass Lightwell' },
      { name: 'Casa Terra', location: 'Anjuna', label: 'Poolside Pavilion' },
      { name: 'Travertine Pool', location: 'Assagao', label: 'Water & Stone' },
    ];
    return titles[index % titles.length];
  };

  return (
    <section 
      id="social-media-section" 
      className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* Simple, Clean Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-5 pb-5 border-b border-[#E8E4DC]">
          <div className="text-left">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl text-[#AE793B] leading-tight tracking-tight text-left"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              Notes from the Studio
            </h2>

            <p 
              className="mt-2 text-sm text-[#555555] font-normal text-left"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Visual moments from our private estates across North Goa.
            </p>
          </div>

          {/* Clean Instagram Link */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-full border border-[#E8E4DC] hover:border-[#AE793B] shadow-sm hover:shadow-md transition-all text-xs font-semibold text-[#111111] hover:text-[#AE793B] self-start sm:self-end group"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <div className="w-6 h-6 rounded-full bg-[#111111] text-[#99B17B] flex items-center justify-center">
              <Instagram className="w-3.5 h-3.5" />
            </div>
            <span>@esplendor.villas</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#4B7643] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Clean, Visual-First 4-Column Grid (Zero Paragraph Clutter) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {posts.slice(0, 4).map((post, index) => {
            const details = getPostDetails(post, index);
            const isLiked = !!likedPosts[post.id];
            const currentLikes = post.likes + (isLiked ? 1 : 0);

            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onClick={() => setActiveModalPost(post)}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#111111] cursor-pointer border border-[#E8E4DC] hover:border-[#AE793B] shadow-sm hover:shadow-xl transition-all duration-500"
              >
                {/* Clean Image */}
                <img
                  src={post.image}
                  alt={details.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Soft Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300" />

                {/* Top Pill: Location Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-[10px] uppercase font-mono tracking-wider text-white/90">
                    {details.location}
                  </span>
                </div>

                {/* Bottom Content: Clean Title + Details */}
                <div className="absolute inset-x-0 bottom-0 p-5 z-10 flex flex-col justify-end">
                  <span className="text-[11px] uppercase tracking-widest text-[#99B17B] font-semibold mb-1">
                    {details.label}
                  </span>

                  <h3 
                    className="text-xl text-[#F2DC92] leading-snug tracking-tight"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                  >
                    {details.name}
                  </h3>

                  {/* Clean Bottom Bar: Likes & Instagram Link */}
                  <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-white/80">
                    <button
                      onClick={(e) => toggleLike(post.id, e)}
                      className="inline-flex items-center gap-1.5 hover:text-[#F2DC92] transition-colors cursor-pointer"
                    >
                      <Heart 
                        className={`w-4 h-4 transition-transform active:scale-125 ${
                          isLiked ? 'fill-[#AE793B] text-[#AE793B]' : ''
                        }`} 
                      />
                      <span className="font-mono text-xs">{currentLikes}</span>
                    </button>

                    <span className="inline-flex items-center gap-1 text-[11px] text-[#F2DC92] font-semibold group-hover:underline">
                      <span>View</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean, Minimal Follow CTA */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#111111] hover:bg-[#AE793B] text-white text-xs uppercase tracking-wider font-semibold transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 group"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <Instagram className="w-4 h-4 text-[#99B17B]" />
            <span>Follow @esplendor.villas on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

      </div>

      {/* Clean Lightbox Modal */}
      <AnimatePresence>
        {activeModalPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalPost(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF8F5] max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] border border-[#E8E4DC]"
            >
              {/* Photo */}
              <div className="w-full aspect-[4/3] bg-[#111111] relative">
                <img
                  src={activeModalPost.image}
                  alt={activeModalPost.tag}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setActiveModalPost(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Clean Footer Bar */}
              <div className="p-6 bg-[#FAF8F5] flex items-center justify-between">
                <div>
                  <h4 
                    className="text-lg text-[#AE793B]"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                  >
                    {activeModalPost.tag}
                  </h4>
                  <span 
                    className="text-xs text-[#555555]"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    {activeModalPost.location}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={(e) => toggleLike(activeModalPost.id, e)}
                    className="flex items-center gap-1.5 text-xs text-[#111111] hover:text-[#AE793B] transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        likedPosts[activeModalPost.id] ? 'fill-[#AE793B] text-[#AE793B]' : ''
                      }`}
                    />
                    <span className="font-mono">{activeModalPost.likes + (likedPosts[activeModalPost.id] ? 1 : 0)}</span>
                  </button>

                  <a
                    href={activeModalPost.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#AE793B] text-white text-xs font-semibold transition-colors"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
