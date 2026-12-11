// Motor matemático en compilación: MathJax 3 (salida SVG nítida y autocontenida)
// con soporte para LaTeX explícito ($...$, $$...$$, \(...\), \[...\]) y
// detección automática de expresiones matemáticas y lógicas en Unicode.
import { mathjax } from 'mathjax-full/js/mathjax.js';
import { TeX } from 'mathjax-full/js/input/tex.js';
import { SVG } from 'mathjax-full/js/output/svg.js';
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js';
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js';
import { AllPackages } from 'mathjax-full/js/input/tex/AllPackages.js';
import type MarkdownIt from 'markdown-it';
import type { StateBlock, StateInline, Token } from 'markdown-it';

type InstanciaMarkdown = InstanceType<typeof MarkdownIt>;

const MARCA_NOTA_RE = /^(?:\uE000\d+\uE000)+/;

// Inicialización única del documento MathJax 3 (SVG sin caché externa para SPA/singlefile)
const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);

const texInput = new TeX({
  packages: AllPackages,
});
const svgOutput = new SVG({
  fontCache: 'none',
});
const mjxDoc = mathjax.document('', {
  InputJax: texInput,
  OutputJax: svgOutput,
});

// Caché de compilación: acelera el build evitando re-renderizar fórmulas repetidas
const cacheSvg = new Map<string, string>();

function escaparAttr(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Mapa de símbolos Unicode matemáticos y lógicos -> comandos LaTeX
const UNICODE_A_TEX: Record<string, string> = {
  '∀': '\\forall ',
  '∃': '\\exists ',
  '∄': '\\nexists ',
  '∧': '\\land ',
  '∨': '\\lor ',
  '¬': '\\neg ',
  '⇒': '\\Rightarrow ',
  '⇔': '\\Leftrightarrow ',
  '→': '\\to ',
  '←': '\\leftarrow ',
  '↦': '\\mapsto ',
  '↔': '\\leftrightarrow ',
  '≡': '\\equiv ',
  '≠': '\\neq ',
  '≤': '\\le ',
  '≥': '\\ge ',
  '≈': '\\approx ',
  '∼': '\\sim ',
  '≃': '\\simeq ',
  '≅': '\\cong ',
  '∝': '\\propto ',
  '∞': '\\infty ',
  '∑': '\\sum ',
  '∏': '\\prod ',
  '∫': '\\int ',
  '∂': '\\partial ',
  '∇': '\\nabla ',
  '∈': '\\in ',
  '∉': '\\notin ',
  '⊂': '\\subset ',
  '⊆': '\\subseteq ',
  '⊃': '\\supset ',
  '⊇': '\\supseteq ',
  '∪': '\\cup ',
  '∩': '\\cap ',
  '∅': '\\emptyset ',
  '⊥': '\\perp ',
  '⟂': '\\perp ',
  '⊤': '^{\\top}',
  '⟨': '\\langle ',
  '⟩': '\\rangle ',
  '‖': '\\|',
  '√': '\\sqrt',
  '±': '\\pm ',
  '∓': '\\mp ',
  '×': '\\times ',
  '·': '\\cdot ',
  '∘': '\\circ ',
  '⊗': '\\otimes ',
  '⊕': '\\oplus ',
  '−': '-',
  '–': '-',
  '…': '\\dots ',
  '⋯': '\\cdots ',
  '≽': '\\succeq ',
  '≼': '\\preceq ',
  '≫': '\\gg ',
  '≪': '\\ll ',
  '⌈': '\\lceil ',
  '⌉': '\\rceil ',
  '⌊': '\\lfloor ',
  '⌋': '\\rfloor ',
  'ℝ': '\\mathbb{R}',
  'ℂ': '\\mathbb{C}',
  'ℕ': '\\mathbb{N}',
  'ℤ': '\\mathbb{Z}',
  'ℚ': '\\mathbb{Q}',
  '𝔽': '\\mathbb{F}',
  '𝐅': '\\mathbf{F}',
  '𝔼': '\\mathbb{E}',
  '𝕍': '\\mathbb{V}',
  '𝒫': '\\mathcal{P}',
  'ℒ': '\\mathcal{L}',
  'ℳ': '\\mathcal{M}',
  'α': '\\alpha ',
  'β': '\\beta ',
  'γ': '\\gamma ',
  'δ': '\\delta ',
  'ε': '\\varepsilon ',
  'ϵ': '\\epsilon ',
  'ζ': '\\zeta ',
  'η': '\\eta ',
  'θ': '\\theta ',
  'κ': '\\kappa ',
  'λ': '\\lambda ',
  'μ': '\\mu ',
  'ν': '\\nu ',
  'ξ': '\\xi ',
  'π': '\\pi ',
  'ρ': '\\rho ',
  'σ': '\\sigma ',
  'τ': '\\tau ',
  'φ': '\\varphi ',
  'ϕ': '\\phi ',
  'χ': '\\chi ',
  'ψ': '\\psi ',
  'ω': '\\omega ',
  'Γ': '\\Gamma ',
  'Δ': '\\Delta ',
  'Θ': '\\Theta ',
  'Λ': '\\Lambda ',
  'Π': '\\Pi ',
  'Σ': '\\Sigma ',
  'Φ': '\\Phi ',
  'Ψ': '\\Psi ',
  'Ω': '\\Omega ',
  '†': '^{\\dagger}',
  '′': "'",
};

const SUPER_MAP: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁺': '+', '⁻': '-', '⁼': '=', '⁽': '(', '⁾': ')',
  'ⁿ': 'n', 'ⁱ': 'i', 'ˣ': 'x', 'ᵐ': 'm', 'ᵏ': 'k',
  'ᵗ': 't', 'ᵀ': '\\top',
};

const SUB_MAP: Record<string, string> = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
  '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
  '₊': '+', '₋': '-', '₌': '=', '₍': '(', '₎': ')',
  'ₐ': 'a', 'ₑ': 'e', 'ᵢ': 'i', 'ⱼ': 'j', 'ₖ': 'k',
  'ₘ': 'm', 'ₙ': 'n', 'ₒ': 'o', 'ₚ': 'p', 'ᵣ': 'r',
  'ₛ': 's', 'ₜ': 't', 'ᵤ': 'u', 'ᵥ': 'v', 'ₓ': 'x',
};

const SUPER_RE = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱˣᵐᵏᵗᵀ]+/g;
const SUB_RE = /[₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑᵢⱼₖₘₙₒₚᵣₛₜᵤᵥₓ]+/g;

/** Convierte una expresión matemática/lógica escrita en Unicode a LaTeX válido. */
export function unicodeATeX(expr: string): string {
  let s = expr;
  // Acentos combinantes comunes sobre letras (x̄, x̃, x̂, ẋ, f⃗)
  s = s.replace(/([A-Za-z])\u0304/g, '\\bar{$1}');
  s = s.replace(/([A-Za-z])\u0303/g, '\\tilde{$1}');
  s = s.replace(/([A-Za-z])\u0302/g, '\\hat{$1}');
  s = s.replace(/([A-Za-z])\u0307/g, '\\dot{$1}');
  s = s.replace(/([A-Za-z])\u20D7/g, '\\vec{$1}');
  s = s.replace(/x̄/g, '\\bar{x}').replace(/ȳ/g, '\\bar{y}');

  // Agrupar superíndices y subíndices Unicode consecutivos
  s = s.replace(SUPER_RE, (m) => `^{${[...m].map((c) => SUPER_MAP[c] ?? c).join('')}}`);
  s = s.replace(SUB_RE, (m) => `_{${[...m].map((c) => SUB_MAP[c] ?? c).join('')}}`);

  // Raíz cuadrada Unicode: √(expr) -> \sqrt{expr}, √x -> \sqrt{x}
  s = s.replace(/√\(([^()]+)\)/g, '\\sqrt{$1}');
  s = s.replace(/√([A-Za-z0-9α-ωΑ-Ωκ]+)/g, '\\sqrt{$1}');
  s = s.replace(/√(⟨[^⟩]+⟩)/g, '\\sqrt{$1}');

  // Reemplazar símbolos Unicode por comandos TeX
  let out = '';
  for (const ch of s) {
    out += UNICODE_A_TEX[ch] ?? ch;
  }

  // Operadores de texto matemático estándar
  out = out.replace(/\b(argmin|argmax)\b/g, '\\operatorname{$1}');
  out = out.replace(/\b(lim|min|max|inf|sup|det|dim|log|ln|exp|sin|cos|tan|cov|var|span|range|null|rank|vol|sgn)\b/g, '\\operatorname{$1}');
  // Evitar subíndices o superíndices dobles sin llaves (p. ej. p_{1}^m_{1} -> p_{1}^{m_{1}}, x_k_{1} -> x_{k_{1}})
  out = out.replace(/\^([A-Za-z0-9])_\{([^}]+)\}/g, '^{$1_{$2}}');
  out = out.replace(/_([A-Za-z0-9])_\{([^}]+)\}/g, '_{$1_{$2}}');
  out = out.replace(/\^([A-Za-z0-9])\^\{([^}]+)\}/g, '^{$1^{$2}}');
  out = out.replace(/(\{[^{}]+\})_(\{[^{}]+\}|[A-Za-z0-9])/g, '{$1}_$2');
  out = out.replace(/(\{[^{}]+\})\^(\{[^{}]+\}|[A-Za-z0-9])/g, '{$1}^$2');
  // Corregir posibles dobles espacios
  return out.replace(/\s{2,}/g, ' ').trim();
}

export function renderFormula(tex: string, displayMode: boolean): string {
  const limpio = tex.trim();
  const clave = `${displayMode ? 'D' : 'I'}:${limpio}`;
  const enCache = cacheSvg.get(clave);
  if (enCache) return enCache;

  const nodo = mjxDoc.convert(limpio, { display: displayMode });
  const svg = adaptor.innerHTML(nodo);
  const attr = escaparAttr(limpio);
  const html = displayMode
    ? `<span class="math-mjx math-display" role="math" aria-label="${attr}" data-tex="${attr}">${svg}</span>`
    : `<span class="math-mjx math-inline" role="math" aria-label="${attr}" data-tex="${attr}">${svg}</span>`;
  cacheSvg.set(clave, html);
  return html;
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

// Símbolos inequívocamente matemáticos o lógicos (para auto-detección en prosa Unicode)
const SIMBOLO_MATH_RE = /[∀∃∄∧∨¬⇒⇔→←↦↔≡≠≤≥≈∼≃≅∝∞∑∏∫∂∇∈∉⊂⊆⊃⊇∪∩∅⊥⟂⊤⟨⟩‖√±∓×∘⊗⊕≽≼≫≪⌈⌉⌊⌋ℝℂℕℤℚ𝔽𝐅𝔼𝕍𝒫ℒℳ†⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿⁱˣᵐᵏᵗᵀ₀₁₂₃₄₅₆₇₈₉ₙᵢⱼₖαβγδεϵζηθκλμνξπρστφϕχψωΓΔΘΛΠΣΦΨΩ]/;

// Palabras de prosa en español que nunca deben ser absorbidas dentro de una fórmula auto-detectada
const PROSA_ES_RE = /^(?:el|la|los|las|un|una|unos|unas|de|del|al|en|con|sin|por|para|sobre|entre|hasta|desde|hacia|como|cuando|donde|que|si|no|ni|o|y|e|es|son|sea|sean|tiene|tienen|dado|dada|dados|dadas|todo|toda|todos|todas|cada|tal|tales|cuyo|cuya|cuyos|cuyas|pero|sino|porque|pues|aunque|mientras|además|también|solo|sólo|más|menos|muy|ya|así|esto|esta|este|estos|estas|ese|esa|esos|esas|igual|mayor|menor|cero|uno|dos|tres|cuatro|cinco|vector|vectores|matriz|matrices|función|funciones|espacio|espacios|conjunto|conjuntos|punto|puntos|valor|valores|número|números|paso|pasos|tasa|norma|límite|derivada|integral|media|varianza|probabilidad|evento|eventos|hipótesis|modelo|modelos|regla|teorema|lema|corolario|grado|orden|rango|base|bases|dimensión|forma|sistema|sistemas|operador|operadores|subespacio|subespacios|autovalor|autovalores|gradiente|gradientes|subgradiente|subgradientes|óptimo|óptima|mínimo|máximo|convexo|convexa|suave|fuerte|lineal|lineales|real|reales|complejo|complejos|positivo|positiva|negativo|negativa|finito|finita|infinito|infinita|continuo|continua|discreto|discreta|aleatorio|aleatoria|independiente|independientes|estándar|aproximado|aproximada|exacto|exacta)$/i;

// Tokens permitidos dentro de una expresión matemática Unicode auto-detectada
const TOKEN_MATH_RE = /^(?:(?:argmin|argmax|lim|min|max|inf|sup|det|dim|log|ln|exp|sin|cos|tan|cov|var|span|range|null|rank|vol|sgn|Bern|Bin|Beta|Mult|Dir|OR|FWER|FDR|CV|MSE|VIH|HIV|T\+|T2\+)|[A-Za-z0-9_^{}()[\]|,.:;+\-*/=!<>'"\\~`]*[∀∃∄∧∨¬⇒⇔→←↦↔≡≠≤≥≈∼≃≅∝∞∑∏∫∂∇∈∉⊂⊆⊃⊇∪∩∅⊥⟂⊤⟨⟩‖√±∓×·∘⊗⊕−–…⋯≽≼≫≪⌈⌉⌊⌋ℝℂℕℤℚ𝔽𝐅𝔼𝕍𝒫ℒℳ†′⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱˣᵐᵏᵗᵀ₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑᵢⱼₖₘₙₒₚᵣₛₜᵤᵥₓαβγδεϵζηθκλμνξπρστφϕχψωΓΔΘΛΠΣΦΨΩ_^{}()[\]|+\-*/=<>][A-Za-z0-9_^{}()[\]|,.:;+\-*/=!<>'"\\~`∀∃∄∧∨¬⇒⇔→←↦↔≡≠≤≥≈∼≃≅∝∞∑∏∫∂∇∈∉⊂⊆⊃⊇∪∩∅⊥⟂⊤⟨⟩‖√±∓×·∘⊗⊕−–…⋯≽≼≫≪⌈⌉⌊⌋ℝℂℕℤℚ𝔽𝐅𝔼𝕍𝒫ℒℳ†′⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱˣᵐᵏᵗᵀ₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑᵢⱼₖₘₙₒₚᵣₛₜᵤᵥₓαβγδεϵζηθκλμνξπρστφϕχψωΓΔΘΛΠΣΦΨΩ]*|[A-Za-z](?:[0-9]|'[A-Za-z0-9]*)?|[0-9]+(?:[.,][0-9]+)?)$/;

const DELIM_APERTURA = new Set(['(', '[', '{', '⟨', '⌈', '⌊']);
const DELIM_CIERRE: Record<string, string> = { '(': ')', '[': ']', '{': '}', '⟨': '⟩', '⌈': '⌉', '⌊': '⌋' };

function balanceOk(s: string): boolean {
  const pila: string[] = [];
  for (const ch of s) {
    if (DELIM_APERTURA.has(ch)) pila.push(DELIM_CIERRE[ch]);
    else if (ch === ')' || ch === ']' || ch === '}' || ch === '⟩' || ch === '⌉' || ch === '⌋') {
      if (pila.pop() !== ch) return false;
    }
  }
  return pila.length === 0;
}

/** Escanea un segmento de texto plano y lo divide en trozos de texto y fórmulas Unicode detectadas. */
function dividirTextoUnicodeMath(src: string): { tipo: 'text' | 'math'; valor: string }[] {
  if (!SIMBOLO_MATH_RE.test(src)) return [{ tipo: 'text', valor: src }];
  const partes: { tipo: 'text' | 'math'; valor: string }[] = [];
  const max = src.length;
  let cursor = 0;
  let i = 0;

  while (i < max) {
    // Solo intentar iniciar en límite de palabra o símbolo
    const prev = i > 0 ? src[i - 1] : '';
    const ch0 = src[i];
    if (
      (prev && /[A-Za-zÁÉÍÓÚáéíóúÑñ0-9]/.test(prev)) ||
      ch0 === ' ' || ch0 === '\n' || ch0 === '\r' || ch0 === '$' || ch0 === '\\' || ch0 === '`' || ch0 === '*' || ch0 === '<' || ch0 === '\uE000'
    ) {
      i++;
      continue;
    }

    let pos = i;
    let bestEnd = -1;
    let tieneSimboloMath = false;
    let tieneOperadorRelacional = false;
    let tokens = 0;

    while (pos < max && tokens < 24) {
      let tokStart = pos;
      if (tokens > 0) {
        if (src[pos] !== ' ') break;
        tokStart = pos + 1;
        if (tokStart >= max) break;
      }

      let tokEnd = tokStart;
      while (tokEnd < max && src[tokEnd] !== ' ' && src[tokEnd] !== '\n' && src[tokEnd] !== '\r' && src[tokEnd] !== '\uE000' && src[tokEnd] !== '`') {
        tokEnd++;
      }
      if (tokEnd === tokStart) break;

      let trimmedEnd = tokEnd;
      let cortoPorPuntuacion = false;
      while (trimmedEnd > tokStart && /[.,;:?!]$/.test(src.slice(tokStart, trimmedEnd))) {
        const candidate = src.slice(tokStart, trimmedEnd);
        if (/\.\.\.$/.test(candidate)) break;
        trimmedEnd--;
        cortoPorPuntuacion = true;
      }
      const rawTok = src.slice(tokStart, trimmedEnd);
      if (!rawTok) break;
      if (PROSA_ES_RE.test(rawTok)) break;
      if (/[áéíóúñÁÉÍÓÚÑ¿¡«»]/.test(rawTok)) break;
      if (!TOKEN_MATH_RE.test(rawTok)) break;

      if (SIMBOLO_MATH_RE.test(rawTok)) tieneSimboloMath = true;
      if (/[=<>≤≥≠≡≈∈∉⊂⊆→⇒⇔↦∧∨¬∑∏∫∂∇⟨⟩‖√]/.test(rawTok)) tieneOperadorRelacional = true;

      tokens++;
      const candidato = src.slice(i, trimmedEnd);
      if (tieneSimboloMath && balanceOk(candidato)) {
        const esExpresionValida =
          tieneOperadorRelacional ||
          candidato.length >= 2 ||
          /[ℝℂℕℤℚ𝔽𝔼𝕍∀∃∞∅]/.test(candidato);
        if (esExpresionValida) bestEnd = trimmedEnd;
      }

      pos = trimmedEnd;
      if (cortoPorPuntuacion) break;
    }

    if (bestEnd > i) {
      const expr = src.slice(i, bestEnd);
      if (!/^[−–\-+·]+$/.test(expr) && SIMBOLO_MATH_RE.test(expr)) {
        if (i > cursor) partes.push({ tipo: 'text', valor: src.slice(cursor, i) });
        partes.push({ tipo: 'math', valor: unicodeATeX(expr) });
        cursor = bestEnd;
        i = bestEnd;
        continue;
      }
    }
    i++;
  }

  if (cursor < max) partes.push({ tipo: 'text', valor: src.slice(cursor) });
  return partes;
}

function reglaCoreUnicodeMath(state: { tokens: Token[]; Token: new (type: string, tag: string, nesting: Token['nesting']) => Token }): void {
  for (const bloque of state.tokens) {
    if (bloque.type !== 'inline' || !bloque.children?.length) continue;
    const nuevos: Token[] = [];
    for (const hijo of bloque.children) {
      if (hijo.type !== 'text' || !SIMBOLO_MATH_RE.test(hijo.content)) {
        nuevos.push(hijo);
        continue;
      }
      const partes = dividirTextoUnicodeMath(hijo.content);
      if (partes.length === 1 && partes[0].tipo === 'text') {
        nuevos.push(hijo);
        continue;
      }
      for (const p of partes) {
        if (p.tipo === 'text') {
          const t = new state.Token('text', '', 0);
          t.content = p.valor;
          nuevos.push(t);
        } else {
          const t = new state.Token('math_inline', 'math', 0);
          t.markup = 'unicode';
          t.content = p.valor;
          nuevos.push(t);
        }
      }
    }
    bloque.children = nuevos;
  }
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
  md.core.ruler.after('inline', 'math_unicode', reglaCoreUnicodeMath as any);
  md.block.ruler.after('blockquote', 'math_block', reglaBloqueMath, {
    alt: ['paragraph', 'reference', 'blockquote', 'list'],
  });

  md.renderer.rules.math_inline = (tokens: Token[], idx: number) => renderFormula(tokens[idx].content, false);
  md.renderer.rules.math_inline_display = (tokens: Token[], idx: number) =>
    `<span class="formula-bloque">${renderFormula(tokens[idx].content, true)}</span>`;
  md.renderer.rules.math_block = (tokens: Token[], idx: number) => {
    const tex = escaparAttr(tokens[idx].content.trim());
    const nota = tokens[idx].info ? `<span class="formula-nota">${tokens[idx].info}</span>` : '';
    return `<div class="formula-bloque" data-tex="${tex}">${renderFormula(tokens[idx].content, true)}${nota}<button type="button" class="formula-copiar" data-copiar-tex="${tex}" title="Copiar LaTeX" aria-label="Copiar fórmula en LaTeX">TeX</button></div>\n`;
  };
}
