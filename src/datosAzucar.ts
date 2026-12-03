// Serie mensual ene-2016 a may-2025 (113 meses).
// Los valores en `ANCLAS` se leyeron de los gráficos originales (Midagri / Odepa);
// los meses intermedios se interpolan. Reemplazar por la serie oficial cuando esté disponible.

const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Set", "Oct", "Nov", "Dic"];
export const TOTAL_MESES = 113;

type Anclas = Record<number, number>;

const ANCLAS: Record<"rubia" | "blanca" | "c5" | "c11", Anclas> = {
  rubia: {0:2.04,3:2.2,5:2.35,10:2.35,12:2.41,15:2.6,18:2.63,20:2.3,22:1.83,25:1.9,30:1.8,34:1.56,38:1.62,44:1.62,47:1.7,48:1.96,52:2.27,56:2.05,60:1.95,62:2.2,66:2.3,70:2.4,72:2.55,73:2.59,74:3.5,76:3.4,78:3.35,80:3.1,84:3.1,86:3.47,88:3.45,90:3.5,92:3.8,93:3.52,96:3.35,100:3.37,102:3.38,104:3.2,106:3.06,109:2.85,112:2.54},
  blanca: {0:2.09,3:2.2,6:2.73,8:2.55,12:2.53,16:2.6,18:2.63,20:2.4,22:2.01,26:1.9,30:1.8,34:1.78,44:1.76,47:1.78,48:1.95,52:2.31,56:2.15,60:2.05,62:2.13,66:2.3,70:2.5,72:2.97,73:2.9,74:3.73,76:3.5,78:3.4,80:3.34,84:3.35,86:3.59,88:3.65,92:3.9,93:3.8,96:3.74,102:3.74,104:3.6,106:3.45,108:3.35,110:3.1,112:2.81},
  c5: {0:420,2:390,4:440,6:530,8:545,9:595,11:560,13:545,15:490,17:405,20:391,24:350,28:340,31:315,33:362,36:340,40:331,44:315,47:340,49:357,51:418,54:340,56:375,58:363,60:400,62:470,64:458,66:445,68:490,70:511,72:493,74:540,76:562,78:559,80:549,84:560,86:620,88:709,90:696,92:730,94:746,96:642,99:600,101:555,104:523,106:570,108:540,110:500,111:540,112:472},
  c11: {0:315,1:295,3:335,5:430,8:450,9:505,11:420,13:450,15:400,17:310,20:330,24:260,28:230,30:282,34:274,36:275,40:275,44:250,47:275,50:332,52:235,54:275,56:262,58:300,60:375,62:379,64:350,66:360,68:435,70:434,72:401,74:441,76:434,78:400,80:441,84:440,86:520,88:564,91:533,94:602,96:490,99:515,101:414,104:406,106:493,108:440,110:400,112:358},
};

function interpolar(anclas: Anclas, decimales: number): number[] {
  const claves = Object.keys(anclas).map(Number).sort((a, b) => a - b);
  return Array.from({ length: TOTAL_MESES }, (_, i) => {
    let lo = claves[0];
    let hi = claves[claves.length - 1];
    for (const k of claves) if (k <= i) lo = k;
    for (const k of [...claves].reverse()) if (k >= i) hi = k;
    if (lo === hi) return anclas[lo];
    const v = anclas[lo] + ((anclas[hi] - anclas[lo]) * (i - lo)) / (hi - lo);
    return Number(v.toFixed(decimales));
  });
}

const rubia = interpolar(ANCLAS.rubia, 2);
const blanca = interpolar(ANCLAS.blanca, 2);
const c5 = interpolar(ANCLAS.c5, 0);
const c11 = interpolar(ANCLAS.c11, 0);

const etiqueta = (i: number) => `${MESES[i % 12]} ${2016 + Math.floor(i / 12)}`;

export const preciosPeru = Array.from({ length: TOTAL_MESES }, (_, i) => ({
  mes: etiqueta(i),
  rubia: rubia[i],
  blanca: blanca[i],
}));

export const preciosMundo = Array.from({ length: TOTAL_MESES }, (_, i) => ({
  mes: etiqueta(i),
  c5: c5[i],
  c11: c11[i],
}));
