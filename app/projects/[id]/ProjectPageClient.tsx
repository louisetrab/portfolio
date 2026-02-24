'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Project } from '@/lib/data/projects';
import { projects } from '@/lib/data/projects';
import ProjectGallery from './ProjectGallery';

export default function ProjectPageClient({ project }: { project: Project }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll progress
  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (scrollPx / winHeightPx) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', updateScrollProgress);
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  const currentIndex = projects.findIndex(p => p.id === project.id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <main className="min-h-screen bg-[var(--color-light)]">
      {/* Skip link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-[var(--color-primary)] focus:text-white focus:rounded-lg focus:font-semibold"
      >
        Spring til hovedindhold
      </a>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 sm:h-2 bg-gray-200 z-50 shadow-lg">
        <motion.div 
          className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]"
          style={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Header */}
      <div className="bg-white border-b-2 border-[var(--color-primary)] pt-20 sm:pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-6 sm:py-8">
          <Link 
            href="/#projekter"
            className="inline-flex items-center gap-2 text-sm sm:text-base text-[var(--color-primary)] hover:text-[var(--color-secondary)] font-semibold transition-colors mb-4 sm:mb-6"
          >
            &larr; Tilbage til portfolio
          </Link>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">
            {project.title}
          </h1>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-6 text-sm sm:text-base text-[var(--color-gray)] mb-4 sm:mb-6">
            <span><strong>Kategori:</strong> {project.category}</span>
            <span><strong>År:</strong> {project.caseStudy.year}</span>
            <span><strong>Rolle:</strong> {project.caseStudy.role}</span>
          </div>
          
          {/* Technology Tags */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {project.tags.map((tag) => (
              <span 
                key={tag}
                className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full font-semibold text-xs sm:text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div id="main-content" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-8 sm:py-12 md:py-16">
        
        {/* Screenshots Gallery */}
        <ProjectGallery project={project} />

        {/* Navigation */}
        <div className="mt-12 sm:mt-16 md:mt-20">
          {/* Prev/Next Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 mb-6 sm:mb-8">
            <div className="w-full sm:w-auto">
              {prevProject ? (
                <Link 
                  href={`/projects/${prevProject.id}`}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 text-sm sm:text-base text-[var(--color-primary)] hover:text-[var(--color-secondary)] font-semibold transition-colors w-full sm:w-auto"
                >
                  &larr; Forrige projekt
                </Link>
              ) : (
                <div className="invisible">
                  &larr; Forrige projekt
                </div>
              )}
            </div>

            <div className="w-full sm:w-auto">
              {nextProject ? (
                <Link 
                  href={`/projects/${nextProject.id}`}
                  className="inline-flex items-center justify-center sm:justify-end gap-2 text-sm sm:text-base text-[var(--color-primary)] hover:text-[var(--color-secondary)] font-semibold transition-colors w-full sm:w-auto"
                >
                  Næste projekt &rarr;
                </Link>
              ) : (
                <div className="invisible">
                  Næste projekt &rarr;
                </div>
              )}
            </div>
          </div>

          {/* Back to all projects button */}
          <div className="text-center">
            <Link 
              href="/#projekter"
              className="inline-block w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-[var(--color-primary)] text-white text-base sm:text-lg font-semibold rounded-full hover:bg-[var(--color-secondary)] transition-all"
            >
              &larr; Tilbage til alle projekter
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}