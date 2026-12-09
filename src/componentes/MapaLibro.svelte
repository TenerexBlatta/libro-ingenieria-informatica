<script lang="ts">
  import { linkHorizontal } from 'd3-shape';
  import { datos, capitulo } from '../lib/libro.ts';
  import { sonido } from '../lib/sonido.ts';
  import type { CapituloD } from '../lib/datos.ts';

  // Geometría: una columna por parte; la Parte V, con 13 capítulos, ocupa dos.
  const COL = 136, GAP = 30, NODO_H = 46, FILA = 56, PAD = 14, CABEZA = 62, POR_COLUMNA = 7;

  interface Nodo { c: CapituloD; x: number; y: number; col: number; lineas: string[] }
  interface Cabeza { x: number; ancho: number; numero: string; lineas: string[] }

  function partir(t: string, max = 19): string[] {
    const palabras = t.split(' '); const out: string[] = []; let l = '';
    for (const p of palabras) { if ((l + ' ' + p).trim().length > max && l) { out.push(l); l = p; } else l = (l + ' ' + p).trim(); }
    if (l) out.push(l);
    return out.length > 2 ? [out[0], out.slice(1).join(' ').slice(0, max - 1) + '…'] : out;
  }

  const nodos: Nodo[] = []; const cabezas: Cabeza[] = [];
  let col = 0;
  for (const p of datos.partes) {
    const n = Math.ceil(p.capitulos.length / POR_COLUMNA);
    cabezas.push({ x: PAD + col * (COL + GAP), ancho: n * COL + (n - 1) * GAP, numero: p.numero, lineas: n > 1 ? [p.titulo] : partir(p.titulo, 16) });
    p.capitulos.forEach((k, i) => {
      const c = capitulo(k)!; const cc = col + Math.floor(i / POR_COLUMNA);
      nodos.push({ c, col: cc, x: PAD + cc * (COL + GAP), y: CABEZA + (i % POR_COLUMNA) * FILA, lineas: partir(c.titulo) });
    });
    col += n;
  }
  const ANCHO = PAD * 2 + col * COL + (col - 1) * GAP;
  const ALTO = CABEZA + POR_COLUMNA * FILA + 4;
  const porClave = new Map(nodos.map((n) => [n.c.clave, n]));

  const enlace = linkHorizontal<{ source: [number, number]; target: [number, number] }, [number, number]>();
  const aristas = nodos.flatMap((t) => t.c.antes.map((k) => {
    const s = porClave.get(k)!;
    let d: string;
    if (s.col < t.col) d = enlace({ source: [s.x + COL, s.y + NODO_H / 2], target: [t.x, t.y + NODO_H / 2] })!;
    else {
      // Misma columna: un arco por la izquierda, más abierto cuanto más lejos.
      const dx = 10 + Math.abs(t.y - s.y) / FILA * 5, y1 = s.y + NODO_H / 2, y2 = t.y + NODO_H / 2;
      d = `M${s.x},${y1} C${s.x - dx},${y1} ${t.x - dx},${y2} ${t.x},${y2}`;
    }
    return { de: k, a: t.c.clave, d };
  }));

  let activo = $state<string | null>(null);
  const relacionado = (k: string) => !activo || k === activo || aristas.some((e) => (e.de === activo && e.a === k) || (e.a === activo && e.de === k));
  const clase = (c: CapituloD) => (c.estado === 'publicado' ? 'publicado' : c.esquemaPendiente ? 'pendiente' : 'prep');
  const estadoTexto = (c: CapituloD) => (c.estado === 'publicado' ? 'publicado' : c.esquemaPendiente ? 'esquema pendiente' : 'en preparación');
  function entrar(k: string) { if (activo !== k) sonido.tocar('roce'); activo = k; }
</script>

<div class="lienzo">
  <svg viewBox="0 0 {ANCHO} {ALTO}" role="group" aria-label="Mapa del libro: capítulos por partes y lo que conviene haber leído antes">
    <defs>
      <marker id="punta" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,0 L8,4 L0,8 z" fill="context-stroke" />
      </marker>
    </defs>

    {#each cabezas as h}
      <g class="cabeza-parte">
        <text x={h.x} y="20" class="romano">{h.numero}</text>
        <text x={h.x + 24} y="20" class="titulo-parte">{#each h.lineas as l, i}<tspan x={h.x + 24} dy={i ? 15 : 0}>{l}</tspan>{/each}</text>
        <line x1={h.x} x2={h.x + h.ancho} y1="44" y2="44" />
      </g>
    {/each}

    <g class="aristas">
      {#each aristas as e}
        <path d={e.d} class:entrante={activo === e.a} class:saliente={activo === e.de} class:apagada={activo && activo !== e.a && activo !== e.de} marker-end="url(#punta)" />
      {/each}
    </g>

    {#each nodos as n (n.c.clave)}
      <a href="#/{n.c.clave}" class="nodo {clase(n.c)}" class:atenuado={!relacionado(n.c.clave)} class:activo={activo === n.c.clave}
        aria-label="Capítulo {n.c.numero}, {n.c.titulo}: {estadoTexto(n.c)}"
        onmouseenter={() => entrar(n.c.clave)} onmouseleave={() => (activo = null)}
        onfocus={() => entrar(n.c.clave)} onblur={() => (activo = null)} onclick={() => sonido.tocar('toque')}>
        <rect x={n.x} y={n.y} width={COL} height={NODO_H} rx="4" />
        <text x={n.x + 9} y={n.y + (n.lineas.length > 1 ? 19 : 27)}>
          <tspan class="num">{n.c.numero}</tspan>
          {#each n.lineas as l, i}<tspan x={n.x + (i === 0 ? 29 : 29)} dy={i === 0 ? 0 : 14}>{l}</tspan>{/each}
        </text>
      </a>
    {/each}
  </svg>
</div>

<ul class="leyenda">
  <li><span class="m publicado"></span>Con prosa verificada</li>
  <li><span class="m prep"></span>En preparación, con esquema</li>
  <li><span class="m pendiente"></span>Esquema pendiente de investigar</li>
  <li><span class="m flecha"></span>Conviene haber leído antes</li>
</ul>

<style>
  .lienzo { overflow-x: auto; overscroll-behavior-x: contain; padding-bottom: 4px; }
  svg { display: block; width: 100%; min-width: 860px; height: auto; font-family: var(--f-ui); }
  .romano { font-family: var(--f-titulo); font-variation-settings: 'SOFT' 100; font-weight: 600; font-size: 15px; fill: var(--brass-texto); }
  .titulo-parte { font-size: 12.5px; font-weight: 700; fill: var(--tinta-2); }
  .cabeza-parte line { stroke: var(--regla-fuerte); stroke-width: 1; }

  .aristas path { fill: none; stroke: var(--regla-fuerte); stroke-width: 1.2; opacity: 0.85; transition: opacity 150ms, stroke 150ms; }
  .aristas path.entrante { stroke: var(--oxblood); stroke-width: 1.8; opacity: 1; }
  .aristas path.saliente { stroke: var(--brass); stroke-width: 1.8; opacity: 1; }
  .aristas path.apagada { opacity: 0.18; }

  .nodo { cursor: pointer; outline: none; transition: opacity 150ms; }
  .nodo rect { stroke-width: 1.2; transition: stroke 120ms, fill 120ms; }
  .nodo text { font-size: 11.5px; fill: var(--tinta); pointer-events: none; }
  .nodo .num { font-weight: 800; fill: var(--tinta-4); font-variant-numeric: tabular-nums; }
  .nodo.publicado rect { fill: var(--oxblood); stroke: var(--oxblood); }
  .nodo.publicado text, .nodo.publicado .num { fill: #fbf6ee; }
  .nodo.prep rect { fill: var(--papel-claro); stroke: var(--regla-fuerte); }
  .nodo.pendiente rect { fill: transparent; stroke: var(--tinta-4); stroke-dasharray: 3 3; }
  .nodo.pendiente text { fill: var(--tinta-3); }
  .nodo.atenuado { opacity: 0.32; }
  .nodo.activo rect, .nodo:hover rect { stroke: var(--tinta); stroke-width: 1.8; }
  .nodo:focus-visible rect { stroke: var(--oxblood); stroke-width: 2.5; }

  .leyenda { list-style: none; display: flex; flex-wrap: wrap; gap: 6px 20px; padding: 0; margin: 12px 0 0; font-family: var(--f-ui); font-size: 0.8rem; color: var(--tinta-3); }
  .leyenda li { display: flex; align-items: center; gap: 7px; }
  .m { width: 22px; height: 12px; border-radius: 3px; border: 1.2px solid var(--regla-fuerte); }
  .m.publicado { background: var(--oxblood); border-color: var(--oxblood); }
  .m.prep { background: var(--papel-claro); }
  .m.pendiente { border-style: dashed; border-color: var(--tinta-4); }
  .m.flecha { border: 0; height: 2px; background: var(--regla-fuerte); position: relative; }
  @media (prefers-reduced-motion: reduce) { .nodo, .aristas path { transition: none; } }
</style>
