'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/lib/data/projects';

export default function ProjectGallery({ project }: { project: Project }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [allImages, setAllImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  // Flatten all images into one array when component mounts (including subsections)
  useEffect(() => {
    if (project.screenshotSections) {
      const images = project.screenshotSections.flatMap(section => {
        const mainImages = section.screenshots || [];
        const subImages = section.subsections?.flatMap(sub => sub.screenshots) || [];
        return [...mainImages, ...subImages];
      });
      setAllImages(images);
    }
  }, [project]);

  // Set current index when image is selected
  useEffect(() => {
    if (selectedImage) {
      const index = allImages.indexOf(selectedImage);
      setCurrentImageIndex(index);
    }
  }, [selectedImage, allImages]);

  // Keyboard navigation & focus trap
  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
      if (e.key === 'ArrowLeft') {
        navigateToPrevImage();
      }
      if (e.key === 'ArrowRight') {
        navigateToNextImage();
      }
      if (e.key === 'Tab') {
        // Simple focus trap
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    
    // Focus the modal when it opens
    if (modalRef.current) {
      modalRef.current.focus();
    }

    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedImage, currentImageIndex, allImages]);

  const navigateToPrevImage = () => {
    if (currentImageIndex > 0) {
      setSelectedImage(allImages[currentImageIndex - 1]);
    }
  };

  const navigateToNextImage = () => {
    if (currentImageIndex < allImages.length - 1) {
      setSelectedImage(allImages[currentImageIndex + 1]);
    }
  };

  if (!project.screenshotSections || project.screenshotSections.length === 0) {
    return null;
  }

  return (
    <>
      <div className="space-y-20" id="gallery">
        <h2 className="font-serif text-5xl font-semibold text-[var(--color-primary)] text-center mb-16">
          Design & Screenshots
        </h2>

        {project.screenshotSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="space-y-8">
            {/* Section Title */}
            <div className="text-center mb-12">
              <h3 className="font-serif text-3xl font-bold mb-2">
                {section.title}
              </h3>
              {section.description && (
                <p className="text-lg text-[var(--color-gray)]">
                  {section.description}
                </p>
              )}
            </div>

            {/* Main screenshots (if any) */}
            {section.screenshots && section.screenshots.length > 0 && (
            <div className="flex flex-wrap gap-4 justify-center">
                {section.screenshots.map((screenshot, imgIndex) => (
                <motion.button
                    key={imgIndex}
                    whileHover={{ y: -8 }}
                    onClick={() => setSelectedImage(screenshot)}
                    className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
                    style={{ 
                    height: '350px',
                    width: '250px',
                    maxWidth: '100%'
                    }}
                    aria-label={`Åbn ${section.title} screenshot ${imgIndex + 1} i fuld størrelse`}
                >
                    <div className="relative w-full h-full">
                      <Image
                        src={screenshot}
                        alt={`${section.title} ${imgIndex + 1}`}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    
                    {/* Zoom hint overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <span className="text-white text-sm font-semibold flex items-center gap-2">
                        <span className="text-xl">🔍</span>
                        Klik for fuld størrelse
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}

            {/* Subsections */}
            {section.subsections && section.subsections.map((subsection, subIndex) => (
              <div key={subIndex} className="mt-12">
                {/* Subsection Title */}
                <h4 className="text-xl font-semibold text-[var(--color-dark)] mb-6 text-center">
                  {subsection.subtitle}
                </h4>

                {/* Subsection screenshots */}
                {/* Subsection screenshots */}
                <div className="flex flex-wrap gap-4 justify-center">
                {subsection.screenshots.map((screenshot, imgIndex) => (
                    <motion.button
                    key={imgIndex}
                    whileHover={{ y: -8 }}
                    onClick={() => setSelectedImage(screenshot)}
                    className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
                    style={{ 
                        height: '350px',
                        width: '250px',
                        maxWidth: '100%'
                    }}
                    aria-label={`Åbn ${subsection.subtitle} screenshot ${imgIndex + 1} i fuld størrelse`}
                    >
                      <div className="relative w-full h-full">
                        <Image
                          src={screenshot}
                          alt={`${subsection.subtitle} ${imgIndex + 1}`}
                          fill
                          className="object-cover object-top"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      
                      {/* Zoom hint overlay */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <span className="text-white text-sm font-semibold flex items-center gap-2">
                          <span className="text-xl">🔍</span>
                          Klik for fuld størrelse
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Lightbox Modal with keyboard navigation */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 z-[100] overflow-y-auto cursor-pointer"
            role="dialog"
            aria-modal="true"
            aria-label="Billede i fuld størrelse"
            tabIndex={-1}
          >
            {/* Image counter */}
            <div 
              className="fixed top-8 left-8 text-white text-sm bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm z-10"
              aria-live="polite"
            >
              {currentImageIndex + 1} / {allImages.length}
            </div>

            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="fixed top-8 right-8 w-16 h-16 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm text-white text-4xl hover:bg-[var(--color-primary)] hover:rotate-90 transition-all z-10"
              aria-label="Luk preview"
            >
              ×
            </button>

            {/* Previous button */}
            {currentImageIndex > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateToPrevImage();
                }}
                className="fixed left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm text-white text-2xl hover:bg-[var(--color-primary)] transition-all z-10"
                aria-label="Forrige billede"
              >
                ←
              </button>
            )}

            {/* Next button */}
            {currentImageIndex < allImages.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateToNextImage();
                }}
                className="fixed right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm text-white text-2xl hover:bg-[var(--color-primary)] transition-all z-10"
                aria-label="Næste billede"
              >
                →
              </button>
            )}

            {/* Click hint */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-sm text-center">
              Klik udenfor billedet for at lukke • Brug ← → piletaster eller ESC • Scroll for at se hele billedet
            </div>

            {/* Image container */}
            <div className="min-h-screen flex items-start justify-center p-8 pt-24 pb-24">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className={`relative w-full cursor-default ${
                  project.screenshotSections?.some(s => 
                    s.layout === 'mobile' && s.screenshots.includes(selectedImage)
                  ) ? 'max-w-md' : 'max-w-4xl'
                }`}
              >
                <Image
                  src={selectedImage}
                  alt={`Screenshot ${currentImageIndex + 1} af ${allImages.length}`}
                  width={1600}
                  height={2000}
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}