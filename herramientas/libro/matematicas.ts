// Soporte nativo de fórmulas LaTeX en markdown-it mediante KaTeX (HTML + MathML accesible, en compilación).
import katex from 'katex';
import type MarkdownIt from 'markdown-it';
import type { StateBlock, StateInline, Token } from 'markdown-it';

type InstanciaMarkdown = InstanceType<typeof MarkdownIt>;

const MARCA_NOTA_RE = /^(?:\uE000\d+\uE000)+/;

export function renderFormula(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex.trim(), {
    displayMode,
    output: 'htmlAndMathml',
    throwOnError: false,
    errorColor: '#8e3b2f',
    strict: 'ignore',
    trust: false,
  });
}

function esEspacio(code: number): boolean {
  return code === 0x20 || code === 0x09 || code === 0x0a || code === 0x0d;
}

function esDigito(code: number): boolean {
  return code >= 0x30 && code <= 0x39;
}

function estaEscapado(src: string, pos: number): boolean {
  let barras = 0;
  for (let i = pos - 1; i >= 0 && src.charCodeAt(i) === 0x5c; i--) barras++;
  return barras % 2 === 1;
}

function reglaInlineDolar(state: StateInline, silent: boolean): boolean {
  const src = state.src;
  const start = state.pos;
  const max = state.posMax;
  if (src.charCodeAt(start) !== 0x24) return false; // '$'

  // $$...$$ inline (modo display embebido en línea)
  if (start + 1 < max && src.charCodeAt(start + 1) === 0x24) {
    let end = start + 2;
    while (end + 1 < max) {
      if (src.charCodeAt(end) === 0x24 && src.charCodeAt(end + 1) === 0x24 && !estaEscapado(src, end)) {
        const contenido = src.slice(start + 2, end);
        if (!contenido.trim() || contenido.includes('\uE000')) return false;
        if (!silent) {
          const token = state.push('math_inline_display', 'math', 0);
          token.markup = '$$';
          token.content = contenido;
        }
        state.pos = end + 2;
        return true;
      }
      end++;
    }
    return false;
  }

  // $...$ inline (reglas estilo Pandoc: no espacio tras apertura, no espacio antes de cierre, no dígito tras cierre)
  if (start + 1 >= max || esEspacio(src.charCodeAt(start + 1))) return false;
  let end = start + 1;
  while (end < max) {
    const ch = src.charCodeAt(end);
    if (ch === 0x24 && !estaEscapado(src, end)) {
      if (end === start + 1) return false;
      if (esEspacio(src.charCodeAt(end - 1))) return false;
      if (end + 1 < max && esDigito(src.charCodeAt(end + 1))) return false;
      const contenido = src.slice(start + 1, end);
      if (contenido.includes('\uE000')) return false;
      if (!silent) {
        const token = state.push('math_inline', 'math', 0);
        token.markup = '$';
        token.content = contenido;
      }
      state.pos = end + 1;
      return true;
    }
    end++;
  }
  return false;
}

function reglaInlineParentesis(state: StateInline, silent: boolean): boolean {
  const src = state.src;
  const start = state.pos;
  const max = state.posMax;
  if (start + 3 >= max || src.charCodeAt(start) !== 0x5c || src.charCodeAt(start + 1) !== 0x28) return false; // '\('
  let end = start + 2;
  while (end + 1 < max) {
    if (src.charCodeAt(end) === 0x5c && src.charCodeAt(end + 1) === 0x29 && !estaEscapado(src, end)) {
      const contenido = src.slice(start + 2, end);
      if (!contenido.trim() || contenido.includes('\uE000')) return false;
      if (!silent) {
        const token = state.push('math_inline', 'math', 0);
        token.markup = '\\(';
        token.content = contenido;
      }
      state.pos = end + 2;
      return true;
    }
    end++;
  }
  return false;
}

function extraerNotaFinal(resto: string): { ok: boolean; marca: string } {
  const limpio = resto.trim();
  if (!limpio) return { ok: true, marca: '' };
  const m = MARCA_NOTA_RE.exec(limpio);
  if (m && m[0] === limpio) return { ok: true, marca: limpio };
  return { ok: false, marca: '' };
}

function reglaBloqueMath(state: StateBlock, startLine: number, endLine: number, silent: boolean): boolean {
  const pos = state.bMarks[startLine] + state.tShift[startLine];
  const max = state.eMarks[startLine];
  if (pos + 2 > max) return false;

  const inicio = state.src.slice(pos, pos + 2);
  let cierre: string;
  if (inicio === '$$') cierre = '$$';
  else if (inicio === '\\[') cierre = '\\]';
  else return false;

  const primera = state.src.slice(pos + 2, max);
  const idxCierre = primera.indexOf(cierre);

  // Caso de una sola línea: $$ ... $$ (opcionalmente seguido de marca de nota \uE000N\uE000)
  if (idxCierre >= 0) {
    const { ok, marca } = extraerNotaFinal(primera.slice(idxCierre + 2));
    if (!ok) return false;
    const contenido = primera.slice(0, idxCierre).trim();
    if (!contenido || contenido.includes('\uE000')) return false;
    if (silent) return true;
    const token = state.push('math_block', 'math', 0);
    token.block = true;
    token.content = contenido;
    token.info = marca;
    token.map = [startLine, startLine + 1];
    token.markup = inicio;
    state.line = startLine + 1;
    return true;
  }

  // Caso multilínea: busca línea de cierre
  let nextLine = startLine + 1;
  let contenidoFinal = '';
  let marcaFinal = '';
  let encontrado = false;

  while (nextLine < endLine) {
    const lPos = state.bMarks[nextLine] + state.tShift[nextLine];
    const lMax = state.eMarks[nextLine];
    const linea = state.src.slice(lPos, lMax);
    const idx = linea.indexOf(cierre);
    if (idx >= 0) {
      const { ok, marca } = extraerNotaFinal(linea.slice(idx + 2));
      if (ok) {
        contenidoFinal = linea.slice(0, idx);
        marcaFinal = marca;
        encontrado = true;
        break;
      }
    }
    nextLine++;
  }
  if (!encontrado) return false;

  const lineasMedio = state.getLines(startLine + 1, nextLine, state.blkIndent, true);
  const contenido = [primera.trim(), lineasMedio.trimEnd(), contenidoFinal.trim()].filter(Boolean).join('\n');
  if (!contenido || contenido.includes('\uE000')) return false;
  if (silent) return true;

  const token = state.push('math_block', 'math', 0);
  token.block = true;
  token.content = contenido;
  token.info = marcaFinal;
  token.map = [startLine, nextLine + 1];
  token.markup = inicio;
  state.line = nextLine + 1;
  return true;
}

export function pluginMatematicas(md: InstanciaMarkdown): void {
  md.inline.ruler.before('escape', 'math_inline_dolar', reglaInlineDolar);
  md.inline.ruler.before('escape', 'math_inline_parentesis', reglaInlineParentesis);
  md.block.ruler.after('blockquote', 'math_block', reglaBloqueMath, {
    alt: ['paragraph', 'reference', 'blockquote', 'list'],
  });

  md.renderer.rules.math_inline = (tokens: Token[], idx: number) => renderFormula(tokens[idx].content, false);
  md.renderer.rules.math_inline_display = (tokens: Token[], idx: number) =>
    `<span class="formula-bloque">${renderFormula(tokens[idx].content, true)}</span>`;
  md.renderer.rules.math_block = (tokens: Token[], idx: number) => {
    const nota = tokens[idx].info ? `<span class="formula-nota">${tokens[idx].info}</span>` : '';
    return `<div class="formula-bloque">${renderFormula(tokens[idx].content, true)}${nota}</div>\n`;
  };
}
