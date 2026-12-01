import { useState } from "react"
import {
  Bar, CartesianGrid, ComposedChart, Legend, Line, ReferenceLine, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts"

/* L05 · Composición de las NOF (S/ miles). Positivos leídos de las barras vectoriales del PDF;
   NOF neta de la línea (2015, 2019 y 2025 con la etiqueta exacta de la lámina).
   Proveedores y Beneficios y provisiones: las barras rayadas no vienen como vectores, así que
   se midieron sobre la imagen (≈ ±1 000). */
const DATA = [{"anio": 2015, "ab": 296487, "inv": 218330, "cxc": 166340, "pa": 11964, "prov": -268000, "ben": -22984, "nof": 402103}, {"anio": 2016, "ab": 353510, "inv": 216405, "cxc": 179504, "pa": 10814, "prov": -250000, "ben": -28439, "nof": 481794}, {"anio": 2017, "ab": 370789, "inv": 228942, "cxc": 52615, "pa": 29293, "prov": -126000, "ben": -64460, "nof": 491179}, {"anio": 2018, "ab": 398716, "inv": 210456, "cxc": 52917, "pa": 30677, "prov": -137000, "ben": -53555, "nof": 502211}, {"anio": 2019, "ab": 368927, "inv": 167969, "cxc": 60831, "pa": 12370, "prov": -117000, "ben": -61143, "nof": 431919}, {"anio": 2020, "ab": 345244, "inv": 204186, "cxc": 87569, "pa": 14666, "prov": -135000, "ben": -76111, "nof": 440554}, {"anio": 2021, "ab": 414865, "inv": 181794, "cxc": 116226, "pa": 8821, "prov": -145000, "ben": -92054, "nof": 484652}, {"anio": 2022, "ab": 525965, "inv": 240011, "cxc": 97579, "pa": 3740, "prov": -176000, "ben": -106743, "nof": 584552}, {"anio": 2023, "ab": 507675, "inv": 286375, "cxc": 132127, "pa": 4924, "prov": -195000, "ben": -121755, "nof": 614346}, {"anio": 2024, "ab": 519740, "inv": 273885, "cxc": 137668, "pa": 11340, "prov": -169000, "ben": -129974, "nof": 643659}, {"anio": 2025, "ab": 543688, "inv": 299979, "cxc": 124548, "pa": 5119, "prov": -170000, "ben": -99881, "nof": 703412}]

const SERIES = [
  { k: "ab", name: "Activo biológico", color: "#6f7f4e" },
  { k: "inv", name: "Inventarios", color: "#d6c4a3" },
  { k: "cxc", name: "CxC comerciales", color: "#b0c7b5" },
  { k: "pa", name: "Pagos anticipados", color: "#e8e3de" },
  { k: "prov", name: "(−) Proveedores", color: "#6b8b7a" },
  { k: "ben", name: "(−) Beneficios y provisiones", color: "#6f7f86" },
] as const

const n = (v: number) => Math.round(v).toLocaleString("es-PE")

type TP = { active?: boolean; label?: number; payload?: { payload: Record<string, number> }[] }
function Tip({ active, label, payload }: TP) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bm-tip">
      <strong>{label}</strong>
      {SERIES.map((s) => (
        <span key={s.k} style={{ color: s.color === "#e8e3de" ? "#8a837b" : s.color }}>
          {s.name}: {d[s.k] < 0 ? "−" : ""}{n(Math.abs(d[s.k]))}
        </span>
      ))}
      <em>NOF neta: {n(d.nof)}</em>
      <small>Activo biológico = {((d.ab / d.nof) * 100).toFixed(1).replace(".", ",")} % de las NOF</small>
    </div>
  )
}

export default function L05Nof() {
  const [hidden, setHidden] = useState<string[]>([])
  const toggle = (k: string) => setHidden((h) => (h.includes(k) ? h.filter((x) => x !== k) : [...h, k]))
  return (
    <ResponsiveContainer width="100%" height={440}>
      <ComposedChart data={DATA} stackOffset="sign" margin={{ top: 16, right: 24, bottom: 8, left: 8 }}>
        <CartesianGrid stroke="#e6ebe7" vertical={false} />
        <XAxis dataKey="anio" tickLine={false} />
        <YAxis width={56} domain={[-400000, 1000000]} tickFormatter={(v) => (v / 1000).toLocaleString("es-PE")}
          label={{ value: "S/ millones", angle: -90, position: "insideLeft", offset: 4 }} />
        <Tooltip content={<Tip />} cursor={{ fill: "rgba(31,61,46,.06)" }} />
        <Legend onClick={(e) => toggle(String(e.dataKey))} wrapperStyle={{ cursor: "pointer" }} />
        <ReferenceLine y={0} stroke="#3b4540" />
        <ReferenceLine y={402103} stroke="#a8532b" strokeDasharray="5 4"
          label={{ value: "piso estructural · S/ 402 103 miles", position: "insideBottomLeft", fill: "#a8532b", fontSize: 12 }} />
        {SERIES.map((s) => (
          <Bar key={s.k} dataKey={s.k} name={s.name} stackId="nof" fill={s.color}
            hide={hidden.includes(s.k)} animationDuration={1000} />
        ))}
        <Line dataKey="nof" name="NOF neta" stroke="#0f3a2c" strokeWidth={3}
          dot={{ r: 4, fill: "#fff", stroke: "#0f3a2c", strokeWidth: 2 }} hide={hidden.includes("nof")} animationDuration={1400} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
