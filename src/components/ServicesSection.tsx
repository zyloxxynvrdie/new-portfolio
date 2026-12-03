import { ArrowRight, Code2, Gamepad2, Server } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Code2> = {
  'web-dev': Code2,
  'backend-dev': Server,
  'gaming-hosting': Gamepad2,
};

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-zinc-200 dark:border-white/10 bg-white dark:bg-[#09090D] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-pixel text-xs tracking-wider text-[#7E22CE] dark:text-[#C4A1FF]">
              CAPABILITIES
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#09090D] dark:text-white sm:text-4xl">
              What I Do
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#52525B] dark:text-[#A1A1AA]">
            Practical engineering across web interfaces, backend APIs, and gaming
            community infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Code2;
            return (
              <article
                key={service.id}
                className="gsap-reveal flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#120E1A] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#7E22CE]/50 dark:hover:border-[#A855F7]/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#171020] text-[#7E22CE] dark:text-[#C4A1FF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#52525B] dark:text-[#A1A1AA]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#09090D] dark:text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-zinc-200 dark:border-white/10 pt-5 text-xs text-zinc-700 dark:text-[#E4E4E7]/85">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#7E22CE] dark:bg-[#A855F7]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#171020] px-4 py-2 text-xs font-semibold text-[#09090D] dark:text-white transition-colors hover:border-[#7E22CE] hover:bg-[#7E22CE] hover:text-white dark:hover:border-[#A855F7] dark:hover:bg-[#A855F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                  >
                    <span>Contact Me</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
