import { useState } from "react"

/* L19 · Control transversal. Cifras textuales de la lámina. */
type Row = [string, string, string?]
type Box = { titulo: string; sub?: string; tono: "sector" | "laredo" | "coazucar"; filas: Row[] }

const D2017: Box = {
  titulo: "SECTOR COMPLETO", tono: "sector",
  filas: [["Variación del D/E agregado", "+1,03 pp"], ["Fondo de Maniobra", "+459 899"], ["Empresas con FM negativo", "0 de 5"]],
}
const LAREDO: Box = {
  titulo: "LAREDO", sub: "Grupo Manuelita", tono: "laredo",
  filas: [
    ["Fondo de Maniobra", "+42 583", "máx. histórico"],
    ["Deuda financiera de corto plazo", "−16 880", "la redujo"],
    ["Resultados Acumulados 2021-25", "+25,9 %"],
    ["Participación en el sindicado", "ninguna"],
  ],
}
const COAZUCAR: Box = {
  titulo: "BLOQUE COAZÚCAR", sub: "Grupo Gloria", tono: "coazucar",
  filas: [
    ["Empresas con FM negativo", "3 de 3"],
    ["Prueba Ácida", "0,59 / 0,49 / 0,60"],
    ["D/E de bloque", "112,37 %"],
    ["Participación en el sindicado", "las tres"],
  ],
}

function Card({ b }: { b: Box }) {
  return (
    <div className={`bm-box bm-${b.tono}`}>
      <h4>{b.titulo}{b.sub && <span> · {b.sub}</span>}</h4>
      {b.filas.map(([k, v, note]) => (
        <div className="bm-row" key={k}>
          <span>{k}</span>
          <b>{v}{note && <em> {note}</em>}</b>
        </div>
      ))}
    </div>
  )
}

export default function L19Transversal() {
  const [vista, setVista] = useState<"ambos" | "2017" | "2025">("ambos")
  return (
    <div>
      <div className="bm-tabs" role="tablist">
        {(["ambos", "2017", "2025"] as const).map((v) => (
          <button key={v} className={vista === v ? "on" : ""} onClick={() => setVista(v)}>
            {v === "ambos" ? "Ver todo" : `Daño de ${v}`}
          </button>
        ))}
      </div>
      <div className="bm-cols"><span>BALANCE ORIGINAL</span><span>BALANCE TRANSFORMADO</span></div>
      {vista !== "2025" && (
        <div className="bm-pair">
          <Card b={D2017} />
          <div className="bm-box bm-vacio">—</div>
        </div>
      )}
      {vista !== "2017" && (
        <div className="bm-pair">
          <Card b={LAREDO} />
          <Card b={COAZUCAR} />
        </div>
      )}
      <p className="bm-vuelco">
        <b>EL VUELCO:</b> el bloque Coazúcar pasó de ser <b>40,18 pp menos</b> apalancado que el resto en 2020 a{" "}
        <b>49,08 pp más</b> en 2025 · 89,26 puntos en cinco ejercicios
      </p>
    </div>
  )
}
