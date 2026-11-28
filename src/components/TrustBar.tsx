import { MapPin, ScanLine, UserCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { TrustIcon } from '../config/clinicConfig';
import { clinicConfig } from '../config/clinicConfig';

const icons: Record<TrustIcon, LucideIcon> = {
  personalized: UserCheck,
  technology: ScanLine,
  location: MapPin,
};

export function TrustBar() {
  return (
    <section
      aria-label="Motivos para elegir la clínica"
      className="border-y border-line bg-surface"
    >
      <div className="mx-auto grid max-w-6xl px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {clinicConfig.trustPoints.map((point, index) => {
          const Icon = icons[point.icon];

          return (
            <div
              key={point.icon}
              className={`flex items-start gap-3.5 py-6 sm:px-6 sm:py-7 ${
                index > 0 ? 'border-t border-line sm:border-l sm:border-t-0' : ''
              } ${index === 0 ? 'sm:pl-0' : ''} ${
                index === clinicConfig.trustPoints.length - 1 ? 'sm:pr-0' : ''
              }`}
            >
              <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark">
                <Icon
                  className="size-[19px]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{point.title}</p>
                <p className="mt-1 text-[13px] leading-5 text-muted">
                  {point.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
