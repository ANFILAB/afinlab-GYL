import { useEffect } from "react"
import type { ReactNode } from "react"
import afinlabLogo from "./assets/uploads/54d836c1-b60a-4fcc-b945-fc396cd3b6ee.png"
import gestionLogo from "./assets/uploads/35099542-27ab-4f6f-9b78-28995a4f9cbd.png"
import gylFoto from "./assets/semilleros/gyl.jpg"
import afinlabFoto from "./assets/semilleros/afinlab.jpg"

/* Semilleros como una pestaña más del sitio: mismo menú (App.tsx lo pasa en `nav`), fijo arriba. */
export default function SemillerosPage({ nav }: { nav: ReactNode }) {
  useEffect(() => {
    const prev = document.title
    document.title = "Semilleros · AFINLAB"
    return () => { document.title = prev }
  }, [])
  return (
    <main className="site-shell bm-shell">
      <div className="bm-nav">{nav}</div>
      <section className="sm-section">
        <header className="sm-head">
          <span>Semilleros</span>
          <h1>Las agrupaciones detrás del encuentro</h1>
        </header>

        <article className="sm-card">
          <div className="sm-photo"><img src={gylFoto} alt="Integrantes de Gestión y Liderazgo en la UNALM" style={{ objectPosition: "50% 85%" }} /></div>
          <div className="sm-copy">
            <div className="sm-tag"><img src={gestionLogo} alt="" /><small>Aliado estratégico</small></div>
            <h2>¿Qué es Gestión y Liderazgo?</h2>
            <p>
              Gestión y Liderazgo (GyL) es una agrupación universitaria de la Universidad Nacional Agraria La Molina que
              busca fortalecer las habilidades de gestión, liderazgo y trabajo en equipo en estudiantes interesados en
              generar impacto académico y profesional.
            </p>
            <p>
              A través de proyectos, talleres, eventos y trabajo colaborativo, impulsamos iniciativas que aportan valor
              a nuestra comunidad universitaria.
            </p>
          </div>
        </article>

        <article className="sm-card sm-rev">
          <div className="sm-photo"><img src={afinlabFoto} alt="Integrantes del semillero AFINLAB" /></div>
          <div className="sm-copy">
            <div className="sm-tag"><img src={afinlabLogo} alt="" /><small>Aliado académico</small></div>
            <h2>AFINLAB <em>Applied Finance Learning Lab</em></h2>
            <p className="sm-lema"><b>IMPULSANDO LA INVESTIGACIÓN</b> <span>que transforma las finanzas</span></p>
            <p>
              Somos el Semillero de Investigación de la Universidad Nacional Agraria La Molina que promueve el análisis
              financiero, la innovación y el desarrollo sostenible mediante la investigación aplicada.
            </p>
          </div>
        </article>
      </section>
    </main>
  )
}
