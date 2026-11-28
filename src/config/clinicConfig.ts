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
  specialists: number;
  yearsExperience?: number;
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
  brandName?: string;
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
  email: string | null;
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
    previewNotice?: string | null;
  };
  seo: {
    title: string;
    description: string;
  };
}

export const clinicConfig: ClinicConfig = {
  clinicName: 'Glück Odontología Especializada',
  brandName: 'Glück Odontología',
  doctorName: 'Equipo Glück',
  doctorRole: 'Odontología Especializada',
  tagline: 'Odontología especializada en Torre Galerías, Bogotá.',
  zone: 'Torre Galerías, Bogotá',
  address: 'Cl. 53b #24-80, Torre Galerías, Bogotá',
  city: 'Bogotá',
  region: 'Cundinamarca',
  schedule: [
    { days: 'Lunes a viernes', hours: '7:00 a. m. – 7:00 p. m.' },
    { days: 'Sábados', hours: '8:00 a. m. – 5:00 p. m.' },
    { days: 'Domingos y festivos', hours: 'Cerrado' },
  ],
  whatsappNumber: '573059370931',
  phoneDisplay: '+57 305 937 0931',
  email: null,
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
    googleRating: 4.8,
    reviewCount: 19,
    reviewsLabel: '19 reseñas verificadas',
    specialists: 4,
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
      name: 'Daniela C.',
      treatment: 'Paciente recurrente',
      quote:
        'Es el mejor consultorio odontológico. Viajo cada año desde el exterior exclusivamente para atenderme con ellos. Las doctoras son increíblemente amables, atentas y profesionales. Los recomiendo con total confianza.',
      rating: 5,
    },
    {
      name: 'Andrés M.',
      treatment: 'Atención especializada',
      quote:
        'El profesionalismo y la calidad humana de la doctora Diana son espectaculares. La mejor odontóloga, lejos.',
      rating: 5,
    },
    {
      name: 'Angelica A.',
      treatment: 'Paciente verificada',
      quote:
        'Son excelentes profesionales, su servicio es impecable, siempre brindando atención detallada y un trato humano. La calidad de su trabajo y el compromiso con el paciente es realmente destacable.',
      rating: 5,
    },
  ],
  googleMapsEmbedUrl:
    'https://www.google.com/maps?cid=16103925136591227474&z=17&output=embed',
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
      title: 'Ubicación en Galerías',
      description: 'En Torre Galerías, con acceso sencillo desde la Calle 53B.',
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
      'En Glück unimos diagnóstico preciso, tecnología digital y un trato cercano para que recuperes la salud y la estética de tu sonrisa, sin tratamientos innecesarios ni sorpresas.',
    primaryCta: 'Agendar valoración por WhatsApp',
    secondaryCta: 'Ver tratamientos',
    microPoints: [
      'Diagnóstico claro y honesto',
      'Equipo de especialistas',
      'En Torre Galerías, Bogotá',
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
        'Historias de personas que encontraron en Glück un lugar para cuidar su sonrisa con profesionales cercanos y resultados naturales.',
    },
    location: {
      eyebrow: 'Visítanos',
      title: 'En el corazón de Galerías',
      description:
        'En Torre Galerías, sobre la Calle 53B, con acceso sencillo desde distintos puntos de Bogotá y un espacio pensado para que te sientas en calma desde que llegas.',
      addressLabel: 'Dirección',
      scheduleLabel: 'Horario de atención',
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo',
      directionsCta: 'Cómo llegar',
      whatsappCta: 'Escribir por WhatsApp',
      note: 'Agenda tu visita y te compartimos las indicaciones de acceso.',
    },
  },
  footer: {
    description:
      'Odontología especializada en Torre Galerías, Bogotá. Atención personalizada y planes de tratamiento claros.',
    navigationLabel: 'Navegación',
    contactLabel: 'Contacto',
    scheduleLabel: 'Horarios',
    rights: 'Todos los derechos reservados.',
    previewNotice:
      'Propuesta visual preparada por Zoyeras Dev — Vista previa',
  },
  seo: {
    title: 'Glück Odontología Especializada | Odontología en Galerías, Bogotá',
    description:
      'Odontología especializada en Torre Galerías, Bogotá. Ortodoncia, diseño de sonrisa, implantes y rehabilitación oral. Agenda tu valoración por WhatsApp.',
  },
};
