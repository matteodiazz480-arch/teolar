import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#inicio"
            className="navbar__brand"
            aria-label="TEOLAR — Inicio"
            onClick={closeMenu}
          >
            <img
              src="/images/teolar-logo-white.png"
              alt={SITE_CONFIG.brandName}
              className="navbar__logo"
            />
          </a>

          <nav className="navbar__nav" aria-label="Navegación principal">
            <ul className="navbar__list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="navbar__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contacto" className="navbar__cta">
              Iniciar proyecto
            </a>
          </nav>

          <button
            type="button"
            className={`navbar__toggle ${menuOpen ? 'is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar__toggle-line" />
            <span className="navbar__toggle-line" />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="container mobile-drawer__inner">
          <nav aria-label="Navegación móvil">
            <ul className="mobile-drawer__list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="mobile-drawer__link"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-drawer__footer">
            <a
              href="#contacto"
              className="btn btn-primary mobile-drawer__cta"
              onClick={closeMenu}
            >
              Iniciar proyecto
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
