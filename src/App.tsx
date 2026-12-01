import afinlabGroup from "./assets/uploads/ddf74a6e-8365-41a7-87f3-b41a33687437.png"
import gestionGroup from "./assets/uploads/70ab8150-c094-4162-aaba-384936831eea.png"
import afinlabLogo from "./assets/uploads/54d836c1-b60a-4fcc-b945-fc396cd3b6ee.png"
import gestionLogo from "./assets/uploads/35099542-27ab-4f6f-9b78-28995a4f9cbd.png"

type IconName = "arrow" | "calendar" | "people" | "leaf" | "search" | "menu"

const paths: Record<IconName, React.ReactNode> = {
  arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-4 2-7 6-7s6 3 6 7M16 4a3 3 0 0 1 0 6M17 13c2.7.3 4 2.6 4 5" /></>,
  leaf: <><path d="M20 4C10 4 5 8 5 15c0 2 1 4 3 5 0-7 5-11 12-16Z" /><path d="M4 21c3-5 7-8 12-10" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
  menu: <><path d="M5 7h14M5 12h14M5 17h14" /></>,
}

function Icon({ name, size = 19 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function scrollToSection(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
}

function App() {
  return (
    <main className="site-shell">
      <section className="hero" id="inicio">
        <header className="navbar">
          <a className="brand" href="#inicio">
            <span className="brand-symbol">
              <span />
              <Icon name="leaf" size={27} />
            </span>
            <span className="brand-copy">
              <strong>Benchmarking</strong>
              <small>Sector azucarero</small>
            </span>
          </a>

          <nav aria-label="Navegación principal">
            <a className="active" href="#inicio">Inicio</a>
            <a href="#encuentro">El encuentro</a>
            <a href="#semilleros">Semilleros</a>
            <a href="#proposito">Propósito</a>
          </nav>

          <div className="nav-actions">
            <button aria-label="Buscar"><Icon name="search" /></button>
            <button aria-label="Abrir menú"><Icon name="menu" /></button>
          </div>
        </header>

        <div className="photo-canvas">
          <img
            src={afinlabGroup}
            alt="Integrantes del semillero AFINLAB"
          />
        </div>

        <div className="hero-wash" />
        <div className="cane-decoration" aria-hidden="true">
          <i /><i /><i /><i />
        </div>

        <div className="hero-copy">
          <span className="eyebrow">Encuentro académico empresarial</span>
          <h1>
            Conectar ideas.
            <span>Transformar el</span>
            <span>sector azucarero.</span>
          </h1>
          <div className="title-swoosh" />
          <p>
            Un encuentro para compartir prácticas, ampliar perspectivas e
            impulsar nuevas oportunidades para el sector azucarero.
          </p>
          <button className="primary-cta" onClick={() => scrollToSection("#encuentro")}>
            Explorar el encuentro <Icon name="arrow" />
          </button>
        </div>

        <div className="info-bar" id="semilleros">
          <div className="info-item logo-item afinlab-item">
            <img src={afinlabLogo} alt="AFINLAB" />
            <span><small>Aliado académico</small><strong>AFINLAB</strong></span>
          </div>
          <div className="info-divider" />
          <div className="info-item logo-item gestion-item">
            <img src={gestionLogo} alt="Gestión y Liderazgo" />
            <span><small>Aliado estratégico</small><strong>Gestión &amp; Liderazgo</strong></span>
          </div>
          <div className="info-divider" />
          <div className="info-item">
            <span className="info-icon"><Icon name="calendar" /></span>
            <span><small>Edición especial</small><strong>Encuentro 2025</strong></span>
          </div>
        </div>
      </section>

      <section className="intro-section" id="encuentro">
        <div className="intro-number">01</div>
        <div className="intro-heading">
          <span>El encuentro</span>
          <h2>Aprender de otros<br />para avanzar juntos.</h2>
        </div>
        <div className="intro-copy" id="proposito">
          <p>
            Reunimos investigación, liderazgo y visión estratégica para
            identificar referentes, contrastar experiencias y generar
            propuestas de valor para la agroindustria.
          </p>
          <div className="pill-row">
            <span>Innovación</span>
            <span>Estrategia</span>
            <span>Sostenibilidad</span>
          </div>
        </div>
        <div className="second-group">
          <img
            src={gestionGroup}
            alt="Integrantes del semillero Gestión y Liderazgo"
          />
          <span>Gestión &amp; Liderazgo</span>
        </div>
      </section>
    </main>
  )
}

export default App
