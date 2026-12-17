import type { CSSProperties } from 'react';
import GlassyCarousel, {
  type GlassyCarouselItem,
} from '@/components/ui/glassy-coverflow-carousel';
import { SERVICES } from '../data/services';
import { useReveal } from '../hooks/useReveal';
import './Services.css';

const SERVICE_IMAGES = [
  '/images/talampaya-hero.jpg',
  '/images/cuesta-miranda.jpg',
  '/images/talampaya-canyon.jpg',
  '/images/talampaya-cliff.jpg',
  '/images/talampaya-hero.jpg',
  '/images/cuesta-miranda.jpg',
];

const SERVICE_ITEMS: GlassyCarouselItem[] = SERVICES.map((service, idx) => ({
  id: service.id,
  title: `${service.index} · ${service.title}`,
  subtitle: service.scope,
  image: SERVICE_IMAGES[idx % SERVICE_IMAGES.length],
  accent: '#356799',
  description: service.description,
  href: `#contacto?servicio=${encodeURIComponent(service.title)}`,
  linkLabel: 'Consultar por este servicio',
}));

const CAROUSEL_THEME: CSSProperties = {
  '--color-background': '#f2f0ec',
  '--color-foreground': '#111111',
  '--color-card': '#ffffff',
  '--color-card-foreground': '#111111',
  '--color-muted-foreground': '#595956',
  '--color-border': 'rgba(17, 17, 17, 0.14)',
  '--color-primary': '#2a547e',
  '--color-primary-foreground': '#ffffff',
  '--carousel-shadow-color': '#111111',
  '--carousel-font-body': 'var(--font-sans)',
  '--carousel-font-display': 'var(--font-display)',
} as CSSProperties;

export function Services() {
  const headerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="servicios"
      className="services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div ref={headerRef} data-reveal="" className="services__header">
          <div className="services__header-left">
            <h2 id="services-heading" className="display-heading services__title">
              SOLUCIONES QUE ESCALAN CON TU NEGOCIO.
            </h2>
          </div>
          <p className="services__intro">
            Arquitectura clara, código mantenible y foco en el impacto real de
            cada empresa.
          </p>
        </div>
      </div>

      <div className="services__carousel-wrap">
        <GlassyCarousel
          items={SERVICE_ITEMS}
          initialIndex={0}
          layout="info"
          autoPlay
          interval={3800}
          hideBottomBar
          label="Servicios de TEOLAR"
          style={CAROUSEL_THEME}
        />
      </div>
    </section>
  );
}
