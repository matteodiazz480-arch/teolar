import './CookieBanner.css';

interface CookieBannerProps {
  visible: boolean;
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onOpenCookiePolicy: () => void;
}

export function CookieBanner({
  visible,
  onAcceptAll,
  onEssentialOnly,
  onOpenCookiePolicy,
}: CookieBannerProps) {
  if (!visible) return null;

  return (
    <aside
      className="cookie-banner"
      role="region"
      aria-label="Preferencias de cookies"
    >
      <div className="cookie-banner__content">
        <p className="cookie-banner__title">Uso de cookies</p>
        <p className="cookie-banner__text">
          Utilizamos cookies esenciales para el funcionamiento del sitio y
          recordar tus preferencias. Podés consultar nuestra{' '}
          <button
            type="button"
            className="cookie-banner__link"
            onClick={onOpenCookiePolicy}
          >
            Política de Cookies
          </button>
          .
        </p>
      </div>
      <div className="cookie-banner__actions">
        <button
          type="button"
          className="btn btn-outline-light cookie-banner__btn"
          onClick={onEssentialOnly}
        >
          Solo esenciales
        </button>
        <button
          type="button"
          className="btn btn-primary cookie-banner__btn"
          onClick={onAcceptAll}
        >
          Aceptar
        </button>
      </div>
    </aside>
  );
}
