import { CartesianGrid, Legend, Line, LineChart, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, Chips, axisMiles, makeTip, n, useHidden } from "./shared"

/* L09 · EBIT (leído del PDF, S/ miles; pico 2022 con etiqueta exacta) y FCO (etiquetas de L06). */
const EBIT = [269945, 400396, 81429, 60778, 93622, 293938, 490394, 636116, 593006, 520723, 289806]
const FCO = [92622, 339007, 147399, 127377, 228785, 327119, 394818, 436659, 478548, 446769, 252268]
const D = EBIT.map((e, i) => ({ anio: 2015 + i, ebit: e, fco: FCO[i] }))
const Tip = makeTip((d) => (
  <>
    <strong>{d.anio}</strong>
    <span style={{ color: C.green }}>EBIT sectorial: S/ {n(d.ebit)} miles</span>
    <span style={{ color: C.rust }}>FCO sectorial: S/ {n(d.fco)} miles</span>
  </>
))

export default function L09Desacople() {
  const [hidden, toggle] = useHidden()
  return (
    <>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={D} margin={{ top: 24, right: 28, bottom: 8, left: 8 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="anio" tickLine={false} />
          <YAxis domain={[0, 700000]} width={52} tickFormatter={axisMiles} label={{ value: "S/ millones", angle: -90, position: "insideLeft", offset: 4 }} />
          <Tooltip content={<Tip />} />
          <Legend onClick={(e) => toggle(String(e.dataKey))} wrapperStyle={{ cursor: "pointer" }} />
          <Line dataKey="ebit" name="EBIT sectorial" stroke={C.green} strokeWidth={3} dot={{ r: 3 }} hide={hidden.includes("ebit")} animationDuration={1300} />
          <Line dataKey="fco" name="FCO sectorial" stroke={C.rust} strokeWidth={3} dot={{ r: 3 }} hide={hidden.includes("fco")} animationDuration={1300} />
          <ReferenceDot x={2022} y={636116} r={7} fill="none" stroke={C.green} strokeWidth={2} label={{ value: "pico EBIT 636 116", position: "top", fill: C.green, fontSize: 12 }} />
          <ReferenceDot x={2023} y={478548} r={7} fill="none" stroke={C.rust} strokeWidth={2} label={{ value: "pico FCO 478 548", position: "bottom", fill: C.rust, fontSize: 12 }} />
        </LineChart>
      </ResponsiveContainer>
      <Chips items={[
        { v: "14 de 50 · 28,0 %", k: "transiciones empresa-año en que EBIT y FCO se movieron en direcciones opuestas", tone: "rust" },
        { v: "un año de diferencia", k: "entre pico EBIT y pico FCO: el capital de trabajo se interpuso" },
      ]} />
    </>
  )
}
