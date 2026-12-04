import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, FolderGit2, Search, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import {
  filterProjects,
  filterProjectsByCategory,
  getAdjacentProject,
  getProjectStatusLabel,
  type ProjectCategoryFilter,
  type ProjectItem,
} from '../utils/projectFilter';
import ProjectModal from './ProjectModal';

interface ProjectsSectionProps {
  onInquireProject: (projectTitle: string) => void;
  selectedTech?: string | null;
  onClearTech?: () => void;
  openProjectId?: string | null;
  onConsumeOpenProject?: () => void;
}

const FILTER_OPTIONS: { key: ProjectCategoryFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'Hosting', label: 'Hosting' },
  { key: 'Web App', label: 'Web App' },
  { key: 'Concept', label: 'Concept' },
];

function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#10141D] to-[#07090D] p-6 text-center">
        <span className="font-display text-base font-bold text-[#60A5FA]">
          {project.title}
        </span>
        <span className="mt-1 text-xs text-[#94A3B8]">{project.category}</span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
    />
  );
}

export default function ProjectsSection({
  onInquireProject,
  selectedTech = null,
  onClearTech,
  openProjectId = null,
  onConsumeOpenProject,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  const visibleProjects = filterProjects(PROJECTS, {
    category: filter,
    query: searchQuery,
    tech: selectedTech,
  });

  // Open project modal when requested externally (e.g. from Command Palette)
  useEffect(() => {
    if (!openProjectId) return;
    const target = PROJECTS.find((p) => p.id === openProjectId);
    if (target) {
      setSelectedProject(target);
    }
    onConsumeOpenProject?.();
  }, [openProjectId, onConsumeOpenProject]);

  // Smooth GSAP entrance transition whenever filter/search/tech changes
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.project-card');
    if (cards.length === 0) return;

    gsap.killTweensOf(cards);
    const tween = gsap.fromTo(
      cards,
      { opacity: 0, y: 16, scale: 0.985 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.36,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
    );

    return () => {
      tween.kill();
    };
  }, [filter, searchQuery, selectedTech]);

  const handleFilterChange = (nextFilter: ProjectCategoryFilter) => {
    if (nextFilter === filter) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) {
      setFilter(nextFilter);
      return;
    }

    const cards = gridRef.current.querySelectorAll('.project-card');
    if (cards.length === 0) {
      setFilter(nextFilter);
      return;
    }

    gsap.killTweensOf(cards);
    gsap.to(cards, {
      opacity: 0,
      y: 10,
      scale: 0.985,
      duration: 0.16,
      ease: 'power2.in',
      onComplete: () => {
        setFilter(nextFilter);
      },
    });
  };

  const handleResetFilters = () => {
    setFilter('all');
    setSearchQuery('');
    onClearTech?.();
  };

  const hasActiveFilters =
    filter !== 'all' || searchQuery.trim().length > 0 || Boolean(selectedTech);

  const modalNavList =
    selectedProject && visibleProjects.some((p) => p.id === selectedProject.id)
      ? visibleProjects
      : PROJECTS;

  return (
    <section
      id="projects"
      className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E14] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mb-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              03 · Selected Work
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#090D16] dark:text-[#F8FAFC] sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 text-sm text-[#475569] dark:text-[#94A3B8] sm:text-base">
              Filter by category, search by keyword, or select a technology from
              above to inspect specific builds.
            </p>
          </div>

          {/* Interactive Category Filter Gallery Bar */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#10141D] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = filter === option.key;
              const count = filterProjectsByCategory(PROJECTS, option.key).length;
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleFilterChange(option.key)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    isSelected
                      ? 'bg-[#1D4ED8] dark:bg-[#2563EB] text-white shadow-sm'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#090D16] dark:hover:text-white'
                  }`}
                >
                  {option.label}{' '}
                  <span className="ml-1 font-mono tabular-nums opacity-80">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Active Tech Filter Row */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569] dark:text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or stack..."
              aria-label="Search projects or stack"
              className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#10141D] py-2.5 pl-10 pr-9 text-sm text-[#090D16] dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#475569] dark:text-[#94A3B8] hover:text-[#090D16] dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#475569] dark:text-[#94A3B8]">
            {selectedTech && (
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#1D4ED8]/35 dark:border-[#3B82F6]/40 bg-[#EFF6FF] dark:bg-[#172554]/50 px-3 py-1.5 text-[#090D16] dark:text-[#F8FAFC]">
                <span>
                  Technology:{' '}
                  <strong className="font-mono text-[#1D4ED8] dark:text-[#60A5FA]">
                    {selectedTech}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => onClearTech?.()}
                  aria-label={`Clear ${selectedTech} technology filter`}
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#090D16] dark:hover:text-white"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              </div>
            )}

            <span className="font-mono tabular-nums">
              Showing {visibleProjects.length} of {PROJECTS.length}
            </span>
          </div>
        </div>

        {/* Project Cards Grid or Empty State */}
        {visibleProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#10141D] p-12 text-center">
            <p className="font-display text-base font-semibold text-[#090D16] dark:text-[#F8FAFC]">
              No projects match your current filters.
            </p>
            <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">
              Try clearing your search term, category filter, or selected technology.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1D4ED8] dark:bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] dark:hover:bg-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleProjects.map((project, index) => {
              const isLeadCard =
                filter === 'all' &&
                searchQuery.trim().length === 0 &&
                !selectedTech &&
                index === 0;
              return (
                <article
                  key={project.id}
                  className={`project-card group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#10141D] transition-colors duration-200 hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/50 ${
                    isLeadCard ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                  }`}
                >
                  {/* Thumbnail */}
                  <div
                    className={`relative aspect-[4/3] overflow-hidden bg-[#10141D] ${
                      isLeadCard ? 'md:col-span-6 md:aspect-auto md:min-h-[320px]' : ''
                    }`}
                  >
                    <ProjectThumbnail project={project} />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 dark:from-[#10141D]/60 via-transparent to-transparent"
                    />
                  </div>

                  {/* Details */}
                  <div
                    className={`flex flex-1 flex-col justify-between p-6 ${
                      isLeadCard ? 'md:col-span-6 md:p-8' : ''
                    }`}
                  >
                    <div>
                      {/* Clean Unboxed Status & Category Metadata */}
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={
                            project.status === 'ongoing'
                              ? 'font-semibold text-[#1D4ED8] dark:text-[#60A5FA]'
                              : 'font-medium text-[#475569] dark:text-[#94A3B8]'
                          }
                        >
                          {getProjectStatusLabel(project.status)}
                        </span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-white/25">
                          ·
                        </span>
                        <span className="text-[#475569] dark:text-[#94A3B8]">
                          {project.galleryCategory}
                        </span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-white/25">
                          ·
                        </span>
                        <span className="text-[#475569] dark:text-[#94A3B8]">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#090D16] dark:text-[#F8FAFC] sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                        {project.summary}
                      </p>

                      <p className="mt-4 font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]/90">
                        {project.stack.join(' · ')}
                      </p>
                    </div>

                    {/* Card Footer Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 dark:border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] dark:bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E40AF] dark:hover:bg-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#151B26] px-4 py-2 text-xs font-medium text-[#090D16] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 transition-colors hover:border-[#1D4ED8] dark:hover:border-[#3B82F6]"
                        >
                          <FolderGit2 className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        canNavigate={modalNavList.length > 1}
        onNavigate={(direction) => {
          if (!selectedProject) return;
          const adjacent = getAdjacentProject(modalNavList, selectedProject.id, direction);
          if (adjacent) {
            setSelectedProject(adjacent);
          }
        }}
        onInquireProject={onInquireProject}
      />
    </section>
  );
}
