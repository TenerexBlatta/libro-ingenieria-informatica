import { describe, test, expect } from 'vitest';
import { tramosDe, vecinosEn, frasePendientes } from './tramos.ts';
import type { CapituloD, SeccionD } from './datos.ts';

const sec = (id: string, publicada: boolean): SeccionD =>
  ({ id, titulo: id, estado: publicada ? 'publicada' : 'en-preparacion', html: null, notas: [], peticion: null });
const capD = (clave: string, numero: number, secciones: SeccionD[], esquemaPendiente = false): CapituloD =>
  ({ clave, numero, parte: 'p', titulo: clave, entradilla: null, estado: secciones.some((s) => s.estado === 'publicada') ? 'publicado' : 'en-preparacion',
     antes: [], llevaA: [], esquemaPendiente, peticion: '', secciones });

const CAPS = [
  capD('a', 1, [sec('a1', true), sec('a2', false), sec('a3', false)]),
  capD('b', 2, [], true),
  capD('c', 3, [sec('c1', false), sec('c2', true)]),
];

describe('tramos', () => {
  const t = tramosDe(CAPS);
  test('cada tramo sabe si tiene prosa publicada', () => {
    expect(t.map((x) => [x.seccion, x.publicada])).toEqual([['a1', true], ['a2', false], ['a3', false], [null, false], ['c1', false], ['c2', true]]);
  });
  test('si el siguiente tramo está en preparación, ofrece además el siguiente publicado', () => {
    const v = vecinosEn(t, 'a', 'a1');
    expect(v.siguiente?.seccion).toBe('a2');
    expect(v.siguientePublicado?.seccion).toBe('c2');
  });
  test('si el siguiente ya está publicado, no repite el enlace', () => {
    expect(vecinosEn(t, 'c', 'c1').siguientePublicado).toBeNull();
  });
  test('sin publicados por delante, no hay siguiente publicado', () => {
    expect(vecinosEn(t, 'c', 'c2').siguientePublicado).toBeNull();
  });
});

describe('frasePendientes', () => {
  test('distingue capítulos con esquema y sin él', () => {
    expect(frasePendientes([capD('b', 2, [], true), capD('d', 4, [sec('d1', false)])])).toBe('De los 2 en preparación, 1 muestra su esquema y 1 espera que se investigue.');
  });
  test('todos con esquema', () => {
    expect(frasePendientes([capD('x', 1, [sec('x1', false)]), capD('y', 2, [sec('y1', false)])])).toBe('Los 2 en preparación muestran su esquema mientras se investigan.');
  });
  test('ninguno pendiente', () => {
    expect(frasePendientes([capD('x', 1, [sec('x1', true)])])).toBe('');
  });
});
