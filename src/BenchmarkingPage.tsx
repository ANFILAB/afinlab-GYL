import { useEffect } from "react"
import type { ReactNode } from "react"
import Benchmarking from "./benchmarking/Benchmarking"

/* Benchmarking como una pestaña más del sitio: misma pestaña del navegador y mismo menú
   (que App.tsx pasa en `nav`), fijo arriba al hacer scroll. */
export default function BenchmarkingPage({ nav }: { nav: ReactNode }) {
  useEffect(() => {
    const prev = document.title
    document.title = "Benchmarking · AFINLAB"
    return () => { document.title = prev }
  }, [])
  return (
    <main className="site-shell bm-shell">
      <div className="bm-nav">{nav}</div>
      <Benchmarking />
    </main>
  )
}