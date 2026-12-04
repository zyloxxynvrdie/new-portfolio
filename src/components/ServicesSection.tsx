import type { ComponentType } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Icon3DBrowser, Icon3DCubeNode, Icon3DServer } from './Icons3D';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  'web-dev': Icon3DBrowser,
  'backend-dev': Icon3DServer,
  'gaming-hosting': Icon3DCubeNode,
};

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E14] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              05 · Capabilities
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#090D16] dark:text-[#F8FAFC] sm:text-4xl">
              What I Do
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#475569] dark:text-[#94A3B8]">
            Practical engineering across web interfaces, backend APIs, and gaming
            community infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Icon3DBrowser;
            return (
              <article
                key={service.id}
                className="gsap-reveal group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#10141D] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#151B26] icon-3d-plate transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[#090D16] dark:text-[#F8FAFC]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200 dark:border-white/10 pt-5 text-xs text-slate-700 dark:text-slate-300">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#1D4ED8] dark:bg-[#3B82F6]"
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
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#151B26] px-4 py-2 text-xs font-semibold text-[#090D16] dark:text-[#F8FAFC] transition-colors hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white dark:hover:border-[#2563EB] dark:hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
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
