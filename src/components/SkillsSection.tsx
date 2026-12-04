import {
  Braces,
  Code,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Server,
  Sparkles,
  TerminalSquare,
  Wind,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';
import { getProjectCountForTech } from '../utils/projectFilter';
import { Icon3DBrowser, Icon3DDatabase, Icon3DServer, Icon3DTools } from './Icons3D';

const CATEGORY_3D_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  frontend: Icon3DBrowser,
  backend: Icon3DServer,
  database: Icon3DDatabase,
  tools: Icon3DTools,
};

const SKILL_ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  HTML5: FileCode2,
  CSS3: Layers,
  JavaScript: Braces,
  'Responsive Web Design': Globe,
  PHP: Code,
  'Node.js': Server,
  'Express.js': TerminalSquare,
  MySQL: Database,
  PostgreSQL: Database,
  Git: GitBranch,
  GitHub: Github,
  'VS Code': Code,
  GSAP: Sparkles,
  'Tailwind CSS': Wind,
};

interface SkillsSectionProps {
  onSelectTechFilter: (tech: string) => void;
}

export default function SkillsSection({ onSelectTechFilter }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="border-b border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#07090D] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              02 · Tech Stack
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#090D16] dark:text-[#F8FAFC] sm:text-4xl">
              Skills & Technologies
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#475569] dark:text-[#94A3B8]">
            Select any tagged technology below to jump straight to projects built
            with it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = CATEGORY_3D_ICONS[category.id] ?? Icon3DTools;
            return (
            <div
              key={category.id}
              className="gsap-reveal rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10141D] p-6 transition-colors duration-200 hover:border-[#2563EB]/45 dark:hover:border-[#3B82F6]/45"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#151B26] icon-3d-plate">
                    <CategoryIcon className="h-7 w-7" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-[#090D16] dark:text-[#F8FAFC]">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[#475569] dark:text-[#94A3B8]">
                      {category.subtitle}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                  0{idx + 1}
                </span>
              </div>

              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {category.items.map((tech) => {
                  const Icon = SKILL_ICON_MAP[tech] ?? Code;
                  const matchCount = getProjectCountForTech(PROJECTS, tech);

                  if (matchCount > 0) {
                    return (
                      <li key={tech}>
                        <button
                          type="button"
                          onClick={() => onSelectTechFilter(tech)}
                          aria-label={`Filter projects using ${tech} (${matchCount} ${matchCount === 1 ? 'project' : 'projects'})`}
                          className="group flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#151B26]/80 px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/65 dark:hover:border-[#3B82F6]/65 hover:bg-[#EFF6FF] dark:hover:bg-[#151B26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white dark:bg-[#07090D] text-[#1D4ED8] dark:text-[#60A5FA] transition-colors group-hover:text-[#1E40AF] dark:group-hover:text-[#3B82F6]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="truncate text-sm font-medium text-[#090D16] dark:text-[#F8FAFC]">
                              {tech}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                            {matchCount}
                          </span>
                        </button>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={tech}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#151B26]/80 px-4 py-3"
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white dark:bg-[#07090D] text-[#1D4ED8] dark:text-[#60A5FA]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-[#090D16] dark:text-[#F8FAFC]">
                        {tech}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
