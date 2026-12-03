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
      className="border-b border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#0D0A14] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-pixel text-xs tracking-wider text-[#7E22CE] dark:text-[#C4A1FF]">
              TECH STACK
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#09090D] dark:text-white sm:text-4xl">
              Skills & Technologies
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#52525B] dark:text-[#A1A1AA]">
            Select any tagged technology below to jump straight to projects built
            with it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div
              key={category.id}
              className="gsap-reveal rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#120E1A] p-6 transition-colors duration-200 hover:border-[#7E22CE]/45 dark:hover:border-[#A855F7]/45"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#09090D] dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    {category.subtitle}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium tabular-nums text-[#7E22CE] dark:text-[#C4A1FF]">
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
                          className="group flex w-full items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#171020]/60 px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7E22CE]/65 dark:hover:border-[#A855F7]/65 hover:bg-[#F3F0FA] dark:hover:bg-[#171020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white dark:bg-[#09090D] text-[#7E22CE] dark:text-[#C4A1FF] transition-colors group-hover:text-[#6B21A8] dark:group-hover:text-[#A855F7]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="truncate text-sm font-medium text-[#09090D] dark:text-white">
                              {tech}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#7E22CE] dark:text-[#C4A1FF]">
                            {matchCount}
                          </span>
                        </button>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={tech}
                      className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#171020]/60 px-4 py-3"
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white dark:bg-[#09090D] text-[#7E22CE] dark:text-[#C4A1FF]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-[#09090D] dark:text-white">
                        {tech}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
