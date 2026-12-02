import type { ReactNode } from "react"
import L01Tijera from "./L01Tijera"
import L02Modelo from "./L02Modelo"
import L03Activo from "./L03Activo"
import E1Ninos from "./E1Ninos"
import L04Ciclo from "./L04Ciclo"
import L05Nof from "./L05Nof"
import L06Fco from "./L06Fco"
import L07Precio from "./L07Precio"
import L08Doble from "./L08Doble"
import L09Desacople from "./L09Desacople"
import E2Pandemia from "./E2Pandemia"
import L10Espejismo from "./L10Espejismo"
import E3Detonante from "./E3Detonante"
import L11Caja from "./L11Caja"
import L12Deuda from "./L12Deuda"
import L13Acida from "./L13Acida"
import L14Pasivo from "./L14Pasivo"
import L15Costo from "./L15Costo"
import L16Roic from "./L16Roic"
import E4Paramonga from "./E4Paramonga"
import L17Refutacion from "./L17Refutacion"
import L18Control from "./L18Control"
import L19Transversal from "./L19Transversal"
import L20Discordancia from "./L20Discordancia"

type CardProps = { id: string; titulo: string; sub?: string; nota?: string; children: ReactNode }

function ChartCard({ id, titulo, sub, nota, children }: CardProps) {
  return (
    <article className="bm-card" id={id}>
      <h3>{titulo}</h3>
      {sub && <p className="bm-sub">{sub}</p>}
      {children}
      {nota && <p className="bm-note">{nota}</p>}
    </article>
  )
}

function Chapter({ n, titulo, children }: { n: number; titulo: string; children: ReactNode }) {
  return (
    <div className="bm-chapter">
      <header className="bm-head">
        <span>Capítulo {n}</span>
        <h2>{titulo}</h2>
      </header>
      {children}
    </div>
  )
}

export default function Benchmarking() {
  return (
    <section className="bm-section" id="benchmarking">
      <Chapter n={1} titulo="La tijera">
        <ChartCard id="l01"
          titulo="En 2014 a esta industria le sobraban S/ 155 millones para financiar su operación. En 2025 le faltan 764."
          sub="Fondo de Maniobra y Necesidades Operativas de Fondos del sector sucroenergético, 2015–2025"
          nota="Círculos rojos: primer cruce (2017, PTN −31 244) y brecha de 2025 (PTN −764 361). Haz clic en la leyenda para ocultar una serie. Serie 2014 excluida: la reclasificación del activo biológico rompe la comparabilidad. Elaboración propia sobre DATABASE.md · verificado contra E3FMNOF.md.">
          <L01Tijera />
        </ChartCard>
      </Chapter>

      <Chapter n={2} titulo="El capital atrapado">
        <ChartCard id="l02"
          titulo="Aquí la molienda no se detiene: el ingenio para sólo para repararse"
          sub="Del campo al ingreso en una empresa sucroenergética peruana"
          nota="Entrevista a Carlos Castro Serón, Gerente General de Perúcaña · validado en Etapa 2.">
          <L02Modelo />
        </ChartCard>
        <ChartCard id="l03"
          titulo="Cuatro de cada diez soles del activo corriente del sector son caña que todavía está en el suelo"
          sub="Composición del activo corriente sectorial 2025 · total S/ 1 320 971 miles"
          nota="El activo biológico corriente es el activo más grande del sector y el menos líquido. Cuentas por cobrar, inventarios y resto se derivaron del ancho de los segmentos (≈). Elaboración propia sobre DATABASE.md.">
          <L03Activo />
        </ChartCard>
        <ChartCard id="e1"
          titulo="Ningún fenómeno El Niño afectó igual a las cinco empresas y el térmico de 2023 dispersó al sector 3,4 veces más que el destructivo de 2017"
          sub="Variación anual del activo biológico corriente por empresa"
          nota="Asincronía geográfica documentada: Laredo absorbió su choque en 2015, el bloque Coazúcar en 2017, y Paramonga colapsó en 2018 por precio y no por clima. Elaboración propia sobre DATABASE.md.">
          <E1Ninos />
        </ChartCard>
        <ChartCard id="l04"
          titulo="Nueve de cada diez días del ciclo transcurren en el campo pero la parte que el sector financia con recursos propios se multiplicó por 2,5"
          sub="Descomposición del Ciclo de Conversión de Efectivo Ajustado, promedio sectorial"
          nota="El CCE Ajustado total cayó 18,4 %: se acortó por el lado agrícola mientras el comercial se duplicaba con creces. Fuente: E3CCEFCO.md.">
          <L04Ciclo />
        </ChartCard>
        <ChartCard id="l05"
          titulo="Este capital nunca se libera: en doce años las NOF del sector no fueron negativas ni un solo ejercicio"
          sub="Necesidades Operativas de Fondos y su composición, 2015–2025 · +74,9 % sobre base homogénea 2015 · activo biológico = 77,3 % de las NOF"
          nota="2014 excluido: la reclasificación del activo biológico de no corriente a corriente rompe la comparabilidad. Definición canónica verificada 12/12 contra E3FMNOF.md. Valores en S/ miles.">
          <L05Nof />
        </ChartCard>
      </Chapter>

      <Chapter n={3} titulo="Resultado, caja y precio">
        <ChartCard id="l06"
          titulo="La contrapartida: once años consecutivos de caja operativa positiva sin una sola excepción · S/ 3 271 371 miles acumulados"
          sub="Flujo de Caja Operativo sectorial, 2015–2025"
          nota="55 observaciones empresa-año · 4 negativas, todas entre 2015 y 2018 · ninguna desde 2019.">
          <L06Fco />
        </ChartCard>
        <ChartCard id="l07"
          titulo="El sector no fija su precio: subió 77 % en tres años y devolvió 28 % en los dos siguientes"
          sub="Precio internacional del azúcar, 2020–2025"
          nota="Fuente única: serie reportada en Memorias de Laredo, validada en Etapa 2. Origen de la reversión: excedente de Brasil, India y Tailandia (Entrevista Perúcaña).">
          <L07Precio />
        </ChartCard>
        <ChartCard id="l08"
          titulo="El mismo movimiento de precio infla el resultado y la necesidad de capital: no son dos efectos, es un efecto en dos estados financieros"
          nota="CVRAB = Cambio en el Valor Razonable de los Activos Biológicos. Elaboración propia sobre DATABASE.md.">
          <L08Doble />
        </ChartCard>
        <ChartCard id="l09"
          titulo="Resultado y caja son magnitudes independientes en esta industria: en 28 % de los años se movieron en direcciones opuestas"
          sub="EBIT y Flujo de Caja Operativo sectoriales, 2015–2025"
          nota="EBIT calculado sobre DATABASE.md (serie completa). FCO: E3CCEFCO.md.">
          <L09Desacople />
        </ChartCard>
        <ChartCard id="e2"
          titulo="La pandemia no explica lo que vino después: el sector la atravesó multiplicando su utilidad por tres"
          sub="Un mismo choque produjo cinco trayectorias distintas según la dotación tecnológica previa de cada planta"
          nota="La flexibilidad sucroenergética no es una opción gerencial disponible para todos: es capital previamente instalado. Elaboración propia sobre DATABASE.md y Memorias 2020 (Etapa 2).">
          <E2Pandemia />
        </ChartCard>
      </Chapter>

      <Chapter n={4} titulo="Deuda y el espejismo de 2021">
        <ChartCard id="l10"
          titulo="El mejor año de capital de trabajo de toda la serie fue también el más peligroso"
          sub="La PTN se volvió positiva porque el sector tomó deuda de corto plazo y la dejó en caja"
          nota="En el punto exacto del ciclo monetario peruano en que el costo del dinero tocaba su mínimo histórico. Elaboración propia sobre DATABASE.md y Memorias 2021 (Etapa 2).">
          <L10Espejismo />
        </ChartCard>
        <ChartCard id="e3"
          titulo="En 2021 el impuesto del sector se multiplicó por 3,45 en un solo ejercicio"
          sub="Dos rutas regulatorias paralelas — y un escalonamiento que culmina en el peor año de la serie"
          nota="Un cambio regulatorio de 2021 termina de manifestarse financieramente cuatro años después, en el año de peor rentabilidad y máximo apalancamiento. Fuente: DATABASE.md y Etapa 2.">
          <E3Detonante />
        </ChartCard>
        <ChartCard id="l11"
          titulo="De cada 100 soles de caja operativa que produjo en once años, 87 salieron del balance hacia los accionistas"
          sub="Flujo de Caja Operativo acumulado 2015–2025 · S/ 3 271 371 miles"
          nota="Ajuste Implícito = Resultados Acumulados(inicio) + Utilidad Neta − Resultados Acumulados(cierre). Identidad contable que aproxima la distribución patrimonial; no es la línea «dividendos pagados» de un estado de flujos. Cifra neta de transferencias a reserva legal; bajo la definición canónica (E3DE.md) es 91,3 %.">
          <L11Caja />
        </ChartCard>
        <ChartCard id="l12"
          titulo="Cada sol de caña en pie está financiado con 1,37 soles de deuda que vence este año"
          sub="Deuda financiera de corto plazo frente a las Necesidades Operativas de Fondos, 2014–2025"
          nota="La deuda financiera de corto plazo se multiplicó por 14,3 desde 2014. Por la ausencia de zafra, las NOF no se liberan en ningún momento del año. Elaboración propia sobre DATABASE.md.">
          <L12Deuda />
        </ChartCard>
        <ChartCard id="l13"
          titulo="Y si sacamos la caña en pie, que como vimos no se liquida ningún mes del año"
          sub="Prueba Ácida por empresa, 2025 · dos definiciones"
          nota="La definición estándar gobierna todo el resto del material. Esta sensibilidad, explícitamente rotulada, aparece una sola vez. Elaboración propia sobre DATABASE.md.">
          <L13Acida />
        </ChartCard>
        <ChartCard id="l14"
          titulo="No cambió el nivel de la deuda: cambió su naturaleza"
          sub="Composición del pasivo sectorial, 2014 frente a 2025"
          nota="Un pasivo comercial se paga con la operación. Un pasivo financiero se paga con caja, en fecha y con intereses, lo diga o no el ciclo del azúcar. Elaboración propia sobre DATABASE.md.">
          <L14Pasivo />
        </ChartCard>
        <ChartCard id="l15"
          titulo="La deuda pasó de valer 1,7 años de caja operativa a valer 6,4 y 43 céntimos de cada sol que entra se van en intereses"
          sub="Gastos financieros, peso sobre el EBIT y años de caja para repagar la deuda"
          nota="Elaboración propia sobre DATABASE.md; ratios de FCO calculados solo para los ejercicios publicados en E3CCEFCO.md.">
          <L15Costo />
        </ChartCard>
      </Chapter>

      <Chapter n={5} titulo="Valor y pruebas">
        <ChartCard id="l16"
          titulo="Atravesó el mejor ciclo de precios en décadas y destruyó S/ 422 559 miles de valor económico"
          sub="EVA positivo en solo 6 de 12 ejercicios · ROIC agregado entre 1,34 % (2018) y 11,89 % (2022)"
          nota="Fuente: E3ROICEVA.md.">
          <L16Roic />
        </ChartCard>
        <ChartCard id="e4"
          titulo="El ROIC de Paramonga no cayó porque operara peor: cayó porque su denominador creció 157 % sin que creciera su capacidad"
          nota="Las Memorias 2021 y 2022 atribuyen textualmente el incremento patrimonial de S/ 240 773 y S/ 262 703 miles al «Resultado de la Revaluación de nuestros terrenos agrícolas». Ese Excedente —S/ 768 828 miles, el 22,3 % del patrimonio sectorial— es lo único que impide que el sector cierre con más deuda que patrimonio: sin él, el D/E sería 111,29 %.">
          <E4Paramonga />
        </ChartCard>
        <ChartCard id="l17"
          titulo="¿Y si nos equivocamos?">
          <L17Refutacion />
        </ChartCard>
        <ChartCard id="l18"
          titulo="Dos choques de naturaleza distinta produjeron el mismo daño operativo — y consecuencias financieras incomparables"
          sub="2017 fue un choque físico de oferta; 2025, una reversión de precios de origen global. Lo idéntico no es la causa: es el daño."
          nota="Cifras en S/ miles salvo indicación. Todas verificadas contra DATABASE.md.">
          <L18Control />
        </ChartCard>
        <ChartCard id="l19"
          titulo="El mismo año, la misma caída de precios, la misma región — y una decisión de estructura de capital tomada cuatro años antes"
          sub="El tratamiento se asignó en 2021: Laredo no participó del endeudamiento coordinado de S/ 536 000 miles"
          nota="Advertencias: la asignación no fue aleatoria sino autoselección — es un cuasi-experimento. Y el daño operativo no fue simétrico: la utilidad operativa de Laredo cayó −35,5 % frente a −55,4 % del bloque.">
          <L19Transversal />
        </ChartCard>
        <ChartCard id="l20"
          titulo="La empresa más apalancada del sector es la única que crea valor. La más sólida no creó ninguno en doce años"
          sub="El ROIC mide el rendimiento del capital operativo; el D/E mide quién es dueño de ese capital. No es una contradicción."
          nota="Tamaño de la burbuja ∝ activo total 2025. Paramonga y Laredo acumulan S/ 876 418 miles de destrucción, magnitud que por sí sola explica todo el EVA sectorial negativo. Causas distintas: Laredo, costo de capital; Paramonga, denominador. Fuente: E3ROICEVA.md y DATABASE.md.">
          <L20Discordancia />
        </ChartCard>
      </Chapter>
    </section>
  )
}
