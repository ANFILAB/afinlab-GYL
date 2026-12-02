import { useState } from "react"
import { C } from "./shared"

/* E4 · ROIC de Paramonga: reportado vs. congelando el PPE en su nivel de 2020. Etiquetas de la lámina. */
const PAIRS = [
  { anio: "2022", rep: 7.01, cf: 14.1, dif: "+7,09 pp" },
  { anio: "2024", rep: 4.11, cf: 10.9, dif: "+6,79 pp" },
]
const W = 720, H = 380, L = 56, B = 40, T = 24
const y = (v: number) => T + (H - T - B) * (1 - v / 18)
const x = (i: number, side: 0 | 1) => L + 120 + i * 300 + side * 130

export default function E4Paramonga() {
  const [on, setOn] = useState<number | null>(null)
  return (
    <div className="bm-two bm-two-e4">
      <svg viewBox={`0 0 ${W} ${H}`} className="bm-svg" role="img" aria-label="ROIC de Paramonga reportado y contrafactual">
        {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map((t) => (
          <g key={t}><line x1={L} x2={W - 10} y1={y(t)} y2={y(t)} stroke={C.grid} /><text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="12" fill="#3d4a43">{t}%</text></g>
        ))}
        <text x={L + 20} y={y(16.6)} fontSize="12" fontWeight="700" fill={C.gray}>ROIC reportado</text>
        <text x={L + 190} y={y(17.2)} fontSize="12" fontWeight="700" fill={C.rust}>congelando el PPE</text>
        <text x={L + 190} y={y(16.2)} fontSize="12" fontWeight="700" fill={C.rust}>en su nivel de 2020</text>
        {PAIRS.map((p, i) => (
          <g key={p.anio} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)} style={{ cursor: "pointer" }}>
            <line x1={x(i, 0)} y1={y(p.rep)} x2={x(i, 1)} y2={y(p.cf)} stroke={C.rust} strokeWidth={on === i ? 5 : 3.5} />
            <circle cx={x(i, 0)} cy={y(p.rep)} r={9} fill={C.gray} />
            <circle cx={x(i, 1)} cy={y(p.cf)} r={9} fill={C.rust} />
            <text x={x(i, 0)} y={y(p.rep) + 28} textAnchor="middle" fontWeight="700" fill={C.gray}>{String(p.rep.toFixed(2)).replace(".", ",")} %</text>
            <text x={x(i, 1)} y={y(p.cf) - 16} textAnchor="middle" fontWeight="700" fill={C.rust}>{String(p.cf.toFixed(2)).replace(".", ",")} %</text>
            <rect x={(x(i, 0) + x(i, 1)) / 2 - 38} y={(y(p.rep) + y(p.cf)) / 2 - 14} width="76" height="26" rx="6" fill="#fff" stroke={C.rust} />
            <text x={(x(i, 0) + x(i, 1)) / 2} y={(y(p.rep) + y(p.cf)) / 2 + 4} textAnchor="middle" fontWeight="800">{p.dif}</text>
            <text x={(x(i, 0) + x(i, 1)) / 2} y={H - 10} textAnchor="middle" fontWeight="800" fontSize="16">{p.anio}</text>
          </g>
        ))}
        <line x1={L} x2={L} y1={T} y2={H - B} stroke="#3b4540" />
        <line x1={L} x2={W - 10} y1={H - B} y2={H - B} stroke="#3b4540" />
      </svg>
      <div className="bm-box bm-sector bm-side-stats">
        <h4>Crecimiento del capital invertido 2014–2025</h4>
        <div className="bm-row"><span>Paramonga</span><b>+157,2 %</b></div>
        <div className="bm-row"><span>Sector</span><b>+42,4 %</b></div>
        <div className="bm-row"><span>Casa Grande</span><b>+4,2 %</b></div>
      </div>
    </div>
  )
}
