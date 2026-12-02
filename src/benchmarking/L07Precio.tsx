import { CartesianGrid, LabelList, Line, LineChart, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, Chips, makeTip } from "./shared"

/* L07 · Precio internacional del azúcar (US$/t). Etiquetas exactas de la lámina. */
const D = [
  { anio: 2020, p: 376 }, { anio: 2021, p: 471 }, { anio: 2022, p: 549 },
  { anio: 2023, p: 665 }, { anio: 2024, p: 575 }, { anio: 2025, p: 481 },
]
const Tip = makeTip((d) => (<><strong>{d.anio}</strong><span>US$ {d.p} por tonelada</span></>))

export default function L07Precio() {
  return (
    <>
      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={D} margin={{ top: 28, right: 28, bottom: 8, left: 8 }}>
          <ReferenceArea x1={2020} x2={2023} fill={C.sage} fillOpacity={0.35} />
          <ReferenceArea x1={2023} x2={2025} fill={C.sand} fillOpacity={0.4} />
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="anio" tickLine={false} />
          <YAxis domain={[300, 700]} ticks={[300, 350, 400, 450, 500, 550, 600, 650, 700]} width={48}
            label={{ value: "US$ por tonelada", angle: -90, position: "insideLeft", offset: -2 }} />
          <Tooltip content={<Tip />} />
          <Line dataKey="p" stroke={C.rust} strokeWidth={3} dot={{ r: 5, fill: C.rust }} activeDot={{ r: 7 }} animationDuration={1400}>
            <LabelList dataKey="p" position="top" offset={10} />
          </Line>
        </LineChart>
      </ResponsiveContainer>
      <Chips items={[
        { v: "+77,0 %", k: "en tres años (2020–2023)" },
        { v: "−27,7 %", k: "en dos años (2023–2025)", tone: "rust" },
      ]} />
    </>
  )
}
