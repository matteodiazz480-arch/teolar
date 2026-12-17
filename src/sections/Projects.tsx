import { ArrowUpRight, Check } from 'lucide-react';
import { PLANS } from '@/data/plans';
import { useReveal } from '../hooks/useReveal';
import './Projects.css';

export function Projects() {
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="proyectos"
      className="projects"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div ref={headerRef} data-reveal="" className="projects__header">
          <div>
            <h2 id="projects-heading" className="display-heading projects__title">
              PLANES A MEDIDA.
            </h2>
          </div>
          <p className="projects__note">
            Tres niveles de desarrollo pensados para cada etapa de tu negocio,
            sin licencias ocultas ni plantillas genéricas.
          </p>
        </div>

        {/* 3 Plan Cards side-by-side (desktop 3-col, mobile horizontal side-by-side without scrollbar) */}
        <div ref={gridRef} data-reveal="" className="plans-grid">
          {PLANS.map((plan, idx) => (
            <article
              key={plan.id}
              className={`plan-card ${idx === 1 ? 'plan-card--featured' : ''}`}
            >
              <div className="plan-card__top">
                <span className="plan-card__num">{plan.number}</span>
                <h3 className="display-heading plan-card__title">
                  {plan.name}
                </h3>
                <p className="plan-card__sub">{plan.subtitle}</p>
                <p className="plan-card__desc">{plan.description}</p>
              </div>

              <ul className="plan-card__specs">
                {plan.specs.map((spec) => (
                  <li key={spec} className="plan-card__spec">
                    <Check size={15} aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <div className="plan-card__actions">
                <a href="#contacto" className="btn btn-primary plan-card__cta">
                  Consultar alcance
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
