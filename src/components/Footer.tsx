import { Mail, MapPin, Phone } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import {
  getDirectionsUrl,
  getPhoneHref,
  whatsappMessages,
} from '../utils/contact';
import { Logo } from './Logo';
import { WhatsAppButton } from './WhatsAppButton';

export function Footer() {
  const { footer, navigation, schedule } = clinicConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-6 sm:pt-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.65fr_1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-[13px] leading-6 text-white/60">
              {footer.description}
            </p>
            <div className="mt-5">
              <WhatsAppButton
                message={whatsappMessages.general}
                variant="inverse"
                size="sm"
              >
                Agendar por WhatsApp
              </WhatsAppButton>
            </div>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
              {footer.navigationLabel}
            </h2>
            <nav
              aria-label="Navegación del pie de página"
              className="mt-4 flex flex-col items-start gap-3"
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[13px] font-medium text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
              {footer.contactLabel}
            </h2>
            <div className="mt-4 space-y-3">
              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-[12px] leading-5 text-white/65 transition-colors hover:text-white"
              >
                <MapPin
                  className="mt-0.5 size-3.5 shrink-0"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span>{clinicConfig.address}</span>
              </a>
              <a
                href={getPhoneHref()}
                className="flex items-center gap-2.5 text-[12px] text-white/65 transition-colors hover:text-white"
              >
                <Phone
                  className="size-3.5 shrink-0"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                {clinicConfig.phoneDisplay}
              </a>
              {clinicConfig.email ? (
                <a
                  href={`mailto:${clinicConfig.email}`}
                  className="flex items-center gap-2.5 text-[12px] text-white/65 transition-colors hover:text-white"
                >
                  <Mail
                    className="size-3.5 shrink-0"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  {clinicConfig.email}
                </a>
              ) : null}
            </div>

            <h2 className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
              {footer.scheduleLabel}
            </h2>
            <dl className="mt-3 space-y-1.5">
              {schedule.map((entry) => (
                <div
                  key={entry.days}
                  className="flex flex-wrap gap-x-2 text-[11px] leading-5"
                >
                  <dt className="text-white/55">{entry.days}:</dt>
                  <dd className="text-white/70">{entry.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5 text-[10px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {clinicConfig.clinicName}. {footer.rights}
          </p>
          {footer.previewNotice ? (
            <p className="inline-flex items-center gap-1.5 text-white/55">
              <span
                className="size-1 rounded-full bg-accent"
                aria-hidden="true"
              />
              {footer.previewNotice}
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
