import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  X,
} from 'lucide-react';
import { getProjectStatusLabel, type ProjectItem } from '../utils/projectFilter';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  canNavigate?: boolean;
  onInquireProject: (projectTitle: string) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onNavigate,
  canNavigate = false,
  onInquireProject,
}: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && canNavigate && onNavigate) {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight' && canNavigate && onNavigate) {
        onNavigate('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onNavigate, canNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 dark:bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#10141D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              <span>{getProjectStatusLabel(project.status)}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-white/30">·</span>
              <span className="text-[#475569] dark:text-[#94A3B8]">
                {project.galleryCategory} · {project.category}
              </span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#090D16] dark:text-[#F8FAFC] sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {canNavigate && onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#151B26] text-[#475569] dark:text-[#94A3B8] transition-colors hover:border-slate-400 dark:hover:border-white/25 hover:text-[#090D16] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#151B26] text-[#475569] dark:text-[#94A3B8] transition-colors hover:border-slate-400 dark:hover:border-white/25 hover:text-[#090D16] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${project.title} details`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#151B26] text-[#475569] dark:text-[#94A3B8] transition-colors hover:border-slate-400 dark:hover:border-white/25 hover:text-[#090D16] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Media Showcase */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 dark:border-white/10 bg-[#10141D]">
          {!imageError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#10141D] to-[#07090D] p-8 text-center">
              <span className="font-display text-xl font-bold text-[#60A5FA]">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Body Content */}
        <div className="space-y-6 p-6">
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
            {project.details}
          </p>

          <div>
            <h4 className="text-xs font-semibold tracking-wide text-[#475569] dark:text-[#94A3B8]">
              Key Focus Areas
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#475569] dark:text-[#94A3B8]">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#1D4ED8] dark:bg-[#3B82F6]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 dark:border-white/10 pt-4">
            <h4 className="text-xs font-semibold tracking-wide text-[#475569] dark:text-[#94A3B8]">
              Technology Stack
            </h4>
            <p className="mt-2 font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              {project.stack.join(' · ')}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#151B26] px-4 py-2 text-xs font-semibold text-[#090D16] dark:text-[#F8FAFC] transition-colors hover:border-[#1D4ED8] dark:hover:border-[#3B82F6]"
                >
                  <FolderGit2 className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Repository link not publicly published
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquireProject(project.title);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1D4ED8] dark:bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] dark:hover:bg-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <span>Ask About This Project</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
