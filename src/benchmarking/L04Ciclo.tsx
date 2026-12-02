import { Bar, BarChart, CartesianGrid, LabelList, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, Chips, makeTip, useHidden } from "./shared"

/* L04 · Ciclo de Conversión de Efectivo Ajustado (días). Altura de barras leída del PDF; etiquetas exactas. */
const D = [
  { anio: "2014", pab: 517, com: 21, tot: 539, share: "96,1" },
  { anio: "2025", pab: 387, com: 52, tot: 439, share: "88,1" },
]
const Tip = makeTip((d) => (
  <>
    <strong>{d.anio} · ciclo total {d.tot} d</strong>
    <span style={{ color: C.olive }}>Período de Activos Biológicos: {d.pab} d ({d.share} % del ciclo)</span>
    <span style={{ color: C.rust }}>Ciclo comercial: {d.com} d</span>
  </>
))

export default function L04Ciclo() {
  const [hidden, toggle] = useHidden()
  return (
    <>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={D} margin={{ top: 28, right: 24, bottom: 8, left: 8 }} barCategoryGap="38%">
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="anio" tickLine={false} />
          <YAxis domain={[0, 600]} width={44} label={{ value: "días", angle: -90, position: "insideLeft" }} />
          <Tooltip content={<Tip />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
          <Legend onClick={(e) => toggle(String(e.dataKey))} wrapperStyle={{ cursor: "pointer" }} />
          <Bar dataKey="pab" name="Período de Activos Biológicos (ciclo agrícola)" stackId="a" fill={C.olive}
            hide={hidden.includes("pab")} animationDuration={900}>
            <LabelList dataKey="pab" position="center" fill="#fff" formatter={(v: unknown) => `${v} d`} />
          </Bar>
          <Bar dataKey="com" name="Ciclo comercial" stackId="a" fill={C.rust} radius={[8, 8, 0, 0]}
            hide={hidden.includes("com")} animationDuration={900}>
            <LabelList dataKey="com" position="top" formatter={(v: unknown) => `${v} d`} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <Chips items={[
        { v: "539 d → 439 d", k: "CCE Ajustado total: −18,4 %" },
        { v: "−25,2 %", k: "Período de Activos Biológicos" },
        { v: "+148,1 %", k: "ciclo comercial: la parte que el sector financia de su bolsillo", tone: "rust" },
      ]} />
    </>
  )
}
