import React from 'react';
import { createRoot } from 'react-dom/client';
import { Factory, Cable, Wrench, Truck, Phone, Mail, MapPin, CheckCircle2, Menu, ArrowRight, ShieldCheck } from 'lucide-react';
import './styles.css';

const whatsappNumber = '595981173928';
const whatsappText = encodeURIComponent('Hola, quiero solicitar una cotización para un proyecto industrial.');
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

const services = [
  {
    icon: <Factory />,
    title: 'Montajes industriales',
    text: 'Ejecución de estructuras, equipos, tuberías y sistemas industriales para obras de alta exigencia operativa.',
  },
  {
    icon: <Cable />,
    title: 'Montajes eléctricos y automatización',
    text: 'Instalaciones eléctricas industriales, automatización, control y soporte técnico para procesos productivos.',
  },
  {
    icon: <Wrench />,
    title: 'Tableros y sistemas electromecánicos',
    text: 'Armado, instalación, mantenimiento y adecuación de tableros eléctricos industriales y sistemas asociados.',
  },
  {
    icon: <Truck />,
    title: 'Traslados y soporte en obra',
    text: 'Apoyo operativo con equipos, grúas, maniobras industriales y personal capacitado para trabajos en campo.',
  },
];

const clients = ['Coca-Cola / PARESA', 'Cervepar', 'SPI', 'Krones', 'Cooperativa Fernheim'];

const strengths = [
  'Experiencia comprobada en obras industriales.',
  'Personal técnico capacitado para trabajos en campo.',
  'Capacidad de respuesta para proyectos de gran escala.',
  'Compromiso con seguridad, calidad y cumplimiento de plazos.',
];

const projects = [
  { img: '/images/proyecto-industrial.jpg', title: 'Montajes industriales de gran escala' },
  { img: '/images/planta-industrial.jpg', title: 'Instalaciones en plantas industriales' },
  { img: '/images/sala-tableros.jpg', title: 'Salas técnicas y sistemas eléctricos' },
  { img: '/images/tablero-electrico.jpg', title: 'Tableros eléctricos industriales' },
  { img: '/images/equipo-campo.jpg', title: 'Personal técnico en campo' },
  { img: '/images/tablero-taller.jpg', title: 'Armado y preparación técnica' },
];

function App() {
  return (
    <div className="site">
      <header className="header">
        <div className="container nav">
          <a className="brand" href="#inicio" aria-label="CIMEM inicio">
            <img src="/images/cimem-logo.png" alt="CIMEM" />
          </a>
          <nav className="desktop-nav">
            <a href="#empresa">Empresa</a>
            <a href="#servicios">Servicios</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#clientes">Clientes</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <a className="nav-cta" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp</a>
          <Menu className="menu-icon" />
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <img src="/images/hero-grua.jpg" alt="CIMEM montajes industriales con grúa" className="hero-img" />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="hero-copy">
              <p className="eyebrow">Servicio industrial · Paraguay</p>
              <h1>Montajes industriales y electromecánicos con ejecución real en campo.</h1>
              <p className="lead">CIMEM S.R.L. brinda soluciones integrales para empresas industriales, combinando experiencia técnica, personal especializado y capacidad operativa para proyectos de alta exigencia.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={whatsappLink} target="_blank" rel="noreferrer">Solicitar cotización <ArrowRight size={18}/></a>
                <a className="btn btn-secondary" href="#servicios">Ver servicios</a>
              </div>
            </div>
          </div>
        </section>

        <section id="clientes" className="section clients-section">
          <div className="container center">
            <p className="section-kicker">Confianza empresarial</p>
            <h2>Clientes y proyectos destacados</h2>
            <p className="section-text">Nuestra experiencia en el rubro industrial nos permite acompañar a empresas líderes que requieren precisión, responsabilidad y cumplimiento en obra.</p>
            <div className="featured-client">
              <span>Cliente principal destacado</span>
              <strong>Coca-Cola / PARESA</strong>
              <p>Referencia de trabajo con empresas de gran envergadura industrial.</p>
            </div>
            <div className="client-grid">
              {clients.slice(1).map((client) => <div className="client-card" key={client}>{client}</div>)}
            </div>
          </div>
        </section>

        <section id="servicios" className="section">
          <div className="container">
            <div className="section-head split">
              <div>
                <p className="section-kicker">Nuestros servicios</p>
                <h2>Soluciones técnicas para operaciones industriales.</h2>
              </div>
              <p className="section-text">Ejecutamos trabajos mecánicos, eléctricos y electromecánicos para industrias que necesitan seguridad, planificación y continuidad operativa.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="empresa" className="section company-section">
          <div className="container company-grid">
            <div>
              <p className="section-kicker light">Empresa</p>
              <h2>Casi dos décadas brindando soluciones industriales.</h2>
              <p>CIMEM S.R.L. es una empresa paraguaya especializada en servicios de montajes mecánicos, instalaciones eléctricas y automatización para el rubro industrial.</p>
            </div>
            <div className="strength-list">
              {strengths.map((item) => (
                <div className="strength" key={item}><CheckCircle2 /> <span>{item}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section id="proyectos" className="section projects-section">
          <div className="container">
            <div className="section-head center">
              <p className="section-kicker">Proyectos realizados</p>
              <h2>La mejor presentación de CIMEM es su trabajo en campo.</h2>
              <p className="section-text">Esta demo muestra el potencial visual de la web. La información técnica de cada obra puede agregarse luego con datos de ingeniería.</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <img src={project.img} alt={project.title} />
                  <div><h3>{project.title}</h3></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section contact-section">
          <div className="container contact-card">
            <div className="contact-copy">
              <p className="section-kicker light">Contacto</p>
              <h2>Cotizá tu próximo proyecto industrial.</h2>
              <p>Canal principal de atención: WhatsApp. También podés escribirnos por correo para consultas técnicas, coordinación comercial o envío de documentación.</p>
              <div className="contact-lines">
                <span><Phone /> 0981 173 928</span>
                <span><Phone /> 021 503 549</span>
                <span><Mail /> info@cimem.com.py</span>
                <span><MapPin /> Unión, San Lorenzo · Paraguay</span>
              </div>
              <a className="btn btn-primary" href={whatsappLink} target="_blank" rel="noreferrer">Contactar por WhatsApp <ArrowRight size={18}/></a>
            </div>
            <div className="contact-image">
              <img src="/images/hero-grua.jpg" alt="CIMEM contacto" />
              <div className="contact-badge"><ShieldCheck /> Servicio industrial</div>
            </div>
          </div>
        </section>
      </main>

      <a className="floating-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp CIMEM">WhatsApp</a>
      <footer className="footer">
        <div className="container footer-inner">
          <img src="/images/cimem-logo.png" alt="CIMEM" />
          <p>CIMEM S.R.L. · Control Industrial y Montajes Electromecánicos · Paraguay</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
