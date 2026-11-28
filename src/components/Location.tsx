import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import {
  getDirectionsUrl,
  getPhoneHref,
  whatsappMessages,
} from '../utils/contact';
import { SectionHeading } from './SectionHeading';
import { WhatsAppButton } from './WhatsAppButton';

export function Location() {
  const { sections, schedule, address, email, phoneDisplay } = clinicConfig;
  const copy = sections.location;

  return (
    <section
      id="ubicacion"
      aria-labelledby="location-title"
      className="scroll-mt-24 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="location-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />

        <div className="mt-11 overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card lg:grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                  <MapPin
                    className="size-[18px]"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    {copy.addressLabel}
                  </p>
                  <a
                    href={getDirectionsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-[14px] font-medium leading-6 text-ink transition-colors hover:text-brand-dark"
                  >
                    {address}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                  <Clock
                    className="size-[18px]"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    {copy.scheduleLabel}
                  </p>
                  <dl className="mt-2 space-y-1.5">
                    {schedule.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 text-[12px]"
                      >
                        <dt className="text-body">{entry.days}</dt>
                        <dd className="font-semibold text-ink">
                          {entry.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                    <Phone
                      className="size-[18px]"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      {copy.phoneLabel}
                    </p>
                    <a
                      href={getPhoneHref()}
                      className="mt-1 block break-words text-[14px] font-medium text-ink transition-colors hover:text-brand-dark"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                </div>

                {email ? (
                  <div className="flex items-start gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                      <Mail
                        className="size-[18px]"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                        {copy.emailLabel}
                      </p>
                      <a
                        href={`mailto:${email}`}
                        className="mt-1 block break-words text-[14px] font-medium text-ink transition-colors hover:text-brand-dark"
                      >
                        {email}
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-dark px-5 py-3 text-sm font-semibold text-white shadow-brand transition-colors hover:bg-brand-deep sm:w-auto"
              >
                <Navigation
                  className="size-4"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                {copy.directionsCta}
              </a>
              <WhatsAppButton
                message={whatsappMessages.general}
                variant="secondary"
                className="w-full sm:w-auto"
              >
                {copy.whatsappCta}
              </WhatsAppButton>
            </div>

            <p className="mt-4 text-[11px] leading-5 text-muted">{copy.note}</p>
          </div>

          <div className="relative min-h-[340px] border-t border-line bg-canvas lg:min-h-[540px] lg:border-l lg:border-t-0">
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted"
            >
              <MapPin className="size-5" strokeWidth={1.6} />
              <span className="text-[11px] font-medium">Cargando mapa…</span>
            </div>
            <iframe
              src={clinicConfig.googleMapsEmbedUrl}
              title={`Ubicación de ${clinicConfig.clinicName} en Google Maps`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="map-filter absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
