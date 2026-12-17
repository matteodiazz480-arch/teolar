export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  scope: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-a-medida',
    index: '01',
    title: 'Desarrollo de software a medida',
    description:
      'Arquitecturas diseñadas específicamente para las reglas de negocio de cada organización, priorizando estabilidad, seguridad y escalabilidad a largo plazo.',
    scope: 'Arquitectura & Backend',
  },
  {
    id: 'paginas-web',
    index: '02',
    title: 'Desarrollo de páginas web',
    description:
      'Sitios institucionales y comerciales de alto impacto visual, optimizados en velocidad, posicionamiento SEO y experiencia en dispositivos móviles.',
    scope: 'Diseño & Frontend',
  },
  {
    id: 'sistemas-gestion',
    index: '03',
    title: 'Sistemas de gestión empresarial',
    description:
      'Herramientas internas para centralizar operaciones, inventario, facturación, clientes y métricas clave en un entorno claro y auditable.',
    scope: 'ERP & Operaciones',
  },
  {
    id: 'aplicaciones-plataformas',
    index: '04',
    title: 'Aplicaciones y plataformas web',
    description:
      'Productos digitales interactivos, portales de clientes y plataformas SaaS preparadas para operar con múltiples usuarios y roles en tiempo real.',
    scope: 'Productos Digitales',
  },
  {
    id: 'automatizacion',
    index: '05',
    title: 'Automatización de procesos',
    description:
      'Eliminación de tareas manuales repetitivas mediante flujos automatizados que reducen errores operativos y liberan tiempo del equipo.',
    scope: 'Eficiencia Operativa',
  },
  {
    id: 'integraciones',
    index: '06',
    title: 'Integraciones y soluciones tecnológicas',
    description:
      'Conexión entre sistemas existentes, pasarelas de pago, CRMs y APIs externas para que la información fluya sin fricciones.',
    scope: 'APIs & Ecosistema',
  },
];
