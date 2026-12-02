import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { C, axisMiles, makeTip, n } from "./shared"

/* L10 · El espejismo de 2021. Cifras de las etiquetas de la lámina. */
const EF = [{ a: "2020", v: 165596 }, { a: "2021", v: 786254 }]
const DEU = [{ e: "Casa Grande", v: 240000 }, { e: "Cartavio", v: 184000 }, { e: "San Jacinto", v: 112000 }]
const Tip = makeTip((d) => (<><strong>{d.a ?? d.e}</strong><span>S/ {n(d.v)} miles</span></>))

export default function L10Espejismo() {
  return (
    <div>
      <h4 className="bm-panel-h" style={{ color: C.green }}>LO QUE UN ANALISTA HABRÍA ESCRITO EN 2021</h4>
      <div className="bm-stats">
        <div><span>Fondo de Maniobra</span><b>S/ 578 152</b><em>máximo histórico</em></div>
        <div><span>Posición de Tesorería Neta</span><b>+93 536</b><em>positiva por única vez en 9 años</em></div>
        <div><span>Liquidez corriente</span><b>1,50</b><em>holgada</em></div>
      </div>
      <h4 className="bm-panel-h" style={{ color: C.rust, marginTop: 22 }}>LO QUE HABÍA DETRÁS</h4>
      <div className="bm-two">
        <div>
          <p className="bm-panel-s">Efectivo sectorial · S/ miles</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={EF} margin={{ top: 24, right: 16, bottom: 4, left: 0 }}>
              <CartesianGrid stroke={C.grid} vertical={false} />
              <XAxis dataKey="a" tickLine={false} />
              <YAxis width={64} tickFormatter={(v) => n(v)} domain={[0, 900000]} />
              <Tooltip content={<Tip />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
              <Bar dataKey="v" radius={[8, 8, 0, 0]} maxBarSize={110} animationDuration={900}>
                {EF.map((d) => <Cell key={d.a} fill={d.a === "2021" ? C.rust : C.gray} />)}
                <LabelList dataKey="v" position="top" style={{ fontWeight: 800 }} formatter={(v: unknown) => n(Number(v))} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="bm-panel-s">Deuda financiera de corto plazo contratada en 2021 · S/ 536 000 miles</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={DEU} layout="vertical" margin={{ top: 8, right: 64, bottom: 4, left: 4 }}>
              <CartesianGrid stroke={C.grid} horizontal={false} />
              <XAxis type="number" domain={[0, 300000]} tickFormatter={axisMiles} />
              <YAxis type="category" dataKey="e" width={92} tickLine={false} />
              <Tooltip content={<Tip />} cursor={{ fill: "rgba(9,43,35,.05)" }} />
              <Bar dataKey="v" fill={C.rust} radius={4} barSize={38} animationDuration={900}>
                <LabelList dataKey="v" position="right" style={{ fontWeight: 800, fill: C.rust }} formatter={(v: unknown) => n(Number(v))} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="bm-panel-s"><i>deuda inexistente el ejercicio previo y justificada con redacción textualmente idéntica en las tres Memorias</i></p>
        </div>
      </div>
    </div>
  )
}
