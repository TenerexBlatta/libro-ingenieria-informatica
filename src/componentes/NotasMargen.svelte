<script lang="ts">
  import type { NotaD } from '../lib/datos.ts';
  let { notas, prefijo, activa = null }: { notas: NotaD[]; prefijo: string; activa?: number | null } = $props();
</script>

{#if notas.length}
  <ol class="notas" aria-label="Fuentes de esta sección">
    {#each notas as nota (nota.n)}
      <li id="nota-{prefijo}-{nota.n}" class="nota" class:activa={activa === nota.n} data-n={nota.n} tabindex="-1">
        <a class="num" href="#ref-{prefijo}-{nota.n}" data-volver={nota.n} aria-label="Volver a la llamada {nota.n}">{nota.n}</a>
        <span class="refs">
          {#each nota.refs as r, i}
            <span class="ref"><a href="#/bibliografia/{r.fuente}">{r.etiqueta}</a>, {r.loc}</span>{i < nota.refs.length - 1 ? '; ' : ''}
          {/each}
        </span>
        {#if nota.estatus.length}<span class="estatus">{nota.estatus.join(', ')}</span>{/if}
      </li>
    {/each}
  </ol>
{/if}

<style>
  .notas { list-style: none; margin: 0; padding: 0; position: relative; font-family: var(--f-ui); font-size: 0.76rem; line-height: 1.45; color: var(--tinta-3); }
  .nota { display: grid; grid-template-columns: auto 1fr; column-gap: 6px; padding-left: 9px; border-left: 2px solid var(--brass); outline: none; transition: background-color 400ms ease; }
  .nota.activa, .nota:focus { background: color-mix(in srgb, var(--brass) 18%, transparent); }
  .num { color: var(--oxblood); font-weight: 750; text-decoration: none; font-variant-numeric: tabular-nums; }
  .refs { min-width: 0; overflow-wrap: anywhere; }
  .refs a { color: var(--tinta-2); text-decoration: none; }
  .refs a:hover { color: var(--oxblood); text-decoration: underline; }
  .estatus { grid-column: 2; color: var(--olive-texto); font-style: italic; font-size: 0.72rem; }

  /* Ancho: en el margen, alineadas con su llamada (top lo pone Seccion.svelte). */
  @media (min-width: 1180px) {
    .notas { height: 100%; }
    .nota { position: absolute; left: 0; right: 0; }
  }
  /* Estrecho: al final de la sección. */
  @media (max-width: 1179px) {
    .notas { display: grid; gap: 8px; margin-top: 18px; padding-top: 12px; border-top: 1px dashed var(--regla-fuerte); }
  }
</style>
