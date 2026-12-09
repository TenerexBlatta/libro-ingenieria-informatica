import { describe, test, expect, beforeAll } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { RAIZ } from './kb/cargar.ts';
import { construirHtml } from './compilar.ts';

let html = '';
let dist: number | null = null;
beforeAll(() => {
  const publicado = path.join(RAIZ, 'dist', 'libro.html');
  dist = fs.existsSync(publicado) ? fs.statSync(publicado).mtimeMs : null;
  // Se construye en un directorio temporal: las pruebas no deben reescribir el libro publicado.
  const salida = construirHtml(RAIZ, fs.mkdtempSync(path.join(os.tmpdir(), 'libro-html-')));
  html = fs.readFileSync(salida, 'utf8');
}, 120_000);

describe('dist/libro.html', () => {
  test('existe y trae la app', () => {
    expect(html.length).toBeGreaterThan(50_000);
    expect(html).toContain('<div id="app">');
  });
  test('es autocontenido: sin scripts, hojas ni módulos externos', () => {
    expect(html).not.toMatch(/<script[^>]+src=/);
    expect(html).not.toMatch(/<link[^>]+rel="stylesheet"/);
    expect(html).not.toMatch(/<link[^>]+rel="modulepreload"/);
    expect(html).not.toMatch(/\bimport\(\s*["'`]/);
    expect(html).not.toMatch(/url\(\s*["']?https?:/);
  });
  test('construir para las pruebas no toca dist/libro.html', () => {
    const publicado = path.join(RAIZ, 'dist', 'libro.html');
    expect(fs.existsSync(publicado) ? fs.statSync(publicado).mtimeMs : null).toBe(dist);
  });
  test('no hay imágenes remotas', () => {
    expect(html).not.toMatch(/<img[^>]+src=["']?https?:/);
  });
  test('incrusta las fuentes', () => {
    expect(html).toMatch(/@font-face\{[^}]*font-family:Fraunces[^}]*url\(data:font\/woff2/);
    expect(html).toMatch(/url\(data:font\/woff2[^)]*\)/);
  });
});
