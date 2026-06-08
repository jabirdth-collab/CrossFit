import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data';

export default function Gallery() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  const nextPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex + 1) % GALLERY_PHOTOS.length);
  };

  const prevPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  };

  return (
    <section id="gallery" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Background spot spotlights */}
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-[#39FF14]/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
            ESTABLISHED INFRASTRUCTURE
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white mt-3 tracking-tight">
            STUDIO <span className="text-neon-green text-glow">ATHLETICS GALLERY</span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans text-sm sm:text-base font-light">
            Take an inside look at our sprawling premium training facilities, heavy metal bars, active group WOD spaces, and high-tempo functional fitness rigs in Patna.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => openLightbox(index)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 aspect-[4/3] relative"
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />

              {/* Shadow vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300"></div>

              {/* Action hovering trigger buttons */}
              <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="h-8 w-8 rounded bg-black/60 backdrop-blur border border-white/25 flex items-center justify-center text-neon-green">
                  <Maximize2 className="h-4 w-4" />
                </div>
              </div>

              {/* Visual Title text in bottom corner */}
              <div className="absolute bottom-4 left-4 right-4">
                <span className="font-mono text-[9px] uppercase text-neon-green tracking-widest font-extrabold block">
                  {photo.tag}
                </span>
                <h3 className="font-display font-bold text-sm text-white uppercase tracking-tight mt-0.5">
                  {photo.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal overlay */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            {/* Top Close indicator bar */}
            <div className="absolute top-4 inset-x-4 flex justify-between items-center z-10">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                <ImageIcon className="h-4 w-4 text-neon-green" />
                <span>CROSSFIT STUDIO GALLERY • PHOTO {selectedPhotoIndex + 1} OF {GALLERY_PHOTOS.length}</span>
              </div>
              
              <button
                onClick={closeLightbox}
                className="cursor-pointer h-10 w-10 text-white hover:text-neon-green bg-white/5 border border-white/15 hover:border-neon-green/30 rounded-lg flex items-center justify-center transition-colors duration-200"
                title="Close Lightbox"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Central Slide Content panel */}
            <div className="relative max-w-5xl max-h-[80vh] w-full flex items-center justify-center">
              
              {/* Arrow navigation buttons LHS */}
              <button
                onClick={prevPhoto}
                className="cursor-pointer absolute left-4 h-12 w-12 text-white hover:text-neon-green bg-black/60 hover:bg-black/90 border border-white/10 hover:border-neon-green/30 rounded-lg flex items-center justify-center transition-all duration-200 z-10 shadow-xl"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Selected Image */}
              <motion.img
                key={selectedPhotoIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={GALLERY_PHOTOS[selectedPhotoIndex].url}
                alt={GALLERY_PHOTOS[selectedPhotoIndex].title}
                className="max-w-[90%] max-h-[70vh] object-contain rounded-xl border border-white/10 select-none shadow-2xl"
                onClick={(e) => e.stopPropagation()} // Stop propagation from closing
                referrerPolicy="no-referrer"
              />

              {/* Arrow navigation buttons RHS */}
              <button
                onClick={nextPhoto}
                className="cursor-pointer absolute right-4 h-12 w-12 text-white hover:text-neon-green bg-black/60 hover:bg-black/90 border border-white/10 hover:border-neon-green/30 rounded-lg flex items-center justify-center transition-all duration-200 z-10 shadow-xl"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

            </div>

            {/* Bottom Caption Overlay text inside Lightbox */}
            <div className="absolute bottom-6 inset-x-4 text-center z-10 select-none" onClick={(e) => e.stopPropagation()}>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#39FF14] font-extrabold bg-[#39FF14]/5 border border-[#39FF14]/20 py-1 px-3.5 rounded-full inline-block">
                {GALLERY_PHOTOS[selectedPhotoIndex].tag}
              </span>
              <p className="font-display font-medium text-lg text-white uppercase mt-2">
                {GALLERY_PHOTOS[selectedPhotoIndex].title}
              </p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
