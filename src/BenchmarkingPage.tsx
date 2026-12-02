import { useEffect } from "react"
import Benchmarking from "./benchmarking/Benchmarking"
import afinlabLogo from "./assets/uploads/54d836c1-b60a-4fcc-b945-fc396cd3b6ee.png"

export default function BenchmarkingPage() {
  useEffect(() => {
    const prev = document.title
    document.title = "Benchmarking · AFINLAB"
    return () => { document.title = prev }
  }, [])
  return (
    <main className="bm-page">
      <header className="bm-topbar">
        <img src={afinlabLogo} alt="AFINLAB" />
        <a href="#/">← Volver al sitio</a>
      </header>
      <Benchmarking />
    </main>
  )
}
