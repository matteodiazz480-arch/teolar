import { FormEvent, useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { SERVICES } from '../data/services';
import { getWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

interface FormState {
  name: string;
  company: string;
  email: string;
  service: string;
  description: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  email: '',
  service: SERVICES[0].title,
  description: '',
};

export function Contact() {
  const sectionRef = useReveal<HTMLDivElement>();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedNotice(true);
  };

  const buildInquiryText = () => {
    return [
      `Hola TEOLAR, quiero solicitar un presupuesto.`,
      `Nombre: ${form.name || '-'}`,
      `Empresa: ${form.company || '-'}`,
      `Correo: ${form.email || '-'}`,
      `Servicio de interés: ${form.service}`,
      `Descripción: ${form.description || '-'}`,
    ].join('\n');
  };

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Consulta de proyecto — ${form.service}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  return (
    <section
      id="contacto"
      className="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div ref={sectionRef} data-reveal="" className="contact__grid">
          <div className="contact__info">
            <h2 id="contact-heading" className="display-heading contact__title">
              HABLEMOS DE TU PROYECTO.
            </h2>
            <p className="contact__lead">
              Contanos qué necesitás construir, automatizar o escalar.
              Analizamos tu caso con criterio técnico y te respondemos con una
              propuesta clara.
            </p>

            <div className="contact__direct">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary contact__whatsapp"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Escribir por WhatsApp
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="contact__email-link"
              >
                <Mail size={16} aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>

              <p className="contact__location">{SITE_CONFIG.location}</p>
            </div>
          </div>

          <div className="contact__form-wrap">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="contact-name" className="contact-form__label">
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Tu nombre completo"
                    value={form.name}
                    onChange={(e) => {
                      setSubmittedNotice(false);
                      setForm({ ...form, name: e.target.value });
                    }}
                    className="contact-form__input"
                  />
                </div>

                <div className="contact-form__field">
                  <label
                    htmlFor="contact-company"
                    className="contact-form__label"
                  >
                    Empresa
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    placeholder="Tu empresa o proyecto"
                    value={form.company}
                    onChange={(e) => {
                      setSubmittedNotice(false);
                      setForm({ ...form, company: e.target.value });
                    }}
                    className="contact-form__input"
                  />
                </div>
              </div>

              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="contact-email" className="contact-form__label">
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="nombre@empresa.com"
                    value={form.email}
                    onChange={(e) => {
                      setSubmittedNotice(false);
                      setForm({ ...form, email: e.target.value });
                    }}
                    className="contact-form__input"
                  />
                </div>

                <div className="contact-form__field">
                  <label
                    htmlFor="contact-service"
                    className="contact-form__label"
                  >
                    Servicio de interés
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => {
                      setSubmittedNotice(false);
                      setForm({ ...form, service: e.target.value });
                    }}
                    className="contact-form__input contact-form__select"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact-form__field">
                <label
                  htmlFor="contact-description"
                  className="contact-form__label"
                >
                  Descripción del proyecto
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={4}
                  required
                  placeholder="Contanos brevemente los objetivos, alcance o plazos estimados..."
                  value={form.description}
                  onChange={(e) => {
                    setSubmittedNotice(false);
                    setForm({ ...form, description: e.target.value });
                  }}
                  className="contact-form__input contact-form__textarea"
                />
              </div>

              <div className="contact-form__actions">
                <button type="submit" className="btn btn-primary">
                  Enviar consulta
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>

              {submittedNotice && (
                <div className="contact-form__notice" role="status">
                  <p className="contact-form__notice-title">
                    El envío automático por formulario aún no está conectado a un
                    servidor.
                  </p>
                  <p className="contact-form__notice-text">
                    Para no perder tu consulta, podés enviarla directamente con
                    los datos ya cargados por WhatsApp o desde tu cliente de
                    correo:
                  </p>
                  <div className="contact-form__notice-actions">
                    <a
                      href={getWhatsAppUrl(buildInquiryText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Enviar por WhatsApp
                    </a>
                    <a href={mailtoHref} className="btn btn-outline-light">
                      Abrir correo
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
