import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import AboutSection from './components/AboutSection';
import CommandPalette from './components/CommandPalette';
import ContactSection from './components/ContactSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import IntroLoader from './components/IntroLoader';
import Navbar, { NAV_ITEMS } from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import SkillsSection from './components/SkillsSection';

gsap.registerPlugin(ScrollTrigger);

type ThemeMode = 'dark' | 'light';

function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    return window.localStorage.getItem('pixelaayush-theme') === 'light'
      ? 'light'
      : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntroOnLoad());
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');
  const [selectedTechFilter, setSelectedTechFilter] = useState<string | null>(null);
  const [pendingProjectId, setPendingProjectId] = useState<string | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  // Sync theme class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('pixelaayush-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Track Back to Top visibility after scrolling past hero
  useEffect(() => {
    const updateScrollVisibility = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    updateScrollVisibility();
    window.addEventListener('scroll', updateScrollVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollVisibility);
  }, []);

  // Track active navigation section while scrolling
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Smooth GSAP ScrollTrigger section and card reveals
  useEffect(() => {
    if (showIntro) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray<HTMLElement>('.gsap-reveal');
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.48,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            once: true,
          },
        });
      });

      const cards = gsap.utils.toArray<HTMLElement>('.project-card');
      cards.forEach((card, index) => {
        gsap.from(card, {
          y: 20,
          opacity: 0,
          duration: 0.48,
          delay: Math.min(index * 0.05, 0.2),
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 95%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, [showIntro]);

  const jumpToContactWithSubject = useCallback((subjectText: string) => {
    setPrefilledSubject(subjectText);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleSelectTechFilter = useCallback((tech: string) => {
    setSelectedTechFilter(tech);
    const projectsEl = document.getElementById('projects');
    projectsEl?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleOpenProjectFromPalette = useCallback((projectId: string) => {
    setPendingProjectId(projectId);
    const projectsEl = document.getElementById('projects');
    projectsEl?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleConsumeOpenProject = useCallback(() => {
    setPendingProjectId(null);
  }, []);

  const handleBackToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div
      ref={mainRef}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#07090D] text-[#090D16] dark:text-[#F8FAFC] transition-colors duration-300"
    >
      {showIntro && <IntroLoader onComplete={handleIntroComplete} />}

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection onSelectTechFilter={handleSelectTechFilter} />
        <ProjectsSection
          onInquireProject={(title) => jumpToContactWithSubject(`Project Inquiry: ${title}`)}
          selectedTech={selectedTechFilter}
          onClearTech={() => setSelectedTechFilter(null)}
          openProjectId={pendingProjectId}
          onConsumeOpenProject={handleConsumeOpenProject}
        />
        <ExperienceSection />
        <ServicesSection
          onSelectService={(service) => jumpToContactWithSubject(`Service Inquiry: ${service}`)}
        />
        <ContactSection prefilledSubject={prefilledSubject} />
      </main>

      <Footer onOpenCommandPalette={() => setCommandOpen(true)} />

      <CommandPalette
        isOpen={commandOpen}
        theme={theme}
        onClose={() => setCommandOpen(false)}
        onToggleTheme={handleToggleTheme}
        onNavigateSection={handleNavigateSection}
        onOpenProject={handleOpenProjectFromPalette}
      />

      {showBackToTop && (
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 dark:border-[#3B82F6]/40 bg-white/95 dark:bg-[#10141D]/95 text-[#1D4ED8] dark:text-[#60A5FA] shadow-lg backdrop-blur-md transition-colors hover:border-[#1D4ED8] dark:hover:border-[#3B82F6] hover:bg-[#EFF6FF] dark:hover:bg-[#151B26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
