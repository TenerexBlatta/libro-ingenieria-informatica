import { describe, test, expect } from 'vitest';
import { cargar } from '../kb/cargar.ts';
import { cargarLibro } from './cargar.ts';
import { parseCapitulo } from './markdown.ts';
import { generarDatos } from './generar.ts';
import { KBMIN, LIBMIN } from './__fixtures__/rutas.ts';

const MD = `---
clave: area
titulo: Área
entradilla: Qué se aprende.
---

## Uno {#uno .publicada}

Hecho.[^ATL:00002#a1][^ATL:00002#a1] Otro.[^ATL:00002#a2]

:::analogia
Como algo.

**Dónde falla:** en todo.
:::

## Dos {#dos .publicada}

Más.[^ATL:00002#a2]

## Tres {#tres}

Borrador.
`;
const datos = (conMd: boolean) => {
  const kb = cargar(KBMIN); const libro = cargarLibro(LIBMIN);
  if (conMd) libro.capitulos.set('area', parseCapitulo('area', MD));
  return generarDatos(kb, libro);
};
const cap = (d: ReturnType<typeof generarDatos>, k: string) => d.capitulos.find((c) => c.clave === k)!;

describe('generarDatos', () => {
  test('capítulo sin md ni cubre tiene esquema pendiente', () => {
    const c = cap(datos(false), 'otro');
    expect(c.esquemaPendiente).toBe(true);
    expect(c.secciones).toEqual([]);
    expect(c.estado).toBe('en-preparacion');
    expect(c.peticion).toBe('Investiga otro «Otro» siguiendo PROTOCOLO.md');
  });
  test('capítulo sin md con cubre toma sus temas como secciones en preparación', () => {
    const c = cap(datos(false), 'area');
    expect(c.esquemaPendiente).toBe(false);
    expect(c.secciones).toEqual([{ id: 'atl-00003', titulo: 'Tema', estado: 'en-preparacion', html: null, notas: [], peticion: 'Investiga ATL:00003 «Tema» siguiendo PROTOCOLO.md' }]);
    expect(c.entradilla).toBeNull();
  });
  test('notas reinician por sección y deduplican fuentes', () => {
    const c = cap(datos(true), 'area');
    const [uno, dos] = c.secciones;
    expect(uno.notas.map((n) => n.n)).toEqual([1, 2]);
    expect(uno.notas[0].refs).toEqual([{ fuente: 'SRC:manual-a', etiqueta: 'Manual A', loc: 'cap. 1' }]);
    expect(uno.notas[0].estatus).toEqual(['Consenso de manuales']);
    expect(dos.notas.map((n) => n.n)).toEqual([1]);
    expect(dos.html).toContain('id="ref-area-dos-1"');
  });
  test('los bloques didácticos van rotulados', () => {
    const uno = cap(datos(true), 'area').secciones[0];
    expect(uno.html).toContain('<aside class="didactico analogia"');
    expect(uno.html).toContain('Una forma de verlo');
  });
  test('sección en preparación del md no lleva prosa y sí petición', () => {
    const tres = cap(datos(true), 'area').secciones[2];
    expect(tres.html).toBeNull();
    expect(tres.peticion).toBe('Investiga area#tres «Tres» siguiendo PROTOCOLO.md');
  });
  test('la petición de una sección con ID ATL usa ese ID', () => {
    const kb = cargar(KBMIN); const libro = cargarLibro(LIBMIN);
    libro.capitulos.set('area', parseCapitulo('area', MD.replace('## Tres {#tres}', '## Tres {#tres .atl-00003}')));
    const tres = cap(generarDatos(kb, libro), 'area').secciones[2];
    expect(tres.peticion).toBe('Investiga ATL:00003 «Tres» siguiendo PROTOCOLO.md');
  });
  test('estado publicado si hay al menos una sección publicada', () => {
    expect(cap(datos(true), 'area').estado).toBe('publicado');
    expect(cap(datos(true), 'area').entradilla).toBe('Qué se aprende.');
  });
  test('temario enlaza subtemas al capítulo del ancestro cubierto', () => {
    const d = datos(false);
    expect(d.temario.map((n) => n.id)).toEqual(['ATL:00002']);
    expect(d.temario[0].capitulo).toBe('area');
    expect(d.temario[0].hijos[0]).toEqual({ id: 'ATL:00003', titulo: 'Tema', tituloEn: 'Topic', capitulo: 'area', hijos: [] });
  });
  test('partes listan sus capítulos y fuentes van completas', () => {
    const d = datos(false);
    expect(d.partes).toEqual([{ clave: 'p1', numero: 'I', titulo: 'Parte', capitulos: ['area', 'otro'] }]);
    expect(d.fuentes.map((f) => f.id)).toEqual(['SRC:manual-a', 'SRC:paper-b']);
    expect(d.naturaleza).toBe('Propuesta editorial de prueba');
  });
});
