import { SITE_CONFIG } from '../data/siteConfig';
import { LegalDocType } from './LegalModal';
import { TeolarMark } from './TeolarMark';
import './Footer.css';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
  onResetCookies: () => void;
}

export function Footer({ onOpenLegal, onResetCookies }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <TeolarMark size={26} className="footer__mark" />
            <div>
              <p className="footer__name">{SITE_CONFIG.brandName}</p>
              <p className="footer__tagline">{SITE_CONFIG.brandTagline}</p>
            </div>
          </div>

          <nav aria-label="Enlaces del pie de página" className="footer__nav">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} {SITE_CONFIG.brandName} · {SITE_CONFIG.location}
          </p>

          <div className="footer__legal">
            <button type="button" onClick={() => onOpenLegal('privacidad')}>
              Política de Privacidad
            </button>
            <button type="button" onClick={() => onOpenLegal('cookies')}>
              Política de Cookies
            </button>
            <button type="button" onClick={() => onOpenLegal('terminos')}>
              Términos y Condiciones
            </button>
            <button type="button" onClick={onResetCookies}>
              Configurar cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
