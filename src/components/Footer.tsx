import { useState } from 'react';
import { Command, Github, MessageSquare, Youtube } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { NAV_ITEMS } from './Navbar';

const SOCIAL_ICONS: Record<string, typeof Github> = {
  github: Github,
  discord: MessageSquare,
  youtube: Youtube,
};

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export default function Footer({ onOpenCommandPalette }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-white dark:bg-[#09090D] py-12 transition-colors duration-300">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-200 dark:border-white/10 pb-8 lg:flex-row lg:items-center">
          {/* Brand & Description */}
          <div className="max-w-xs">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#09090D] dark:text-white"
            >
              <span className="inline-flex h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-zinc-300 dark:border-[#A855F7]/50 bg-[#F7F6FB] dark:bg-[#171020]">
                {!logoError ? (
                  <img
                    src={PERSONAL_INFO.brandLogo}
                    alt="PixelAayush logo"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center font-pixel text-xs text-[#7E22CE] dark:text-[#C4A1FF]">
                    P
                  </span>
                )}
              </span>
              <span>
                Pixel<span className="text-[#7E22CE] dark:text-[#A855F7]">Aayush</span>
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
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
                className="text-sm text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap transition-colors hover:text-[#09090D] dark:hover:text-white"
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
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#120E1A] px-3 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap shrink-0 transition-colors hover:border-[#7E22CE]/60 dark:hover:border-[#A855F7]/60 hover:text-[#09090D] dark:hover:text-white"
            >
              <Command className="h-3.5 w-3.5 text-[#7E22CE] dark:text-[#C4A1FF]" aria-hidden="true" />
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
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#120E1A] text-[#52525B] dark:text-[#A1A1AA] transition-colors hover:border-[#7E22CE]/60 dark:hover:border-[#A855F7]/60 hover:text-[#7E22CE] dark:hover:text-[#C4A1FF]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>&copy; 2026 PixelAayush. All rights reserved.</p>
          <p className="font-medium text-[#09090D] dark:text-white/80">
            Designed &amp; Built by PixelAayush.
          </p>
        </div>
      </div>
    </footer>
  );
}
