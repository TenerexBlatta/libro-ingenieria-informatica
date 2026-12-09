// Avance de lectura en localStorage ("libro.avance": array JSON de "capitulo#seccion").
// Si el almacén no existe, lanza o tiene basura, el libro sigue funcionando con el avance en memoria.
import type { CapituloD } from './datos.ts';

const CLAVE = 'libro.avance';
type Almacen = Pick<Storage, 'getItem' | 'setItem'>;

export interface Avance {
  leidas(): Set<string>;
  marcar(claveSeccion: string): void;
  capituloCompleto(c: CapituloD): boolean;
}

function leer(almacen: Almacen | null): Set<string> {
  try {
    const v = JSON.parse(almacen?.getItem(CLAVE) ?? '[]');
    return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
  } catch { return new Set(); }
}

export function crearAvance(almacen: Almacen | null): Avance {
  const leidas = leer(almacen);
  return {
    leidas: () => new Set(leidas),
    marcar(k) {
      if (leidas.has(k)) return;
      leidas.add(k);
      try { almacen?.setItem(CLAVE, JSON.stringify([...leidas])); } catch { /* sin almacén: queda en memoria */ }
    },
    capituloCompleto(c) {
      const pub = c.secciones.filter((s) => s.estado === 'publicada');
      return pub.length > 0 && pub.every((s) => leidas.has(`${c.clave}#${s.id}`));
    },
  };
}

/** localStorage, o null si el navegador lo bloquea. */
export function almacenLocal(): Almacen | null {
  try { const s = window.localStorage; s.getItem(CLAVE); return s; } catch { return null; }
}
