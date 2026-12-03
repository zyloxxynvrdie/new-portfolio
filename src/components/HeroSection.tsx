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
      className="relative overflow-hidden border-b border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#09090D] py-16 sm:py-24 lg:py-28 transition-colors duration-300"
    >
      {/* Subtle architectural purple backdrop glow + voxel grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-voxel-grid opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#A855F7]/10 dark:bg-[#A855F7]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Hero Copy & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="hero-reveal text-xs font-semibold tracking-wide text-[#7E22CE] dark:text-[#C4A1FF]">
              PixelAayush · FlaggerHost Founder · Nepal
            </p>

            <h1 className="hero-reveal mt-4 max-w-2xl text-balance text-4xl font-bold tracking-tight text-[#09090D] dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Building Digital Experiences That{' '}
              <span className="bg-gradient-to-r from-[#7E22CE] to-[#A855F7] dark:from-[#C4A1FF] dark:to-[#A855F7] bg-clip-text text-transparent">
                Stand Out.
              </span>
            </h1>

            <p className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA] sm:text-lg">
              {PERSONAL_INFO.heroIntro}
            </p>

            <div className="hero-reveal mt-5 flex items-center gap-2.5 text-sm sm:text-base">
              <span className="text-[#52525B] dark:text-[#A1A1AA]">Focused on:</span>
              <span className="font-pixel text-sm text-[#7E22CE] dark:text-[#C4A1FF] sm:text-base" aria-live="off">
                {typedText}
                <span aria-hidden="true" className="ml-0.5 inline-block h-4 w-2 bg-[#7E22CE] dark:bg-[#A855F7] align-middle" />
              </span>
            </div>

            {/* Action Buttons */}
            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7E22CE] dark:bg-[#A855F7] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#6B21A8] dark:hover:bg-[#9333EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#171020] px-5 py-2.5 text-sm font-semibold text-[#09090D] dark:text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#7E22CE] dark:hover:border-[#A855F7]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <Mail className="h-4 w-4 text-[#7E22CE] dark:text-[#C4A1FF]" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Developer Terminal */}
          <div className="hero-reveal flex flex-col lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#110D18] shadow-xl shadow-purple-950/5 dark:shadow-2xl dark:shadow-black/40 transition-colors duration-300 hover:border-[#7E22CE]/45 dark:hover:border-[#A855F7]/45">
              {/* Subtle animated light beam along the top edge of workspace */}
              <div aria-hidden="true" className="relative h-0.5 w-full overflow-hidden bg-transparent">
                <div
                  ref={scanBarRef}
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#A855F7] to-transparent opacity-80"
                />
              </div>

              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 bg-[#F3F0FA] dark:bg-[#171020] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-[#7E22CE] dark:text-[#C4A1FF]" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-[#09090D] dark:text-white">
                    workspace
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-pixel text-[10px] tracking-wider text-[#7E22CE] dark:text-[#C4A1FF]">
                    NEPAL · DEV
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    aria-label={`Copy ${activeTab.filename} snippet`}
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#09090D] px-2 py-1 text-[11px] font-medium text-[#09090D] dark:text-[#E4E4E7] transition-colors hover:border-[#7E22CE] dark:hover:border-[#A855F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#7E22CE] dark:text-[#C4A1FF]" aria-hidden="true" />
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
                className="flex items-center gap-1 overflow-x-auto border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0D0A12] px-2.5 py-2 sm:px-3"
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
                      className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] sm:px-3 sm:text-xs whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                        selected
                          ? 'bg-[#EDE8F7] dark:bg-[#171020] font-semibold text-[#7E22CE] dark:text-[#C4A1FF]'
                          : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090D] dark:hover:text-white'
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
                        className="w-4 shrink-0 select-none text-right tabular-nums text-zinc-400 dark:text-white/25 sm:w-5"
                      >
                        {idx + 1}
                      </span>
                      <span className="whitespace-pre-wrap break-words text-zinc-800 dark:text-[#E4E4E7] sm:whitespace-pre">
                        {line}
                        {idx === activeTab.lines.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-[#7E22CE] dark:bg-[#A855F7] align-middle"
                          />
                        )}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Subtle bottom summary row inside terminal */}
              <div className="flex items-center justify-between border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0D0A12] px-4 py-2.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <span>UTF-8 · TypeScript</span>
                <span className="font-mono font-medium text-[#7E22CE] dark:text-[#C4A1FF]">
                  PixelAayush
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Identity Strip below split */}
        <div className="hero-reveal mt-12 grid grid-cols-2 gap-4 border-t border-zinc-200 dark:border-white/10 pt-8 sm:grid-cols-3 lg:grid-cols-5">
          {PERSONAL_INFO.identities.map((identity, index) => (
            <div key={identity} className="space-y-1">
              <p className="font-mono text-[11px] font-medium tabular-nums text-[#7E22CE] dark:text-[#C4A1FF]">
                0{index + 1}
              </p>
              <p className="text-sm font-medium text-[#09090D] dark:text-white">
                {identity}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
