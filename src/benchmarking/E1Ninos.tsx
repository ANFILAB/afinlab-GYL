import { Bar, BarChart, Cell, LabelList, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, makeTip, sg } from "./shared"

/* E1 · Variación anual del activo biológico corriente por empresa (%). Valores de las etiquetas de la lámina. */
const A = [
  { e: "Laredo", v17: -0.27, v23: 17.6 },
  { e: "San Jacinto", v17: -3.47, v23: 10.91 },
  { e: "Cartavio", v17: 4.62, v23: 8.86 },
  { e: "Casa Grande", v17: 11.87, v23: -0.91 },
  { e: "Paramonga", v17: -4.07, v23: -36.43 },
]
const Tip = makeTip((d) => (
  <>
    <strong>{d.e}</strong>
    <span>2017 · El Niño Costero: {sg(d.v17, 2)} %</span>
    <span>2023 · El Niño térmico: {sg(d.v23, 2)} %</span>
  </>
))

function Panel({ k, titulo, sub, color }: { k: "v17" | "v23"; titulo: string; sub: string; color: string }) {
  return (
    <div>
      <h4 className="bm-panel-h" style={{ color }}>{titulo}</h4>
      <p className="bm-panel-s">{sub}</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={A} layout="vertical" margin={{ top: 4, right: 56, bottom: 4, left: 4 }}>
          <XAxis type="number" domain={[-55, 25]} ticks={[-50, -40, -30, -20, -10, 0, 10, 20]} tickFormatter={(v) => sg(v)+"%"} />
          <YAxis type="category" dataKey="e" width={84} tickLine={false} tick={{ fontSize: 12 }} />
          <Tooltip content={<Tip />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
          <ReferenceLine x={0} stroke="#3b4540" />
          <Bar dataKey={k} radius={4} animationDuration={900}>
            {A.map((d) => <Cell key={d.e} fill={d[k] < 0 ? C.rust : C.green} />)}
            <LabelList dataKey={k} content={(p: any) => {
              const v = Number(p.value), x0 = Math.min(p.x, p.x + p.width), x1 = Math.max(p.x, p.x + p.width)
              const dentro = v < -15
              const x = dentro ? x0 + 8 : v < 0 ? x0 - 6 : x1 + 6
              const anchor = dentro ? "start" : v < 0 ? "end" : "start"
              return (
                <text x={x} y={p.y + p.height / 2 + 4} textAnchor={anchor} fontSize={13} fontWeight={700} fill={dentro ? "#fff" : "#2c332f"}>
                  {sg(v, 2) + "%"}
                </text>
              )
            }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default function E1Ninos() {
  return (
    <div className="bm-two">
      <Panel k="v17" titulo="2017 · El Niño Costero" sub="choque destructivo · rango intrasectorial: 15,95 pp" color={C.green} />
      <Panel k="v23" titulo="2023 · El Niño térmico" sub="choque de calidad · rango intrasectorial: 54,03 pp" color={C.rust} />
    </div>
  )
}