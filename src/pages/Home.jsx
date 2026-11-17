import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './Home.css';

const Icon = ({ name, size = 22, fill = false }) => (
  <span className="material-symbols-outlined" style={{ fontSize: size, fontVariationSettings: `'FILL' ${fill ? 1 : 0}` }}>
    {name}
  </span>
);

const servicios = [
  { icono: 'document_scanner', titulo: 'Validación de Fórmula Médica', texto: 'Recepción inmediata de fórmulas emitidas por tu EPS o medicina prepagada. Validación de la fórmula y de tu cobertura en minutos.', accion: 'Subir fórmula', to: '/login' },
  { icono: 'clinical_notes', titulo: 'Seguimiento y Asesoría', texto: 'Control de duplicidades, interacciones y pautas de administración para pacientes polimedicados, con soporte por videoconsulta.', accion: 'Agendar asesoría', to: '/login' },
  { icono: 'ac_unit', titulo: 'Cadena de Frío Garantizada', texto: 'Domicilios en vehículos isotérmicos con monitoreo de temperatura en tiempo real (2 °C a 8 °C) para insulinas, biológicos y vacunas.', accion: 'Conocer logística', to: '/#servicios' },
  { icono: 'monitor_heart', titulo: 'Control de Glucosa y Presión', texto: 'Consultorio farmacéutico en la sede central para medir presión arterial, perfil lipídico rápido y glucemia capilar.', accion: 'Horarios del consultorio', to: '/#sede' },
];

const categorias = [
  { icono: 'healing', titulo: 'Analgésicos y Alivio', sub: 'Dolor e inflamación' },
  { icono: 'air', titulo: 'Cuidado Respiratorio', sub: 'Alergias y bronquial' },
  { icono: 'cardiology', titulo: 'Cardiovascular', sub: 'Presión y colesterol' },
  { icono: 'spa', titulo: 'Dermocosmética', sub: 'Piel sensible y solar' },
  { icono: 'medication', titulo: 'Vitaminas y Suplementos', sub: 'Inmunidad y energía' },
  { icono: 'child_care', titulo: 'Cuidado Infantil', sub: 'Pediatría y lactancia' },
];

const metricas = [
  { icono: 'task_alt', valor: '+15.000', titulo: 'Fórmulas Validadas', texto: 'Dispensadas bajo supervisión técnica, sin errores de prescripción ni duplicidad.' },
  { icono: 'inventory', valor: '99,8%', titulo: 'Disponibilidad de Stock', texto: 'Inventario en tiempo real sincronizado con depósitos de alta complejidad.' },
  { icono: 'biotech', valor: '100%', titulo: 'Laboratorios Autorizados', texto: 'Productos de laboratorios con registro sanitario INVIMA vigente.' },
  { icono: 'shield_with_heart', valor: '24/7', titulo: 'Farmacovigilancia Activa', texto: 'Monitoreo continuo de alertas sanitarias y retiro preventivo inmediato.' },
];

const acreditaciones = [
  { icono: 'verified', titulo: 'Habilitación Sanitaria Oficial', texto: 'Habilitación Secretaría de Salud N° SDS-98421 · Dirección Técnica permanente' },
  { icono: 'approval', titulo: 'Resolución 1403 de 2007', texto: 'Buenas Prácticas de Dispensación y Modelo de Gestión del Servicio Farmacéutico' },
  { icono: 'health_and_safety', titulo: 'Farmacovigilancia INVIMA', texto: 'Participación en el Programa Nacional de Farmacovigilancia' },
];

const contactos = [
  { icono: 'location_on', titulo: 'Cra. 7 # 72-41, Sede Central, Bogotá', texto: 'Chapinero · Acceso prioritario para personas con movilidad reducida' },
  { icono: 'schedule', titulo: 'Horarios de Atención', texto: 'Ventanilla regular: lunes a domingo de 8:00 a. m. a 10:00 p. m. · Guardia de urgencia 24 horas: ventanilla nocturna ininterrumpida.' },
  { icono: 'call', titulo: 'Contacto Telefónico y WhatsApp', texto: 'Teléfono: (601) 555 0123 · WhatsApp de guardia: +57 300 123 4567' },
];

const beneficios = ['Recordatorios por WhatsApp o App', 'Domicilio mensual programado', 'Verificación de cobertura EPS / prepagada'];

export default function Home() {
  const { user } = useAuth();
  const { hash } = useLocation();
  const [busqueda, setBusqueda] = useState('');

  // Desplaza a la sección cuando la URL trae un ancla (/#servicios, /#sede…)
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  const buscar = (e) => {
    e.preventDefault();
    // TODO: conectar con el endpoint de inventario cuando exista
  };

  const registro = user ? { to: '/dashboard', texto: 'Ir a mi panel' } : { to: '/registro', texto: 'Crear cuenta de paciente' };

  return (
    <div className="home">
      <Navbar />

      <div className="home-guard">
        <div className="home-wrap home-guard-in">
          <div className="home-row">
            <span className="home-ping"><i /><i /></span>
            <b className="home-primary">GUARDIA 24 HORAS:</b> Sede central abierta e ininterrumpida
          </div>
          <div className="home-row home-small home-muted">
            <Icon name="medical_services" size={18} fill />
            <span>Farmacéutica de turno: <b className="home-dark">Dra. Valentina Morales</b> (T.P. 14.892)</span>
            <a href="tel:018000123456" className="home-row home-primary"><Icon name="call" size={16} /> 01 8000 123 456 (Urgencias 24/7)</a>
          </div>
        </div>
      </div>

      <section className="home-wrap home-hero">
        <div className="home-hero-text">
          <span className="home-pill"><Icon name="verified" size={16} fill /> Centro de Dispensación Oficial · Respaldo Farmacológico Integral</span>
          <h1>Tu salud y bienestar en <span className="home-primary">manos expertas</span></h1>
          <p className="home-lead">Dispensación profesional rigurosa, trazabilidad de la cadena de frío y domicilio exprés en minutos. Consulta directamente con nuestro equipo de químicos farmacéuticos antes de cada toma.</p>

          <div className="home-box">
            <form className="home-search" onSubmit={buscar}>
              <div className="home-input">
                <Icon name="search" />
                <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Busca por principio activo (ej. Acetaminofén) o marca…" />
              </div>
              <button className="home-btn home-btn-primary">Buscar stock <Icon name="arrow_forward" size={18} /></button>
            </form>
            <div className="home-box-foot">
              <Link to={user ? '/dashboard' : '/login'} className="home-btn home-btn-soft"><Icon name="receipt_long" size={20} /> Subir fórmula médica (foto o PDF)</Link>
              <span className="home-row home-small home-muted"><Icon name="support_agent" size={18} /> ¿Dudas con la dosis? <Link to="/#servicios">Consulta a la guardia</Link></span>
            </div>
          </div>

          <div className="home-row home-small home-muted home-badges">
            <span className="home-row"><Icon name="ac_unit" size={18} /> Cadena de frío controlada</span>
            <span className="home-row"><Icon name="lock" size={18} /> Trazabilidad oficial INVIMA</span>
            <span className="home-row"><Icon name="local_shipping" size={18} /> Domicilio seguro en 45 min</span>
          </div>
        </div>

        <div className="home-hero-img">
          <img alt="Farmacéutica verificando medicamentos en una farmacia moderna"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPy6Be40w6OYY7lw69vsXc9nRWOn4wukbt5y03a-0tKFxsa0ZWEoSWOLTdlMUgwJbQje3lkqdD-aK7_RypFj00r8I4X23tLuwE5z3xoBjDnimSgcBAkz3igCrkbXV-GGgqt6qMpYNC_e4xjxmDH8LjHRxTcrA3Tdc3uV8yc5cqVSHxtS6lU_UI03VwtXfYFJppxzYnGWAWDZ7IaODdHsV34Aimb8YFrjybG6CFf-z1" />
          <div className="home-img-card">
            <span className="home-ico home-ico-solid"><Icon name="vital_signs" size={26} /></span>
            <div><b className="home-primary home-small">Atención Farmacoterapéutica</b><br /><span className="home-small home-muted">Revisión de interacciones farmacológicas activas</span></div>
          </div>
          <div className="home-float">
            <span className="home-ico"><Icon name="health_and_safety" /></span>
            <div><b className="home-big">100%</b><br /><span className="home-tiny home-muted">Lotes auténticos certificados</span></div>
          </div>
        </div>
      </section>

      <section id="servicios" className="home-band">
        <div className="home-wrap">
          <div className="home-head">
            <div><span className="home-kicker">Servicios Farmacéuticos Especializados</span><h2>Cuidado clínico y precisión en cada fórmula</h2></div>
            <p className="home-muted">Nuestro equipo de químicos farmacéuticos no solo entrega medicamentos: garantiza seguridad en el tratamiento y adherencia terapéutica.</p>
          </div>
          <div className="home-grid home-grid-4">
            {servicios.map((s) => (
              <Link to={s.to} key={s.titulo} className="home-card home-service">
                <span className="home-ico"><Icon name={s.icono} size={26} /></span>
                <h3>{s.titulo}</h3>
                <p className="home-muted">{s.texto}</p>
                <span className="home-row home-primary home-small home-more">{s.accion} <Icon name="arrow_forward" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="categorias" className="home-wrap home-sec">
        <div className="home-head">
          <div><span className="home-kicker">Catálogo Especializado</span><h2>Categorías más solicitadas</h2></div>
          <Link to="/#categorias" className="home-row home-primary">Ver catálogo completo <Icon name="east" size={18} /></Link>
        </div>
        <div className="home-grid home-grid-6">
          {categorias.map((c) => (
            <Link to="/#categorias" key={c.titulo} className="home-card home-cat">
              <span className="home-ico home-ico-round"><Icon name={c.icono} size={28} /></span>
              <b className="home-small">{c.titulo}</b>
              <span className="home-small home-muted">{c.sub}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-band">
        <div className="home-wrap">
          <div className="home-head home-center">
            <div><span className="home-kicker">Rigor Farmacéutico Comprobado</span><h2>¿Por qué confiar tu salud en FarmaGo?</h2>
              <p className="home-muted">Cumplimos la normativa sanitaria colombiana para que cada medicamento y fórmula magistral cuente con garantía de origen.</p></div>
          </div>
          <div className="home-grid home-grid-4">
            {metricas.map((m) => (
              <div key={m.titulo} className="home-card home-metric">
                <span className="home-ico home-ico-round"><Icon name={m.icono} size={26} /></span>
                <b className="home-num">{m.valor}</b>
                <b>{m.titulo}</b>
                <span className="home-small home-muted">{m.texto}</span>
              </div>
            ))}
          </div>
          <div className="home-strip">
            {acreditaciones.map((a) => (
              <div key={a.titulo} className="home-row home-gap">
                <span className="home-primary"><Icon name={a.icono} size={28} /></span>
                <div><b className="home-small">{a.titulo}</b><br /><span className="home-small home-muted">{a.texto}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sede" className="home-wrap home-sec home-sede">
        <div className="home-sede-info">
          <span className="home-kicker">Ubicación y Atención</span>
          <h2>Sede Central y Farmacia de Turno</h2>
          <p className="home-muted">Ven a reclamar tus medicamentos o hazte controles rápidos en nuestras instalaciones, con parqueadero exclusivo para clientes.</p>
          {contactos.map((c) => (
            <div key={c.titulo} className="home-card home-contact">
              <span className="home-ico"><Icon name={c.icono} /></span>
              <div><b className="home-small">{c.titulo}</b><br /><span className="home-small home-muted">{c.texto}</span></div>
            </div>
          ))}
          <div className="home-row home-gap">
            <a className="home-btn home-btn-primary" href="https://maps.google.com/?q=Cra.+7+%2372-41+Bogot%C3%A1" target="_blank" rel="noopener noreferrer"><Icon name="directions" size={18} /> Cómo llegar</a>
            <Link className="home-btn home-btn-soft" to="/#sede">Ver red de guardias</Link>
          </div>
        </div>
        <div className="home-map" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB0E6aVzlGIm7jjXx1kJMjjAoFcKb406_jvtO28g5DK28Ym0JLQVSmROf3z8wVKXs9RHzegNcKdK3a-tnc3MbnJa1lL-yrj30Tu1XY0OmiRr4r0oPSwn6Qge1zApwP2YtKkIIV3rAgsKKzodTQJxmuXU13VGDRq3uzVgNTKQQsnXoxp9GSx4mbZB5Dm-fhO53rJnJhTmnHK_yZj3UeHeNa7RmGnXbjm20hKXtO6jFyr')" }}>
          <div className="home-img-card">
            <span className="home-ico home-ico-solid home-ico-sm"><Icon name="local_pharmacy" size={18} /></span>
            <div><b className="home-primary home-tiny">Farmacia FarmaGo Central</b><br /><span className="home-small home-muted">Turno activo en este momento</span></div>
          </div>
        </div>
      </section>

      <section className="home-band">
        <div className="home-wrap home-cta">
          <div className="home-cta-text">
            <span className="home-pill home-pill-light">Gestión digital para pacientes crónicos</span>
            <h2>Nunca más te quedes sin tu medicación habitual</h2>
            <p>Regístrate en el Portal del Paciente FarmaGo: programa recordatorios de tomas, renovaciones de fórmula antes del vencimiento y domicilio mensual prioritario.</p>
            <div className="home-row home-gap">
              <Link to={registro.to} className="home-btn home-btn-light">{registro.texto}</Link>
              <button type="button" className="home-btn home-btn-ghost" disabled title="Próximamente"><Icon name="phone_iphone" size={20} /> App móvil · próximamente</button>
            </div>
          </div>
          <div className="home-plan">
            <div className="home-row home-between"><b className="home-primary home-small">Plan Paciente Crónico</b><span className="home-pill home-tiny">Sin costo</span></div>
            <ul>{beneficios.map((b) => <li key={b} className="home-row"><span className="home-primary"><Icon name="check_circle" size={18} /></span>{b}</li>)}</ul>
            <Link to={registro.to} className="home-btn home-btn-soft home-block">{user ? 'Ir a mi panel' : 'Activar programa gratuito'}</Link>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-wrap">
          <div className="home-grid home-grid-4 home-foot-grid">
            <div>
              <div className="brand"><span className="brand-logo">+</span> FarmaGo</div>
              <p className="home-muted home-small">Plataforma farmacéutica inteligente para dispensación profesional, logística segura y seguimiento farmacológico personalizado, con respaldo sanitario oficial.</p>
              <span className="home-row home-tiny home-muted"><span className="home-primary"><Icon name="verified_user" size={20} /></span> Dispensación certificada · INVIMA</span>
            </div>
            <div>
              <b>Guardias y Urgencias 24/7</b>
              <div className="home-card home-urg">
                <b className="home-primary home-small">Servicio activo ininterrumpido</b>
                <span className="home-small home-muted">Atención de urgencia profesional los 365 días del año, con domicilio exprés de guardia.</span>
                <a href="tel:018000123456" className="home-primary home-big">01 8000 123 456</a>
              </div>
            </div>
            <div>
              <b>Navegación</b>
              <ul className="home-links">
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/#servicios">Servicios Farmacéuticos</Link></li>
                <li><Link to="/#sede">Red de Farmacias de Turno</Link></li>
                <li><Link to="/login">Validación Digital de Fórmulas</Link></li>
                <li><Link to="/#categorias">Catálogo de Medicamentos</Link></li>
              </ul>
            </div>
            <div>
              <b>Acreditaciones y Seguridad</b>
              <p className="home-muted home-small">Habilitación Secretaría de Salud N° SDS-98421. Dirección técnica farmacéutica permanente, bajo la Resolución 1403 de 2007.</p>
              <span className="home-tiny home-muted">Contacto farmacéutico:</span><br />
              <b className="home-small">farmaceuticos@farmago.com</b>
            </div>
          </div>
          <div className="home-legal">
            <span>© {new Date().getFullYear()} FarmaGo S.A.S. Todos los derechos reservados.</span>
            <span className="home-row home-gap">
              <Link to="/">Términos y Condiciones</Link>
              <Link to="/">Política de Privacidad</Link>
              <Link to="/">Tratamiento de Datos de Salud (Ley 1581)</Link>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
