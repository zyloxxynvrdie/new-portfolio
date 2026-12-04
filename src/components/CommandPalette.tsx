import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  FolderKanban,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROJECTS, SOCIAL_LINKS } from '../data/portfolioData';
import { NAV_ITEMS } from './Navbar';

interface CommandPaletteProps {
  isOpen: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenProject: (projectId: string) => void;
}

interface CommandEntry {
  id: string;
  label: string;
  subtitle: string;
  group: 'Section' | 'Project' | 'Theme' | 'Social';
  href?: string;
  action?: () => void;
}

export default function CommandPalette({
  isOpen,
  theme,
  onClose,
  onToggleTheme,
  onNavigateSection,
  onOpenProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | HTMLAnchorElement | null)[]>([]);

  const allEntries = useMemo<CommandEntry[]>(() => {
    const sectionEntries: CommandEntry[] = NAV_ITEMS.map((item) => ({
      id: `section-${item.id}`,
      label: item.label,
      subtitle: `Jump to #${item.id}`,
      group: 'Section',
      action: () => {
        onNavigateSection(item.id);
        onClose();
      },
    }));

    const projectEntries: CommandEntry[] = PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      label: project.title,
      subtitle: `${project.galleryCategory} · ${project.stack.slice(0, 3).join(', ')}`,
      group: 'Project',
      action: () => {
        onOpenProject(project.id);
        onClose();
      },
    }));

    const themeEntry: CommandEntry = {
      id: 'toggle-theme',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Obsidian Dark Mode',
      subtitle: `Currently ${theme === 'dark' ? 'Obsidian Dark' : 'Light'} theme`,
      group: 'Theme',
      action: () => {
        onToggleTheme();
        onClose();
      },
    };

    const socialEntries: CommandEntry[] = SOCIAL_LINKS.map((link) => ({
      id: `social-${link.id}`,
      label: link.label,
      subtitle: link.handle,
      group: 'Social',
      href: link.href,
    }));

    return [...sectionEntries, ...projectEntries, themeEntry, ...socialEntries];
  }, [theme, onNavigateSection, onOpenProject, onToggleTheme, onClose]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries;
    return allEntries.filter(
      (entry) =>
        entry.label.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q),
    );
  }, [allEntries, query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen]);

  useEffect(() => {
    if (activeIndex >= filteredEntries.length) {
      setActiveIndex(0);
    }
  }, [filteredEntries.length, activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filteredEntries.length === 0 ? 0 : (prev + 1) % filteredEntries.length,
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filteredEntries.length === 0
            ? 0
            : (prev - 1 + filteredEntries.length) % filteredEntries.length,
        );
      } else if (event.key === 'Enter' && filteredEntries.length > 0) {
        const selected = filteredEntries[activeIndex];
        if (!selected) return;
        if (selected.action) {
          event.preventDefault();
          selected.action();
        } else if (selected.href) {
          event.preventDefault();
          itemRefs.current[activeIndex]?.click();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredEntries, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 dark:bg-black/80 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#10141D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a section, open a project, or toggle theme..."
            aria-label="Search quick actions"
            className="w-full bg-transparent text-sm text-[#090D16] dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick navigation"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-[#475569] dark:text-[#94A3B8] hover:text-[#090D16] dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filteredEntries.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#475569] dark:text-[#94A3B8]">
              No matching commands found.
            </div>
          ) : (
            <ul role="listbox" aria-label="Available commands" className="space-y-1">
              {filteredEntries.map((entry, idx) => {
                const isActive = idx === activeIndex;
                const Icon =
                  entry.group === 'Project'
                    ? FolderKanban
                    : entry.group === 'Theme'
                      ? theme === 'dark'
                        ? Sun
                        : Moon
                      : entry.group === 'Social'
                        ? ExternalLink
                        : Compass;

                const sharedClasses = `flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'bg-[#EFF6FF] dark:bg-[#151B26] text-[#090D16] dark:text-white'
                    : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#F8FAFC] dark:hover:bg-[#151B26]/70 hover:text-[#090D16] dark:hover:text-white'
                }`;

                const innerContent = (
                  <>
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#07090D] text-[#1D4ED8] dark:text-[#60A5FA]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block truncate text-sm font-medium text-[#090D16] dark:text-[#F8FAFC]">
                          {entry.label}
                        </span>
                        <span className="block truncate text-xs text-[#475569] dark:text-[#94A3B8]">
                          {entry.subtitle}
                        </span>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 text-xs text-[#1D4ED8] dark:text-[#60A5FA]">
                      <span className="font-mono text-[11px] opacity-80">
                        {entry.group}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    </div>
                  </>
                );

                return (
                  <li key={entry.id}>
                    {entry.href ? (
                      <a
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        href={entry.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={onClose}
                        className={sharedClasses}
                      >
                        {innerContent}
                      </a>
                    ) : (
                      <button
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={entry.action}
                        className={sharedClasses}
                      >
                        {innerContent}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Keyboard Hint Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#07090D] px-4 py-2.5 text-[11px] text-[#475569] dark:text-[#94A3B8]">
          <span>Use ↑↓ arrows to navigate, Enter to select</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
