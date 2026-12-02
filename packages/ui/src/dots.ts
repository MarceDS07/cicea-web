/** Utilidades para generar nubes de puntos: el recurso gráfico común de CICEA. */

export const DOT_COLORS = [
  "var(--color-dot-coral)",
  "var(--color-dot-amber)",
  "var(--color-dot-teal)",
  "var(--color-dot-blue)",
  "var(--color-dot-violet)",
] as const;

export interface Dot {
  x: number;
  y: number;
  r: number;
  color: string;
}

/** PRNG determinista (mulberry32): misma semilla → mismos puntos en servidor y cliente. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Coloca `count` puntos sin solaparse dentro de un área `w`×`h`.
 * Los radios varían (como en las tareas de estimación) para que el área total no delate la cantidad.
 */
export function cloud(
  count: number,
  opts: { w?: number; h?: number; rMin?: number; rMax?: number; pad?: number; rand?: () => number; colors?: readonly string[] } = {},
): Dot[] {
  const { w = 600, h = 400, rMin = 5, rMax = 13, pad = 4, rand = Math.random, colors = DOT_COLORS } = opts;
  const dots: Dot[] = [];
  let tries = 0;
  while (dots.length < count && tries < count * 400) {
    tries++;
    const r = rMin + rand() * (rMax - rMin);
    const x = r + pad + rand() * (w - 2 * (r + pad));
    const y = r + pad + rand() * (h - 2 * (r + pad));
    if (dots.every((d) => (d.x - x) ** 2 + (d.y - y) ** 2 > (d.r + r + pad) ** 2)) {
      dots.push({ x, y, r, color: colors[Math.floor(rand() * colors.length)] });
    }
  }
  return dots;
}
