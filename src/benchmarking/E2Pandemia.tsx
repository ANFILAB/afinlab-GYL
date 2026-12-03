import { useState } from "react"
import { Bar, BarChart, Cell, LabelList, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, makeTip } from "./shared"

/* E2 · 2020: efecto de la pandemia (arriba) y liquidez corriente 2020 por empresa (abajo). Valores de las etiquetas. */
const TOP = [
  { k: "Producción nacional de azúcar", v: -11.12, t: "−11,12 %" },
  { k: "Utilidad neta sectorial", v: 209.5, t: "+209,50 %" },
  { k: "D/E agregado (2020 vs 2019)", v: 0.82, t: "+0,82 pp" },
]
const LIQ = [
  { e: "Casa Grande", v: 4.43, c: "#7a5f68", t: "capturó el alcohol sanitario (+50 % de precio)" },
  { e: "Cartavio", v: 1.52, c: C.green, t: "−65 % en exportaciones; su Memoria refuta el auge del alcohol" },
  { e: "San Jacinto", v: 1.22, c: C.olive, t: "elevó su precio local de alcohol 41 %" },
  { e: "Laredo", v: 1.18, c: C.blue, t: "sin evento diferencial documentado" },
  { e: "Paramonga", v: 0.94, c: "#b0643a", t: "sostuvo el canal minorista por cercanía a Lima" },
]
function Tick({ x, y, payload }: { x?: number; y?: number; payload?: { value: string } }) {
  const words = String(payload?.value ?? "").split(" ")
  const lines: string[] = []
  for (const w of words) {
    const last = lines[lines.length - 1]
    if (last && (last + " " + w).length <= 15) lines[lines.length - 1] = last + " " + w
    else lines.push(w)
  }
  return (
    <text x={x} y={(y ?? 0) + 14} textAnchor="middle" fontSize={12} fill="#3d4a43">
      {lines.map((l, i) => <tspan key={i} x={x} dy={i === 0 ? 0 : 14}>{l}</tspan>)}
    </text>
  )
}

const Tip = makeTip((d) => (<><strong>{d.k}</strong><span>{d.t}</span></>))

export default function E2Pandemia() {
  const [on, setOn] = useState<string | null>(null)
  const pos = (v: number) => `${((v - 0.5) / 5) * 100}%`
  return (
    <div>
      <p className="bm-formula">2020: la industria fue clasificada como productora de bienes esenciales y operó sin interrupción</p>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={TOP} margin={{ top: 34, right: 12, bottom: 4, left: 12 }}>
          <XAxis dataKey="k" tickLine={false} interval={0} height={64} tick={<Tick />} />
          <YAxis hide domain={[-60, 240]} />
          <Tooltip content={<Tip />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
          <ReferenceLine y={0} stroke="#3b4540" />
          <Bar dataKey="v" radius={6} maxBarSize={110} animationDuration={900}>
            {TOP.map((d) => <Cell key={d.k} fill={d.v < 0 ? C.rust : d.v > 100 ? C.green : C.gray} />)}
            <LabelList dataKey="t" position="top" style={{ fontWeight: 800, fontSize: 15 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <h4 className="bm-panel-h" style={{ marginTop: 12 }}>Liquidez corriente 2020 · cinco trayectorias</h4>
      <div className="bm-dots">
        {LIQ.map((r) => (
          <div key={r.e} className={`bm-dotrow ${on === r.e ? "on" : ""}`} onMouseEnter={() => setOn(r.e)} onMouseLeave={() => setOn(null)}>
            <span className="bm-dot-name" style={{ color: r.c }}>{r.e}</span>
            <div className="bm-dot-track">
              <i className="bm-dot" style={{ left: pos(r.v), background: r.c }}>{String(r.v).replace(".", ",")}</i>
              <em className="bm-dot-text" style={{ left: `calc(${pos(r.v)} + 28px)` }}>{r.t}</em>
            </div>
          </div>
        ))}
        <div className="bm-axis-x"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>
      </div>
      <p className="bm-range">rango de 3,50 puntos: la mayor dispersión intrasectorial de todo el estudio</p>
    </div>
  )
}
