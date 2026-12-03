import { useState } from "react"
import { n } from "./shared"
import {
  Bar, CartesianGrid, ComposedChart, Legend, Line, ReferenceLine, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts"

/* L05 · Composición de las NOF (S/ miles). Positivos leídos de las barras vectoriales del PDF;
   NOF neta de la línea (2015, 2019 y 2025 con la etiqueta exacta de la lámina).
   Proveedores y Beneficios y provisiones: las barras rayadas no vienen como vectores, así que
   se midieron sobre la imagen (≈ ±1 000). */
const DATA = [{"anio": 2015, "ab": 296480, "inv": 218325, "cxc": 166336, "pa": 11964, "prov": -270667, "ben": -20335, "nof": 402103}, {"anio": 2016, "ab": 353501, "inv": 216400, "cxc": 179500, "pa": 10814, "prov": -252363, "ben": -26094, "nof": 481758}, {"anio": 2017, "ab": 370780, "inv": 228936, "cxc": 52614, "pa": 29292, "prov": -128444, "ben": -62035, "nof": 491143}, {"anio": 2018, "ab": 398706, "inv": 210451, "cxc": 52916, "pa": 30676, "prov": -139156, "ben": -51418, "nof": 502175}, {"anio": 2019, "ab": 368918, "inv": 167965, "cxc": 60830, "pa": 12370, "prov": -118504, "ben": -59660, "nof": 431919}, {"anio": 2020, "ab": 345236, "inv": 204181, "cxc": 87567, "pa": 14666, "prov": -137836, "ben": -73295, "nof": 440519}, {"anio": 2021, "ab": 414855, "inv": 181790, "cxc": 116223, "pa": 8821, "prov": -147314, "ben": -89759, "nof": 484616}, {"anio": 2022, "ab": 525952, "inv": 240005, "cxc": 97577, "pa": 3740, "prov": -178224, "ben": -104536, "nof": 584514}, {"anio": 2023, "ab": 507663, "inv": 286368, "cxc": 132124, "pa": 4924, "prov": -197224, "ben": -119548, "nof": 614307}, {"anio": 2024, "ab": 519727, "inv": 273878, "cxc": 137665, "pa": 11340, "prov": -171513, "ben": -127478, "nof": 643619}, {"anio": 2025, "ab": 543675, "inv": 299972, "cxc": 124545, "pa": 5119, "prov": -172041, "ben": -97858, "nof": 703412}]

const SERIES = [
  { k: "ab", name: "Activo biológico", color: "#6f7f4e" },
  { k: "inv", name: "Inventarios", color: "#d6c4a3" },
  { k: "cxc", name: "CxC comerciales", color: "#b0c7b5" },
  { k: "pa", name: "Pagos anticipados", color: "#e8e3de" },
  { k: "prov", name: "(−) Proveedores", color: "#6b8b7a" },
  { k: "ben", name: "(−) Beneficios y provisiones", color: "#6f7f86" },
] as const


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
