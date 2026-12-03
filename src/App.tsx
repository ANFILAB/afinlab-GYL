import { useEffect, useState } from "react"
import BenchmarkingPage from "./BenchmarkingPage"
import SemillerosPage from "./SemillerosPage"
import PreguntasPage from "./PreguntasPage"
import PreciosAzucar from "./GraficosPrecios"
import benchmarkingLogo from "./assets/logo-benchmarking.png"
import afinlabGroup from "./assets/uploads/ddf74a6e-8365-41a7-87f3-b41a33687437.png"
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

function Navbar({ active }: { active: "inicio" | "benchmarking" | "semilleros" | "preguntas" | "precios" }) {
  return (
    <header className="navbar">
      <a className="brand" href="#inicio" aria-label="Benchmarking · Edición especial">
        <img src={benchmarkingLogo} alt="Benchmarking · Edición especial" style={{ height: 64, width: "auto" }} />
      </a>

      <nav aria-label="Navegación principal">
        <a className={active === "inicio" ? "active" : undefined} href="#inicio">Inicio</a>
        <a className={active === "benchmarking" ? "active" : undefined} href="#/benchmarking">Benchmarking</a>
        <a className={active === "semilleros" ? "active" : undefined} href="#/semilleros">Semilleros</a>
        <a className={active === "preguntas" ? "active" : undefined} href="#/preguntas">Preguntas</a>
        <a className={active === "precios" ? "active" : undefined} href="#/precios">Precios</a>
      </nav>
    </header>
  )
}

function Home() {
  return (
    <main className="site-shell">
      <section className="hero" id="inicio">
        <Navbar active="inicio" />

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
          <button className="primary-cta" onClick={() => { window.location.hash = "#/benchmarking" }}>
            Explorar el benchmarking <Icon name="arrow" />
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
            <span><small>Edición especial</small><strong>Encuentro 2026</strong></span>
          </div>
        </div>
      </section>

    </main>
  )
}

function PreciosPage() {
  return (
    <main className="site-shell" style={{ background: "#fff", color: "#1f2933", minHeight: "100vh" }}>
      <Navbar active="precios" />
      <section style={{ padding: "110px 24px 48px" }}>
        <PreciosAzucar />
      </section>
    </main>
  )
}

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const on = () => { setHash(window.location.hash); window.scrollTo(0, 0) }
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  return hash
}

function App() {
  const hash = useHashRoute()

  if (hash === "#/benchmarking") return <BenchmarkingPage nav={<Navbar active="benchmarking" />} />
  if (hash === "#/semilleros") return <SemillerosPage nav={<Navbar active="semilleros" />} />
  if (hash === "#/preguntas") return <PreguntasPage nav={<Navbar active="preguntas" />} />
  if (hash === "#/precios") return <PreciosPage />
  return <Home />
}

export default App