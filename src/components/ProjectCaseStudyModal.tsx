import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Maximize2,
  Minimize2,
  Layers,
  Wrench,
  Shield,
  FileCode,
  Users,
  Calendar,
} from 'lucide-react';
import { Project, ProjectScreenshot } from '../types/project';
import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  // Lightbox state for screenshots
  const [activeImage, setActiveImage] = useState<ProjectScreenshot | null>(null);
  const lightboxCloseButtonRef = useRef<HTMLButtonElement>(null);
  const lastImageTriggerRef = useRef<HTMLElement | null>(null);

  // Handle focus trapping and scroll locking for parent modal
  useEffect(() => {
    if (project) {
      previousActiveElementRef.current = document.activeElement as HTMLElement;
      // Prevent background scrolling
      document.body.style.overflow = 'hidden';

      // Focus close button on mount
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = '';
      if (previousActiveElementRef.current) {
        previousActiveElementRef.current.focus();
      }
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  // Focus management for lightbox
  useEffect(() => {
    if (activeImage) {
      const timer = setTimeout(() => {
        lightboxCloseButtonRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else if (lastImageTriggerRef.current) {
      lastImageTriggerRef.current.focus();
    }
  }, [activeImage]);

  // Handle Escape key with hierarchical priority
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeImage) {
          e.stopPropagation();
          setActiveImage(null);
        } else {
          onClose();
        }
      }
    };

    if (project) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, activeImage, onClose]);

  // Tab key focus trapping inside active dialog
  const handleTabKey = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>, containerRef: React.RefObject<HTMLDivElement | null>) => {
      if (e.key !== 'Tab' || !containerRef.current) return;

      const focusableElements = containerRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    },
    []
  );

  if (!project || !project.caseStudy) return null;

  const { caseStudy } = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 overflow-y-auto"
      onKeyDown={(e) => {
        if (!activeImage) handleTabKey(e, modalRef);
      }}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#101114]/85 backdrop-blur-md transition-opacity"
        onClick={() => {
          if (activeImage) setActiveImage(null);
          else onClose();
        }}
        aria-hidden="true"
      />

      {/* Dialog Surface */}
      <div
        ref={modalRef}
        className="relative w-full max-w-5xl max-h-[100vh] sm:max-h-[92vh] bg-[#191B20] border-0 sm:border border-[#262930] rounded-none sm:rounded-2xl shadow-2xl flex flex-col z-10 overflow-hidden text-[#F5F5F5] selection:bg-[#93B4FF]/20 selection:text-[#93B4FF]"
      >
        {/* Modal Sticky Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#262930] bg-[#191B20]/95 backdrop-blur-sm z-20 shrink-0">
          <div className="flex items-center gap-3 truncate pr-4">
            <Badge
              variant={project.status === 'Completed' ? 'status-completed' : 'status-progress'}
              size="sm"
            >
              {project.status}
            </Badge>
            <span className="font-mono text-xs text-[#71717A] uppercase tracking-wider hidden sm:inline">
              {project.category}
            </span>
            <span className="text-xs text-[#71717A] hidden md:inline">|</span>
            <h2
              id="case-study-title"
              className="text-base sm:text-lg font-bold text-[#F5F5F5] truncate"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            type="button"
            className="p-2 rounded-lg text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22252C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]"
            aria-label="Close case study dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-10 focus:outline-none">
          {/* Hero Banner inside modal */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-xs text-[#93B4FF]">
              <span>Featured Engineering Case Study</span>
              <span>•</span>
              <span>0{project.featuredOrder}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F5F5F5] tracking-tight mb-3">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg font-medium text-[#93B4FF] mb-4 leading-snug">
              {project.tagline}
            </p>

            {/* Quick Context Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-4 border-t border-[#262930] text-xs">
              {caseStudy.developmentContext && (
                <div className="flex items-center gap-2 text-[#A1A1AA]">
                  <Calendar className="w-4 h-4 text-[#71717A] shrink-0" />
                  <span className="truncate">{caseStudy.developmentContext}</span>
                </div>
              )}
              {caseStudy.teamSize && (
                <div className="flex items-center gap-2 text-[#A1A1AA]">
                  <Users className="w-4 h-4 text-[#71717A] shrink-0" />
                  <span className="truncate">{caseStudy.teamSize}</span>
                </div>
              )}
              <div className="flex items-center gap-2 sm:col-span-2 md:col-span-1">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93B4FF] hover:text-[#B6CDFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF] rounded px-1 py-0.5"
                  >
                    {link.type === 'github' ? (
                      <Github className="w-3.5 h-3.5" />
                    ) : (
                      <ExternalLink className="w-3.5 h-3.5" />
                    )}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Screenshot Gallery (if available) */}
          {caseStudy.screenshots && caseStudy.screenshots.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-mono uppercase tracking-wider text-[#93B4FF] flex items-center gap-2">
                  <Maximize2 className="w-4 h-4" /> Application Interface Preview
                </h3>
                <span className="text-xs text-[#71717A]">Click any image to enlarge</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {caseStudy.screenshots.map((shot, idx) => (
                  <button
                    key={shot.url}
                    type="button"
                    onClick={(e) => {
                      lastImageTriggerRef.current = e.currentTarget;
                      setActiveImage(shot);
                    }}
                    className="group relative text-left rounded-xl overflow-hidden border border-[#262930] bg-[#101114] hover:border-[#383D48] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]"
                    aria-label={`Enlarge screenshot: ${shot.caption}`}
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#101114]">
                      <img
                        src={shot.url}
                        alt={shot.alt}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3 bg-[#191B20]/90 border-t border-[#262930] flex items-center justify-between text-xs text-[#A1A1AA]">
                      <span className="truncate pr-2">{shot.caption}</span>
                      <Maximize2 className="w-3.5 h-3.5 text-[#93B4FF] shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Overview & Problem Statement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card padding="md" className="bg-[#101114]">
              <h3 className="text-sm font-mono text-[#93B4FF] uppercase tracking-wider mb-2">
                01. Problem Statement
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {caseStudy.problemStatement}
              </p>
            </Card>

            <Card padding="md" className="bg-[#101114]">
              <h3 className="text-sm font-mono text-[#93B4FF] uppercase tracking-wider mb-2">
                02. Architectural Solution
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {caseStudy.overview}
              </p>
            </Card>
          </div>

          {/* Key Features */}
          {caseStudy.keyFeatures && caseStudy.keyFeatures.length > 0 && (
            <div>
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#93B4FF] mb-4 flex items-center gap-2">
                <FileCode className="w-4 h-4" /> Key Implemented Capabilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {caseStudy.keyFeatures.map((feature, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg bg-[#101114] border border-[#262930] flex items-start gap-2.5 text-xs text-[#A1A1AA] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* System Architecture Diagram (CSS / SVG visual layout) */}
          {caseStudy.architectureNodes && caseStudy.architectureNodes.length > 0 && (
            <div>
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#93B4FF] mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4" /> System Architecture & Component Flow
              </h3>
              <div className="p-5 rounded-xl bg-[#101114] border border-[#262930]">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
                  {caseStudy.architectureNodes.map((node, i) => (
                    <div
                      key={node.title}
                      className="p-4 rounded-lg bg-[#191B20] border border-[#262930] flex flex-col justify-between"
                    >
                      <div>
                        <span className="font-mono text-[10px] text-[#71717A] uppercase tracking-wider block mb-1">
                          Stage 0{i + 1}
                        </span>
                        <h4 className="text-sm font-bold text-[#F5F5F5] mb-1.5">{node.title}</h4>
                        <p className="text-xs text-[#A1A1AA] leading-relaxed mb-3">{node.role}</p>
                      </div>
                      <div className="flex flex-wrap gap-1 pt-2 border-t border-[#262930]">
                        {node.technologies.map((t) => (
                          <Badge key={t} variant="neutral" size="sm">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#71717A] mt-4 pt-3 border-t border-[#262930]/60 leading-relaxed font-mono">
                  Architecture Overview: {caseStudy.systemArchitecture}
                </p>
              </div>
            </div>
          )}

          {/* Technical Workflow */}
          {caseStudy.technicalWorkflow && caseStudy.technicalWorkflow.length > 0 && (
            <div>
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#93B4FF] mb-4 flex items-center gap-2">
                <ArrowRight className="w-4 h-4" /> End-to-End Technical Workflow
              </h3>
              <ol className="space-y-3">
                {caseStudy.technicalWorkflow.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-lg bg-[#101114] border border-[#262930] text-xs text-[#A1A1AA] leading-relaxed"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#93B4FF]/10 border border-[#93B4FF]/25 text-[#93B4FF] font-mono text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Personal Contribution Attribution */}
          <Card padding="md" className="border-l-4 border-l-[#93B4FF] bg-[#101114]">
            <h3 className="text-sm font-bold text-[#F5F5F5] mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#93B4FF]" />
              Personal Engineering Contributions & Scope
            </h3>
            <ul className="space-y-2 text-xs text-[#A1A1AA] leading-relaxed">
              {caseStudy.myContribution.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#93B4FF] mt-0.5">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Engineering Decisions & Tradeoffs */}
          {caseStudy.engineeringDecisions && caseStudy.engineeringDecisions.length > 0 && (
            <div>
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#93B4FF] mb-4 flex items-center gap-2">
                <Wrench className="w-4 h-4" /> Architectural Decisions & Rationale
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {caseStudy.engineeringDecisions.map((dec, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#101114] border border-[#262930] flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-mono text-[#71717A] uppercase tracking-wider block mb-1">
                        {dec.topic}
                      </span>
                      <h4 className="text-sm font-semibold text-[#F5F5F5] mb-2">{dec.decision}</h4>
                      <p className="text-xs text-[#A1A1AA] leading-relaxed">{dec.rationale}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenges & Solutions */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-[#93B4FF] mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Technical Challenges & Engineering Solutions
            </h3>
            <div className="space-y-4">
              {caseStudy.technicalChallenges.map((tc, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#101114] border border-[#262930] space-y-2 text-xs"
                >
                  <div className="flex items-start gap-2 text-amber-300 font-medium">
                    <span className="font-mono text-[#71717A]">Challenge {idx + 1}:</span>
                    <span>{tc.challenge}</span>
                  </div>
                  <div className="flex items-start gap-2 text-[#A1A1AA] pl-4 border-l border-[#262930]">
                    <span className="font-mono text-emerald-400">Solution:</span>
                    <span className="leading-relaxed">{tc.solution}</span>
                  </div>
                  {tc.tradeoff && (
                    <div className="flex items-start gap-2 text-[#71717A] pl-4 border-l border-[#262930] font-mono text-[11px]">
                      <span>Trade-off:</span>
                      <span>{tc.tradeoff}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Testing, Validation & Results */}
          {(caseStudy.testingAndValidation || caseStudy.verifiedResults) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {caseStudy.testingAndValidation && (
                <div className="p-4 rounded-xl bg-[#101114] border border-[#262930]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#93B4FF] mb-2">
                    Testing & Verification
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#A1A1AA]">
                    {caseStudy.testingAndValidation.map((test, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {caseStudy.verifiedResults && (
                <div className="p-4 rounded-xl bg-[#101114] border border-[#262930]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#93B4FF] mb-2">
                    Verified Outcomes
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#A1A1AA]">
                    {caseStudy.verifiedResults.map((res, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#93B4FF] font-mono">•</span>
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Limitations and Future Work */}
          <div className="p-4 rounded-xl bg-[#101114] border border-[#262930]">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#71717A] mb-2">
              Known Limitations & Active Roadmap
            </h4>
            <ul className="space-y-1.5 text-xs text-[#71717A] leading-relaxed">
              {caseStudy.limitationsAndFutureWork.map((lim, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span>–</span>
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Sticky Footer Actions */}
        <div className="px-6 py-4 border-t border-[#262930] bg-[#191B20] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            {project.links.map((link) => (
              <Button
                key={link.label}
                variant={link.type === 'live' ? 'primary' : 'secondary'}
                size="sm"
                href={link.url}
                isExternal
                icon={
                  link.type === 'github' ? (
                    <Github className="w-4 h-4" />
                  ) : (
                    <ExternalLink className="w-4 h-4" />
                  )
                }
              >
                {link.label}
              </Button>
            ))}
          </div>

          <Button variant="ghost" size="sm" onClick={onClose}>
            Close Case Study
          </Button>
        </div>
      </div>

      {/* Enlarged Image Lightbox */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          className="fixed inset-0 z-60 bg-black/95 flex flex-col items-center justify-center p-4 focus:outline-none"
          onClick={() => setActiveImage(null)}
          onKeyDown={(e) => {
            if (e.key === 'Tab') {
              e.preventDefault();
              lightboxCloseButtonRef.current?.focus();
            }
          }}
        >
          <button
            ref={lightboxCloseButtonRef}
            type="button"
            onClick={() => setActiveImage(null)}
            className="absolute top-4 right-4 p-2 text-[#A1A1AA] hover:text-white bg-[#191B20]/80 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]"
            aria-label="Close enlarged preview"
          >
            <Minimize2 className="w-6 h-6" />
          </button>
          <img
            src={activeImage.url}
            alt={activeImage.alt}
            className="max-w-[95vw] max-h-[85vh] object-contain rounded-lg shadow-2xl border border-[#262930]"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-4 text-sm text-[#F5F5F5] font-medium text-center max-w-2xl bg-[#191B20]/80 px-4 py-2 rounded-lg border border-[#262930]">
            {activeImage.caption}
          </p>
        </div>
      )}
    </div>
  );
};
