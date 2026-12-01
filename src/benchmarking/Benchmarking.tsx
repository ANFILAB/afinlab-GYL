import type { ReactNode } from "react"
import L01Tijera from "./L01Tijera"
import L05Nof from "./L05Nof"
import L13Acida from "./L13Acida"
import L19Transversal from "./L19Transversal"

type CardProps = { id: string; titulo: string; sub?: string; nota?: string; children: ReactNode }

function ChartCard({ id, titulo, sub, nota, children }: CardProps) {
  return (
    <article className="bm-card" id={id}>
      <h3>{titulo}</h3>
      {sub && <p className="bm-sub">{sub}</p>}
      {children}
      {nota && <p className="bm-note">{nota}</p>}
    </article>
  )
}

function Chapter({ n, titulo, children }: { n: number; titulo: string; children: ReactNode }) {
  return (
    <div className="bm-chapter">
      <header className="bm-head">
        <span>Capítulo {n}</span>
        <h2>{titulo}</h2>
      </header>
      {children}
    </div>
  )
}

export default function Benchmarking() {
  return (
    <section className="bm-section" id="benchmarking">
      <Chapter n={1} titulo="La tijera">
        <ChartCard id="l01"
          titulo="En 2014 a esta industria le sobraban S/ 155 millones para financiar su operación. En 2025 le faltan 764."
          sub="Fondo de Maniobra y Necesidades Operativas de Fondos del sector sucroenergético, 2015–2025"
          nota="Círculos rojos: primer cruce (2017, PTN −31 244) y brecha de 2025 (PTN −764 361). Haz clic en la leyenda para ocultar una serie. Serie 2014 excluida: la reclasificación del activo biológico rompe la comparabilidad. Elaboración propia sobre DATABASE.md · verificado contra E3FMNOF.md.">
          <L01Tijera />
        </ChartCard>
      </Chapter>

      <Chapter n={2} titulo="El capital atrapado">
        <ChartCard id="l05"
          titulo="Este capital nunca se libera: en doce años las NOF del sector no fueron negativas ni un solo ejercicio"
          sub="Necesidades Operativas de Fondos y su composición, 2015–2025 · +74,9 % sobre base homogénea 2015 · activo biológico = 77,3 % de las NOF"
          nota="2014 excluido: la reclasificación del activo biológico de no corriente a corriente rompe la comparabilidad. Definición canónica verificada 12/12 contra E3FMNOF.md. Valores en S/ miles.">
          <L05Nof />
        </ChartCard>
      </Chapter>

      <Chapter n={4} titulo="Deuda y el espejismo de 2021">
        <ChartCard id="l13"
          titulo="Y si sacamos la caña en pie, que como vimos no se liquida ningún mes del año"
          sub="Prueba Ácida por empresa, 2025 · dos definiciones"
          nota="La definición estándar gobierna todo el resto del material. Esta sensibilidad, explícitamente rotulada, aparece una sola vez. Elaboración propia sobre DATABASE.md.">
          <L13Acida />
        </ChartCard>
      </Chapter>

      <Chapter n={5} titulo="Valor y pruebas">
        <ChartCard id="l19"
          titulo="El mismo año, la misma caída de precios, la misma región — y una decisión de estructura de capital tomada cuatro años antes"
          sub="El tratamiento se asignó en 2021: Laredo no participó del endeudamiento coordinado de S/ 536 000 miles"
          nota="Advertencias: la asignación no fue aleatoria sino autoselección — es un cuasi-experimento. Y el daño operativo no fue simétrico: la utilidad operativa de Laredo cayó −35,5 % frente a −55,4 % del bloque.">
          <L19Transversal />
        </ChartCard>
      </Chapter>
    </section>
  )
}
