import { describe, test, expect } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { cargar } from '../kb/cargar.ts';
import { cargarLibro } from './cargar.ts';
import { parseCapitulo } from './markdown.ts';
import { hashTexto, huellaBloque, paqueteProsa, aplicarProsa } from './prosa.ts';
import { validarLibro } from './validar.ts';
import { KBMIN, LIBMIN } from './__fixtures__/rutas.ts';

const MD = `---
clave: area
titulo: Área
entradilla: E.
---

## S {#s .publicada}

Primer hecho.[^ATL:00002#a1]

Segundo hecho.[^ATL:00002#a2]

:::para-pensar
¿Por qué?
:::

## B {#b}

Borrador.[^ATL:00002#a1]
`;
const preparar = (md = MD) => {
  const kb = cargar(KBMIN); const libro = cargarLibro(LIBMIN);
  libro.capitulos.set('area', parseCapitulo('area', md));
  return { kb, libro };
};
const k = (libro: ReturnType<typeof cargarLibro>, i: number) => libro.capitulos.get('area')!.secciones[0].bloques[i].clave;
const fielTodo = (libro: ReturnType<typeof cargarLibro>, kb = cargar(KBMIN)) => {
  const bloques: Record<string, any> = {};
  const sec = libro.capitulos.get('area')!.secciones[0];
  for (const b of sec.bloques) bloques[b.clave] = { veredicto: 'fiel', hash: huellaBloque(kb, sec, b), fecha: '2026-12-08', problema: null };
  libro.verificaciones.set('area', { capitulo: 'area', bloques });
};

describe('prosa', () => {
  test('hash estable ante espacios', () => {
    expect(hashTexto('a  b\n')).toBe(hashTexto('a b'));
    expect(hashTexto('a b')).toMatch(/^[0-9a-f]{16}$/);
    expect(hashTexto('a b')).not.toBe(hashTexto('a c'));
  });
  test('paquete incluye solo bloques de secciones publicadas', () => {
    const { kb, libro } = preparar();
    expect(paqueteProsa(kb, libro, 'area').map((i) => i.clave)).toEqual([k(libro, 0), k(libro, 1), k(libro, 2)]);
  });
  test('paquete incluye solo bloques sin veredicto vigente', () => {
    const { kb, libro } = preparar();
    fielTodo(libro);
    delete libro.verificaciones.get('area')!.bloques[k(libro, 1)];
    expect(paqueteProsa(kb, libro, 'area').map((i) => i.clave)).toEqual([k(libro, 1)]);
  });
  test('el paquete lleva el texto de las afirmaciones citadas; los didácticos, las de toda la sección', () => {
    const { kb, libro } = preparar();
    const p = paqueteProsa(kb, libro, 'area');
    expect(p[0].afirmaciones).toEqual([{ clave: 'ATL:00002#a1', texto: 'Primera afirmación.' }]);
    expect(p[2].afirmaciones.map((a) => a.clave)).toEqual(['ATL:00002#a1', 'ATL:00002#a2']);
  });
  const libroTemporal = () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'libro-'));
    fs.cpSync(LIBMIN, tmp, { recursive: true });
    const kb = cargar(KBMIN); const libro = cargarLibro(tmp);
    libro.capitulos.set('area', parseCapitulo('area', MD));
    return { tmp, kb, libro };
  };
  test('aplicarProsa guarda veredicto y la huella del paquete', () => {
    const { tmp, kb, libro } = libroTemporal();
    const paquete = paqueteProsa(kb, libro, 'area');
    const n = aplicarProsa(kb, libro, [{ clave: k(libro, 0), veredicto: 'fiel', problema: null }, { clave: k(libro, 1), veredicto: 'parcial', problema: 'exagera' }], paquete);
    expect(n).toBe(2);
    const v = JSON.parse(fs.readFileSync(path.join(tmp, 'kb', 'libro', 'verificacion', 'area.json'), 'utf8'));
    expect(v.bloques[k(libro, 0)].veredicto).toBe('fiel');
    expect(v.bloques[k(libro, 0)].hash).toBe(paquete[0].hash);
    expect(v.bloques[k(libro, 1)].problema).toBe('exagera');
  });
  test('aplicarProsa rechaza un bloque editado después de generar el paquete', () => {
    const { kb, libro } = libroTemporal();
    const paquete = paqueteProsa(kb, libro, 'area');
    libro.capitulos.get('area')!.secciones[0].bloques[0].md = 'Primer hecho, siempre y en todo caso.[^ATL:00002#a1]';
    const n = aplicarProsa(kb, libro, [{ clave: k(libro, 0), veredicto: 'fiel', problema: null }], paquete);
    expect(n).toBe(0);
    expect(libro.verificaciones.get('area')?.bloques[k(libro, 0)]).toBeUndefined();
  });
  test('aplicarProsa rechaza un resultado cuyo bloque no estaba en el paquete', () => {
    const { kb, libro } = libroTemporal();
    const n = aplicarProsa(kb, libro, [{ clave: k(libro, 0), veredicto: 'fiel', problema: null }], []);
    expect(n).toBe(0);
  });
});

describe('validarLibro: verificación de prosa', () => {
  test('sección publicada con un bloque sin veredicto fiel es error', () => {
    const { kb, libro } = preparar();
    fielTodo(libro);
    libro.verificaciones.get('area')!.bloques[k(libro, 1)].veredicto = 'parcial';
    expect(validarLibro(kb, libro).errores.join('\n')).toContain('sin veredicto «fiel»');
  });
  test('sección publicada toda fiel es válida', () => {
    const { kb, libro } = preparar();
    fielTodo(libro);
    expect(validarLibro(kb, libro).errores).toEqual([]);
  });
  test('párrafo editado tras verificar invalida la sección', () => {
    const { kb, libro } = preparar();
    fielTodo(libro);
    libro.capitulos.get('area')!.secciones[0].bloques[0].md = 'Primer hecho, ahora exagerado.[^ATL:00002#a1]';
    expect(validarLibro(kb, libro).errores.join('\n')).toContain('el texto o sus afirmaciones citadas cambiaron');
  });
  test('una afirmación citada que cambia de texto invalida el veredicto', () => {
    const { kb, libro } = preparar();
    fielTodo(libro, kb);
    kb.contenido.get('ATL:00002')!.afirmaciones[0].texto = 'Primera afirmación, reescrita con otro alcance.';
    const errores = validarLibro(kb, libro).errores.join('\n');
    expect(errores).toContain('area.md #s bloque 1: el texto o sus afirmaciones citadas cambiaron');
    expect(errores).toContain('area.md #s bloque 3: el texto o sus afirmaciones citadas cambiaron');
    expect(errores).not.toContain('#s bloque 2:');
  });
  test('nota a afirmación que pasó a parcial es error', () => {
    const { kb, libro } = preparar();
    fielTodo(libro);
    kb.contenido.get('ATL:00002')!.afirmaciones[1].verificacion.veredicto = 'parcial';
    expect(validarLibro(kb, libro).errores.join('\n')).toContain('ATL:00002#a2 apunta a una afirmación que no está respaldada');
  });
});
