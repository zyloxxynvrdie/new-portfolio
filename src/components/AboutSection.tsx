import { useState } from 'react';
import { Code2, Cpu, Gamepad2, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const ABOUT_CARDS = [
  {
    id: 'journey',
    title: 'Developer Journey',
    description:
      'Turning creative ideas into functional digital products with a focus on design, performance, and usability.',
    icon: Code2,
  },
  {
    id: 'tech',
    title: 'Exploring Technology',
    description:
      'Continuously learning modern web architectures, backend systems, and practical full-stack workflows.',
    icon: Cpu,
  },
  {
    id: 'building',
    title: 'Passion for Building',
    description:
      'Designing websites, automation tools, and local product concepts tailored to real communities.',
    icon: Layers,
  },
  {
    id: 'gaming',
    title: 'Gaming & Hosting',
    description:
      'Active in the gaming space and Minecraft server hosting industry as the founder of FlaggerHost.',
    icon: Gamepad2,
  },
];

export default function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-zinc-200 dark:border-white/10 bg-white dark:bg-[#09090D] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mb-12 max-w-2xl">
          <p className="font-pixel text-xs tracking-wider text-[#7E22CE] dark:text-[#C4A1FF]">
            ABOUT ME
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#09090D] dark:text-white sm:text-4xl">
            A Little About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Profile Image Frame */}
          <div className="gsap-reveal lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#120E1A] transition-colors duration-300">
              <div className="relative aspect-square w-full flex-1 overflow-hidden bg-[#171020]">
                {!imageError ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.profileAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#171020] to-[#09090D] p-8 text-center">
                    <span className="font-pixel text-3xl text-[#C4A1FF]">PA</span>
                    <p className="mt-3 text-sm text-[#A1A1AA]">PixelAayush · Nepal</p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-zinc-200 dark:border-white/10 px-5 py-4 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <span>Computer Science Student</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#09090D] dark:text-white">
                  Based in {PERSONAL_INFO.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Biography & Animated Info Cards */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="gsap-reveal space-y-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0 ? 'text-lg font-medium text-[#09090D] dark:text-white/90' : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.id}
                    className="gsap-reveal rounded-xl border border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#120E1A] p-5 transition-colors duration-200 hover:border-[#7E22CE]/50 dark:hover:border-[#A855F7]/50 hover:bg-[#F3F0FA] dark:hover:bg-[#171020]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDE8F7] dark:bg-[#171020] text-[#7E22CE] dark:text-[#C4A1FF]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-[#09090D] dark:text-white">
                        {card.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {card.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
