import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Check, Copy, Mail, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface TerminalTab {
  id: string;
  filename: string;
  lines: string[];
}

const TERMINAL_TABS: TerminalTab[] = [
  {
    id: 'profile',
    filename: 'pixelaayush.ts',
    lines: [
      'export const developer = {',
      '  brand: "PixelAayush",',
      '  location: "Nepal",',
      '  roles: [',
      '    "Web Developer",',
      '    "Minecraft Hosting Owner",',
      '    "Computer Science Student",',
      '  ],',
      '  ventures: ["FlaggerHost", "Astrixra"],',
      '  focus: "Design, performance & usability",',
      '};',
    ],
  },
  {
    id: 'flaggerhost',
    filename: 'flaggerhost.config.ts',
    lines: [
      'export const flaggerHost = {',
      '  name: "FlaggerHost",',
      '  domain: "Minecraft Game Server Hosting",',
      '  mission: [',
      '    "Affordable hosting plans",',
      '    "Reliable uptime for communities",',
      '    "Player-first server experience",',
      '  ],',
      '  status: "Ongoing Brand",',
      '};',
    ],
  },
  {
    id: 'stack',
    filename: 'stack.json',
    lines: [
      '{',
      '  "frontend": [',
      '    "HTML5", "CSS3", "JavaScript",',
      '    "Tailwind CSS"',
      '  ],',
      '  "backend": ["PHP", "Node.js", "Express.js"],',
      '  "databases": ["MySQL", "PostgreSQL"],',
      '  "motion": "GSAP + ScrollTrigger",',
      '  "workflow": ["Git", "GitHub", "VS Code"]',
      '}',
    ],
  },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const scanBarRef = useRef<HTMLDivElement>(null);
  const codeListRef = useRef<HTMLOListElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(PERSONAL_INFO.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTabId, setActiveTabId] = useState('profile');
  const [copiedCode, setCopiedCode] = useState(false);

  // Typing animation cycling through roles
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedText(PERSONAL_INFO.typingRoles[0]);
      return;
    }

    const currentWord = PERSONAL_INFO.typingRoles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && typedText === currentWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.typingRoles.length);
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, typedText.length - 1)
        : currentWord.slice(0, typedText.length + 1);
      timeoutId = window.setTimeout(
        () => setTypedText(nextText),
        isDeleting ? 40 : 75,
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedText, isDeleting, roleIndex]);

  // GSAP Hero text reveal & subtle workspace accent shimmer
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (scanBarRef.current) {
        gsap.fromTo(
          scanBarRef.current,
          { xPercent: -100 },
          {
            xPercent: 220,
            duration: 3.4,
            repeat: -1,
            ease: 'sine.inOut',
          },
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // GSAP staggered code-line reveal whenever workspace tab switches
  useEffect(() => {
    setCopiedCode(false);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !codeListRef.current) return;

    const lineEls = codeListRef.current.querySelectorAll('.workspace-line');
    if (lineEls.length === 0) return;

    gsap.killTweensOf(lineEls);
    const tween = gsap.fromTo(
      lineEls,
      { opacity: 0, x: -10 },
      {
        opacity: 1,
        x: 0,
        duration: 0.28,
        stagger: 0.028,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
    );

    return () => {
      tween.kill();
    };
  }, [activeTabId]);

  const activeTab =
    TERMINAL_TABS.find((tab) => tab.id === activeTabId) ?? TERMINAL_TABS[0];

  const handleCopySnippet = async () => {
    const snippet = activeTab.lines.join('\n');
    let succeeded = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(snippet);
        succeeded = true;
      }
    } catch {
      succeeded = false;
    }

    if (!succeeded) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = snippet;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        succeeded = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        succeeded = false;
      }
    }

    if (succeeded) {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden border-b border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#07090D] py-16 sm:py-24 lg:py-28 transition-colors duration-300"
    >
      {/* Subtle architectural Cobalt studio grid & horizon glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-studio-grid opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#3B82F6]/10 dark:bg-[#2563EB]/14 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Hero Copy & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="hero-reveal font-mono text-xs font-medium tracking-wide text-[#1D4ED8] dark:text-[#60A5FA]">
              PixelAayush · FlaggerHost Founder · Nepal
            </p>

            <h1 className="hero-reveal mt-4 max-w-2xl text-balance font-display text-4xl font-bold tracking-tight text-[#090D16] dark:text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Building Digital Experiences That{' '}
              <span className="bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9] dark:from-[#93C5FD] dark:via-[#60A5FA] dark:to-[#3B82F6] bg-clip-text text-transparent">
                Stand Out.
              </span>
            </h1>

            <p className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-lg">
              {PERSONAL_INFO.heroIntro}
            </p>

            <div className="hero-reveal mt-5 flex items-center gap-2.5 text-sm sm:text-base">
              <span className="text-[#475569] dark:text-[#94A3B8]">Focused on:</span>
              <span className="font-mono text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA] sm:text-base" aria-live="off">
                {typedText}
                <span aria-hidden="true" className="ml-0.5 inline-block h-4 w-2 bg-[#1D4ED8] dark:bg-[#3B82F6] align-middle" />
              </span>
            </div>

            {/* Action Buttons */}
            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] dark:bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E40AF] dark:hover:bg-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#10141D] px-5 py-2.5 text-sm font-semibold text-[#090D16] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 transition-colors hover:border-[#1D4ED8] dark:hover:border-[#3B82F6]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <Mail className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Developer Terminal */}
          <div className="hero-reveal flex flex-col lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1119] shadow-xl shadow-slate-900/5 dark:shadow-2xl dark:shadow-black/50 transition-colors duration-300 hover:border-[#2563EB]/45 dark:hover:border-[#3B82F6]/45">
              {/* Subtle animated light beam along the top edge of workspace */}
              <div aria-hidden="true" className="relative h-0.5 w-full overflow-hidden bg-transparent">
                <div
                  ref={scanBarRef}
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent opacity-80"
                />
              </div>

              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 bg-[#F1F5F9] dark:bg-[#121722] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-[#090D16] dark:text-[#F8FAFC]">
                    workspace
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                    Nepal · Dev
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    aria-label={`Copy ${activeTab.filename} snippet`}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-white/15 bg-white dark:bg-[#07090D] px-2 py-1 text-[11px] font-medium text-[#090D16] dark:text-slate-200 transition-colors hover:border-[#1D4ED8] dark:hover:border-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Interactive File Tabs */}
              <div
                role="tablist"
                aria-label="Developer profile files"
                className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#090C12] px-2.5 py-2 sm:px-3"
              >
                {TERMINAL_TABS.map((tab) => {
                  const selected = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] sm:px-3 sm:text-xs whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                        selected
                          ? 'bg-[#EFF6FF] dark:bg-[#172554]/50 font-semibold text-[#1D4ED8] dark:text-[#60A5FA]'
                          : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#090D16] dark:hover:text-white'
                      }`}
                    >
                      {tab.filename}
                    </button>
                  );
                })}
              </div>

              {/* Code Lines */}
              <div
                role="tabpanel"
                aria-label={activeTab.filename}
                className="flex-1 overflow-x-auto p-4 font-mono text-[11px] leading-6 sm:p-5 sm:text-[13px]"
              >
                <ol ref={codeListRef} className="space-y-0.5">
                  {activeTab.lines.map((line, idx) => (
                    <li
                      key={`${activeTab.id}-${idx}`}
                      className="workspace-line flex gap-3 sm:gap-4"
                    >
                      <span
                        aria-hidden="true"
                        className="w-4 shrink-0 select-none text-right tabular-nums text-slate-400 dark:text-slate-600 sm:w-5"
                      >
                        {idx + 1}
                      </span>
                      <span className="whitespace-pre-wrap break-words text-slate-800 dark:text-slate-200 sm:whitespace-pre">
                        {line}
                        {idx === activeTab.lines.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-[#1D4ED8] dark:bg-[#3B82F6] align-middle"
                          />
                        )}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Subtle bottom summary row inside terminal */}
              <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#090C12] px-4 py-2.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                <span>UTF-8 · TypeScript</span>
                <span className="font-mono font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                  PixelAayush
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Identity Strip below split */}
        <div className="hero-reveal mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-white/10 pt-8 sm:grid-cols-3 lg:grid-cols-5">
          {PERSONAL_INFO.identities.map((identity, index) => (
            <div key={identity} className="space-y-1">
              <p className="font-mono text-[11px] font-medium tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                0{index + 1}
              </p>
              <p className="text-sm font-medium text-[#090D16] dark:text-[#F8FAFC]">
                {identity}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
