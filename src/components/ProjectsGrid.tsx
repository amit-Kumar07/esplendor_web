import { useState, useEffect } from 'react';
import { motion, type Variants } from 'motion/react';
import { MapPin, Maximize2, BedDouble, Bath, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/mockData';
import { ProjectCardSkeleton } from './Skeletons';

interface ProjectsGridProps {
  onSelectProject: (project: Project) => void;
  title?: string;
  subtitle?: string;
  isLoading?: boolean;
}

export function ProjectsGrid({
  onSelectProject,
  title = 'Featured Estates',
  subtitle = 'Limited edition private villas sculpted into North Goa’s most coveted sanctuaries',
  isLoading: externalLoading
}: ProjectsGridProps) {
  const [filter, setFilter] = useState<string>('all');
  const [internalLoading, setInternalLoading] = useState<boolean>(true);

  // Initial smooth load simulation to showcase skeletons on first paint, or when externalLoading changes
  useEffect(() => {
    if (externalLoading !== undefined) {
      setInternalLoading(externalLoading);
      return;
    }
    const timer = setTimeout(() => {
      setInternalLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, [externalLoading]);

  // Brief skeleton refresh on filter change for responsive perceived performance
  const handleFilterChange = (tabId: string) => {
    if (tabId === filter) return;
    setInternalLoading(true);
    setFilter(tabId);
    setTimeout(() => {
      setInternalLoading(false);
    }, 450);
  };

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    return p.status.toLowerCase().replace(/\s+/g, '-') === filter;
  });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.08
      }
    }
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 35,
      filter: 'blur(4px)'
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98] as const
      }
    }
  };

  return (
    <section id="projects-section" className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.75, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 lg:mb-12 gap-6"
        >
          <div className="max-w-2xl text-left">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl text-[#AE793B] leading-tight tracking-tight text-left"
              style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
            >
              {title}
            </h2>
            <p 
              className="mt-2.5 text-sm sm:text-base text-[#555555] max-w-xl font-normal leading-relaxed text-left"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {subtitle}
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Estates' },
              { id: 'ready-to-move', label: 'Ready to Move' },
              { id: 'under-construction', label: 'Under Construction' },
              { id: 'private-commission', label: 'Private Commission' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleFilterChange(tab.id)}
                className={`text-xs uppercase tracking-wider px-4 py-2 rounded-full border transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#AE793B] border-[#AE793B] text-[#0D0D0D] font-semibold shadow-sm'
                    : 'bg-white border-[#E8E4DC] text-[#555555] hover:border-[#AE793B] hover:text-[#111111]'
                }`}
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid or Skeletons with sequential storytelling animation */}
        {internalLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
          </div>
        ) : (
          <motion.div
            key={filter}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                className="group bg-white rounded-2xl overflow-hidden border border-[#E8E4DC] shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 flex flex-col justify-between transform-gpu"
              >
                {/* Image with Tag */}
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF8F5]">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div 
                      className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-[#111111] border border-[#E8E4DC]"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {project.status}
                    </div>
                    <div 
                      className="absolute bottom-3 right-3 bg-[#111111]/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] text-white/95 font-medium"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {project.priceGuide}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className="text-2xl sm:text-[1.65rem] text-[#AE793B] group-hover:text-[#111111] transition-colors leading-snug tracking-tight"
                          style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 600 }}
                        >
                          {project.title}
                        </h3>
                        <div 
                          className="flex items-center gap-1.5 text-xs text-[#555555] mt-1"
                          style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#4B7643]" />
                          <span>{project.location}</span>
                        </div>
                      </div>
                    </div>

                    <p 
                      className="text-sm text-[#555555] line-clamp-2 leading-relaxed font-normal"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {project.tagline}
                    </p>

                    {/* Specs Bar */}
                    <div 
                      className="grid grid-cols-3 gap-2 pt-4 border-t border-[#E8E4DC] text-xs text-[#555555]"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      <div className="flex items-center gap-1.5">
                        <BedDouble className="w-4 h-4 text-[#4B7643]" />
                        <span>{project.bedrooms} Beds</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Bath className="w-4 h-4 text-[#4B7643]" />
                        <span>{project.bathrooms} Baths</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-[#4B7643]" />
                        <span>{project.area}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="p-6 sm:p-7 pt-0">
                  <button
                    id={`view-project-${project.id}`}
                    onClick={() => onSelectProject(project)}
                    className="w-full flex items-center justify-between px-5 py-3 rounded-xl bg-[#F5F3EF] hover:bg-[#AE793B] text-[#111111] hover:text-[#0D0D0D] border border-[#E8E4DC] hover:border-[#AE793B] transition-all text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer group/btn"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    <span>Explore Estate</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>

              </motion.div>
            ))}
          </motion.div>
        )}

      </div>
    </section>
  );
}
