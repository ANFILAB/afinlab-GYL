import { CartesianGrid, LabelList, ReferenceArea, ReferenceLine, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis, Cell } from "recharts"
import { C, makeTip, sg } from "./shared"

/* L20 · Spread ROIC − WACC promedio 2014–2025 (pp) vs D/E 2025 (%). Tamaño ∝ activo total 2025
   (diámetros leídos del PDF; solo comparables entre sí). */
const D = [
  { e: "Cartavio", de: 168, sp: 6.15, d: 34.5, c: C.green },
  { e: "San Jacinto", de: 104, sp: 1.83, d: 31.4, c: C.olive },
  { e: "Casa Grande", de: 96, sp: -0.37, d: 46.9, c: "#7a5f68" },
  { e: "Paramonga", de: 69, sp: -3.73, d: 48.6, c: "#b0643a" },
  { e: "Laredo", de: 53, sp: -5.1, d: 35.4, c: C.blue },
].map((r) => ({ ...r, z: r.d * r.d }))
const Tip = makeTip((d) => (<><strong>{d.e}</strong><span>D/E 2025: {d.de} %</span><span>Spread ROIC − WACC: {sg(d.sp, 2)} pp</span></>))

export default function L20Discordancia() {
  return (
    <ResponsiveContainer width="100%" height={470}>
      <ScatterChart margin={{ top: 20, right: 28, bottom: 28, left: 8 }}>
        <ReferenceArea y1={0} y2={8} fill={C.sage} fillOpacity={0.28} label={{ value: "CREA VALOR", position: "insideTopRight", fill: C.green, fontWeight: 800, fontSize: 13 }} />
        <ReferenceArea y1={-7} y2={0} fill={C.rust} fillOpacity={0.1} label={{ value: "DESTRUYE VALOR", position: "insideBottomRight", fill: C.rust, fontWeight: 800, fontSize: 13 }} />
        <CartesianGrid stroke={C.grid} />
        <XAxis type="number" dataKey="de" domain={[40, 185]} ticks={[40, 60, 80, 100, 120, 140, 160, 180]} tickFormatter={(v) => `${v}%`}
          label={{ value: "D/E 2025", position: "insideBottom", offset: -16 }} />
        <YAxis type="number" dataKey="sp" domain={[-7, 8]} ticks={[-6, -4, -2, 0, 2, 4, 6, 8]} width={52}
          label={{ value: "Spread ROIC − WACC 2014–2025 (pp)", angle: -90, position: "insideLeft", offset: 8, style: { fontSize: 12 } }} />
        <ZAxis type="number" dataKey="z" range={[900, 3000]} />
        <ReferenceLine x={100} stroke="#3b4540" strokeDasharray="5 4" label={{ value: "D/E > 100 %", position: "insideBottomRight", fontSize: 12, fill: "#5d6a63" }} />
        <ReferenceLine y={0} stroke="#3b4540" />
        <Tooltip content={<Tip />} cursor={false} />
        <Scatter data={D} animationDuration={1000}>
          {D.map((d) => <Cell key={d.e} fill={d.c} fillOpacity={0.85} stroke="#fff" strokeWidth={2} />)}
          <LabelList dataKey="e" position="bottom" offset={26} style={{ fontWeight: 800, fontSize: 13 }} />
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  )
}
