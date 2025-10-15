import React from 'react';
import { Project, Translation } from '../types';

interface ProjectCardProps {
  project: Project;
  t: Translation;
  onViewProject: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, t, onViewProject }) => {
  return (
    <div className="bg-light-card dark:bg-dark-card rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ease-in-out">
      <div className="p-6">
        <div className="mb-4">
            <h3 className="text-xl font-bold text-dark dark:text-dark-text">{project.title}</h3>
            <p className="text-gray-500 dark:text-dark-subtle text-sm mt-1">{t.postedBy} <span className="font-semibold text-primary">{project.clientName}</span></p>
        </div>

        <p className="text-gray-600 dark:text-dark-subtle text-sm mb-4 leading-relaxed h-12 overflow-hidden">{project.description.substring(0, 120)}...</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="bg-accent/10 text-accent-hover text-xs font-bold px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center">
             <p className="text-lg font-bold text-primary">
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: project.currency, maximumFractionDigits: 0 }).format(project.budget)}
            </p>
            <button 
                onClick={() => onViewProject(project)}
                className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-hover transition-colors duration-200 transform hover:scale-105"
            >
                {t.applyNow}
            </button>
        </div>
      </div>
    </div>
  );
};