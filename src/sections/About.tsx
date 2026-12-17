import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { DeviceMockup } from '@/components/DeviceMockup';
import { TEOLAR_PRODUCTS } from '@/data/products';
import { getWhatsAppUrl } from '@/data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import './About.css';

export function About() {
  const topRef = useReveal<HTMLDivElement>();
  const productsRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="nosotros"
      className="about"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div ref={topRef} data-reveal="" className="about__top">
          <div className="about__identity">
            <h2 id="about-heading" className="display-heading about__title">
              NACIMOS EN LA RIOJA.
              <br />
              DESARROLLAMOS PARA EL MUNDO.
            </h2>
          </div>

          <div className="about__manifesto">
            <blockquote className="about__quote">
              “Las grandes ideas no tienen ubicación. En TEOLAR desarrollamos
              tecnología para convertirlas en realidad.”
            </blockquote>
            <p className="about__body">
              Además de software a medida, diseñamos productos propios listos
              para implementar en empresas y comercios con soporte directo desde
              La Rioja.
            </p>
          </div>
        </div>
      </div>

      {/* Diagonal Deep Mineral Slate Blue band inspired by reference — zero orange */}
      <div ref={productsRef} data-reveal="" className="products-band">
        <div className="container">
          <div className="products-band__header">
            <h3 className="display-heading products-band__title">
              PRODUCTOS PROPIOS TEOLAR.
            </h3>
            <p className="products-band__sub">
              Sistemas listos para operar en tu negocio, con implementación y
              soporte directo.
            </p>
          </div>

          <div className="products-band__list">
            {TEOLAR_PRODUCTS.map((product, idx) => (
              <article
                key={product.id}
                className={`product-stage ${idx % 2 === 1 ? 'product-stage--reverse' : ''}`}
              >
                <div className="product-stage__visual">
                  <DeviceMockup planId={product.id} />
                </div>

                <div className="product-stage__info">
                  <h4 className="display-heading product-stage__name">
                    {product.name}
                  </h4>
                  <p className="product-stage__desc">{product.description}</p>

                  <ul className="product-stage__strips">
                    {product.features.map((feat) => (
                      <li key={feat} className="product-strip">
                        <Check size={15} aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="product-stage__actions">
                    <a href="#contacto" className="btn product-btn-dark">
                      Solicitar demo
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        `Hola TEOLAR, quiero consultar por el ${product.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn product-btn-outline"
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      Consultar
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
