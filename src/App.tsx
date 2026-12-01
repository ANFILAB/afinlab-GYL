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

        <div className="photo-canvas" aria-hidden="true">
          <div className="main-photo">
            <img src={afinlabGroup} alt="" />
          </div>
          <div className="second-photo">
            <img src={gestionGroup} alt="" />
          </div>
          <div className="photo-label label-one">
            <span>01</span> AFINLAB
          </div>
          <div className="photo-label label-two">
            <span>02</span> Gestión &amp; Liderazgo
          </div>
        </div>

        <div className="organic-line line-one" />
        <div className="organic-line line-two" />
        <div className="leaf-sketch"><Icon name="leaf" size={53} /></div>
        <div className="dot-grid" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, index) => <i key={index} />)}
        </div>

        <div className="hero-copy">
          <span className="eyebrow">Encuentro académico empresarial</span>
          <h1>
            Conectar ideas.
            <span>Transformar el sector.</span>
          </h1>
          <div className="title-swoosh" />
          <p>
            Una experiencia de <strong>benchmarking</strong> para compartir
            buenas prácticas, ampliar perspectivas e impulsar la innovación en
            el sector azucarero.
          </p>
          <button className="primary-cta" onClick={() => scrollToSection("#encuentro")}>
            Explorar el encuentro <Icon name="arrow" />
          </button>
        </div>

        <div className="info-bar" id="semilleros">
          <div className="info-item logo-item">
            <img src={afinlabLogo} alt="AFINLAB" />
            <span><small>Semillero</small><strong>AFINLAB</strong></span>
          </div>
          <div className="info-divider" />
          <div className="info-item logo-item gestion-item">
            <img src={gestionLogo} alt="Gestión y Liderazgo" />
            <span><small>Semillero</small><strong>Gestión &amp; Liderazgo</strong></span>
          </div>
          <div className="info-divider" />
          <div className="info-item">
            <span className="info-icon"><Icon name="calendar" /></span>
            <span><small>Edición especial</small><strong>Encuentro 2025</strong></span>
          </div>
          <div className="info-divider" />
          <div className="info-item">
            <span className="info-icon"><Icon name="people" /></span>
            <span><small>Enfoque</small><strong>Colaboración empresarial</strong></span>
          </div>
          <button className="bar-button" onClick={() => scrollToSection("#encuentro")}>
            Conocer más <Icon name="arrow" size={17} />
          </button>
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
      </section>
    </main>
  )
}

export default App
