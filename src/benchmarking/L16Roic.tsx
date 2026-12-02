import { Bar, BarChart, CartesianGrid, Cell, LabelList, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, axisMiles, makeTip, n, sg, useHidden, YEARS } from "./shared"

/* L16 · ROIC y WACC (%), EVA sectorial (S/ miles), 2014–2025. ROIC y WACC leídos del PDF (±0,01);
   EVA con las etiquetas exactas de la lámina. */
const ROIC = [4.5, 5.87, 8.56, 1.76, 1.34, 2.15, 6.79, 10.3, 11.89, 10.96, 8.79, 4.99]
const WACC = [9.49, 6.89, 7.43, 6.98, 5.28, 5.92, 5.13, 5.38, 9.55, 10.99, 8.15, 8.44]
const EVA = [-173865, -28163, 49020, -199769, -139354, -134816, 59803, 172956, 96755, 9658, 41524, -176309]
const D = YEARS(2014, 2025).map((a, i) => ({ anio: a, roic: ROIC[i], wacc: WACC[i], eva: EVA[i] }))
const T1 = makeTip((d) => (
  <>
    <strong>{d.anio}</strong>
    <span style={{ color: C.green }}>ROIC agregado: {n(d.roic, 2)} %</span>
    <span style={{ color: C.rust }}>WACC promedio: {n(d.wacc, 2)} %</span>
  </>
))
const T2 = makeTip((d) => (<><strong>{d.anio}</strong><span>EVA sectorial: S/ {sg(d.eva)} miles</span></>))
const SENS = [
  { k: "WACC −200 pb", v: -77509 },
  { k: "EVA 2025 base", v: -176309 },
  { k: "WACC +200 pb", v: -275109 },
]

export default function L16Roic() {
  const [hidden, toggle] = useHidden()
  return (
    <div>
      <h4 className="bm-panel-h">Panel 1 · Rentabilidad y costo del capital</h4>
      <p className="bm-panel-s">ROIC agregado (NOPAT sectorial / Capital Invertido sectorial) frente al WACC promedio (media simple, indicador de tendencia, no insumo de cálculo)</p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={D} margin={{ top: 12, right: 20, bottom: 4, left: 8 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="anio" tickLine={false} />
          <YAxis domain={[0, 15]} ticks={[0, 2.5, 5, 7.5, 10, 12.5, 15]} tickFormatter={(v) => `${v}%`} width={48} />
          <Tooltip content={<T1 />} />
          <Legend onClick={(e) => toggle(String(e.dataKey))} wrapperStyle={{ cursor: "pointer" }} />
          <Line dataKey="roic" name="ROIC agregado" stroke={C.green} strokeWidth={3} dot={{ r: 3 }} hide={hidden.includes("roic")} animationDuration={1300} />
          <Line dataKey="wacc" name="WACC promedio" stroke={C.rust} strokeWidth={2} strokeDasharray="6 4" dot={{ r: 3 }} hide={hidden.includes("wacc")} animationDuration={1300} />
        </LineChart>
      </ResponsiveContainer>
      <h4 className="bm-panel-h" style={{ marginTop: 18 }}>Panel 2 · Creación y destrucción de valor económico</h4>
      <p className="bm-panel-s">Suma algebraica de los EVA individuales · EVA sectorial en S/ miles · los dos paneles nunca se superponen: la brecha ROIC–WACC no equivale al EVA</p>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={D} margin={{ top: 20, right: 20, bottom: 4, left: 8 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="anio" tickLine={false} />
          <YAxis domain={[-220000, 200000]} width={52} tickFormatter={axisMiles} />
          <Tooltip content={<T2 />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
          <ReferenceLine y={0} stroke="#3b4540" />
          <Bar dataKey="eva" radius={3} animationDuration={900}>
            {D.map((d) => <Cell key={d.anio} fill={d.eva < 0 ? C.rust : C.green} />)}
            <LabelList dataKey="eva" position="top" style={{ fontSize: 10 }} formatter={(v: unknown) => n(Number(v))} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="bm-sens">
        <h4>SENSIBILIDAD · EVA 2025 (S/ miles)</h4>
        {SENS.map((s) => (<div key={s.k} className="bm-row"><span>{s.k}</span><b>{sg(s.v)}</b></div>))}
        <p>Cada punto de WACC mueve el EVA unos S/ 49 millones anuales. Con el 2.º mejor ROIC de la serie, 2022 apenas cubrió el costo de su capital. Sensibilidad sobre un Capital Invertido sectorial de S/ 4,94 mil millones.</p>
      </div>
    </div>
  )
}
