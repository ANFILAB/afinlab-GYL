import { Bar, CartesianGrid, ComposedChart, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, Chips, axisMiles, makeTip, n, useHidden, YEARS } from "./shared"

/* L15 · Gastos financieros (S/ miles) y % del EBIT, 2014–2025; Deuda financiera / FCO (años), 2015–2025.
   Leídos del PDF; coinciden con las etiquetas (28 941; 33 131; 109 277; 47,61 %; 37,71 %; 1,68 y 6,38 años). */
const GF = [50934, 54131, 34076, 27150, 28941, 33536, 33131, 47456, 96566, 107605, 105317, 109277]
const PE = [27.79, 20.06, 8.52, 33.36, 47.61, 35.84, 11.28, 9.68, 15.19, 18.16, 20.24, 37.71]
const TOP = YEARS(2014, 2025).map((a, i) => ({ anio: a, gf: GF[i], pe: PE[i] }))
const YR = [3.51, 0.95, 1.85, 2.72, 1.68, 1.16, 2.6, 2.72, 2.53, 3.23, 6.38]
const BOT = YEARS(2015, 2025).map((a, i) => ({ anio: a, y: YR[i] }))
const T1 = makeTip((d) => (
  <>
    <strong>{d.anio}</strong>
    <span style={{ color: C.sand }}>Gastos financieros: S/ {n(d.gf)} miles</span>
    <span style={{ color: C.ink }}>Gastos financieros / EBIT: {n(d.pe, 2)} %</span>
  </>
))
const T2 = makeTip((d) => (<><strong>{d.anio}</strong><span>Deuda financiera / FCO: {n(d.y, 2)} años</span></>))

export default function L15Costo() {
  const [hidden, toggle] = useHidden()
  return (
    <>
      <p className="bm-formula">En 2018 el sector tenía un problema de resultado con un balance sano; en 2025 lo tiene sobre un balance comprometido</p>
      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={TOP} margin={{ top: 12, right: 12, bottom: 4, left: 8 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="anio" tickLine={false} />
          <YAxis yAxisId="l" domain={[0, 120000]} width={52} tickFormatter={axisMiles} label={{ value: "S/ millones", angle: -90, position: "insideLeft", offset: 4 }} />
          <YAxis yAxisId="r" orientation="right" domain={[0, 60]} width={44} tickFormatter={(v) => `${v}%`} />
          <Tooltip content={<T1 />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
          <Legend onClick={(e) => toggle(String(e.dataKey))} wrapperStyle={{ cursor: "pointer" }} />
          <Bar yAxisId="l" dataKey="gf" name="Gastos financieros" fill={C.sand} radius={[6, 6, 0, 0]} hide={hidden.includes("gf")} animationDuration={900} />
          <Line yAxisId="r" dataKey="pe" name="Gastos financieros / EBIT (%)" stroke={C.ink} strokeWidth={3} dot={{ r: 3 }} hide={hidden.includes("pe")} animationDuration={1300} />
        </ComposedChart>
      </ResponsiveContainer>
      <h4 className="bm-panel-h" style={{ marginTop: 14 }}>Deuda financiera / FCO (años)</h4>
      <p className="bm-panel-s">Años de caja operativa necesarios para repagar toda la deuda financiera · solo ejercicios con FCO publicado</p>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={BOT} margin={{ top: 16, right: 24, bottom: 4, left: 8 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="anio" tickLine={false} />
          <YAxis domain={[0, 7]} width={44} />
          <Tooltip content={<T2 />} />
          <Line dataKey="y" stroke={C.blue} strokeWidth={3} dot={{ r: 4, fill: C.blue }} animationDuration={1300} />
        </LineChart>
      </ResponsiveContainer>
      <Chips items={[
        { v: "1,68 → 6,38 años", k: "para repagar toda la deuda financiera con caja operativa", tone: "rust" },
        { v: "43,3 %", k: "del FCO sectorial 2025 se va en gastos financieros", tone: "rust" },
        { v: "× 3,78", k: "numerador 2025 frente a 2018, cuando el gasto era de solo S/ 28 941 miles y el EBIT colapsó" },
      ]} />
    </>
  )
}
