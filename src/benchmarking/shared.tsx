import { useState } from "react"
import type { ReactNode } from "react"

export const C = {
  green: "#07523d", dark: "#092b23", rust: "#a8532b", olive: "#6f7f4e", sage: "#b0c7b5",
  sand: "#d6c4a3", slate: "#6b7f72", gray: "#8a8c87", teal: "#6b8b7a", blue: "#53676b",
  grid: "#e6ebe7", ink: "#2c332f", soft: "#e8e3de",
}

/** Número con formato de las láminas: miles con espacio y coma decimal. */
export function n(v: number, d = 0): string {
  return v.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/[\u202f\u00a0]/g, "\u00a0")
}
export const sg = (v: number, d = 0) => (v < 0 ? "−" : v > 0 ? "+" : "") + n(Math.abs(v), d)
export const pc = (v: number, d = 1) => n(v, d) + " %"

export function useHidden() {
  const [hidden, setHidden] = useState<string[]>([])
  const toggle = (k: string) => setHidden((h) => (h.includes(k) ? h.filter((x) => x !== k) : [...h, k]))
  return [hidden, toggle] as const
}

type TipProps = { active?: boolean; label?: string | number; payload?: { payload: Record<string, any> }[] }
/** Fabrica un tooltip con el estilo del sitio. */
export function makeTip(render: (d: Record<string, any>, label?: string | number) => ReactNode) {
  return function Tip({ active, label, payload }: TipProps) {
    if (!active || !payload?.length) return null
    return <div className="bm-tip">{render(payload[0].payload, label)}</div>
  }
}

export function Chips({ items }: { items: { k: string; v: string; tone?: "green" | "rust" | "gray" }[] }) {
  return (
    <div className="bm-chips">
      {items.map((c) => (
        <div key={c.k} className={`bm-chip ${c.tone ?? "green"}`}>
          <b>{c.v}</b>
          <span>{c.k}</span>
        </div>
      ))}
    </div>
  )
}

export const axisMiles = (v: number) => n(v / 1000)
export const YEARS = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
