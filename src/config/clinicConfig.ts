export type ServiceIcon =
  | 'orthodontics'
  | 'smile'
  | 'implants'
  | 'rehab'
  | 'whitening'
  | 'emergency';

export type TrustIcon = 'personalized' | 'technology' | 'location';

export type DifferentialIcon = 'experience' | 'financing' | 'comfort';

export interface ThemeConfig {
  primary: string;
  primaryDark: string;
  primaryDeep: string;
  accent: string;
  soft: string;
  ink: string;
  body: string;
  muted: string;
  canvas: string;
  surface: string;
  line: string;
  star: string;
}

export interface ClinicStats {
  googleRating: number;
  reviewCount: number;
  reviewsLabel: string;
  yearsExperience: number;
}

export interface Service {
  icon: ServiceIcon;
  title: string;
  description: string;
  benefit: string;
}

export interface Testimonial {
  name: string;
  treatment: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

export interface ScheduleEntry {
  days: string;
  hours: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface TrustPoint {
  icon: TrustIcon;
  title: string;
  description: string;
}

export interface Differential {
  icon: DifferentialIcon;
  title: string;
  description: string;
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export interface ClinicConfig {
  clinicName: string;
  doctorName: string;
  doctorRole: string;
  tagline: string;
  zone: string;
  address: string;
  city: string;
  region: string;
  schedule: ScheduleEntry[];
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  logoUrl: string | null;
  theme: ThemeConfig;
  stats: ClinicStats;
  services: Service[];
  testimonials: Testimonial[];
  googleMapsEmbedUrl: string;
  navigation: NavItem[];
  navCta: string;
  trustPoints: TrustPoint[];
  differentials: Differential[];
  hero: {
    title: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    microPoints: string[];
  };
  sections: {
    services: SectionCopy & {
      note: string;
      noteCta: string;
    };
    whyUs: {
      eyebrow: string;
      title: string;
      description: string;
      cta: string;
    };
    testimonials: SectionCopy;
    location: SectionCopy & {
      addressLabel: string;
      scheduleLabel: string;
      phoneLabel: string;
      emailLabel: string;
      directionsCta: string;
      whatsappCta: string;
      note: string;
    };
  };
  footer: {
    description: string;
    navigationLabel: string;
    contactLabel: string;
    scheduleLabel: string;
    rights: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export const clinicConfig: ClinicConfig = {
  clinicName: 'Lumen Odontología',
  doctorName: 'Dra. Valeria Rueda',
  doctorRole: 'Odontología estética y rehabilitación oral',
  tagline: 'Odontología integral y estética de alta precisión.',
  zone: 'Chapinero, Bogotá',
  address: 'Calle 70 # 5-23, Chapinero Alto, Bogotá',
  city: 'Bogotá',
  region: 'Cundinamarca',
  schedule: [
    { days: 'Lunes a viernes', hours: '8:00 a. m. – 6:00 p. m.' },
    { days: 'Sábados', hours: '9:00 a. m. – 1:00 p. m.' },
    { days: 'Domingos y festivos', hours: 'Cerrado' },
  ],
  whatsappNumber: '573001234567',
  phoneDisplay: '+57 300 123 4567',
  email: 'hola@lumenodontologia.co',
  logoUrl: null,
  theme: {
    primary: '#0D9488',
    primaryDark: '#0F766E',
    primaryDeep: '#115E59',
    accent: '#14B8A6',
    soft: '#F0FDFA',
    ink: '#0F172A',
    body: '#475569',
    muted: '#64748B',
    canvas: '#F8FAFC',
    surface: '#FFFFFF',
    line: '#E2E8F0',
    star: '#F59E0B',
  },
  stats: {
    googleRating: 4.9,
    reviewCount: 84,
    reviewsLabel: '+80 reseñas verificadas',
    yearsExperience: 12,
  },
  services: [
    {
      icon: 'orthodontics',
      title: 'Ortodoncia',
      description:
        'Alineamos tus dientes con brackets estéticos o alineadores transparentes, con seguimiento digital en cada control.',
      benefit: 'Una mordida funcional y una sonrisa alineada a tu medida.',
    },
    {
      icon: 'smile',
      title: 'Diseño de Sonrisa',
      description:
        'Diseñamos y armonizamos tu sonrisa con carillas y resinas de alta estética, respetando tus rasgos.',
      benefit: 'Resultados naturales, sin perder tu identidad.',
    },
    {
      icon: 'implants',
      title: 'Implantes Dentales',
      description:
        'Reemplazamos piezas perdidas con implantes de titanio y planificación 3D para una integración segura.',
      benefit: 'Recupera la función y la confianza para toda la vida.',
    },
    {
      icon: 'rehab',
      title: 'Rehabilitación Oral',
      description:
        'Restauramos masticación, estética y armonía con coronas, prótesis y un plan integral coordinado.',
      benefit: 'Una solución estable, cómoda y duradera.',
    },
    {
      icon: 'whitening',
      title: 'Blanqueamiento',
      description:
        'Aclaramos el tono de tus dientes con protocolos supervisados y cuidados con tu sensibilidad.',
      benefit: 'Una sonrisa más luminosa, de forma segura.',
    },
    {
      icon: 'emergency',
      title: 'Urgencias Odontológicas',
      description:
        'Atendemos dolor agudo, fracturas y emergencias dentales con prioridad y acompañamiento.',
      benefit: 'Resolución oportuna cuando más lo necesitas.',
    },
  ],
  testimonials: [
    {
      name: 'Mariana G.',
      treatment: 'Diseño de sonrisa',
      quote:
        'Llegué con miedo a que se viera artificial y el resultado fue todo lo contrario. La doctora Valeria me explicó cada paso y la sonrisa se ve natural. El acompañamiento después del tratamiento fue impecable.',
      rating: 5,
    },
    {
      name: 'Andrés C.',
      treatment: 'Implantes dentales',
      quote:
        'Llevaba meses postergando la cita por una muela perdida. En Lumen todo fue claro desde la valoración: alternativas, tiempos y cuidados. Hoy vuelvo a comer sin molestias y con mucha más confianza.',
      rating: 5,
    },
    {
      name: 'Paula R.',
      treatment: 'Ortodoncia',
      quote:
        'El seguimiento con escáner me dio mucha tranquilidad. Cada control fue puntual y siempre resolvieron mis dudas por WhatsApp. Se nota el cuidado en cada detalle y el resultado habla por sí solo.',
      rating: 5,
    },
  ],
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Calle%2070%20%235-23%2C%20Chapinero%2C%20Bogot%C3%A1%2C%20Colombia&z=16&output=embed',
  navigation: [
    { label: 'Tratamientos', href: '#tratamientos' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Opiniones', href: '#opiniones' },
    { label: 'Ubicación', href: '#ubicacion' },
  ],
  navCta: 'Agendar cita',
  trustPoints: [
    {
      icon: 'personalized',
      title: 'Atención personalizada',
      description: 'Un plan diseñado para ti, no tratamientos en serie.',
    },
    {
      icon: 'technology',
      title: 'Tecnología moderna',
      description: 'Escáner digital, radiografía y planificación 3D.',
    },
    {
      icon: 'location',
      title: 'Ubicación central',
      description: 'En Chapinero, con fácil acceso y parqueadero cercano.',
    },
  ],
  differentials: [
    {
      icon: 'experience',
      title: 'Experiencia que da confianza',
      description:
        'Diagnósticos precisos y tratamientos realizados por especialistas, con protocolos verificados en cada etapa.',
    },
    {
      icon: 'financing',
      title: 'Facilidades de pago',
      description:
        'Opciones de financiación y planes adaptados a tu tratamiento para que el cuidado no sea una carga.',
    },
    {
      icon: 'comfort',
      title: 'Atención sin dolor',
      description:
        'Anestesia cómoda, manejo de la ansiedad y pausas cuando las necesites. Tu bienestar primero.',
    },
  ],
  hero: {
    title: 'Una sonrisa sana,',
    titleAccent: 'diseñada para durar.',
    description:
      'En Lumen unimos diagnóstico preciso, tecnología digital y un trato cercano para que recuperes la salud y la estética de tu sonrisa, sin tratamientos innecesarios ni sorpresas.',
    primaryCta: 'Agendar valoración por WhatsApp',
    secondaryCta: 'Ver tratamientos',
    microPoints: [
      'Diagnóstico claro y honesto',
      'Tecnología digital',
      'Financiación disponible',
    ],
  },
  sections: {
    services: {
      eyebrow: 'Tratamientos',
      title: 'Todo para tu sonrisa, en un solo lugar',
      description:
        'Tratamientos personalizados que combinan salud, función y estética. Empieza con una valoración y recibe un plan claro desde el primer día.',
      note: '¿No sabes qué tratamiento necesitas?',
      noteCta: 'Escríbenos y te orientamos',
    },
    whyUs: {
      eyebrow: 'Por qué elegirnos',
      title: 'Cuidado experto, con un trato que se siente distinto',
      description:
        'Sabemos que ir al odontólogo puede dar miedo. Por eso diseñamos una experiencia tranquila, transparente y centrada en ti, desde la primera valoración.',
      cta: 'Agendar mi valoración',
    },
    testimonials: {
      eyebrow: 'Opiniones',
      title: 'Pacientes que volvieron a sonreír con confianza',
      description:
        'Historias de personas que encontraron en Lumen un lugar para cuidar su sonrisa sin miedo y con resultados naturales.',
    },
    location: {
      eyebrow: 'Visítanos',
      title: 'En el corazón de Chapinero',
      description:
        'A pocos minutos de la Zona G, con acceso sencillo y un espacio pensado para que te sientas en calma desde que llegas.',
      addressLabel: 'Dirección',
      scheduleLabel: 'Horario de atención',
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo',
      directionsCta: 'Cómo llegar',
      whatsappCta: 'Escribir por WhatsApp',
      note: 'Agenda tu visita y te compartimos las indicaciones de acceso y parqueadero.',
    },
  },
  footer: {
    description:
      'Odontología integral y estética en Bogotá. Atención personalizada y planes de tratamiento claros.',
    navigationLabel: 'Navegación',
    contactLabel: 'Contacto',
    scheduleLabel: 'Horarios',
    rights: 'Todos los derechos reservados.',
  },
  seo: {
    title: 'Lumen Odontología | Clínica dental en Chapinero, Bogotá',
    description:
      'Odontología integral y estética en Chapinero, Bogotá. Diseño de sonrisa, ortodoncia, implantes y rehabilitación oral. Agenda tu valoración por WhatsApp.',
  },
};
