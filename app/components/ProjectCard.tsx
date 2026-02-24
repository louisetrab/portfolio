'use client';

import { motion } from 'framer-motion';
import type { Project } from '@/lib/data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: () => void;
}

export default function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onClick}
      className="bg-[var(--color-light)] rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl group flex flex-col h-full"
    >
      {project.image && (
        <div className="relative w-full h-48 sm:h-56 md:h-64 overflow-hidden bg-white flex items-center justify-center rounded-t-3xl">
          <img
            src={project.image}
            alt={project.title}
            className={`max-h-full object-contain transition-transform duration-500 group-hover:scale-105 ${
              project.id === 'vildskud-festival' ? 'max-w-[40%]' : 'max-w-full'
            }`}
          />
        </div>
      )}

      <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-1">
        <div className="text-[var(--color-primary)] font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">
          {project.category}
        </div>
        <h3 className="font-serif text-xl sm:text-2xl font-bold mb-3 sm:mb-4 break-words">
          {project.title}
        </h3>
        <p className="text-sm sm:text-base text-[var(--color-gray)] leading-relaxed mb-4 sm:mb-6 line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-white rounded-full text-xs sm:text-sm text-[var(--color-gray)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}