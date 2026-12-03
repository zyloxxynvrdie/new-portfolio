import { JOURNEY_STEPS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#0D0A14] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mb-12 max-w-2xl">
          <p className="font-pixel text-xs tracking-wider text-[#7E22CE] dark:text-[#C4A1FF]">
            TIMELINE
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#09090D] dark:text-white sm:text-4xl">
            Experience & Journey
          </h2>
          <p className="mt-3 text-sm text-[#52525B] dark:text-[#A1A1AA] sm:text-base">
            How my curiosity for websites, backend code, and gaming communities
            shaped what I build today.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical Hairline Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[5px] top-2 w-px bg-zinc-300 dark:bg-white/10 sm:left-[7px]"
          />

          <ol className="space-y-6">
            {JOURNEY_STEPS.map((step) => (
              <li key={step.id} className="gsap-reveal relative">
                {/* Voxel Block Milestone Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-6 h-3 w-3 rounded-[2px] border border-[#7E22CE] dark:border-[#C4A1FF] bg-[#9333EA] dark:bg-[#A855F7] sm:-left-[31px]"
                />

                <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#120E1A] p-6 transition-colors duration-200 hover:border-[#7E22CE]/45 dark:hover:border-[#A855F7]/45">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#7E22CE] dark:text-[#C4A1FF]">
                      {step.phase}
                    </span>
                    <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {step.focus}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#09090D] dark:text-white sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
