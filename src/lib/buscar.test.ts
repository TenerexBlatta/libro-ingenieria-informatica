import { describe, test, expect } from 'vitest';
import { buscar, normalizar, textoPlano } from './buscar.ts';
import type { DatosLibro, SeccionD } from './datos.ts';

const sec = (id: string, titulo: string, html: string | null): SeccionD =>
  ({ id, titulo, estado: html ? 'publicada' : 'en-preparacion', html, notas: [], peticion: null });
const D: DatosLibro = {
  generado: '', naturaleza: '', fuentes: [], temario: [], partes: [],
  capitulos: [
    { clave: 'pruebas', numero: 20, parte: 'v', titulo: 'Pruebas', entradilla: null, estado: 'publicado', antes: [], llevaA: [], esquemaPendiente: false, peticion: '',
      secciones: [
        sec('fund', 'Fundamentos', '<p>Una técnica de caja negra no mira el código.<sup class="nota"><a>1</a></sup></p>'),
        sec('tecnicas', 'Técnicas de prueba', null),
      ] },
    { clave: 'calidad', numero: 21, parte: 'v', titulo: 'Calidad', entradilla: null, estado: 'en-preparacion', antes: [], llevaA: [], esquemaPendiente: true, peticion: '', secciones: [] },
  ],
};

describe('buscar', () => {
  test('normalizar quita tildes y mayúsculas', () => {
    expect(normalizar('Técnicas ÁÉÍÓÚ Ñandú')).toBe('tecnicas aeiou nandu');
  });
  test('ignora tildes y mayúsculas', () => {
    expect(buscar(D, 'tecnica').map((r) => r.titulo)).toContain('20.2 Técnicas de prueba');
    expect(buscar(D, 'TÉCNICA').length).toBeGreaterThan(0);
  });
  test('títulos antes que texto', () => {
    const r = buscar(D, 'tecnica');
    expect(r[0].titulo).toBe('20.2 Técnicas de prueba');
    expect(r[1].ruta).toEqual({ vista: 'capitulo', capitulo: 'pruebas', seccion: 'fund' });
    expect(r[1].contexto).toContain('técnica de caja negra');
  });
  test('el texto buscado no incluye los números de nota ni etiquetas', () => {
    expect(buscar(D, 'sup')).toEqual([]);
    expect(buscar(D, 'codigo.1')).toEqual([]);
  });
  test('encuentra capítulos por título', () => {
    expect(buscar(D, 'calidad')[0]).toMatchObject({ titulo: '21 Calidad', ruta: { vista: 'capitulo', capitulo: 'calidad', seccion: null } });
  });
  test('consulta vacía no devuelve nada', () => {
    expect(buscar(D, '')).toEqual([]);
    expect(buscar(D, '   ')).toEqual([]);
  });
  test('respeta el máximo', () => {
    expect(buscar(D, 'e', 1)).toHaveLength(1);
  });
  test('textoPlano omite la capa duplicada katex-mathml de las fórmulas', () => {
    const html = '<p>Sea <span class="katex"><span class="katex-mathml"><math><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base">x</span></span></span> real.</p>';
    expect(textoPlano(html)).toBe('Sea x real.');
  });
});
