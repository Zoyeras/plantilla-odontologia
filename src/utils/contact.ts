import { clinicConfig } from '../config/clinicConfig';

export function buildWhatsAppUrl(message: string): string {
  const number = clinicConfig.whatsappNumber.replace(/\D/g, '');

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general: `Hola, me gustaría agendar una valoración en ${clinicConfig.clinicName}.`,
  appointment: `Hola, quiero agendar una cita en ${clinicConfig.clinicName}.`,
  service: (service: string) =>
    `Hola, me interesa información sobre ${service}.`,
};

export const generalWhatsAppUrl = buildWhatsAppUrl(whatsappMessages.general);
export const appointmentWhatsAppUrl = buildWhatsAppUrl(
  whatsappMessages.appointment,
);

export function getDirectionsUrl(): string {
  const destination = encodeURIComponent(
    `${clinicConfig.clinicName}, ${clinicConfig.address}`,
  );

  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}

export function getPhoneHref(): string {
  return `tel:${clinicConfig.phoneDisplay.replace(/[^\d+]/g, '')}`;
}

export function getInitials(name: string): string {
  const cleanName = name
    .replace(/^(dra?\.|sr\.|sra\.|srta\.)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean);

  return cleanName
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}
