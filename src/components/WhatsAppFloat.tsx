import { MessageCircle } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { generalWhatsAppUrl } from '../utils/contact';

export function WhatsAppFloat() {
  return (
    <aside
      aria-label="Contacto rápido por WhatsApp"
      className="fixed bottom-5 right-4 z-50 sm:bottom-6 sm:right-6"
    >
      <a
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Escribir a ${clinicConfig.clinicName} por WhatsApp`}
        className="group relative flex size-14 items-center justify-center rounded-full bg-brand-dark text-white shadow-brand transition-all duration-200 hover:scale-105 hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span
          className="absolute -right-0.5 -top-0.5 size-3.5 rounded-full border-2 border-white bg-accent"
          aria-hidden="true"
        />
        <MessageCircle
          className="size-6"
          strokeWidth={1.9}
          aria-hidden="true"
        />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:block">
          Escríbenos por WhatsApp
        </span>
      </a>
    </aside>
  );
}
