'use client';

import { useState } from 'react';
import { projects } from '@/lib/data/projects';
import ProjectCard from './ProjectCard';
import CaseStudyModal from './CaseStudyModal';
import type { Project } from '@/lib/data/projects';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  
  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projekter" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-4 relative inline-block">
            Udvalgte Projekter
            <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-24 h-1 bg-[var(--color-primary)]"></div>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[var(--color-gray)] mt-6 sm:mt-8 px-4">
            En samling af mit bedste arbejde inden for frontend udvikling og UX design
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
          {displayedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {!showAll && projects.length > 3 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-4 bg-[var(--color-primary)] text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              Se Alle Projekter ({projects.length})
            </button>
          </div>
        )}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}