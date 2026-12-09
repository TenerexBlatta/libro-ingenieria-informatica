<script lang="ts">
  import { tick } from 'svelte';
  import FranjaCapitulo from './FranjaCapitulo.svelte';
  import Seccion from './Seccion.svelte';
  import PeticionInvestigacion from './PeticionInvestigacion.svelte';
  import { numeroSeccion, parteDe } from '../lib/libro.ts';
  import type { CapituloD } from '../lib/datos.ts';

  let { cap, seccion, onavance, onseccion, onleida }: {
    cap: CapituloD; seccion: string | null;
    onavance: (v: number) => void; onseccion: (id: string | null) => void; onleida: (clave: string) => void;
  } = $props();

  let articulo: HTMLElement;
  const parte = $derived(parteDe(cap));

  // Al cambiar de capítulo o de sección pedida: ir a ella.
  $effect(() => {
    const c = cap.clave, s = seccion;
    let vigente = true;
    const ir = () => {
      const el = s ? document.getElementById(`seccion-${s}`) : null;
      if (el) el.scrollIntoView({ block: 'start' });
      else window.scrollTo(0, 0);
      void c;
    };
    // Las fuentes incrustadas terminan de decodificarse después del primer desplazamiento y mueven el texto:
    // se vuelve a ir a la sección cuando están listas, y solo entonces se mide (si no, el hash saltaba a la anterior).
    asentando = true;
    tick().then(() => {
      ir();
      document.fonts.ready.then(() => requestAnimationFrame(() => {
        if (!vigente) return;
        ir();
        asentando = false;
        medir();
      }));
    });
    return () => { vigente = false; };
  });

  let asentando = false;

  let actual: string | null = null;
  let pendiente = false;
  function medir() {
    pendiente = false;
    if (!articulo || asentando) return;
    const r = articulo.getBoundingClientRect();
    const recorrido = r.height - innerHeight;
    onavance(recorrido > 0 ? Math.min(1, Math.max(0, -r.top / recorrido)) : 1);
    const limite = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--alto-barra')) + 90;
    let id: string | null = null;
    const alFondo = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    for (const el of articulo.querySelectorAll<HTMLElement>('[data-seccion]')) {
      const top = el.getBoundingClientRect().top;
      // Al fondo de la página, las últimas secciones no pueden subir hasta arriba: cuenta la última visible.
      if (top <= limite || (alFondo && top < innerHeight - 40)) id = el.dataset.seccion!; else break;
    }
    if (id !== actual) {
      actual = id;
      onseccion(id);
      const h = id ? `#/${cap.clave}/${id}` : `#/${cap.clave}`;
      if (location.hash !== h) history.replaceState(null, '', h);
    }
  }
  const alDesplazar = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(medir); } };

  // Una sección cuenta como leída cuando su final entra en pantalla.
  $effect(() => {
    void cap.clave;
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (e.isIntersecting) onleida((e.target as HTMLElement).dataset.fin!);
    });
    tick().then(() => articulo?.querySelectorAll('[data-fin]').forEach((el) => io.observe(el)));
    return () => io.disconnect();
  });
</script>

<svelte:window onscroll={alDesplazar} onresize={alDesplazar} />

<article class="capitulo" bind:this={articulo}>
  <FranjaCapitulo {cap} />
  <header class="cabecera">
    <p class="kicker">Capítulo {cap.numero}{parte ? `, parte ${parte.numero}: ${parte.titulo}` : ''}</p>
    <h1>{cap.titulo}</h1>
    {#if cap.entradilla}<p class="entradilla">{cap.entradilla}</p>{/if}
    {#if cap.estado !== 'publicado'}
      <p class="estado">En preparación. {cap.esquemaPendiente ? 'Aún no tiene esquema.' : 'Este es su esquema; las secciones se publican cuando su prosa está verificada.'}</p>
    {/if}
  </header>

  {#each cap.secciones as s, i (s.id)}
    <Seccion {cap} {s} numero={numeroSeccion(cap, i)} />
  {/each}

  {#if cap.esquemaPendiente}
    <div class="pendiente">
      <h2>Esquema pendiente de investigar</h2>
      <p>Las secciones de un capítulo salen del índice de una fuente leída. Para este capítulo todavía no se ha leído ninguna, así que no se inventa un esquema.</p>
      <PeticionInvestigacion texto={cap.peticion} />
    </div>
  {/if}
</article>

<style>
  .capitulo { padding: 18px 40px 80px 52px; max-width: calc(var(--medida) + var(--margen) + 44px + 92px); }
  .cabecera { margin-bottom: 34px; max-width: var(--medida); }
  .kicker { font-family: var(--f-ui); font-size: 0.8rem; color: var(--tinta-4); margin: 0 0 6px; }
  h1 { font-size: clamp(2rem, 1.4rem + 2vw, 2.75rem); margin: 0 0 12px; font-weight: 600; }
  .entradilla { font-size: 1.2rem; line-height: 1.55; color: var(--tinta-2); margin: 0; }
  .estado { font-family: var(--f-ui); font-size: 0.86rem; color: var(--tinta-3); margin: 14px 0 0; padding: 8px 12px; background: var(--papel-hondo); border-radius: 4px; display: inline-block; }
  .pendiente { max-width: var(--medida); padding: 18px 22px; border: 1px dashed var(--regla-fuerte); border-radius: 4px; color: var(--tinta-2); }
  .pendiente h2 { font-size: 1.25rem; margin: 0 0 8px; }
  .pendiente p { margin: 0 0 10px; }
  @media (max-width: 959px) { .capitulo { padding: 12px 20px 64px; } }
</style>
