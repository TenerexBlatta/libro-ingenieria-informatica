import { describe, test, expect } from 'vitest';
import { KBMIN, LIBMIN } from './__fixtures__/rutas.ts';
import { cargar } from '../kb/cargar.ts';
import { cargarLibro } from './cargar.ts';
import { validarLibro } from './validar.ts';

const errores = (mutar: (l: ReturnType<typeof cargarLibro>) => void) => {
  const libro = cargarLibro(LIBMIN); mutar(libro);
  return validarLibro(cargar(KBMIN), libro).errores.join('\n');
};
const cap = (l: ReturnType<typeof cargarLibro>, i: number) => l.indice.partes[0].capitulos[i];

describe('validarLibro: índice', () => {
  test('índice real válido', () => {
    expect(validarLibro(cargar(), cargarLibro()).errores).toEqual([]);
  });
  test('índice de prueba válido', () => {
    expect(errores(() => {})).toBe('');
  });
  test('clave de capítulo repetida es error', () => {
    expect(errores((l) => { cap(l, 1).clave = 'area'; })).toContain('clave de capítulo repetida');
  });
  test('antes/llevaA a capítulo inexistente es error', () => {
    expect(errores((l) => { cap(l, 1).antes = ['nada']; })).toContain('capítulo inexistente "nada"');
    expect(errores((l) => { cap(l, 0).llevaA = ['nada2']; })).toContain('capítulo inexistente "nada2"');
  });
  test('cubre a nodo inexistente es error', () => {
    expect(errores((l) => { cap(l, 0).cubre = ['ATL:09999']; })).toContain('ATL:09999');
  });
  test('sin naturaleza es error', () => {
    expect(errores((l) => { l.indice.naturaleza = ''; })).toContain('naturaleza');
  });
});

import { parseCapitulo } from './markdown.ts';
const conCapitulo = (md: string, mutarKb?: (kb: ReturnType<typeof cargar>) => void) => {
  const kb = cargar(KBMIN); mutarKb?.(kb);
  const libro = cargarLibro(LIBMIN);
  libro.capitulos.set('area', parseCapitulo('area', md));
  return validarLibro(kb, libro).errores.join('\n');
};
const cab = '---\nclave: area\ntitulo: Área\nentradilla: E.\n---\n\n## S {#s}\n\n';

describe('validarLibro: notas y párrafos', () => {
  test('nota a afirmación inexistente es error', () => {
    expect(conCapitulo(cab + 'Hecho.[^ATL:00002#a9]\n')).toContain('afirmación inexistente ATL:00002#a9');
  });
  test('nota a afirmación no respaldada es error', () => {
    const e = conCapitulo(cab + 'Hecho.[^ATL:00002#a1]\n', (kb) => { kb.contenido.get('ATL:00002')!.afirmaciones[0].verificacion.veredicto = 'parcial'; });
    expect(e).toContain('no está respaldada');
  });
  test('sección con un ID ATL inexistente es error', () => {
    expect(conCapitulo(cab.replace('{#s}', '{#s .atl-09999}'))).toContain('#s: dice ATL:09999, que no existe');
  });
  test('sección con un ID ATL fuera de lo que cubre el capítulo es error', () => {
    expect(conCapitulo(cab.replace('{#s}', '{#s .atl-00001}'))).toContain('#s: ATL:00001 no está bajo los nodos que cubre el capítulo');
  });
  test('sección con un ID ATL bajo lo que cubre el capítulo es válida', () => {
    expect(conCapitulo(cab.replace('{#s}', '{#s .atl-00003}'))).not.toContain('ATL:00003');
  });
  test('texto antes de la primera sección es error', () => {
    expect(conCapitulo('---\nclave: area\ntitulo: Área\nentradilla: E.\n---\n\nSuelto.\n\n## S {#s}\n')).toContain('texto antes de la primera sección');
  });
  test('sección publicada sin prosa es error', () => {
    expect(conCapitulo(cab.replace('{#s}', '{#s .publicada}'))).toContain('#s: sección publicada sin prosa');
  });
  test('las imágenes no están permitidas en la prosa', () => {
    expect(conCapitulo(cab + 'Mira ![diagrama](https://ejemplo.org/a.png).\n')).toContain('imagen');
  });
  test('párrafo sin nota en sección publicada es error', () => {
    const md = cab.replace('{#s}', '{#s .publicada}') + 'Un hecho sin respaldo.\n';
    expect(conCapitulo(md)).toContain('párrafo sin nota');
  });
  test('párrafo sin nota en sección en preparación no es error de nota', () => {
    expect(conCapitulo(cab + 'Borrador.\n')).not.toContain('párrafo sin nota');
  });
  test('analogía sin "Dónde falla" es error', () => {
    expect(conCapitulo(cab + ':::analogia\nEs como algo.\n:::\n')).toContain('Dónde falla');
  });
  test('capítulo que no está en el índice es error', () => {
    const kb = cargar(KBMIN); const libro = cargarLibro(LIBMIN);
    libro.capitulos.set('fantasma', parseCapitulo('fantasma', cab.replace('area', 'fantasma')));
    expect(validarLibro(kb, libro).errores.join('\n')).toContain('no está en indice.json');
  });
});
