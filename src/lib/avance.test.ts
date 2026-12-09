import { describe, test, expect } from 'vitest';
import { crearAvance } from './avance.ts';
import type { CapituloD } from './datos.ts';

const memoria = (inicial: Record<string, string> = {}) => {
  const m = new Map(Object.entries(inicial));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); }, m };
};
const cap = (secs: [string, 'publicada' | 'en-preparacion'][]): CapituloD => ({
  clave: 'c', numero: 1, parte: 'p', titulo: 'C', entradilla: null, estado: 'publicado', antes: [], llevaA: [],
  esquemaPendiente: false, peticion: '',
  secciones: secs.map(([id, estado]) => ({ id, titulo: id, estado, html: null, notas: [], peticion: null })),
});

describe('avance', () => {
  test('marcar y leer', () => {
    const alm = memoria();
    const a = crearAvance(alm);
    a.marcar('c#uno');
    expect(a.leidas().has('c#uno')).toBe(true);
    expect(JSON.parse(alm.m.get('libro.avance')!)).toEqual(['c#uno']);
    expect(crearAvance(alm).leidas().has('c#uno')).toBe(true);
  });
  test('marcar dos veces no duplica', () => {
    const alm = memoria(); const a = crearAvance(alm);
    a.marcar('c#uno'); a.marcar('c#uno');
    expect(JSON.parse(alm.m.get('libro.avance')!)).toEqual(['c#uno']);
  });
  test('almacén null no rompe', () => {
    const a = crearAvance(null);
    a.marcar('c#uno');
    expect(a.leidas().has('c#uno')).toBe(true);
  });
  test('JSON corrupto da conjunto vacío', () => {
    expect(crearAvance(memoria({ 'libro.avance': '{no es json' })).leidas().size).toBe(0);
    expect(crearAvance(memoria({ 'libro.avance': '{"a":1}' })).leidas().size).toBe(0);
    expect(crearAvance(memoria({ 'libro.avance': '[1,"c#uno"]' })).leidas()).toEqual(new Set(['c#uno']));
  });
  test('almacén que lanza al escribir no rompe', () => {
    const a = crearAvance({ getItem: () => { throw new Error('denegado'); }, setItem: () => { throw new Error('lleno'); } });
    a.marcar('c#uno');
    expect(a.leidas().has('c#uno')).toBe(true);
  });
  test('capítulo completo cuenta solo secciones publicadas', () => {
    const a = crearAvance(memoria());
    const c = cap([['uno', 'publicada'], ['dos', 'en-preparacion']]);
    expect(a.capituloCompleto(c)).toBe(false);
    a.marcar('c#uno');
    expect(a.capituloCompleto(c)).toBe(true);
  });
  test('capítulo sin secciones publicadas nunca está completo', () => {
    expect(crearAvance(memoria()).capituloCompleto(cap([['dos', 'en-preparacion']]))).toBe(false);
  });
});
