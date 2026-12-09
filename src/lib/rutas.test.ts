import { describe, test, expect } from 'vitest';
import { leerHash, escribirHash, type Ruta } from './rutas.ts';
import type { DatosLibro } from './datos.ts';

const D: DatosLibro = {
  generado: '', naturaleza: '', fuentes: [{ id: 'SRC:swebok-2024-v4', etiqueta: 'SWEBOK v4.0a', nivel: 'A', cita: 'c' } as DatosLibro['fuentes'][number]],
  partes: [{ clave: 'p', numero: 'V', titulo: 'P', capitulos: ['pruebas'] }],
  capitulos: [{ clave: 'pruebas', numero: 20, parte: 'p', titulo: 'Pruebas', entradilla: null, estado: 'publicado', antes: [], llevaA: [], esquemaPendiente: false, peticion: '',
    secciones: [{ id: 'pruebas-que-demuestra', titulo: 'Qué demuestra', estado: 'publicada', html: '', notas: [], peticion: null }] }],
  temario: [
    { id: 'ATL:00006', titulo: 'Pruebas', tituloEn: 'Testing', capitulo: 'pruebas', hijos: [
      { id: 'ATL:00174', titulo: 'Fundamentos', tituloEn: 'F', capitulo: 'pruebas', hijos: [] }] },
    { id: 'ATL:00016', titulo: 'Economía', tituloEn: 'Economics', capitulo: null, hijos: [] },
  ],
};

describe('rutas', () => {
  test('hash vacío o raíz es la portada', () => {
    expect(leerHash('', D)).toEqual({ vista: 'portada' });
    expect(leerHash('#/', D)).toEqual({ vista: 'portada' });
  });
  test('páginas fijas', () => {
    expect(leerHash('#/como-usar', D)).toEqual({ vista: 'como-usar' });
    expect(leerHash('#/bibliografia', D)).toEqual({ vista: 'bibliografia' });
    expect(leerHash('#/temario', D)).toEqual({ vista: 'temario' });
  });
  test('hash de capítulo', () => {
    expect(leerHash('#/pruebas', D)).toEqual({ vista: 'capitulo', capitulo: 'pruebas', seccion: null });
  });
  test('hash de sección', () => {
    expect(leerHash('#/pruebas/pruebas-que-demuestra', D)).toEqual({ vista: 'capitulo', capitulo: 'pruebas', seccion: 'pruebas-que-demuestra' });
  });
  test('sección desconocida abre el capítulo', () => {
    expect(leerHash('#/pruebas/nada', D)).toEqual({ vista: 'capitulo', capitulo: 'pruebas', seccion: null });
  });
  test('hash viejo del atlas redirige', () => {
    expect(leerHash('#/mapa/ATL:00006', D)).toEqual({ vista: 'capitulo', capitulo: 'pruebas', seccion: null });
    expect(leerHash('#/mapa/ATL:00174', D)).toEqual({ vista: 'capitulo', capitulo: 'pruebas', seccion: null });
  });
  test('hash viejo de nodo no cubierto va a portada', () => {
    expect(leerHash('#/mapa/ATL:00016', D)).toEqual({ vista: 'portada' });
    expect(leerHash('#/mapa/ATL:99999', D)).toEqual({ vista: 'portada' });
  });
  test('hash desconocido va a portada', () => {
    expect(leerHash('#/no-existe', D)).toEqual({ vista: 'portada' });
    expect(leerHash('#basura%%', D)).toEqual({ vista: 'portada' });
  });
  test('la bibliografía puede señalar una fuente concreta', () => {
    expect(leerHash('#/bibliografia/SRC:swebok-2024-v4', D)).toEqual({ vista: 'bibliografia', fuente: 'SRC:swebok-2024-v4' });
    expect(leerHash('#/bibliografia/SRC:no-existe', D)).toEqual({ vista: 'bibliografia' });
  });
  test('ida y vuelta', () => {
    const rs: Ruta[] = [
      { vista: 'portada' }, { vista: 'como-usar' }, { vista: 'bibliografia' }, { vista: 'bibliografia', fuente: 'SRC:swebok-2024-v4' }, { vista: 'temario' },
      { vista: 'capitulo', capitulo: 'pruebas', seccion: null },
      { vista: 'capitulo', capitulo: 'pruebas', seccion: 'pruebas-que-demuestra' },
    ];
    for (const r of rs) expect(leerHash(escribirHash(r), D)).toEqual(r);
  });
});
