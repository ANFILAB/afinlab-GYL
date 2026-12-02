import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, makeTip, n } from "./shared"

const D = [{ a: "2020", v: 37304 }, { a: "2021", v: 128825 }]
const Tip = makeTip((d) => (<><strong>{d.a}</strong><span>Impuesto a la renta agregado: S/ {n(d.v)} miles</span></>))

export default function E3Detonante() {
  return (
    <div className="bm-two">
      <div className="bm-badge-wrap">
        <span className="bm-badge">× 3,45</span>
        <ResponsiveContainer width="100%" height={380}>
          <BarChart data={D} margin={{ top: 28, right: 16, bottom: 4, left: 8 }}>
            <CartesianGrid stroke={C.grid} vertical={false} />
            <XAxis dataKey="a" tickLine={false} />
            <YAxis domain={[0, 160000]} width={64} tickFormatter={(v) => n(v)}
              label={{ value: "Impuesto a la renta agregado · S/ miles", angle: -90, position: "insideLeft", offset: -4, style: { fontSize: 11 } }} />
            <Tooltip content={<Tip />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
            <Bar dataKey="v" radius={[8, 8, 0, 0]} maxBarSize={110} animationDuration={1000}>
              {D.map((d) => <Cell key={d.a} fill={d.a === "2021" ? C.rust : C.gray} />)}
              <LabelList dataKey="v" position="top" style={{ fontWeight: 800 }} formatter={(v: unknown) => n(Number(v))} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bm-side">
        <div className="bm-box bm-coazucar"><h4>BLOQUE COAZÚCAR</h4>
          <p>El Decreto Supremo de la Ley N.° 31110 nunca se emitió.<br />Salto directo de 15 % a 29,5 %.</p></div>
        <div className="bm-box bm-laredo"><h4>LAREDO</h4>
          <p>Del régimen de la Ley N.° 27360 al régimen general.<br />Impuesto corriente +341 %.</p></div>
        <div className="bm-timeline">
          <span><b>2021</b>29,5 %</span>
          <i />
          <span className="end"><b>2025</b>escalonamiento alcanza el 25 %</span>
        </div>
      </div>
    </div>
  )
}
