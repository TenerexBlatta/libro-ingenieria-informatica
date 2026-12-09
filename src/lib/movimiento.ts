// Movimiento del libro: curvas, preferencia de movimiento reducido y tipo de cada cambio de ruta.
import type { Ruta } from './rutas.ts';

/** cubic-bezier de CSS como función t → progreso (método de Newton con bisección de respaldo). */
export function curvaBezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const x = (s: number) => ((ax * s + bx) * s + cx) * s;
  const y = (s: number) => ((ay * s + by) * s + cy) * s;
  const dx = (s: number) => (3 * ax * s + 2 * bx) * s + cx;
  const resolver = (t: number) => {
    let s = t;
    for (let i = 0; i < 8; i++) {
      const e = x(s) - t;
      if (Math.abs(e) < 1e-6) return s;
      const d = dx(s);
      if (Math.abs(d) < 1e-6) break;
      s -= e / d;
    }
    let lo = 0, hi = 1; s = t;
    while (hi - lo > 1e-6) { if (x(s) < t) lo = s; else hi = s; s = (lo + hi) / 2; }
    return s;
  };
  return (t) => (t <= 0 ? 0 : t >= 1 ? 1 : y(resolver(t)));
}

/** Las mismas curvas que --ease-out y --ease-in-out de tokens.css, para las transiciones de Svelte. */
export const EASE_OUT = curvaBezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = curvaBezier(0.77, 0, 0.175, 1);

export const movimientoReducido = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Qué clase de cambio es pasar de `antes` a `ahora`. En un capítulo, `antes.seccion` debe ser la sección
 * que se ve en pantalla (el seguimiento del scroll), no la última que se pidió por enlace.
 */
export function tipoDeCambio(antes: Ruta, ahora: Ruta): 'vista' | 'seccion' | null {
  if (antes.vista !== ahora.vista) return 'vista';
  if (antes.vista === 'capitulo' && ahora.vista === 'capitulo') {
    if (antes.capitulo !== ahora.capitulo) return 'vista';
    return antes.seccion !== ahora.seccion ? 'seccion' : null;
  }
  return null;
}
