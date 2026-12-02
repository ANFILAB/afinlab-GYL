import { useState } from "react"
import { C, n } from "./shared"

/* L03 · Activo corriente sectorial 2025 (S/ miles). Activo biológico y Efectivo: etiquetas exactas.
   Cuentas por cobrar, Inventarios y Resto: derivados del ancho de los segmentos del PDF (≈ ±1 000). */
const TOTAL = 1320971
const SEG = [
  { k: "Activo biológico", v: 543675, p: "41,2", c: C.olive, exact: true, txt: "#fff" },
  { k: "Cuentas por cobrar", v: 348300, p: "26,4", c: C.sage, exact: false, txt: C.dark },
  { k: "Inventarios", v: 300100, p: "22,7", c: C.sand, exact: false, txt: C.dark },
  { k: "Resto", v: 97700, p: "7,4", c: C.soft, exact: false, txt: C.dark },
  { k: "Efectivo", v: 31413, p: "2,4", c: C.rust, exact: true, txt: "#fff" },
]

export default function L03Activo() {
  const [sel, setSel] = useState(0)
  const s = SEG[sel]
  return (
    <div>
      <div className="bm-stack">
        {SEG.map((x, i) => (
          <button key={x.k} className={`bm-seg ${i === sel ? "on" : ""}`} style={{ flexGrow: x.v, background: x.c, color: x.txt }}
            onMouseEnter={() => setSel(i)} onClick={() => setSel(i)} aria-label={x.k}>
            {x.v > 90000 ? `${x.p} %` : ""}
          </button>
        ))}
      </div>
      <div className="bm-legend-row">
        {SEG.map((x, i) => (
          <span key={x.k} className={i === sel ? "on" : ""} onMouseEnter={() => setSel(i)}>
            <i style={{ background: x.c }} />{x.k}
          </span>
        ))}
      </div>
      <div className="bm-detail">
        <b>{s.k}</b>
        <span>{s.exact ? "" : "≈ "}S/ {n(s.v)} miles · {s.p} % del activo corriente (total S/ {n(TOTAL)} miles)</span>
      </div>
    </div>
  )
}
