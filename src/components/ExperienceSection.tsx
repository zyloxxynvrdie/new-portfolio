import { JOURNEY_STEPS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#07090D] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mb-12 max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            04 · Experience
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#090D16] dark:text-[#F8FAFC] sm:text-4xl">
            Experience &amp; Journey
          </h2>
          <p className="mt-3 text-sm text-[#475569] dark:text-[#94A3B8] sm:text-base">
            How my curiosity for websites, backend code, and gaming communities
            shaped what I build today.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical Hairline Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[5px] top-2 w-px bg-slate-300 dark:bg-white/10 sm:left-[7px]"
          />

          <ol className="space-y-6">
            {JOURNEY_STEPS.map((step) => (
              <li key={step.id} className="gsap-reveal relative">
                {/* Architectural Milestone Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-6 h-3 w-3 rounded-[2px] border border-[#1D4ED8] dark:border-[#60A5FA] bg-[#2563EB] dark:bg-[#3B82F6] sm:-left-[31px]"
                />

                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10141D] p-6 transition-colors duration-200 hover:border-[#2563EB]/45 dark:hover:border-[#3B82F6]/45">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                      {step.phase}
                    </span>
                    <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                      {step.focus}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#090D16] dark:text-[#F8FAFC] sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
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
