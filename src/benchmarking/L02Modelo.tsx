import { useState } from "react"

const OUT = [
  { k: "azucar", t: "AZÚCAR", bg: "#a8532b", fg: "#fff" },
  { k: "alcohol", t: "ALCOHOL / ETANOL", bg: "#c08c6c", fg: "#fff" },
  { k: "bagazo", t: "BAGAZO → COGENERACIÓN", bg: "#d6c4a3", fg: "#2c332f" },
]

export default function L02Modelo() {
  const [on, setOn] = useState<string | null>(null)
  return (
    <div className="bm-flow">
      <div className="bm-flow-main">
        <p className="bm-flow-lab">ACTIVIDAD OPERATIVA</p>
        <div className="bm-flow-box">
          <div className="bm-node campo"><h4>CAMPO</h4><span>caña en pie<br />cosecha continua</span></div>
          <i className="bm-arrow">→</i>
          <div className="bm-node ingenio"><h4>INGENIO</h4><span>molienda ~365 días</span></div>
          <p className="bm-flow-zafra">Sin zafra. Sin entrezafra.</p>
        </div>
      </div>
      <i className="bm-arrow">→</i>
      <div className="bm-node jugo"><h4>JUGO</h4></div>
      <svg className="bm-fan" viewBox="0 0 70 200" aria-hidden="true">
        <path d="M2 100 C 35 100, 35 28, 66 28" /><path d="M2 100 L 66 100" /><path d="M2 100 C 35 100, 35 172, 66 172" />
      </svg>
      <div className="bm-flow-out">
        <p className="bm-flow-lab">La opcionalidad exige planta instalada</p>
        {OUT.map((o) => (
          <div key={o.k} className={`bm-out ${on === o.k ? "on" : ""}`} style={{ background: o.bg, color: o.fg }}
            onMouseEnter={() => setOn(o.k)} onMouseLeave={() => setOn(null)}>{o.t}</div>
        ))}
      </div>
      <p className="bm-flow-foot">NO OPERATIVO · inversiones en relacionadas · revaluación de activos · resultados financieros</p>
    </div>
  )
}
