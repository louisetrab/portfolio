'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/lib/data/projects';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/90 z-50 overflow-y-auto flex items-start justify-center p-4 sm:p-6 md:p-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl sm:rounded-3xl max-w-5xl w-full my-8 sm:my-12 md:my-20 p-6 sm:p-10 md:p-16 relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-[var(--color-light)] text-[var(--color-gray)] text-2xl sm:text-3xl hover:bg-[var(--color-primary)] hover:text-white transition-all hover:rotate-90"
          >
            ×
          </button>

          <div className="mb-8 sm:mb-10 md:mb-12 pr-14 sm:pr-16 md:pr-20">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">{project.title}</h2>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 md:gap-8 text-sm sm:text-base text-[var(--color-gray)]">
              <span><strong>Kategori:</strong> {project.category}</span>
              <span><strong>År:</strong> {project.caseStudy.year}</span>
              <span><strong>Rolle:</strong> {project.caseStudy.role}</span>
            </div>
          </div>

          <div className="space-y-8 sm:space-y-10 md:space-y-12">
            <div>
              <h3 className="font-serif text-2xl sm:text-2xl md:text-3xl font-semibold text-[var(--color-primary)] mb-3 sm:mb-4">
                Udfordringen
              </h3>
              <p className="text-base sm:text-lg text-[var(--color-gray)] leading-relaxed">
                {project.caseStudy.challenge}
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-2xl md:text-3xl font-semibold text-[var(--color-primary)] mb-3 sm:mb-4">
                Min Tilgang
              </h3>
              <p className="text-base sm:text-lg text-[var(--color-gray)] leading-relaxed">
                {project.caseStudy.approach}
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-2xl md:text-3xl font-semibold text-[var(--color-primary)] mb-3 sm:mb-4">
                Løsningen
              </h3>
              <p className="text-base sm:text-lg text-[var(--color-gray)] leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-2xl md:text-3xl font-semibold text-[var(--color-primary)] mb-3 sm:mb-4">
                Resultater
              </h3>
              <div className="text-base sm:text-lg text-[var(--color-gray)] leading-relaxed whitespace-pre-line">
                {project.caseStudy.results}
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 md:mt-12">
            <h3 className="font-serif text-2xl sm:text-2xl md:text-3xl font-semibold text-[var(--color-primary)] mb-4 sm:mb-6">
              Projekt Preview
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
              {/* Screenshot Preview */}
              <div className="relative aspect-video bg-[var(--color-light)] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* CTA Box */}
              <div className="bg-[var(--color-light)] p-6 sm:p-8 rounded-xl sm:rounded-2xl">
                <h4 className="font-serif text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  Se Fuld Case Study
                </h4>
                <p className="text-sm sm:text-base text-[var(--color-gray)] mb-4 sm:mb-6 leading-relaxed">
                  Udforsk alle projekt screenshots, design iterationer og implementeringsdetaljer på den dedikerede case study side.
                </p>
                
                <a 
                href={`/portfolio/projects/${project.id}.html`}
                className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-[var(--color-primary)] text-white text-sm sm:text-base font-semibold rounded-full hover:bg-[var(--color-secondary)] transition-all group w-full sm:w-auto justify-center"
              >
                Se Alle Screenshots
                <span className="text-lg sm:text-xl transition-transform group-hover:translate-x-2">→</span>
              </a>
              </div>
            </div>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}