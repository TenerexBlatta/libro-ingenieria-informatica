import { describe, test, expect } from 'vitest';
import { parseCapitulo, renderBloque } from './markdown.ts';

const MD = `---
clave: area
titulo: Área
entradilla: Qué se aprende aquí.
---

## Primera {#primera .publicada}

Un hecho.[^ATL:00002#a1][^ATL:00002#a2] Otro hecho.[^ATL:00002#a2]

<!-- transicion -->
Ahora pasamos a otra cosa.

:::analogia
Es como una receta.

**Dónde falla:** una receta no cambia.
:::

:::para-pensar
¿Qué pasaría si...?
:::

:::interpretacion
Parece que...
:::

## Segunda {#segunda}

Texto sin publicar.
`;

describe('parseCapitulo', () => {
  test('lee el frontmatter', () => {
    const c = parseCapitulo('area', MD);
    expect([c.clave, c.titulo, c.entradilla]).toEqual(['area', 'Área', 'Qué se aprende aquí.']);
  });
  test('separa secciones con id y estado', () => {
    const c = parseCapitulo('area', MD);
    expect(c.secciones.map((s) => s.id)).toEqual(['primera', 'segunda']);
    expect(c.secciones.map((s) => s.estado)).toEqual(['publicada', 'en-preparacion']);
    expect(c.secciones[0].titulo).toBe('Primera');
  });
  test('agrupa notas contiguas', () => {
    const b = parseCapitulo('area', MD).secciones[0].bloques[0];
    expect(b.notas).toEqual([['ATL:00002#a1', 'ATL:00002#a2'], ['ATL:00002#a2']]);
  });
  test('reconoce bloques didácticos y transiciones', () => {
    const s = parseCapitulo('area', MD).secciones[0];
    expect(s.bloques.map((b) => b.tipo)).toEqual(['parrafo', 'transicion', 'analogia', 'para-pensar', 'interpretacion']);
    expect(s.bloques[2].md).toContain('**Dónde falla:**');
    expect(s.bloques[0].clave).toMatch(/^area#primera#[0-9a-f]{8}$/);
  });
});

describe('parseCapitulo: casos límite', () => {
  const cab = '---\nclave: area\ntitulo: A\nentradilla: E\n---\n\n';
  test('la clave de un bloque depende de su contenido, no de su posición', () => {
    const antes = parseCapitulo('area', MD).secciones[0].bloques;
    const despues = parseCapitulo('area', MD.replace('## Primera {#primera .publicada}\n', '## Primera {#primera .publicada}\n\nUn párrafo nuevo.[^ATL:00002#a1]\n')).secciones[0].bloques;
    expect(despues.slice(1).map((b) => b.clave)).toEqual(antes.map((b) => b.clave));
  });
  test('dos bloques idénticos de una sección tienen claves distintas', () => {
    const s = parseCapitulo('area', cab + '## S {#s}\n\n:::para-pensar\n¿Por qué?\n:::\n\n:::para-pensar\n¿Por qué?\n:::\n').secciones[0];
    expect(new Set(s.bloques.map((b) => b.clave)).size).toBe(2);
  });
  test('un marcador de transición suelto no pasa a la sección siguiente', () => {
    const c = parseCapitulo('area', cab + '## A {#a}\n\nAlgo.\n\n<!-- transicion -->\n\n## B {#b}\n\nUn párrafo.\n');
    expect(c.secciones[1].bloques[0].tipo).toBe('parrafo');
  });
  test('guarda el texto anterior a la primera sección', () => {
    expect(parseCapitulo('area', cab + 'Texto suelto.\n\n## A {#a}\n').preambulo).toBe('Texto suelto.');
    expect(parseCapitulo('area', cab + '## A {#a}\n').preambulo).toBe('');
  });
});

describe('parseCapitulo: ID ATL de la sección', () => {
  test('lee .atl-xxxxx del encabezado, junto a .publicada o sola', () => {
    const md = '---\nclave: area\ntitulo: A\nentradilla: E\n---\n\n## T {#t .atl-00003}\n\n## P {#p .publicada .atl-00002}\n\n## N {#n}\n';
    const [t, p, n] = parseCapitulo('area', md).secciones;
    expect([t.atl, t.estado]).toEqual(['ATL:00003', 'en-preparacion']);
    expect([p.atl, p.estado]).toEqual(['ATL:00002', 'publicada']);
    expect(n.atl).toBeNull();
  });
});

describe('renderBloque', () => {
  test('renderBloque numera desde numeroInicial', () => {
    const b = parseCapitulo('area', MD).secciones[0].bloques[0];
    const r = renderBloque(b, 3);
    expect(r.html).toContain('id="ref-area-primera-3"');
    expect(r.html).toContain('href="#nota-area-primera-3"');
    expect(r.html).toContain('id="ref-area-primera-4"');
    expect(r.html).not.toContain('ATL:');
    expect(r.usadas).toBe(2);
  });
  test('una prosa que contiene «E0001E000» no crea llamadas de nota', () => {
    const { html, usadas } = renderBloque({ clave: 'area#s#x', tipo: 'parrafo', md: 'Código E0001E000 de ejemplo.', notas: [] }, 1);
    expect(html).not.toContain('<sup');
    expect(html).toContain('E0001E000');
    expect(usadas).toBe(0);
  });
  test('renderiza markdown inline', () => {
    const b = parseCapitulo('area', MD).secciones[0].bloques[2];
    expect(renderBloque(b, 1).html).toContain('<strong>Dónde falla:</strong>');
  });
});

describe('renderBloque: fórmulas matemáticas (MathJax 3 SVG)', () => {
  const b = (md: string) => ({ clave: 'mate#s#x', tipo: 'parrafo' as const, md, notas: [] });

  test('renderiza fórmulas inline con $...$ y \\(...\\) en SVG accesible sin errores', () => {
    const r1 = renderBloque(b('Sea $p \\land q$ una conjunción y \\(\\forall x\\, P(x)\\) un predicado.[^ATL:00666#a1]'), 1);
    expect(r1.html).toContain('class="math-mjx math-inline"');
    expect(r1.html).toContain('<svg');
    expect(r1.html).toContain('role="math"');
    expect(r1.html).not.toContain('data-mjx-error');
    expect(r1.html).toContain('id="ref-mate-s-1"');
    expect(r1.usadas).toBe(1);
  });

  test('renderiza fórmulas en bloque con $$...$$ y \\[...\\] en modo display con botón TeX', () => {
    const r1 = renderBloque(b('$$\n\\sum_{k=1}^{n} x_k p_k = \\mu\n$$[^ATL:00690#a1]'), 2);
    expect(r1.html).toContain('class="formula-bloque"');
    expect(r1.html).toContain('class="math-mjx math-display"');
    expect(r1.html).toContain('class="formula-copiar"');
    expect(r1.html).toContain('<svg');
    expect(r1.html).toContain('id="ref-mate-s-2"');
    expect(r1.html).not.toContain('data-mjx-error');
    expect(r1.usadas).toBe(1);

    const r2 = renderBloque(b('\\[ |A \\cup B| = |A| + |B| - |A \\cap B| \\]'), 1);
    expect(r2.html).toContain('class="formula-bloque"');
    expect(r2.html).toContain('class="math-mjx math-display"');
    expect(r2.html).not.toContain('data-mjx-error');
  });

  test('auto-detecta y renderiza expresiones matemáticas y lógicas en Unicode', () => {
    const r = renderBloque(b('La norma cumple ‖v‖ = √⟨v, v⟩ para todo v ∈ ℝⁿ y p ∧ q ⇒ r.[^ATL:00749#a2]'), 1);
    expect(r.html).toContain('class="math-mjx math-inline"');
    expect(r.html).toContain('<svg');
    expect(r.html).not.toContain('data-mjx-error');
    expect(r.html).toContain('La norma cumple');
    expect(r.html).toContain('para todo');
    expect(r.usadas).toBe(1);
  });

  test('no interpreta precios con $ ni código inline como fórmulas', () => {
    const r = renderBloque(b('Cuesta \\$100 o $ 5 y el código `$HOME` queda literal.'), 1);
    expect(r.html).not.toContain('class="math-mjx');
    expect(r.html).toContain('$100');
    expect(r.html).toContain('<code>$HOME</code>');
  });

  test('parseCapitulo mantiene intacto un bloque $$ multilínea y reconoce :::figura', () => {
    const md = '---\nclave: m\ntitulo: M\nentradilla: E\n---\n\n## S {#s}\n\n$$\na = 1\n\nb = 2\n$$[^ATL:00666#a1]\n\n:::figura\nimagen: figuras/demo.svg\nalt: Demo\n:::\n';
    const bloques = parseCapitulo('m', md).secciones[0].bloques;
    expect(bloques).toHaveLength(2);
    expect(bloques[0].md).toContain('a = 1');
    expect(bloques[0].md).toContain('b = 2');
    expect(bloques[1].tipo).toBe('figura');
  });
});
