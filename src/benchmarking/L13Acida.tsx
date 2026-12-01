import { useState } from "react"
import { Bar, BarChart, CartesianGrid, Cell, LabelList, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

/* L13 · Prueba ácida por empresa, 2025. Valores calculados desde las barras vectoriales del PDF
   y coincidentes con las etiquetas de la lámina. */
const DATA = [
  { empresa: "Paramonga", grupo: "No-Coazúcar", estandar: 1.4, estricta: 1.11 },
  { empresa: "Laredo", grupo: "No-Coazúcar", estandar: 1.07, estricta: 0.53 },
  { empresa: "Casa Grande", grupo: "Coazúcar", estandar: 0.6, estricta: 0.17 },
  { empresa: "Cartavio", grupo: "Coazúcar", estandar: 0.59, estricta: 0.17 },
  { empresa: "San Jacinto", grupo: "Coazúcar", estandar: 0.49, estricta: 0.15 },
]
const GRAY = "#6b7f72"
const BROWN = "#a8532b"
const f = (v: number) => v.toFixed(2).replace(".", ",")

type TP = { active?: boolean; payload?: { payload: (typeof DATA)[number] }[] }
function Tip({ active, payload }: TP) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bm-tip">
      <strong>{d.empresa} · {d.grupo}</strong>
      <span style={{ color: GRAY }}>Estándar: {f(d.estandar)}</span>
      <span style={{ color: BROWN }}>Estricta: {f(d.estricta)}</span>
      <small>{d.estandar >= 1 ? "Cubre su pasivo corriente" : "No cubre su pasivo corriente"}</small>
    </div>
  )
}

export default function L13Acida() {
  const [hidden, setHidden] = useState<string[]>([])
  const toggle = (k: string) => setHidden((h) => (h.includes(k) ? h.filter((x) => x !== k) : [...h, k]))
  return (
    <>
      <p className="bm-formula">
        Prueba Ácida = (Activo Corriente − Inventarios) / Pasivo Corriente · Estricta = también sin activo biológico
      </p>
      <ResponsiveContainer width="100%" height={380}>
        <BarChart data={DATA} margin={{ top: 24, right: 24, bottom: 8, left: 8 }} barGap={4}>
          <CartesianGrid stroke="#e6ebe7" vertical={false} />
          <XAxis dataKey="empresa" tickLine={false} />
          <YAxis domain={[0, 1.6]} width={44} tickFormatter={(v) => f(v)} />
          <Tooltip content={<Tip />} cursor={{ fill: "rgba(31,61,46,.06)" }} />
          <Legend onClick={(e) => toggle(String(e.dataKey))} wrapperStyle={{ cursor: "pointer" }} />
          <Bar dataKey="estandar" name="Prueba ácida estándar" fill={GRAY} radius={[10, 10, 0, 0]}
            hide={hidden.includes("estandar")} animationDuration={1000}>
            <LabelList dataKey="estandar" position="top" formatter={(v: unknown) => f(Number(v))} />
            {DATA.map((d) => <Cell key={d.empresa} fill={d.grupo === "Coazúcar" ? "#6b7f72" : GRAY} />)}
          </Bar>
          <Bar dataKey="estricta" name="Estricta (sin activo biológico)" fill={BROWN} radius={[10, 10, 0, 0]}
            hide={hidden.includes("estricta")} animationDuration={1000}>
            <LabelList dataKey="estricta" position="top" formatter={(v: unknown) => f(Number(v))} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </>
  )
}
