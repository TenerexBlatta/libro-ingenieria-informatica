import { describe, test, expect } from 'vitest';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cargar } from './cargar.ts';
import { validar } from './validar.ts';

const FIX = path.join(path.dirname(fileURLToPath(import.meta.url)), '__fixtures__', 'kb-min');
const ficha = (kb: ReturnType<typeof cargar>) => kb.contenido.get('ATL:00002')!;

describe('validar (kb)', () => {
  test('el kb mínimo valida sin errores', () => {
    expect(validar(cargar(FIX)).errores).toEqual([]);
  });
  test('verificado con una sola fuente A/B es error', () => {
    const kb = cargar(FIX);
    ficha(kb).afirmaciones[1].fuentes = [{ ref: 'SRC:manual-a', loc: 'cap. 2' }];
    expect(validar(kb).errores.join('\n')).toContain('dos fuentes distintas de nivel A o B');
  });
  test('afirmación sin localizador es error', () => {
    const kb = cargar(FIX);
    ficha(kb).afirmaciones[0].fuentes = [{ ref: 'SRC:manual-a', loc: '' }];
    expect(validar(kb).errores.join('\n')).toContain('sin localizador');
  });
  test('ID mayor o igual que registro.siguiente es error', () => {
    const kb = cargar(FIX);
    kb.registro.siguiente = 3;
    expect(validar(kb).errores.join('\n')).toContain('mayor o igual que registro.siguiente');
  });
});
