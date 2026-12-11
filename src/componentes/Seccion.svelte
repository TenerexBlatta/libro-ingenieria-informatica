<script lang="ts">
  import { onMount } from 'svelte';
  import NotasMargen from './NotasMargen.svelte';
  import PeticionInvestigacion from './PeticionInvestigacion.svelte';
  import { vecinos, capitulo } from '../lib/libro.ts';
  import type { CapituloD, SeccionD } from '../lib/datos.ts';

  let { cap, s, numero }: { cap: CapituloD; s: SeccionD; numero: string } = $props();

  const prefijo = $derived(`${cap.clave}-${s.id}`);
  const tramos = $derived(vecinos(cap.clave, s.id));
  const hrefTramo = (t: { capitulo: string; seccion: string | null }) => (t.seccion ? `#/${t.capitulo}/${t.seccion}` : `#/${t.capitulo}`);
  const otroCapitulo = (t: { capitulo: string }) => t.capitulo !== cap.clave;

  let raiz: HTMLElement;
  let prosa = $state<HTMLElement>();
  let activa = $state<number | null>(null);
  let apagar: ReturnType<typeof setTimeout> | undefined;

  const ancho = () => matchMedia('(min-width: 1180px)').matches;

  /** Coloca cada nota a la altura de su llamada; si se solaparía, la baja. */
  function colocarNotas() {
    const lista = raiz?.querySelector<HTMLElement>('.margen .notas');
    if (!lista || !prosa) return;
    const items = [...lista.querySelectorAll<HTMLElement>('.nota')];
    if (!ancho()) { items.forEach((li) => (li.style.top = '')); lista.style.minHeight = ''; return; }
    const base = lista.getBoundingClientRect().top;
    let fondo = 0;
    for (const li of items) {
      const sup = prosa.querySelector<HTMLElement>(`a[data-nota="${li.dataset.n}"]`);
      const deseado = sup ? sup.getBoundingClientRect().top - base - 3 : fondo;
      const top = Math.max(deseado, fondo);
      li.style.top = `${top}px`;
      fondo = top + li.offsetHeight + 10;
    }
    lista.style.minHeight = `${fondo}px`;
  }

  function resaltar(n: number) {
    activa = n;
    clearTimeout(apagar);
    apagar = setTimeout(() => (activa = null), 2200);
  }

  let modelViewerCargado = false;
  function cargarModelViewer(): Promise<void> {
    if (modelViewerCargado || customElements.get('model-viewer')) {
      modelViewerCargado = true;
      return Promise.resolve();
    }
    return new Promise((resolve, reject) => {
      const sc = document.createElement('script');
      sc.type = 'module';
      sc.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
      sc.onload = () => { modelViewerCargado = true; resolve(); };
      sc.onerror = () => reject(new Error('No se pudo cargar el visor 3D'));
      document.head.appendChild(sc);
    });
  }

  function alPulsar(e: MouseEvent) {
    const target = e.target as HTMLElement;
    const btnCopiar = target.closest<HTMLButtonElement>('button[data-copiar-tex]');
    if (btnCopiar) {
      e.preventDefault();
      const tex = btnCopiar.dataset.copiarTex ?? '';
      navigator.clipboard?.writeText(tex).then(() => {
        btnCopiar.dataset.copiado = '1';
        btnCopiar.textContent = 'Copiado';
        setTimeout(() => { delete btnCopiar.dataset.copiado; btnCopiar.textContent = 'TeX'; }, 1400);
      }).catch(() => {});
      return;
    }

    const btn3d = target.closest<HTMLButtonElement>('button.figura-btn-3d');
    if (btn3d) {
      e.preventDefault();
      const fig = btn3d.closest<HTMLElement>('.figura-visual');
      const escena = fig?.querySelector<HTMLElement>('.figura-escena');
      const modelo = btn3d.dataset.modelo;
      if (!fig || !escena || !modelo) return;
      if (btn3d.dataset.activo === '1') {
        const previo = escena.dataset.htmlPrevio;
        if (previo !== undefined) escena.innerHTML = previo;
        delete btn3d.dataset.activo;
        btn3d.textContent = 'Explorar en 3D';
        return;
      }
      if (location.protocol === 'file:') {
        btn3d.textContent = '3D disponible en la versión web';
        return;
      }
      escena.dataset.htmlPrevio = escena.innerHTML;
      btn3d.textContent = 'Cargando 3D...';
      cargarModelViewer().then(() => {
        escena.innerHTML = `<model-viewer src="${modelo}" alt="${btn3d.dataset.alt ?? ''}" camera-controls auto-rotate shadow-intensity="0.6" exposure="1"></model-viewer>`;
        btn3d.dataset.activo = '1';
        btn3d.textContent = 'Volver a imagen 2D';
      }).catch(() => {
        btn3d.textContent = 'Sin conexión para visor 3D';
      });
      return;
    }

    const a = target.closest<HTMLAnchorElement>('a[data-nota], a[data-volver]');
    if (!a) return;
    e.preventDefault();
    if (a.dataset.nota) {
      const n = Number(a.dataset.nota);
      const li = document.getElementById(`nota-${prefijo}-${n}`);
      resaltar(n);
      if (!ancho()) li?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      li?.focus({ preventScroll: true });
    } else {
      const sup = document.getElementById(`ref-${prefijo}-${a.dataset.volver}`);
      sup?.scrollIntoView({ block: 'center' });
      sup?.querySelector('a')?.focus({ preventScroll: true });
    }
  }

  function alPasar(e: MouseEvent) {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-nota]');
    if (a) { activa = Number(a.dataset.nota); clearTimeout(apagar); }
  }

  onMount(() => {
    colocarNotas();
    const ro = new ResizeObserver(() => colocarNotas());
    if (prosa) ro.observe(prosa);
    document.fonts?.ready.then(colocarNotas);
    return () => { ro.disconnect(); clearTimeout(apagar); };
  });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions, a11y_mouse_events_have_key_events, a11y_no_static_element_interactions -->
<section class="seccion" id="seccion-{s.id}" data-seccion={s.id} bind:this={raiz} onclick={alPulsar} onmouseover={alPasar} onmouseleave={() => (activa = null)}>
  <div class="texto">
    <h2><span class="num">{numero}</span> {s.titulo}</h2>
    {#if s.html}
      <div class="prosa" bind:this={prosa}>{@html s.html}</div>
    {:else}
      <div class="prep">
        <p>Sección en preparación. Todavía no tiene prosa verificada.</p>
        {#if s.peticion}<PeticionInvestigacion texto={s.peticion} />{/if}
      </div>
    {/if}

    {#if s.estado === 'publicada'}<div class="fin" data-fin="{cap.clave}#{s.id}"></div>{/if}

  </div>
  <div class="margen">
    <NotasMargen notas={s.notas} {prefijo} {activa} />
  </div>
  <nav class="tramos" aria-label="Tramo anterior y siguiente">
    {#if tramos.anterior}
      <a class="ant" href={hrefTramo(tramos.anterior)}>
        <span class="rot">Anterior{otroCapitulo(tramos.anterior) ? `, capítulo ${capitulo(tramos.anterior.capitulo)?.numero}` : ''}</span>
        <span class="tit">{tramos.anterior.titulo}</span>
      </a>
    {:else}<span></span>{/if}
    {#if tramos.siguiente}
      <a class="sig" href={hrefTramo(tramos.siguiente)}>
        <span class="rot">Siguiente{otroCapitulo(tramos.siguiente) ? `, capítulo ${capitulo(tramos.siguiente.capitulo)?.numero}` : ''}</span>
        <span class="tit">{tramos.siguiente.titulo}</span>
      </a>
    {/if}
    {#if tramos.siguientePublicado}
      <a class="sig pub" href={hrefTramo(tramos.siguientePublicado)}>
        <span class="rot">Siguiente con prosa{otroCapitulo(tramos.siguientePublicado) ? `, capítulo ${capitulo(tramos.siguientePublicado.capitulo)?.numero}` : ''}</span>
        <span class="tit">{tramos.siguientePublicado.titulo}</span>
      </a>
    {/if}
  </nav>
</section>

<style>
  .seccion { display: grid; grid-template-columns: minmax(0, var(--medida)) var(--margen); column-gap: 44px; margin-bottom: 44px; }
  h2 { position: relative; font-size: 1.5rem; margin: 0 0 14px; display: flex; gap: 0.55em; align-items: baseline; }
  h2::before { content: ''; position: absolute; left: -14px; top: 0.12em; bottom: 0.12em; width: 3px; border-radius: 2px; background: var(--oxblood); opacity: 0; pointer-events: none; }
  .num { font-family: var(--f-ui); font-size: 0.8rem; font-weight: 700; color: var(--brass-texto); font-variant-numeric: tabular-nums; letter-spacing: 0.02em; flex: none; }
  .prosa :global(p) { margin: 0 0 1em; }
  .prosa :global(ul), .prosa :global(ol) { padding-left: 1.3em; margin: 0 0 1em; }
  .prosa :global(li) { margin-bottom: 0.3em; }
  .prosa :global(sup.nota) { line-height: 0; font-family: var(--f-ui); font-size: 0.68em; font-weight: 750; margin-left: 1px; }
  .prosa :global(sup.nota a) { text-decoration: none; padding: 0 2px; border-radius: 2px; }
  .prosa :global(sup.nota a:hover) { background: color-mix(in srgb, var(--brass) 25%, transparent); }
  .prosa :global(.didactico) { margin: 1.4em 0; padding: 14px 18px 4px; background: var(--papel-claro); border-radius: 4px; border: 1px solid var(--regla); }
  .prosa :global(.didactico .rotulo) { font-family: var(--f-titulo); font-variation-settings: 'SOFT' 100; font-weight: 600; font-size: 1rem; margin: 0 0 6px; color: var(--tinta-2); }
  .prosa :global(.analogia) { border-left: 3px solid var(--olive); }
  .prosa :global(.para-pensar) { border-left: 3px solid var(--brass); }
  .prosa :global(.interpretacion) { border-left: 3px solid var(--tinta-4); }
  .prosa :global(.interpretacion p:not(.rotulo)) { font-style: italic; }
  .prep { color: var(--tinta-3); font-style: italic; }
  .prep p { margin: 0 0 6px; }
  .fin { height: 1px; }
  .tramos { grid-column: 1; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; margin-top: 22px; padding-top: 12px; border-top: 1px solid var(--regla); font-family: var(--f-ui); font-size: 0.82rem; }
  .tramos a { display: grid; gap: 1px; text-decoration: none; color: var(--tinta-2); max-width: 48%; }
  .tramos a:hover .tit { color: var(--oxblood); text-decoration: underline; }
  .tramos .sig { text-align: right; margin-left: auto; }
  .tramos .sig.pub { flex-basis: 100%; max-width: none; margin-top: 2px; }
  .rot { color: var(--tinta-4); font-size: 0.74rem; }
  .tit { color: var(--oxblood); }
  .margen { position: relative; padding-top: 2px; }
  @media (max-width: 1179px) {
    .seccion { grid-template-columns: minmax(0, var(--medida)); }
  }
</style>
