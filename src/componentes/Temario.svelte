<script lang="ts">
  import Pagina from './Pagina.svelte';
  import { datos, capitulo } from '../lib/libro.ts';
  import type { NodoTemario } from '../lib/datos.ts';
  const total = (l: NodoTemario[]): number => l.reduce((s, n) => s + 1 + total(n.hijos), 0);
</script>

{#snippet rama(n: NodoTemario, raiz: boolean)}
  {@const c = n.capitulo && raiz ? capitulo(n.capitulo) : undefined}
  {#if n.hijos.length}
    <details class:raiz>
      <summary>
        <span class="t">{n.titulo}</span>
        {#if n.titulo !== n.tituloEn}<span class="en" lang="en">{n.tituloEn}</span>{/if}
        {#if c}<a class="cap" href="#/{c.clave}">Capítulo {c.numero}</a>{/if}
      </summary>
      <ul>{#each n.hijos as h (h.id)}<li>{@render rama(h, false)}</li>{/each}</ul>
    </details>
  {:else}
    <span class="hoja"><span class="t">{n.titulo}</span>{#if n.titulo !== n.tituloEn}<span class="en" lang="en">{n.tituloEn}</span>{/if}</span>
  {/if}
{/snippet}

<Pagina titulo="Temario del SWEBOK" entradilla="Los {total(datos.temario)} temas y subtemas de la Guía SWEBOK v4.0a registrados en el pozo, con el capítulo que los cubre cuando existe.">
  <ul class="arbol">
    {#each datos.temario as n (n.id)}<li>{@render rama(n, true)}</li>{/each}
  </ul>
</Pagina>

<style>
  ul { list-style: none; margin: 0; padding: 0 0 0 18px; }
  .arbol { padding: 0; interpolate-size: allow-keywords; }
  details::details-content {
    block-size: 0; overflow-y: clip;
    transition: block-size var(--dur-plegar) var(--ease-out), content-visibility var(--dur-plegar) allow-discrete;
  }
  details[open]::details-content { block-size: auto; }
  li { margin: 2px 0; }
  summary { cursor: pointer; padding: 2px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; }
  summary::marker { color: var(--brass-texto); }
  .raiz > summary { font-family: var(--f-titulo); font-variation-settings: 'SOFT' 100; font-weight: 600; font-size: 1.1rem; padding: 6px 0; }
  .en { font-family: var(--f-ui); font-size: 0.76rem; color: var(--tinta-4); font-weight: 400; }
  .cap { font-family: var(--f-ui); font-size: 0.8rem; font-weight: 650; }
  .hoja { display: inline-flex; flex-wrap: wrap; gap: 4px 10px; align-items: baseline; padding-left: 14px; font-size: 0.95rem; color: var(--tinta-2); }
  details details summary { font-size: 0.98rem; }
</style>
