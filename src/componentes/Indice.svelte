<script lang="ts">
  import { datos, capitulo, numeroSeccion } from '../lib/libro.ts';
  import type { Ruta } from '../lib/rutas.ts';
  import { slide, fade } from 'svelte/transition';
  import { EASE_OUT, movimientoReducido } from '../lib/movimiento.ts';
  // Desplegar: la altura crece con la curva fuerte; con movimiento reducido, solo un fundido breve.
  const plegar = (node: Element) => (movimientoReducido() ? fade(node, { duration: 120 }) : slide(node, { duration: 240, easing: EASE_OUT }));

  let { ruta, seccionActual = null, completos = new Set<string>(), onelegir }:
    { ruta: Ruta; seccionActual?: string | null; completos?: Set<string>; onelegir?: () => void } = $props();

  const capActual = $derived(ruta.vista === 'capitulo' ? ruta.capitulo : null);
  const parteActual = $derived(capActual ? capitulo(capActual)?.parte ?? null : null);
  let abiertas = $state<Record<string, boolean>>({});

  $effect(() => { if (parteActual && abiertas[parteActual] === undefined) abiertas[parteActual] = true; });
  const estaAbierta = (k: string) => abiertas[k] ?? false;
</script>

<nav aria-label="Índice del libro" class="indice">
  <ol class="partes">
    {#each datos.partes as p (p.clave)}
      <li class="parte" class:con-actual={p.clave === parteActual}>
        <button class="cabeza" aria-expanded={estaAbierta(p.clave)} onclick={() => (abiertas[p.clave] = !estaAbierta(p.clave))}>
          <span class="romano">{p.numero}</span>
          <span>{p.titulo}</span>
          <svg class="flecha" viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M3 2l4 3-4 3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
        </button>
        {#if estaAbierta(p.clave)}
          <ol class="caps" transition:plegar>
            {#each p.capitulos as k (k)}
              {@const c = capitulo(k)!}
              {@const actual = k === capActual}
              <li class:actual class:prep={c.estado !== 'publicado'}>
                <a href="#/{k}" aria-current={actual && !seccionActual ? 'page' : undefined} onclick={onelegir}>
                  <span class="n">{c.numero}</span>
                  <span class="t">{c.titulo}</span>
                  {#if completos.has(k)}<span class="hecho" title="Capítulo leído"><span class="solo-lector">(leído)</span></span>{/if}
                </a>
                {#if actual}
                  <ol class="secs" transition:plegar>
                    {#each c.secciones as s, i (s.id)}
                      <li class:on={s.id === seccionActual} class:prep={s.estado !== 'publicada'}>
                        <a href="#/{k}/{s.id}" aria-current={s.id === seccionActual ? 'location' : undefined} onclick={onelegir}>
                          <span class="n">{numeroSeccion(c, i)}</span> <span class="t">{s.titulo}</span>
                        </a>
                      </li>
                    {/each}
                    {#if c.esquemaPendiente}<li class="pendiente">Esquema pendiente de investigar</li>{/if}
                  </ol>
                {/if}
              </li>
            {/each}
          </ol>
        {/if}
      </li>
    {/each}
  </ol>

  <div class="pie">
    <a href="#/como-usar" class="como" onclick={onelegir}>Cómo usar este libro</a>
    <a href="#/temario" onclick={onelegir}>Temario del SWEBOK</a>
    <a href="#/bibliografia" onclick={onelegir}>Bibliografía</a>
  </div>
</nav>

<style>
  .indice { font-family: var(--f-ui); font-size: 0.86rem; line-height: 1.45; padding: 18px 14px 28px; }
  ol { list-style: none; margin: 0; padding: 0; }
  a { color: inherit; text-decoration: none; }
  .cabeza {
    width: 100%; display: flex; align-items: baseline; gap: 8px; padding: 7px 6px; margin-top: 2px;
    background: none; border: 0; border-radius: 3px; cursor: pointer; text-align: left; color: var(--tinta-4);
  }
  .cabeza:hover { color: var(--tinta); background: color-mix(in srgb, var(--regla) 45%, transparent); }
  .con-actual > .cabeza, .cabeza[aria-expanded='true'] { color: var(--tinta); font-weight: 650; }
  .romano { font-family: var(--f-titulo); font-variation-settings: 'SOFT' 100; min-width: 2.1em; color: var(--brass-texto); font-weight: 600; }
  .flecha { margin-left: auto; transition: transform var(--dur-plegar) var(--ease-out); flex: none; align-self: center; }
  .cabeza[aria-expanded='true'] .flecha { transform: rotate(90deg); }

  .caps { margin: 2px 0 8px; }
  .caps > li > a { display: flex; gap: 8px; padding: 4px 6px 4px 10px; border-left: 2px solid transparent; border-radius: 0 3px 3px 0; }
  .caps > li > a:hover { background: color-mix(in srgb, var(--regla) 45%, transparent); }
  .n { color: var(--tinta-4); font-variant-numeric: tabular-nums; min-width: 1.6em; flex: none; }
  .prep > a { color: var(--tinta-4); }
  .actual > a { color: var(--oxblood); font-weight: 650; border-left-color: var(--oxblood); }
  .actual > a .n { color: var(--oxblood); }
  .hecho { margin-left: auto; width: 8px; height: 8px; border-radius: 50%; background: var(--olive); align-self: center; flex: none; }

  .secs { margin: 2px 0 6px; }
  .secs a { display: flex; gap: 6px; padding: 3px 6px 3px 24px; font-size: 0.82rem; color: var(--tinta-3); border-radius: 3px; }
  .secs a:hover { color: var(--tinta); }
  .secs .n { min-width: 2.4em; }
  .secs .prep a { color: var(--tinta-4); font-style: italic; }
  .secs .on a { color: var(--oxblood); }
  .secs .on .n { color: var(--oxblood); }
  .pendiente { padding: 3px 6px 3px 24px; font-size: 0.8rem; color: var(--tinta-4); font-style: italic; }

  .pie { margin-top: 18px; padding-top: 12px; border-top: 1px solid var(--regla); display: grid; gap: 6px; }
  .pie a { color: var(--tinta-3); padding: 2px 6px; }
  .pie a:hover { color: var(--tinta); }
  .pie .como { color: var(--olive-texto); font-weight: 650; }
</style>
