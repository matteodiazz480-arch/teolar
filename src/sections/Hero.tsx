import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Component as EtheralShadow } from '@/components/ui/etheral-shadow';
import './Hero.css';

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-label="Presentación principal">
      <EtheralShadow
        color="rgba(128, 128, 128, 1)"
        animation={{ scale: 100, speed: 90 }}
        noise={{ opacity: 1, scale: 1.2 }}
        sizing="fill"
        className="hero__shadow"
      >
        <div className="container hero__inner">
          <div className="hero__headline-block">
            <h1 className="display-heading hero__title">TEOLAR</h1>
            <p className="display-heading hero__statement">
              CREAMOS TECNOLOGÍA. SIN LÍMITES.
            </p>
          </div>

          <div className="hero__bottom">
            <p className="hero__lead">
              Desarrollamos software, plataformas digitales y soluciones
              tecnológicas que impulsan el crecimiento de empresas y negocios.
            </p>
            <div className="hero__actions">
              <a href="#servicios" className="btn btn-primary">
                Conocé nuestros servicios
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a href="#contacto" className="btn btn-outline-light">
                Hablemos de tu proyecto
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </EtheralShadow>
    </section>
  );
}
