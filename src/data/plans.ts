export type PlanId = 'landing' | 'landing-crm' | 'custom-system';

export interface PlanItem {
  id: PlanId;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  specs: string[];
  idealFor: string;
}

export const PLANS: PlanItem[] = [
  {
    id: 'landing',
    number: '01',
    name: 'Landing Page',
    subtitle: 'Presencia digital de alto impacto',
    description:
      'Sitio web institucional o comercial diseñado a medida para posicionar tu marca, explicar tu propuesta con claridad y convertir visitas en consultas.',
    specs: [
      'Diseño editorial 100% a medida (sin plantillas)',
      'Adaptación completa a celular, tablet y escritorio',
      'Optimización de velocidad y SEO técnico base',
      'Formulario de contacto y acceso directo a WhatsApp',
      'Certificado SSL y puesta en producción',
    ],
    idealFor: 'Marcas, estudios, profesionales y lanzamientos comerciales.',
  },
  {
    id: 'landing-crm',
    number: '02',
    name: 'Landing + CRM personalizado',
    subtitle: 'Captación y seguimiento comercial propio',
    description:
      'Combinamos tu sitio web de conversión con un CRM desarrollado a medida para gestionar cada consulta, sin depender de licencias ni planillas sueltas.',
    specs: [
      'Todo lo incluido en el plan Landing Page',
      'Panel CRM propio conectado en tiempo real al formulario',
      'Etapas de seguimiento comercial (nuevo, en curso, cerrado)',
      'Historial de notas, responsables y recordatorios',
      'Métricas de origen de consultas y exportación de datos',
    ],
    idealFor: 'Equipos comerciales y empresas con flujo constante de leads.',
  },
  {
    id: 'custom-system',
    number: '03',
    name: 'Sistema a medida',
    subtitle: 'Software integral para tu operación',
    description:
      'Plataforma web diseñada desde cero según las reglas de tu negocio para centralizar procesos, automatizar tareas y escalar sin límites.',
    specs: [
      'Arquitectura backend y frontend dedicada',
      'Usuarios, roles y permisos por área operativa',
      'Módulos a medida (gestión, stock, turnos, facturación)',
      'Integraciones con APIs externas, pagos y servicios',
      'Base de datos segura, respaldos y evolución continua',
    ],
    idealFor: 'Empresas y organizaciones que necesitan software propio.',
  },
];
