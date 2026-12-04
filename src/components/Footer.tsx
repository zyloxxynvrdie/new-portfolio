import { useState, type ComponentType } from 'react';
import { Command, Github, Youtube } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { DiscordBrandIcon } from './Icons3D';
import { NAV_ITEMS } from './Navbar';

const SOCIAL_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  github: Github,
  discord: DiscordBrandIcon,
  youtube: Youtube,
};

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export default function Footer({ onOpenCommandPalette }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-white dark:bg-[#0B0E14] py-12 transition-colors duration-300">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-200 dark:border-white/10 pb-8 lg:flex-row lg:items-center">
          {/* Brand & Description */}
          <div className="max-w-xs">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#090D16] dark:text-[#F8FAFC]"
            >
              <span className="inline-flex h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-slate-300 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#10141D]">
                {!logoError ? (
                  <img
                    src={PERSONAL_INFO.brandLogo}
                    alt="PixelAayush logo"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center font-display text-xs text-[#1D4ED8] dark:text-[#60A5FA]">
                    P
                  </span>
                )}
              </span>
              <span>
                Pixel<span className="text-[#1D4ED8] dark:text-[#3B82F6]">Aayush</span>
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              Web Developer, FlaggerHost Founder, and Computer Science student
              from Nepal building modern websites and gaming community tools.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-[#475569] dark:text-[#94A3B8] whitespace-nowrap transition-colors hover:text-[#090D16] dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Icons & Quick Jump */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open quick navigation palette"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#10141D] px-3 text-xs font-medium text-[#475569] dark:text-[#94A3B8] whitespace-nowrap shrink-0 transition-colors hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 hover:text-[#090D16] dark:hover:text-white"
            >
              <Command className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>Quick Jump</span>
              <span className="font-mono text-[10px] opacity-75">Ctrl+K</span>
            </button>

            {SOCIAL_LINKS.map((item) => {
              const Icon = SOCIAL_ICONS[item.id] ?? Github;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.handle}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#10141D] text-[#475569] dark:text-[#94A3B8] icon-3d-plate transition-colors hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8] sm:flex-row sm:items-center">
          <p>&copy; 2026 PixelAayush. All rights reserved.</p>
          <p className="font-medium text-[#090D16] dark:text-slate-200">
            Designed &amp; Built by PixelAayush.
          </p>
        </div>
      </div>
    </footer>
  );
}
