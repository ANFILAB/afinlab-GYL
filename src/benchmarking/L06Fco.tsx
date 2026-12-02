import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, Chips, axisMiles, makeTip, n } from "./shared"

/* L06 · FCO sectorial (S/ miles): etiquetas exactas de la lámina. `neg` = observaciones empresa-año negativas (de 5). */
const D = [
  { anio: 2015, v: 92622, neg: 2 }, { anio: 2016, v: 339007, neg: 0 }, { anio: 2017, v: 147399, neg: 1 },
  { anio: 2018, v: 127377, neg: 1 }, { anio: 2019, v: 228785, neg: 0 }, { anio: 2020, v: 327119, neg: 0 },
  { anio: 2021, v: 394818, neg: 0 }, { anio: 2022, v: 436659, neg: 0 }, { anio: 2023, v: 478548, neg: 0 },
  { anio: 2024, v: 446769, neg: 0 }, { anio: 2025, v: 252268, neg: 0 },
]
const Tip = makeTip((d) => (
  <>
    <strong>{d.anio}</strong>
    <span>FCO sectorial: S/ {n(d.v)} miles</span>
    <small>{d.neg === 0 ? "Ninguna empresa con FCO negativo" : `${d.neg} de 5 empresas con FCO negativo`}</small>
  </>
))

export default function L06Fco() {
  return (
    <>
      <ResponsiveContainer width="100%" height={380}>
        <BarChart data={D} margin={{ top: 24, right: 16, bottom: 8, left: 8 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="anio" tickLine={false} />
          <YAxis width={52} domain={[0, 600000]} tickFormatter={axisMiles} label={{ value: "S/ millones", angle: -90, position: "insideLeft", offset: 4 }} />
          <Tooltip content={<Tip />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
          <Bar dataKey="v" radius={[8, 8, 0, 0]} animationDuration={1000}>
            {D.map((d) => <Cell key={d.anio} fill={d.neg > 0 ? C.slate : C.green} />)}
            <LabelList dataKey="v" position="top" style={{ fontSize: 11 }} formatter={(v: unknown) => n(Number(v))} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <Chips items={[
        { v: "2015 · 92 622", k: "mínimo de la serie", tone: "gray" },
        { v: "2017 · EBIT −79,7 %", k: "y la caja aguantó" },
        { v: "2023 · 478 548", k: "máximo de la serie" },
      ]} />
    </>
  )
}
