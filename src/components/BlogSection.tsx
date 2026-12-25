import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Clock, Calendar, ArrowRight, X, BookOpen } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { BlogPost } from '../types';
import { BlogPostCardSkeleton } from './Skeletons';

interface BlogSectionProps {
  isLoading?: boolean;
}

export function BlogSection({ isLoading: externalLoading }: BlogSectionProps = {}) {
  const prefersReduced = useReducedMotion();
  const initialY = prefersReduced ? 0 : 20;

  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const [internalLoading, setInternalLoading] = useState<boolean>(true);

  // Initial smooth load simulation to showcase skeletons on first paint or when externalLoading changes
  useEffect(() => {
    if (externalLoading !== undefined) {
      setInternalLoading(externalLoading);
      return;
    }
    const timer = setTimeout(() => {
      setInternalLoading(false);
    }, 950);
    return () => clearTimeout(timer);
  }, [externalLoading]);

  return (
    <section id="blog-section" className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-8 sm:mb-10 lg:mb-12 text-left">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl text-[#AE793B] leading-tight tracking-tight text-left"
            style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
          >
            Architectural Essays
          </h2>
          <p 
            className="mt-3 text-sm sm:text-base text-[#555555] font-normal leading-relaxed text-left"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Notes on tropical climate engineering, honest coastal materiality, and the evolving language of residential sanctuaries in Goa.
          </p>
        </div>

        {/* 3 Articles Grid or Skeletons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {internalLoading ? (
            <>
              <BlogPostCardSkeleton />
              <BlogPostCardSkeleton />
              <BlogPostCardSkeleton />
            </>
          ) : (
            BLOG_POSTS.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: initialY }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReduced ? 0.2 : 0.6, delay: prefersReduced ? 0 : idx * 0.15 }}
                onClick={() => setActiveArticle(post)}
                className="group cursor-pointer flex flex-col justify-between bg-white rounded-2xl p-6 border border-[#E8E4DC] shadow-sm hover:shadow-xl hover:shadow-stone-900/5 hover:border-[#AE793B]/50 transition-all duration-500"
              >
                <div>
                  <div className="aspect-[16/10] w-full rounded-xl overflow-hidden mb-6 bg-[#F5F3EF]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div 
                    className="flex items-center gap-3 text-xs text-[#555555] mb-3"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F5] text-[#4B7643] font-semibold border border-[#E8E4DC]">
                      {post.category}
                    </span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#4B7643]" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3
                    className="text-xl sm:text-2xl text-[#AE793B] group-hover:text-[#111111] transition-colors leading-snug mb-3 tracking-tight"
                    style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                  >
                    {post.title}
                  </h3>

                  <p 
                    className="text-xs sm:text-sm text-[#555555] line-clamp-3 leading-relaxed font-normal"
                    style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
                  >
                    {post.excerpt}
                  </p>
                </div>

                <div 
                  className="pt-6 mt-6 border-t border-[#E8E4DC] flex items-center justify-between text-xs text-[#111111] group-hover:text-[#AE793B] transition-colors font-semibold uppercase tracking-wider"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  <span>Read Monograph</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#4B7643] transition-transform group-hover:translate-x-1" />
                </div>
              </motion.article>
            ))
          )}
        </div>

      </div>

      {/* Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: prefersReduced ? 1 : 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: prefersReduced ? 1 : 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-3xl w-full rounded-3xl overflow-hidden shadow-2xl border border-[#E8E4DC] max-h-[90vh] flex flex-col"
            >
              <div className="p-6 sm:p-8 border-b border-[#E8E4DC] flex items-center justify-between bg-[#FAF8F5]">
                <span 
                  className="text-xs uppercase tracking-[0.25em] text-[#4B7643] font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {activeArticle.category} • {activeArticle.readTime}
                </span>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="p-1 rounded-full hover:bg-[#F5F3EF] text-[#555555] hover:text-[#111111] cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-6 sm:p-10 space-y-6">
                <h2
                  className="text-2xl sm:text-4xl text-[#AE793B] leading-tight tracking-tight"
                  style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                >
                  {activeArticle.title}
                </h2>

                <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#F5F3EF]">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div 
                  className="space-y-4 text-base text-[#555555] leading-relaxed font-normal"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {activeArticle.content.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                <div 
                  className="pt-6 border-t border-[#E8E4DC] flex items-center justify-between text-xs text-[#555555]"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  <span>Published {activeArticle.date}</span>
                  <span 
                    className="text-sm text-[#4B7643] font-semibold"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Esplendor Architectural Journal
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
