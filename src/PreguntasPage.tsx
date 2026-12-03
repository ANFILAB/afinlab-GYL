import { useEffect, useState } from "react"
import type { ReactNode } from "react"
import qr from "./assets/preguntas/qr-preguntas.svg"

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe1aJQLdzqkDqa2rq8vIXSzdMOUYl4DfL_RnfsWO7965aCF-w/viewform?embedded=true"

/* Preguntas del público: formulario de Google dentro del sitio + código QR para el auditorio.
   Las respuestas llegan a la hoja de cálculo vinculada al formulario (Google Forms → Respuestas). */
export default function PreguntasPage({ nav }: { nav: ReactNode }) {
  const [grande, setGrande] = useState(false)

  useEffect(() => {
    const prev = document.title
    document.title = "Preguntas · AFINLAB"
    return () => { document.title = prev }
  }, [])

  useEffect(() => {
    if (!grande) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setGrande(false) }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [grande])

  return (
    <main className="site-shell bm-shell">
      <div className="bm-nav">{nav}</div>
      <section className="pq-section">
        <header className="pq-head">
          <span>Preguntas</span>
          <h1>Preguntas para el ponente</h1>
          <p>Escribe tu pregunta. El equipo las lee y el ponente responde.</p>
        </header>

        <div className="pq-grid">
          <aside className="pq-qr-card">
            <img src={qr} alt="Código QR para enviar preguntas" />
            <b>Escanea para enviar tu pregunta</b>
            <small>Desde tu celular, sin necesidad de cuenta.</small>
            <button onClick={() => setGrande(true)}>Ver QR en pantalla completa</button>
          </aside>

          <div className="pq-form">
            <iframe src={FORM_URL} title="Formulario de preguntas para el ponente" loading="lazy">Cargando…</iframe>
          </div>
        </div>
      </section>

      {grande && (
        <div className="pq-overlay" onClick={() => setGrande(false)} role="dialog" aria-label="Código QR ampliado">
          <div className="pq-overlay-card" onClick={(e) => e.stopPropagation()}>
            <h2>¿Tienes una pregunta?</h2>
            <img src={qr} alt="Código QR para enviar preguntas" />
            <p>Escanea el código y escríbela</p>
            <button onClick={() => setGrande(false)}>Cerrar (Esc)</button>
          </div>
        </div>
      )}
    </main>
  )
}
