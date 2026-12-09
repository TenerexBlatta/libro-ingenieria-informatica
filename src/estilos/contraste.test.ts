// Contraste de texto (WCAG 2.x, AA: 4,5:1 para texto normal) sobre los fondos del libro.
import { describe, test, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const raiz = path.resolve(import.meta.dirname, '..', '..');
const css = fs.readFileSync(path.join(raiz, 'src', 'estilos', 'tokens.css'), 'utf8');
const token = (n: string) => {
  const m = new RegExp(`--${n}:\\s*(#[0-9a-fA-F]{6})`).exec(css);
  if (!m) throw new Error(`falta el token --${n}`);
  return m[1];
};
const luminancia = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contraste = (a: string, b: string) => {
  const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const FONDOS = ['papel', 'papel-hondo', 'papel-claro'];
const TEXTOS = ['tinta', 'tinta-2', 'tinta-3', 'tinta-4', 'oxblood', 'brass-texto', 'olive-texto'];

describe('contraste de los tokens de texto', () => {
  for (const t of TEXTOS) for (const f of FONDOS)
    test(`--${t} sobre --${f} llega a 4,5:1`, () => {
      expect(contraste(token(t), token(f))).toBeGreaterThanOrEqual(4.5);
    });
});

describe('los colores decorativos no se usan para texto', () => {
  test('ningún componente pinta texto con --brass o --olive (usa --brass-texto u --olive-texto)', () => {
    const dir = path.join(raiz, 'src', 'componentes');
    const malos: string[] = [];
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.svelte'))) {
      fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((l, i) => {
        if (/::marker/.test(l)) return;
        if (/(^|[\s;{])(color|fill):\s*var\(--(brass|olive)\)/.test(l)) malos.push(`${f}:${i + 1}`);
      });
    }
    expect(malos).toEqual([]);
  });
});
