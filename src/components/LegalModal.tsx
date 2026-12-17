import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import './LegalModal.css';

export type LegalDocType = 'privacidad' | 'cookies' | 'terminos' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  return (
    <div
      className="legal-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="legal-modal__panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="legal-modal__header">
          <h2
            id="legal-modal-title"
            className="display-heading legal-modal__title"
          >
            {activeDoc === 'privacidad' && 'Política de Privacidad'}
            {activeDoc === 'cookies' && 'Política de Cookies'}
            {activeDoc === 'terminos' && 'Términos y Condiciones'}
          </h2>
          <button
            type="button"
            className="legal-modal__close"
            onClick={onClose}
            aria-label="Cerrar ventana legal"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="legal-modal__body">
          {activeDoc === 'privacidad' && (
            <>
              <p>
                En <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.location})
                respetamos la privacidad de quienes visitan nuestro sitio web y
                se comunican para solicitar presupuestos o asesoramiento
                tecnológico.
              </p>
              <h3>1. Datos recopilados</h3>
              <p>
                Únicamente tratamos los datos que nos proporcionás de forma
                voluntaria al contactarnos por correo electrónico o WhatsApp
                (nombre, empresa, correo electrónico y descripción del proyecto).
              </p>
              <h3>2. Finalidad del tratamiento</h3>
              <p>
                La información se utiliza exclusivamente para responder consultas,
                elaborar propuestas técnicas o comerciales y dar seguimiento a
                proyectos en curso. No vendemos ni cedemos datos a terceros.
              </p>
              <h3>3. Derechos del titular</h3>
              <p>
                De acuerdo con la Ley N.º 25.326 de Protección de Datos
                Personales de la República Argentina, podés solicitar el acceso,
                rectificación o supresión de tus datos escribiendo a{' '}
                <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
              </p>
            </>
          )}

          {activeDoc === 'cookies' && (
            <>
              <p>
                Este sitio utiliza cookies y almacenamiento local del navegador
                para garantizar su funcionamiento técnico y recordar tu
                elección sobre el uso de cookies.
              </p>
              <h3>1. Cookies esenciales</h3>
              <p>
                Son necesarias para la navegación y para almacenar tu
                preferencia de consentimiento (`teolar_cookie_consent`). No
                recopilan información con fines publicitarios.
              </p>
              <h3>2. Gestión y desactivación</h3>
              <p>
                Podés modificar o eliminar las cookies desde la configuración de
                tu navegador en cualquier momento, o actualizar tu elección
                desde el enlace “Configurar cookies” en el pie de página.
              </p>
            </>
          )}

          {activeDoc === 'terminos' && (
            <>
              <p>
                El acceso y navegación en este sitio web institucional implica la
                aceptación de los presentes Términos y Condiciones de uso.
              </p>
              <h3>1. Propiedad intelectual</h3>
              <p>
                La marca <strong>TEOLAR</strong>, su logotipo, textos y diseño
                son propiedad de la agencia. Los contenidos no pueden ser
                reproducidos con fines comerciales sin autorización previa.
              </p>
              <h3>2. Alcance de la información</h3>
              <p>
                Las descripciones de servicios y espacios de portafolio tienen
                carácter informativo. Toda contratación de desarrollo de
                software o consultoría se formaliza mediante propuesta técnica y
                acuerdo específico.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
