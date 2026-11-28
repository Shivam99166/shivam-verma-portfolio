import React from 'react';
import { Github, ExternalLink, Code2, BookOpen, Layers } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { projectsData } from '../data/projects';
import { Project } from '../types/project';

interface ProjectsSectionProps {
  onSelectCaseStudy?: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectCaseStudy }) => {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-16 sm:py-24 border-b border-[#262930]">
      <SectionHeader
        kicker="FEATURED PROJECTS"
        title="Featured Software & Machine Learning Projects"
        description="Engineering solutions showcasing architectural decisions, custom candidate blocking, and secure full-stack workflows. Backed by verified source repositories."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsData.map((project) => (
          <Card
            key={project.id}
            padding="none"
            className="flex flex-col justify-between group hover:border-[#383D48] hover:bg-[#1E2127] overflow-hidden"
          >
            {/* Project Cover Thumbnail (if available) */}
            {project.thumbnailUrl ? (
              <div
                className="relative aspect-[16/9] w-full overflow-hidden bg-[#101114] border-b border-[#262930] cursor-pointer"
                onClick={() => onSelectCaseStudy?.(project)}
              >
                <img
                  src={project.thumbnailUrl}
                  alt={project.thumbnailAlt || `${project.title} interface preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#191B20] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-[#93B4FF]">
                  <span className="bg-[#101114]/80 backdrop-blur-sm px-2 py-0.5 rounded border border-[#262930]">
                    Click card for Case Study
                  </span>
                </div>
              </div>
            ) : (
              /* Fallback Header for pure data/pipeline projects */
              <div
                className="p-5 border-b border-[#262930] bg-[#101114]/60 flex items-center justify-between cursor-pointer"
                onClick={() => onSelectCaseStudy?.(project)}
              >
                <div className="flex items-center gap-2 text-xs font-mono text-[#93B4FF]">
                  <Layers className="w-4 h-4" />
                  <span>Machine Learning & Data Pipeline</span>
                </div>
                <span className="text-[11px] font-mono text-[#71717A]">Click for Architecture</span>
              </div>
            )}

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                {/* Category, Status & Order Header */}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="flex items-center gap-2">
                    <Badge variant={project.status === 'Completed' ? 'status-completed' : 'status-progress'} size="sm">
                      {project.status}
                    </Badge>
                    <span className="font-mono text-[11px] text-[#71717A] uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#71717A]">
                    0{project.featuredOrder}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3
                  onClick={() => onSelectCaseStudy?.(project)}
                  className="text-xl font-bold text-[#F5F5F5] mb-2 tracking-tight group-hover:text-[#93B4FF] transition-colors cursor-pointer"
                >
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#93B4FF] mb-3 leading-snug">
                  {project.tagline}
                </p>

                {/* Summary Description */}
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-6">
                  {project.summary}
                </p>
              </div>

              <div>
                {/* Technology Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-[#262930]">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="neutral" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Action Buttons & Links */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#262930]/60">
                  <div className="flex items-center gap-3">
                    {project.links.map((link) => {
                      const isGithub = link.type === 'github';
                      const isLive = link.type === 'live';

                      return (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F5F5] hover:text-[#93B4FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF] rounded px-1 py-0.5"
                        >
                          {isGithub && <Github className="w-3.5 h-3.5 text-[#A1A1AA]" />}
                          {isLive && <ExternalLink className="w-3.5 h-3.5 text-[#93B4FF]" />}
                          <span>{link.label}</span>
                        </a>
                      );
                    })}

                    {project.links.length === 0 && (
                      <span className="text-xs text-[#71717A] italic font-mono flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-amber-400" />
                        In Active Development
                      </span>
                    )}
                  </div>

                  {/* Case study trigger button */}
                  {project.caseStudy && (
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy?.(project)}
                      className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#93B4FF] hover:text-[#B6CDFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF] rounded px-2 py-1 bg-[#93B4FF]/10 border border-[#93B4FF]/25"
                      title={`View architectural details for ${project.title}`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Case Study</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
