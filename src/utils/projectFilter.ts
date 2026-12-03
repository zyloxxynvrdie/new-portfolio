export type ProjectStatus = 'ongoing' | 'concept' | 'completed';
export type ProjectGalleryCategory = 'Hosting' | 'Web App' | 'Concept';
export type ProjectCategoryFilter = 'all' | ProjectGalleryCategory;

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  status: ProjectStatus;
  galleryCategory: ProjectGalleryCategory;
  category: string;
  stack: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ProjectFilterCriteria {
  category: ProjectCategoryFilter;
  query?: string;
  tech?: string | null;
}

export function filterProjectsByCategory(
  projects: readonly ProjectItem[],
  filter: ProjectCategoryFilter,
): ProjectItem[] {
  if (filter === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.galleryCategory === filter);
}

export function filterProjects(
  projects: readonly ProjectItem[],
  criteria: ProjectFilterCriteria,
): ProjectItem[] {
  const normalizedQuery = criteria.query?.trim().toLowerCase() ?? '';
  const normalizedTech = criteria.tech?.trim().toLowerCase() ?? '';

  return projects.filter((project) => {
    if (criteria.category !== 'all' && project.galleryCategory !== criteria.category) {
      return false;
    }

    if (
      normalizedTech &&
      !project.stack.some((item) => item.toLowerCase() === normalizedTech)
    ) {
      return false;
    }

    if (normalizedQuery) {
      const searchable = [
        project.title,
        project.summary,
        project.category,
        project.galleryCategory,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function getAdjacentProject(
  projects: readonly ProjectItem[],
  currentId: string,
  direction: 'prev' | 'next',
): ProjectItem | null {
  if (projects.length <= 1) return null;
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) return null;
  const targetIndex =
    direction === 'next'
      ? (index + 1) % projects.length
      : (index - 1 + projects.length) % projects.length;
  return projects[targetIndex];
}

export function getProjectCountForTech(
  projects: readonly ProjectItem[],
  tech: string,
): number {
  const normalized = tech.trim().toLowerCase();
  return projects.filter((project) =>
    project.stack.some((item) => item.toLowerCase() === normalized),
  ).length;
}

export function getProjectStatusLabel(status: ProjectStatus): string {
  switch (status) {
    case 'completed':
      return 'Completed';
    case 'ongoing':
      return 'Ongoing Project';
    case 'concept':
      return 'Concept';
  }
}
