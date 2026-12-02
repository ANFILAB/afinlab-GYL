import { Bar, BarChart, CartesianGrid, LabelList, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, Chips, makeTip, n, useHidden } from "./shared"

/* L14 · Composición del pasivo sectorial (%), 2014 vs 2025. Etiquetas de la lámina. */
const D = [
  { anio: "2014", op: 83.3, fin: 16.7, total: 1470721 },
  { anio: "2025", op: 46.0, fin: 54.0, total: 2981989 },
]
const Tip = makeTip((d) => (
  <>
    <strong>{d.anio} · pasivo total S/ {n(d.total)} miles</strong>
    <span style={{ color: C.olive }}>Pasivo operativo y otros: {n(d.op, 1)} %</span>
    <span style={{ color: C.rust }}>Deuda financiera: {n(d.fin, 1)} %</span>
  </>
))

export default function L14Pasivo() {
  const [hidden, toggle] = useHidden()
  return (
    <>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={D} margin={{ top: 16, right: 16, bottom: 8, left: 8 }} barCategoryGap="34%">
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="anio" tickLine={false} />
          <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={(v) => `${v}%`} width={48} />
          <Tooltip content={<Tip />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
          <Legend onClick={(e) => toggle(String(e.dataKey))} wrapperStyle={{ cursor: "pointer" }} />
          <Bar dataKey="op" name="Pasivo operativo y otros · se paga con la operación" stackId="a" fill={C.olive} hide={hidden.includes("op")} animationDuration={900}>
            <LabelList dataKey="op" position="center" fill="#fff" style={{ fontWeight: 800 }} formatter={(v: unknown) => `${n(Number(v), 1)}%`} />
          </Bar>
          <Bar dataKey="fin" name="Deuda financiera · contractual, onerosa" stackId="a" fill={C.rust} hide={hidden.includes("fin")} animationDuration={900}>
            <LabelList dataKey="fin" position="center" fill="#fff" style={{ fontWeight: 800 }} formatter={(v: unknown) => `${n(Number(v), 1)}%`} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <Chips items={[
        { v: "S/ 1 470 721 → 2 981 989", k: "pasivo total, miles (2014 → 2025)", tone: "gray" },
        { v: "× 6,53", k: "de pasivo operativo autoliquidable a pasivo contractual oneroso", tone: "rust" },
      ]} />
    </>
  )
}
