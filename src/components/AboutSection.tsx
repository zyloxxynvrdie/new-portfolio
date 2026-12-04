import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Icon3DChip, Icon3DCode, Icon3DCubeNode, Icon3DLayers } from './Icons3D';

const ABOUT_CARDS = [
  {
    id: 'journey',
    title: 'Developer Journey',
    description:
      'Turning creative ideas into functional digital products with a focus on design, performance, and usability.',
    icon: Icon3DCode,
  },
  {
    id: 'tech',
    title: 'Exploring Technology',
    description:
      'Continuously learning modern web architectures, backend systems, and practical full-stack workflows.',
    icon: Icon3DChip,
  },
  {
    id: 'building',
    title: 'Passion for Building',
    description:
      'Designing websites, automation tools, and local product concepts tailored to real communities.',
    icon: Icon3DLayers,
  },
  {
    id: 'gaming',
    title: 'Gaming & Hosting',
    description:
      'Active in the gaming space and Minecraft server hosting industry as the founder of FlaggerHost.',
    icon: Icon3DCubeNode,
  },
];

export default function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E14] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mb-12 max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            01 · About
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#090D16] dark:text-[#F8FAFC] sm:text-4xl">
            A Little About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Profile Image Frame */}
          <div className="gsap-reveal lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#10141D] transition-colors duration-300">
              <div className="relative aspect-square w-full flex-1 overflow-hidden bg-[#10141D]">
                {!imageError ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.profileAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#10141D] to-[#07090D] p-8 text-center">
                    <span className="font-display text-3xl font-bold text-[#60A5FA]">PA</span>
                    <p className="mt-3 text-sm text-[#94A3B8]">PixelAayush · Nepal</p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/10 px-5 py-4 text-xs text-[#475569] dark:text-[#94A3B8]">
                <span>Computer Science Student</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#090D16] dark:text-[#F8FAFC]">
                  Based in {PERSONAL_INFO.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Biography & Info Cards */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="gsap-reveal space-y-4 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0 ? 'text-lg font-medium text-[#090D16] dark:text-slate-100' : ''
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
                    className="gsap-reveal rounded-xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#10141D] p-5 transition-colors duration-200 hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/50 hover:bg-[#F1F5F9] dark:hover:bg-[#151B26]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#151B26] icon-3d-plate">
                        <Icon className="h-7 w-7" />
                      </span>
                      <h3 className="font-display text-base font-semibold text-[#090D16] dark:text-[#F8FAFC]">
                        {card.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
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
