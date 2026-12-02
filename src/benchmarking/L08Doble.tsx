import { Area, ComposedChart, Bar, BarChart, CartesianGrid, Cell, LabelList, Line, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, makeTip, pc } from "./shared"

/* L08 · CVRAB / Utilidad Neta (%, 2014–2025) y Activo biológico corriente / NOF (%, 2015–2025).
   Barras y área leídas del PDF; 2015, 2016, 2017 y 2025 (izq.) y 2025 (der.) con la etiqueta exacta. */
const L = [
  { anio: 2014, v: 16.1 }, { anio: 2015, v: 101.5 }, { anio: 2016, v: 84.2 }, { anio: 2017, v: -7.1 },
  { anio: 2018, v: 31.6 }, { anio: 2019, v: -33.9 }, { anio: 2020, v: -5.7 }, { anio: 2021, v: 14.7 },
  { anio: 2022, v: 8.3 }, { anio: 2023, v: 25.7 }, { anio: 2024, v: 31.6 }, { anio: 2025, v: 117.2 },
]
const R = [73.7, 73.4, 75.5, 79.4, 85.4, 78.4, 85.6, 90.0, 82.7, 80.8, 77.3].map((v, i) => ({ anio: 2015 + i, v }))
const TipL = makeTip((d) => (<><strong>{d.anio}</strong><span>CVRAB / Utilidad Neta: {pc(d.v)}</span></>))
const TipR = makeTip((d) => (<><strong>{d.anio}</strong><span>Activo biológico corriente / NOF: {pc(d.v)}</span></>))

export default function L08Doble() {
  return (
    <>
      <p className="bm-formula">Valor razonable Nivel 3: la caña en pie no cotiza, se estima con un modelo alimentado por el precio internacional (NIC 41)</p>
      <div className="bm-two bm-two-mid">
        <div>
          <h4 className="bm-panel-h">CVRAB / Utilidad Neta sectorial</h4>
          <p className="bm-panel-s">en el Estado de Resultados</p>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={L} margin={{ top: 22, right: 8, bottom: 4, left: 0 }}>
              <CartesianGrid stroke={C.grid} vertical={false} />
              <XAxis dataKey="anio" tickLine={false} tick={{ fontSize: 11 }} interval={0} angle={-90} textAnchor="end" height={46} />
              <YAxis domain={[-40, 120]} ticks={[-40, -20, 0, 20, 40, 60, 80, 100, 120]} tickFormatter={(v) => `${v}%`} width={46} />
              <Tooltip content={<TipL />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
              <ReferenceLine y={0} stroke="#3b4540" />
              <Bar dataKey="v" radius={3} animationDuration={900}>
                {L.map((d) => <Cell key={d.anio} fill={d.v < 0 ? C.rust : C.green} />)}
                <LabelList dataKey="v" position="top" style={{ fontSize: 11, fontWeight: 700 }}
                  formatter={(v: unknown) => ([101.5, 84.2, -7.1, 117.2].includes(Number(v)) ? pc(Number(v)).replace(" ", "") : "")} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bm-mid">◀ MISMA PARTIDA ▶</div>
        <div>
          <h4 className="bm-panel-h">Activo biológico corriente / NOF</h4>
          <p className="bm-panel-s">en el Balance</p>
          <ResponsiveContainer width="100%" height={340}>
            <ComposedChart data={R} margin={{ top: 22, right: 20, bottom: 4, left: 0 }}>
              <ReferenceArea y1={70} y2={90} fill={C.soft} fillOpacity={0.8} label={{ value: "banda sostenida 70–90 %", position: "insideTopLeft", fontSize: 12, fill: "#6b766f" }} />
              <CartesianGrid stroke={C.grid} vertical={false} />
              <XAxis dataKey="anio" tickLine={false} tick={{ fontSize: 11 }} interval={0} angle={-90} textAnchor="end" height={46} />
              <YAxis domain={[0, 110]} ticks={[0, 20, 40, 60, 80, 100]} tickFormatter={(v) => `${v}%`} width={46} />
              <Tooltip content={<TipR />} />
              <Area dataKey="v" stroke={C.olive} strokeWidth={3} fill={C.olive} fillOpacity={0.32} animationDuration={1200} dot={{ r: 3, fill: C.olive }} />
              <Line dataKey="v" stroke="none" dot={false}>
                <LabelList dataKey="v" position="top" style={{ fontSize: 13, fontWeight: 700 }}
                  formatter={(v: unknown) => (Number(v) === 77.3 ? "77,3%" : "")} />
              </Line>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  )
}
