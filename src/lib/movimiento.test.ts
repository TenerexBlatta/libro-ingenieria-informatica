import { describe, test, expect } from 'vitest';
import { curvaBezier, tipoDeCambio } from './movimiento.ts';
import type { Ruta } from './rutas.ts';

describe('curvaBezier', () => {
  test('empieza en 0 y termina en 1', () => {
    const f = curvaBezier(0.23, 1, 0.32, 1);
    expect(f(0)).toBe(0);
    expect(f(1)).toBe(1);
  });
  test('la recta es la identidad', () => {
    const f = curvaBezier(0, 0, 1, 1);
    for (const t of [0.1, 0.3, 0.5, 0.9]) expect(f(t)).toBeCloseTo(t, 4);
  });
  test('coincide con «ease» de CSS en la mitad (0,8024)', () => {
    expect(curvaBezier(0.25, 0.1, 0.25, 1)(0.5)).toBeCloseTo(0.8024, 3);
  });
  test('es creciente', () => {
    const f = curvaBezier(0.23, 1, 0.32, 1);
    let prev = 0;
    for (let t = 0.05; t <= 1; t += 0.05) { const y = f(t); expect(y).toBeGreaterThanOrEqual(prev); prev = y; }
  });
});

describe('tipoDeCambio', () => {
  const cap = (capitulo: string, seccion: string | null = null): Ruta => ({ vista: 'capitulo', capitulo, seccion });
  test('otra vista u otro capítulo es un cambio de vista', () => {
    expect(tipoDeCambio({ vista: 'portada' }, cap('pruebas'))).toBe('vista');
    expect(tipoDeCambio(cap('pruebas', 'a'), cap('calidad', 'a'))).toBe('vista');
    expect(tipoDeCambio(cap('pruebas'), { vista: 'temario' })).toBe('vista');
  });
  test('otra sección del mismo capítulo, o su principio, es un salto de sección', () => {
    expect(tipoDeCambio(cap('pruebas', 'a'), cap('pruebas', 'b'))).toBe('seccion');
    expect(tipoDeCambio(cap('pruebas'), cap('pruebas', 'b'))).toBe('seccion');
    expect(tipoDeCambio(cap('pruebas', 'a'), cap('pruebas'))).toBe('seccion');
  });
  test('ir a donde ya se está, o a otra fuente de la bibliografía, no anima', () => {
    expect(tipoDeCambio(cap('pruebas', 'a'), cap('pruebas', 'a'))).toBeNull();
    expect(tipoDeCambio(cap('pruebas'), cap('pruebas'))).toBeNull();
    expect(tipoDeCambio({ vista: 'bibliografia' }, { vista: 'bibliografia', fuente: 'SRC:x' })).toBeNull();
  });
});
