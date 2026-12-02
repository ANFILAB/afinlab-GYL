import { Bar, CartesianGrid, ComposedChart, Legend, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, axisMiles, makeTip, n, pc, useHidden } from "./shared"

/* L12 · Deuda financiera de CP (barras) y NOF (línea), S/ miles, 2014–2025; cobertura = deuda CP / NOF.
   Valores leídos del PDF; coinciden con las etiquetas (43,2 % en 2014 y 137,5 % en 2025). */
const DEU = [67689, 114969, 109339, 107950, 169289, 151546, 155656, 685639, 265103, 400214, 736095, 967230]
const NOF = [156755, 402106, 481760, 491145, 502177, 431922, 440522, 484618, 584515, 614308, 643620, 703412]
const D = DEU.map((d, i) => ({ anio: 2014 + i, deuda: d, nof: NOF[i], cob: (d / NOF[i]) * 100 }))
const Tip = makeTip((d) => (
  <>
    <strong>{d.anio}</strong>
    <span style={{ color: C.rust }}>Deuda financiera CP: S/ {n(d.deuda)} miles</span>
    <span style={{ color: C.olive }}>NOF: S/ {n(d.nof)} miles</span>
    <em>Cobertura: {pc(d.cob)}</em>
  </>
))

export default function L12Deuda() {
  const [hidden, toggle] = useHidden()
  return (
    <ResponsiveContainer width="100%" height={430}>
      <ComposedChart data={D} margin={{ top: 16, right: 12, bottom: 8, left: 8 }}>
        <CartesianGrid stroke={C.grid} vertical={false} />
        <XAxis dataKey="anio" tickLine={false} />
        <YAxis yAxisId="l" domain={[0, 1000000]} width={52} tickFormatter={axisMiles} label={{ value: "S/ millones", angle: -90, position: "insideLeft", offset: 4 }} />
        <YAxis yAxisId="r" orientation="right" domain={[0, 160]} width={48} tickFormatter={(v) => `${v}`} label={{ value: "cobertura (%)", angle: 90, position: "insideRight", offset: 4 }} />
        <Tooltip content={<Tip />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
        <Legend onClick={(e) => toggle(String(e.dataKey))} wrapperStyle={{ cursor: "pointer" }} />
        <ReferenceLine yAxisId="r" y={100} stroke={C.slate} strokeDasharray="5 4"
          label={{ value: "cruce del 100 %: la deuda exigible supera a la necesidad permanente", position: "insideTopLeft", fontSize: 12, fill: "#5d6a63" }} />
        <Bar yAxisId="l" dataKey="deuda" name="Deuda financiera de corto plazo" fill={C.rust} radius={[6, 6, 0, 0]} hide={hidden.includes("deuda")} animationDuration={900} />
        <Line yAxisId="l" dataKey="nof" name="NOF (necesidad permanente)" stroke={C.olive} strokeWidth={3} dot={{ r: 3 }} hide={hidden.includes("nof")} animationDuration={1300} />
        <Line yAxisId="r" dataKey="cob" name="Cobertura: deuda CP / NOF" stroke={C.blue} strokeWidth={2} dot={{ r: 3 }} hide={hidden.includes("cob")} animationDuration={1300} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
