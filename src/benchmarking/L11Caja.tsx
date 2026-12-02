import { useEffect, useState } from "react"

export default function L11Caja() {
  const [go, setGo] = useState(false)
  useEffect(() => { const t = setTimeout(() => setGo(true), 150); return () => clearTimeout(t) }, [])
  return (
    <div>
      <div className="bm-split">
        <div className="bm-split-a" style={{ width: go ? "87.3%" : "0%" }}><b>87,3 %</b><span>salió del balance hacia los accionistas</span></div>
        <div className="bm-split-b" style={{ width: go ? "12.7%" : "0%" }}><b>12,7 %</b><span>quedó</span></div>
      </div>
      <div className="bm-stats">
        <div><span>Payout implícito acumulado</span><b>121,1 %</b><em>sobre una utilidad neta acumulada de S/ 2 358 155 miles</em></div>
        <div><span>Distribución de 2022</span><b>S/ 1 102 969</b><em>en un solo ejercicio</em></div>
        <div><span>Equivalente a</span><b>2,30 ×</b><em>el mejor FCO anual de toda la serie</em></div>
      </div>
    </div>
  )
}
