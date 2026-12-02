import { useState } from "react"
import { n } from "./shared"
import {
  CartesianGrid, Legend, Line, LineChart, ReferenceDot, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts"

/* L01 · La tijera. Valores leídos de las coordenadas vectoriales del PDF (S/ miles).
   La brecha (PTN) de 2017, 2018, 2021 y 2025 coincide con las etiquetas de la lámina. */
const L01 = [
  { anio: 2015, fm: 444000, nof: 402000 },
  { anio: 2016, fm: 545000, nof: 482000 },
  { anio: 2017, fm: 460000, nof: 491000 },
  { anio: 2018, fm: 368000, nof: 502000 },
  { anio: 2019, fm: 424000, nof: 432000 },
  { anio: 2020, fm: 432000, nof: 441000 },
  { anio: 2021, fm: 578000, nof: 485000 },
  { anio: 2022, fm: 545000, nof: 585000 },
  { anio: 2023, fm: 409000, nof: 614000 },
  { anio: 2024, fm: 224000, nof: 644000 },
  { anio: 2025, fm: -61000, nof: 703000 },
]

const GREEN = "#07523d"
const BROWN = "#a8532b"
const fmt = (v: number) => `S/ ${n(Math.round(v))}`

type TipProps = { active?: boolean; label?: number; payload?: { payload: { fm: number; nof: number } }[] }

function Tip({ active, label, payload }: TipProps) {
  if (!active || !payload?.length) return null
  const { fm, nof } = payload[0].payload
  const ptn = fm - nof
  return (
    <div className="bm-tip">
      <strong>{label}</strong>
      <span style={{ color: GREEN }}>Fondo de Maniobra: {fmt(fm)}</span>
      <span style={{ color: BROWN }}>NOF: {fmt(nof)}</span>
      <em>PTN: {ptn >= 0 ? "+" : "−"}{fmt(Math.abs(ptn))}</em>
    </div>
  )
}

export default function L01Tijera() {
  const [hidden, setHidden] = useState<string[]>([])
  const toggle = (k: string) =>
    setHidden((h) => (h.includes(k) ? h.filter((x) => x !== k) : [...h, k]))
  return (
    <ResponsiveContainer width="100%" height={380}>
      <LineChart data={L01} margin={{ top: 16, right: 24, bottom: 8, left: 8 }}>
        <CartesianGrid stroke="#e6ebe7" vertical={false} />
        <XAxis dataKey="anio" tickLine={false} />
        <YAxis tickFormatter={(v) => (v / 1000).toLocaleString("es-PE")} width={56}
          label={{ value: "S/ millones", angle: -90, position: "insideLeft", offset: 4 }} />
        <Tooltip content={<Tip />} />
        <Legend onClick={(e) => toggle(String(e.dataKey))} wrapperStyle={{ cursor: "pointer" }} />
        <Line dataKey="fm" name="Fondo de Maniobra · lo que el sector tiene" stroke={GREEN}
          strokeWidth={3} dot={{ r: 3 }} hide={hidden.includes("fm")} animationDuration={1400} />
        <Line dataKey="nof" name="NOF · lo que su operación necesita" stroke={BROWN}
          strokeWidth={3} dot={{ r: 3 }} hide={hidden.includes("nof")} animationDuration={1400} />
        <ReferenceDot x={2017} y={460000} r={7} fill="none" stroke="#c0392b" strokeWidth={2} />
        <ReferenceDot x={2025} y={-61000} r={7} fill="none" stroke="#c0392b" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )
}

