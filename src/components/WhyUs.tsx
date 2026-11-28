import { Award, CreditCard, HeartPulse } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { DifferentialIcon } from '../config/clinicConfig';
import { clinicConfig } from '../config/clinicConfig';
import { whatsappMessages } from '../utils/contact';
import { SectionHeading } from './SectionHeading';
import { WhatsAppButton } from './WhatsAppButton';

const icons: Record<DifferentialIcon, LucideIcon> = {
  experience: Award,
  financing: CreditCard,
  comfort: HeartPulse,
};

export function WhyUs() {
  const { differentials, sections, stats } = clinicConfig;
  const yearsOfExperience = stats.yearsExperience ?? 0;
  const summaryStats = [
    {
      value:
        yearsOfExperience > 0
          ? `${yearsOfExperience}+`
          : `${stats.specialists}`,
      label:
        yearsOfExperience > 0 ? 'Años de experiencia' : 'Especialistas',
    },
    {
      value: `${stats.googleRating}`,
      label: 'Calificación en Google',
    },
    {
      value: `${stats.reviewCount}`,
      label: 'Reseñas verificadas',
    },
  ];

  return (
    <section
      id="nosotros"
      aria-labelledby="why-us-title"
      className="scroll-mt-24 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink shadow-soft lg:grid lg:grid-cols-[1.03fr_0.97fr]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-40 size-[28rem] rounded-full bg-brand/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 left-1/3 size-96 rounded-full border border-white/[0.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-56 left-1/3 size-[30rem] rounded-full border border-white/[0.04]"
          />

          <div className="relative flex flex-col p-7 sm:p-10 lg:p-12">
            <SectionHeading
              id="why-us-title"
              eyebrow={sections.whyUs.eyebrow}
              title={sections.whyUs.title}
              description={sections.whyUs.description}
              inverse
              compact
            />

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {summaryStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={
                    index > 0
                      ? 'border-l border-white/10 pl-4 sm:pl-5'
                      : ''
                  }
                >
                  <p className="font-display text-3xl leading-none text-white sm:text-[2.25rem]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[10px] font-bold uppercase leading-4 tracking-[0.12em] text-white/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-8">
              <WhatsAppButton
                message={whatsappMessages.general}
                variant="light"
                className="w-full sm:w-auto"
              >
                {sections.whyUs.cta}
              </WhatsAppButton>
            </div>
          </div>

          <div className="relative flex flex-col border-t border-white/10 bg-white/[0.04] p-4 sm:p-6 lg:border-l lg:border-t-0 lg:p-8">
            <div className="flex flex-1 flex-col gap-3">
              {differentials.map((item) => {
                const Icon = icons[item.icon];

                return (
                  <div
                    key={item.icon}
                    className="flex flex-1 gap-4 rounded-2xl border border-white/10 bg-surface p-5 shadow-sm lg:items-center"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                      <Icon
                        className="size-5"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <h3 className="text-[14px] font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-6 text-body">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
