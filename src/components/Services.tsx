import {
  Anchor,
  ArrowUpRight,
  Check,
  Crown,
  Siren,
  Smile,
  Sparkles,
  Sun,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ServiceIcon } from '../config/clinicConfig';
import { clinicConfig } from '../config/clinicConfig';
import { buildWhatsAppUrl, whatsappMessages } from '../utils/contact';
import { SectionHeading } from './SectionHeading';

const icons: Record<ServiceIcon, LucideIcon> = {
  orthodontics: Smile,
  smile: Sparkles,
  implants: Anchor,
  rehab: Crown,
  whitening: Sun,
  emergency: Siren,
};

export function Services() {
  const { services, sections } = clinicConfig;

  return (
    <section
      id="tratamientos"
      aria-labelledby="services-title"
      className="scroll-mt-24 bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="services-title"
          eyebrow={sections.services.eyebrow}
          title={sections.services.title}
          description={sections.services.description}
        />

        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon];

            return (
              <article
                key={service.title}
                className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark transition-colors duration-300 group-hover:bg-brand-dark group-hover:text-white">
                    <Icon
                      className="size-[22px]"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    className="font-display text-lg text-muted"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 text-[17px] font-bold tracking-[-0.01em] text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-body">
                  {service.description}
                </p>

                <div className="mt-4 flex items-start gap-2 rounded-2xl bg-canvas px-3.5 py-3">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-brand-dark"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span className="text-[13px] font-medium leading-5 text-ink">
                    {service.benefit}
                  </span>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    whatsappMessages.service(service.title),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Consultar por WhatsApp sobre ${service.title}`}
                  className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 text-[13px] font-bold text-brand-dark transition-colors hover:text-brand-deep"
                >
                  Consultar por WhatsApp
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-1.5 text-center sm:flex-row sm:gap-2">
          <p className="text-sm text-muted">{sections.services.note}</p>
          <a
            href={buildWhatsAppUrl(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-bold text-brand-dark underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-deep hover:decoration-brand"
          >
            {sections.services.noteCta}
          </a>
        </div>
      </div>
    </section>
  );
}
