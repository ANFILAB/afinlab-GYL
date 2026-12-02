/* L18 · Control temporal 2017 vs 2025. Cifras textuales de la lámina (S/ miles salvo indicación). */
type R = [string, string, string]
const G: { t: string; tone: "gray" | "hi"; rows: R[] }[] = [
  { t: "LO QUE SE MANTUVO CONSTANTE", tone: "gray", rows: [["Caída de la Utilidad Neta agregada", "−76,5 %", "−75,8 %"], ["Margen neto sectorial", "4,49 %", "4,37 %"]] },
  { t: "LO QUE CAMBIÓ", tone: "hi", rows: [
    ["Variación del D/E agregado", "+1,03 pp", "+8,83 pp"], ["Fondo de Maniobra sectorial", "+459 899", "−60 949"],
    ["Liquidez corriente agregada", "2,04", "0,96"], ["Posición de Tesorería Neta", "−31 244", "−764 361"],
    ["Empresas con FM negativo", "0 de 5", "3 de 5"] ] },
  { t: "EL BALANCE QUE RECIBIÓ EL GOLPE", tone: "gray", rows: [["Deuda financiera sectorial", "272 699", "1 609 240"], ["Efectivo sectorial", "66 967", "31 413"], ["Gastos financieros / EBIT", "33,34 %", "37,71 %"]] },
]

export default function L18Control() {
  return (
    <div className="bm-table">
      <div className="bm-trow head"><span /><b>2017<small>El Niño Costero</small></b><b>2025<small>Reversión de precios</small></b></div>
      {G.map((g) => (
        <div key={g.t} className={`bm-tgroup ${g.tone}`}>
          <p>{g.t}</p>
          {g.rows.map(([k, a, b]) => (
            <div key={k} className="bm-trow"><span>{k}</span><b>{a}</b><b className={g.tone === "hi" ? "hot" : ""}>{b}</b></div>
          ))}
        </div>
      ))}
    </div>
  )
}
