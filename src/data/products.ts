export interface ProductItem {
  id: 'gym' | 'agenda';
  number: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
}

export const TEOLAR_PRODUCTS: ProductItem[] = [
  {
    id: 'gym',
    number: '01',
    name: 'Sistema para Gimnasios',
    tagline: 'Control de acceso, socios y membresías en tiempo real',
    description:
      'Centralizá ingresos en recepción, cuotas, vencimientos, clases y caja diaria desde un solo lugar.',
    features: [
      'Control de asistencia en tiempo real',
      'Gestión de socios y vencimientos',
      'Credencial QR desde el celular',
    ],
  },
  {
    id: 'agenda',
    number: '02',
    name: 'Sistema de Agendas y Turnos',
    tagline: 'Turnero inteligente con confirmación por WhatsApp',
    description:
      'Organizá la disponibilidad de tu equipo y reducí ausentismos en consultorios, clínicas y comercios.',
    features: [
      'Agenda diaria por profesional o box',
      'Reserva online y reprogramación simple',
      'Recordatorios automáticos por WhatsApp',
    ],
  },
];
