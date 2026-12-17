import { Lock } from 'lucide-react';
import { PlanId } from '@/data/plans';
import './DeviceMockup.css';

export type MockupMode = PlanId | 'gym' | 'agenda';

interface DeviceMockupProps {
  planId: MockupMode;
}

const DOMAIN_MAP: Record<MockupMode, { tab: string; url: string }> = {
  landing: { tab: 'Tu Empresa', url: 'tuempresa.com.ar' },
  'landing-crm': { tab: 'TEOLAR CRM', url: 'crm.tuempresa.com.ar' },
  'custom-system': { tab: 'Sistema Central', url: 'app.tuempresa.com.ar' },
  gym: { tab: 'TEOLAR Gym', url: 'gym.teolar.com.ar' },
  agenda: { tab: 'TEOLAR Agenda', url: 'agenda.teolar.com.ar' },
};

export function DeviceMockup({ planId }: DeviceMockupProps) {
  const meta = DOMAIN_MAP[planId];

  return (
    <div
      className="device-stage"
      aria-label="Vista previa realista en laptop y celular"
    >
      {/* Realistic MacBook-style Laptop */}
      <div className="laptop">
        <div className="laptop__lid">
          <div className="laptop__camera-notch" aria-hidden="true">
            <span className="laptop__camera-lens" />
          </div>

          <div className="laptop__screen">
            {/* Browser chrome */}
            <div className="browser-chrome">
              <div className="browser-chrome__tabs">
                <span className="mock-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="browser-tab">{meta.tab}</span>
              </div>
              <div className="browser-chrome__bar">
                <Lock size={9} aria-hidden="true" />
                <span>{meta.url}</span>
              </div>
            </div>

            {/* Screen body */}
            <div className="laptop__viewport">
              {planId === 'landing' && (
                <div className="mock-landing">
                  <div className="mock-landing__nav">
                    <span className="mock-logo-bar" />
                    <span className="mock-nav-links">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                  <div className="mock-landing__hero">
                    <span className="mock-pill">LA RIOJA · ARGENTINA</span>
                    <div className="mock-h1">
                      SOLUCIONES QUE IMPULSAN TU NEGOCIO
                    </div>
                    <div className="mock-p" />
                    <div className="mock-p mock-p--short" />
                    <div className="mock-btn-row">
                      <span className="mock-btn mock-btn--accent">
                        SOLICITAR DEMO
                      </span>
                      <span className="mock-btn">CONOCER MÁS</span>
                    </div>
                  </div>
                  <div className="mock-landing__cards">
                    <div className="mock-mini-card" />
                    <div className="mock-mini-card" />
                    <div className="mock-mini-card" />
                  </div>
                </div>
              )}

              {planId === 'landing-crm' && (
                <div className="mock-crm">
                  <div className="mock-crm__sidebar">
                    <span className="mock-side-item mock-side-item--active">
                      Pipeline
                    </span>
                    <span className="mock-side-item">Contactos</span>
                    <span className="mock-side-item">Seguimiento</span>
                    <span className="mock-side-item">Reportes</span>
                  </div>
                  <div className="mock-crm__board">
                    <div className="mock-col">
                      <span className="mock-col__head">NUEVOS (4)</span>
                      <div className="mock-lead-card">
                        <strong>Consulta Web</strong>
                        <span>Landing + WhatsApp</span>
                      </div>
                      <div className="mock-lead-card">
                        <strong>Solicitud B2B</strong>
                        <span>Formulario</span>
                      </div>
                    </div>
                    <div className="mock-col">
                      <span className="mock-col__head mock-col__head--accent">
                        EN CURSO (3)
                      </span>
                      <div className="mock-lead-card">
                        <strong>Propuesta enviada</strong>
                        <span>Seguimiento hoy</span>
                      </div>
                      <div className="mock-lead-card">
                        <strong>Reunión técnica</strong>
                        <span>Asignado</span>
                      </div>
                    </div>
                    <div className="mock-col">
                      <span className="mock-col__head">CERRADOS (6)</span>
                      <div className="mock-lead-card">
                        <strong>Proyecto activo</strong>
                        <span>En producción</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {planId === 'custom-system' && (
                <div className="mock-sys">
                  <div className="mock-sys__header">
                    <span>OPERACIÓN CENTRAL</span>
                    <span className="mock-status-dot">● ONLINE</span>
                  </div>
                  <div className="mock-sys__kpis">
                    <div className="mock-kpi">
                      <span>ÓRDENES</span>
                      <strong>128</strong>
                    </div>
                    <div className="mock-kpi">
                      <span>STOCK</span>
                      <strong>98.4%</strong>
                    </div>
                    <div className="mock-kpi">
                      <span>APIS</span>
                      <strong>4/4</strong>
                    </div>
                  </div>
                  <div className="mock-sys__table">
                    <div className="mock-table-row mock-table-row--head">
                      <span>MÓDULO</span>
                      <span>ESTADO</span>
                      <span>SINCRONÍA</span>
                    </div>
                    <div className="mock-table-row">
                      <span>Facturación</span>
                      <span className="mock-badge">Activo</span>
                      <span>Tiempo real</span>
                    </div>
                    <div className="mock-table-row">
                      <span>Inventario</span>
                      <span className="mock-badge">Activo</span>
                      <span>Automático</span>
                    </div>
                    <div className="mock-table-row">
                      <span>Permisos &amp; Roles</span>
                      <span className="mock-badge">Activo</span>
                      <span>Auditado</span>
                    </div>
                  </div>
                </div>
              )}

              {planId === 'gym' && (
                <div className="mock-light-app">
                  <div className="mock-light-app__side">
                    <span className="mock-app-brand">TEOLAR GYM</span>
                    <span className="mock-side-link">Inicio</span>
                    <span className="mock-side-link mock-side-link--active">
                      Asistencia
                    </span>
                    <span className="mock-side-link">Socios</span>
                    <span className="mock-side-link">Membresías</span>
                    <span className="mock-side-link">Clases</span>
                    <span className="mock-side-link">Caja</span>
                  </div>
                  <div className="mock-light-app__main">
                    <div className="mock-light-app__title">SEDE CENTRO</div>
                    <div className="mock-light-kpis">
                      <div className="mock-light-kpi">
                        <span>ASISTENCIAS HOY</span>
                        <strong>114</strong>
                      </div>
                      <div className="mock-light-kpi">
                        <span>EN SALA AHORA</span>
                        <strong>38</strong>
                      </div>
                      <div className="mock-light-kpi">
                        <span>CONTROL ACCESO</span>
                        <strong className="is-ok">PERMITIDO</strong>
                      </div>
                    </div>
                    <div className="mock-light-table">
                      <div className="mock-lt-head">
                        <span>INGRESOS RECIENTES</span>
                        <span className="mock-live-pill">EN VIVO</span>
                      </div>
                      <div className="mock-lt-row">
                        <span>19:12 · Sofía H.</span>
                        <span className="tag-in">INGRESO</span>
                        <span className="tag-ok">ACTIVA</span>
                      </div>
                      <div className="mock-lt-row">
                        <span>19:09 · Lucas B.</span>
                        <span className="tag-in">INGRESO</span>
                        <span className="tag-ok">ACTIVA</span>
                      </div>
                      <div className="mock-lt-row">
                        <span>19:04 · Julián R.</span>
                        <span className="tag-warn">BLOQUEADO</span>
                        <span className="tag-warn">VENCIDA</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {planId === 'agenda' && (
                <div className="mock-light-app">
                  <div className="mock-light-app__side">
                    <span className="mock-app-brand">TEOLAR AGENDA</span>
                    <span className="mock-side-link mock-side-link--active">
                      Turnos hoy
                    </span>
                    <span className="mock-side-link">Calendario</span>
                    <span className="mock-side-link">Clientes</span>
                    <span className="mock-side-link">Profesionales</span>
                    <span className="mock-side-link">WhatsApp</span>
                    <span className="mock-side-link">Reportes</span>
                  </div>
                  <div className="mock-light-app__main">
                    <div className="mock-light-app__title">AGENDA DIARIA</div>
                    <div className="mock-light-kpis">
                      <div className="mock-light-kpi">
                        <span>TURNOS HOY</span>
                        <strong>24</strong>
                      </div>
                      <div className="mock-light-kpi">
                        <span>CONFIRMADOS</span>
                        <strong className="is-ok">21</strong>
                      </div>
                      <div className="mock-light-kpi">
                        <span>RECORDATORIOS</span>
                        <strong>AUTO</strong>
                      </div>
                    </div>
                    <div className="mock-light-table">
                      <div className="mock-lt-head">
                        <span>PRÓXIMOS TURNOS</span>
                        <span className="mock-live-pill">WHATSAPP OK</span>
                      </div>
                      <div className="mock-lt-row">
                        <span>09:30 · Dra. Méndez</span>
                        <span className="tag-ok">CONFIRMADO</span>
                        <span>Consultorio 1</span>
                      </div>
                      <div className="mock-lt-row">
                        <span>10:15 · Lic. Torres</span>
                        <span className="tag-in">EN SALA</span>
                        <span>Box 2</span>
                      </div>
                      <div className="mock-lt-row">
                        <span>11:00 · Estudio Norte</span>
                        <span className="tag-ok">CONFIRMADO</span>
                        <span>Online</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="laptop__base" aria-hidden="true">
          <div className="laptop__lip" />
        </div>
      </div>

      {/* Realistic iPhone-style Smartphone */}
      <div className="phone">
        <span className="phone__btn phone__btn--vol1" aria-hidden="true" />
        <span className="phone__btn phone__btn--vol2" aria-hidden="true" />
        <span className="phone__btn phone__btn--pwr" aria-hidden="true" />
        <div className="phone__bezel">
          <div className="phone__island" aria-hidden="true">
            <span className="phone__lens" />
          </div>
          <div className="phone__screen">
            <div className="phone__statusbar" aria-hidden="true">
              <span>09:41</span>
              <span>5G</span>
            </div>

            {planId === 'landing' && (
              <div className="phone-ui">
                <span className="phone-ui__tag">MOBILE WEB</span>
                <div className="phone-ui__title">TU MARCA EN CADA PANTALLA</div>
                <div className="phone-ui__line" />
                <div className="phone-ui__line phone-ui__line--short" />
                <div className="phone-ui__cta">WHATSAPP DIRECTO</div>
              </div>
            )}

            {planId === 'landing-crm' && (
              <div className="phone-ui">
                <span className="phone-ui__tag">CRM MÓVIL</span>
                <div className="phone-ui__card">
                  <strong>Nueva consulta</strong>
                  <span>Estado: En seguimiento</span>
                </div>
                <div className="phone-ui__card">
                  <strong>Alerta comercial</strong>
                  <span>Responder hoy 16:00</span>
                </div>
                <div className="phone-ui__cta">ACTUALIZAR ESTADO</div>
              </div>
            )}

            {planId === 'custom-system' && (
              <div className="phone-ui">
                <span className="phone-ui__tag">GESTIÓN MÓVIL</span>
                <div className="phone-ui__card">
                  <strong>Control operativo</strong>
                  <span>128 órdenes activas</span>
                </div>
                <div className="phone-ui__card">
                  <strong>Aprobación rápida</strong>
                  <span>Rol: Gerencia</span>
                </div>
                <div className="phone-ui__cta">VER TABLERO</div>
              </div>
            )}

            {planId === 'gym' && (
              <div className="phone-ui">
                <span className="phone-ui__tag">ACCESO SOCIO</span>
                <div className="phone-ui__card">
                  <strong>Credencial QR</strong>
                  <span>Cuota al día · Activa</span>
                </div>
                <div className="phone-ui__card">
                  <strong>Próxima clase</strong>
                  <span>Funcional · 19:30 hs</span>
                </div>
                <div className="phone-ui__cta">VALIDAR INGRESO</div>
              </div>
            )}

            {planId === 'agenda' && (
              <div className="phone-ui">
                <span className="phone-ui__tag">RESERVA ONLINE</span>
                <div className="phone-ui__card">
                  <strong>Turno confirmado</strong>
                  <span>Hoy · 10:15 hs</span>
                </div>
                <div className="phone-ui__card">
                  <strong>Aviso WhatsApp</strong>
                  <span>Recordatorio enviado</span>
                </div>
                <div className="phone-ui__cta">REAGENDAR</div>
              </div>
            )}

            <div className="phone__homebar" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
