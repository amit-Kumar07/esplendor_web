import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, BedDouble, Bath, Maximize2, CheckCircle, Calendar, Phone, ArrowRight, Shield } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onEnquire: (project: Project) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onEnquire
}: ProjectDetailModalProps) {
  if (!project) return null;

  const [activeImage, setActiveImage] = useState<string>(project.heroImage);
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'specifications'>('overview');

  return (
    <AnimatePresence>
      <motion.div
        id="project-detail-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#FAF8F5] max-w-5xl w-full rounded-3xl overflow-hidden shadow-2xl border border-[#E8E4DC] my-auto flex flex-col max-h-[92vh]"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 bg-[#111111] text-white flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span 
                  className="text-xs uppercase tracking-[0.25em] text-[#F2DC92] font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {project.status}
                </span>
                <span className="text-white/40">•</span>
                <div 
                  className="flex items-center gap-1.5 text-xs text-white/80"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  <MapPin className="w-3.5 h-3.5 text-[#AE793B]" />
                  <span>{project.location}</span>
                </div>
              </div>
              <h2
                className="text-3xl sm:text-5xl text-white mt-2 tracking-tight"
                style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
              >
                {project.title}
              </h2>
            </div>

            <button
              id="close-project-modal-btn"
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
            {/* Gallery View */}
            <div className="space-y-4">
              <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#F5F3EF] border border-[#E8E4DC]">
                <img
                  src={activeImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-3">
                {project.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImage === img ? 'border-[#AE793B] scale-[1.02]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${project.title} gallery ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Specs Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-white border border-[#E8E4DC] text-center shadow-sm">
              <div>
                <span 
                  className="block text-xs uppercase tracking-wider text-[#555555]"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Super Area
                </span>
                <span 
                  className="text-lg text-[#111111] font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {project.area}
                </span>
              </div>
              <div>
                <span 
                  className="block text-xs uppercase tracking-wider text-[#555555]"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Bedrooms
                </span>
                <span 
                  className="text-lg text-[#111111] font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {project.bedrooms} Suites
                </span>
              </div>
              <div>
                <span 
                  className="block text-xs uppercase tracking-wider text-[#555555]"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Bathrooms
                </span>
                <span 
                  className="text-lg text-[#111111] font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {project.bathrooms} Luxury Baths
                </span>
              </div>
              <div>
                <span 
                  className="block text-xs uppercase tracking-wider text-[#555555]"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Investment Guide
                </span>
                <span 
                  className="text-lg text-[#AE793B] font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {project.priceGuide}
                </span>
              </div>
            </div>

            {/* Narrative & Details */}
            <div className="space-y-3">
              <h3 
                className="text-xl sm:text-2xl text-[#111111] tracking-tight"
                style={{ fontFamily: '"Baloo 2", cursive, sans-serif', fontWeight: 800 }}
              >
                {project.tagline}
              </h3>
              <p 
                className="text-sm sm:text-base text-[#555555] leading-relaxed font-normal"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {project.description}
              </p>
            </div>

            {/* Architectural Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E8E4DC]">
              <div className="space-y-3">
                <h4 
                  className="text-xs uppercase tracking-[0.25em] text-[#8E5E25] font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Estate Features
                </h4>
                <ul className="space-y-2 text-sm text-[#111111]/90" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <CheckCircle className="w-4 h-4 text-[#4B7643] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 
                  className="text-xs uppercase tracking-[0.25em] text-[#8E5E25] font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Architectural Pedigree
                </h4>
                <ul className="space-y-2 text-sm text-[#111111]/90" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {project.architecturalHighlights.map((arch, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#AE793B] shrink-0" />
                      <span>{arch}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="p-6 sm:p-8 bg-white border-t border-[#E8E4DC] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div 
              className="text-xs text-[#555555] flex items-center gap-2"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <Shield className="w-4 h-4 text-[#4B7643]" />
              <span>Full RERA certification & title deeds ready for legal audit.</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="flex-1 sm:flex-initial px-6 py-3 rounded-xl border border-[#E8E4DC] text-xs uppercase tracking-wider font-medium text-[#555555] hover:bg-[#FAF8F5] cursor-pointer transition-colors"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Back to Estates
              </button>
              <button
                id="modal-request-tour-btn"
                onClick={() => {
                  onEnquire(project);
                  onClose();
                }}
                className="flex-1 sm:flex-initial px-7 py-3 rounded-xl bg-[#AE793B] hover:bg-[#AE793B]/90 text-white text-xs uppercase tracking-wider font-semibold cursor-pointer transition-all shadow-md shadow-[#AE793B]/20"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Schedule Private Viewing
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
