import { useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { preciosMundo, preciosPeru, TOTAL_MESES } from "./datosAzucar";
const RANGOS = [
  { id: "todo", etiqueta: "Todo", desde: 0, hasta: TOTAL_MESES },
  { id: "16-18", etiqueta: "2016-18", desde: 0, hasta: 36 },
  { id: "19-21", etiqueta: "2019-21", desde: 36, hasta: 72 },
  { id: "22-25", etiqueta: "2022-25", desde: 72, hasta: TOTAL_MESES },
];

type Serie = { clave: string; nombre: string; color: string };

type GraficoProps = {
  titulo: string;
  unidad: string;
  fuente: string;
  datos: Record<string, string | number>[];
  series: Serie[];
  dominio: [number, number];
  prefijo: string;
  decimales: number;
};

function Grafico({ titulo, unidad, fuente, datos, series, dominio, prefijo, decimales }: GraficoProps) {
  const [rango, setRango] = useState("todo");
  const [ocultas, setOcultas] = useState<string[]>([]);
  const r = RANGOS.find((x) => x.id === rango)!;
  const visibles = datos.slice(r.desde, r.hasta);
  const formato = (v: number) =>
    `${prefijo}${v.toLocaleString("es-PE", { minimumFractionDigits: decimales, maximumFractionDigits: decimales })}`;

  return (
    <section className="rounded-xl border border-black/10 p-4 dark:border-white/15">
      <h2 className="text-base font-semibold">{titulo}</h2>
      <p className="mb-3 text-sm opacity-70">{unidad}</p>

      <div className="mb-3 flex flex-wrap gap-2">
        {RANGOS.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setRango(x.id)}
            aria-pressed={rango === x.id}
            className={`rounded-lg border px-3 py-1 text-sm ${
              rango === x.id ? "border-transparent bg-emerald-700 text-white" : "border-black/15 dark:border-white/20"
            }`}
          >
            {x.etiqueta}
          </button>
        ))}
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={visibles} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid stroke="currentColor" strokeOpacity={0.12} vertical={false} />
            <XAxis dataKey="mes" tick={{ fontSize: 11 }} minTickGap={28} stroke="currentColor" strokeOpacity={0.4} />
            <YAxis
              domain={dominio}
              tick={{ fontSize: 11 }}
              tickFormatter={(v: number) => v.toLocaleString("es-PE")}
              width={44}
              stroke="currentColor"
              strokeOpacity={0.4}
            />
            <Tooltip
              formatter={(v) => formato(Number(v))}
              contentStyle={{ borderRadius: 8, fontSize: 13 }}
            />
            <Legend
              onClick={(e) => {
                const k = String(e.dataKey);
                setOcultas((o) => (o.includes(k) ? o.filter((x) => x !== k) : [...o, k]));
              }}
              wrapperStyle={{ cursor: "pointer", fontSize: 13 }}
            />
            {series.map((s) => (
              <Line
                key={s.clave}
                type="monotone"
                dataKey={s.clave}
                name={s.nombre}
                stroke={s.color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
                hide={ocultas.includes(s.clave)}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs opacity-60">{fuente}</p>
    </section>
  );
}

export default function PreciosAzucar() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <Grafico
        titulo="Perú: evolución mensual de los precios mayoristas del azúcar, 2016-2025"
        unidad="Soles por kilogramo"
        fuente="Fuente: Midagri - Sisap. Elaboración: Midagri - Dirección de Estudios Económicos."
        datos={preciosPeru}
        series={[
          { clave: "rubia", nombre: "Azúcar rubia", color: "#6aa84f" },
          { clave: "blanca", nombre: "Azúcar blanca", color: "#ed7d31" },
        ]}
        dominio={[1, 4.5]}
        prefijo="S/ "
        decimales={2}
      />
      <Grafico
        titulo="Mundo: precio internacional del azúcar, contratos N.° 5 y 11, 2016-2025"
        unidad="Dólares americanos por tonelada"
        fuente="Fuente: Odepa - Precios diarios internacionales de productos básicos, 2023. Elaboración: Midagri - Dirección de Estudios Económicos."
        datos={preciosMundo}
        series={[
          { clave: "c5", nombre: "Contrato N.° 5", color: "#4caf50" },
          { clave: "c11", nombre: "Contrato N.° 11", color: "#c0392b" },
        ]}
        dominio={[200, 800]}
        prefijo="US$ "
        decimales={0}
      />
    </div>
  );
}
