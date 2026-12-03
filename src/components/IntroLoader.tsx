import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PERSONAL_INFO } from '../data/portfolioData';

interface IntroLoaderProps {
  onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [exiting, setExiting] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleDismiss = () => {
    if (exiting) return;
    setExiting(true);
    const el = containerRef.current;
    if (!el) {
      onComplete();
      return;
    }
    gsap.to(el, {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.out',
      onComplete,
    });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const quickTimer = window.setTimeout(onComplete, 200);
      return () => window.clearTimeout(quickTimer);
    }

    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
        );
      }
      if (barRef.current) {
        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.95,
            ease: 'power2.inOut',
            transformOrigin: 'left center',
            onComplete: () => {
              if (containerRef.current) {
                gsap.to(containerRef.current, {
                  opacity: 0,
                  duration: 0.38,
                  ease: 'power2.out',
                  onComplete,
                });
              } else {
                onComplete();
              }
            },
          },
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="PixelAayush intro screen"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7F6FB] dark:bg-[#09090D] px-6 bg-voxel-grid transition-colors duration-300"
    >
      {/* Subtle minimal voxel particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[18%] top-[24%] h-2.5 w-2.5 rounded-[2px] bg-[#7E22CE]/25 dark:bg-[#A855F7]/35" />
        <div className="absolute right-[22%] top-[30%] h-2 w-2 rounded-[2px] bg-[#9333EA]/20 dark:bg-[#C4A1FF]/30" />
        <div className="absolute left-[28%] bottom-[26%] h-2 w-2 rounded-[2px] bg-[#9333EA]/20 dark:bg-[#C4A1FF]/25" />
        <div className="absolute right-[19%] bottom-[24%] h-3 w-3 rounded-[2px] bg-[#7E22CE]/25 dark:bg-[#A855F7]/30" />
      </div>

      <div ref={titleRef} className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        <div className="mb-5 h-16 w-16 overflow-hidden rounded-2xl border border-zinc-200 dark:border-[#A855F7]/40 bg-white dark:bg-[#171020] shadow-md">
          {!logoError ? (
            <img
              src={PERSONAL_INFO.brandLogo}
              alt="PixelAayush brand logo"
              onError={() => setLogoError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-pixel text-lg font-bold text-[#7E22CE] dark:text-[#C4A1FF]">
              PA
            </div>
          )}
        </div>

        <p className="font-pixel text-xl tracking-wide text-[#09090D] dark:text-white sm:text-2xl">
          Pixel<span className="text-[#7E22CE] dark:text-[#A855F7]">Aayush</span>
        </p>
        <p className="mt-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
          Web Developer · FlaggerHost Founder · Nepal
        </p>

        <div
          aria-hidden="true"
          className="mt-7 h-1 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10"
        >
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#7E22CE] to-[#A855F7] dark:from-[#A855F7] dark:to-[#C4A1FF]"
          />
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          className="mt-7 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#171020]/70 px-4 py-2 text-xs font-medium text-[#7E22CE] dark:text-[#C4A1FF] transition-colors hover:border-[#7E22CE] dark:hover:border-[#A855F7] hover:text-[#09090D] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
