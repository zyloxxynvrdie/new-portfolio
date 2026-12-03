import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      if (!progressRef.current) return;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      progressRef.current.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-white/10 bg-[#F7F6FB]/90 dark:bg-[#09090D]/85 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark + Custom Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[#09090D] dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-md"
        >
          <span className="inline-flex h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-zinc-300 dark:border-[#A855F7]/50 bg-white dark:bg-[#171020]">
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

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm ${
                  isActive
                    ? 'text-[#09090D] dark:text-white'
                    : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090D] dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-center rounded-full bg-[#7E22CE] dark:bg-[#A855F7] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switcher Button + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to deep black theme'}
            aria-pressed={!isDark}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#171020] px-3.5 text-xs font-semibold text-[#09090D] dark:text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#7E22CE] dark:hover:border-[#A855F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#C4A1FF]" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#7E22CE]" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-300 dark:border-white/10 bg-white dark:bg-[#171020] text-[#09090D] dark:text-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#7E22CE] to-[#A855F7] dark:from-[#A855F7] dark:to-[#C4A1FF]"
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#09090D] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EDE8F7] dark:bg-[#171020] text-[#09090D] dark:text-white'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:bg-zinc-200/60 dark:hover:bg-white/5 hover:text-[#09090D] dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#7E22CE] dark:text-[#C4A1FF]">
                      Active
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
