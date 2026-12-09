<script lang="ts">
  import { onMount, flushSync, tick } from 'svelte';
  import BarraSuperior from './componentes/BarraSuperior.svelte';
  import BarraAvance from './componentes/BarraAvance.svelte';
  import Indice from './componentes/Indice.svelte';
  import Capitulo from './componentes/Capitulo.svelte';
  import Portada from './componentes/Portada.svelte';
  import ComoUsar from './componentes/ComoUsar.svelte';
  import Bibliografia from './componentes/Bibliografia.svelte';
  import Temario from './componentes/Temario.svelte';
  import Buscador from './componentes/Buscador.svelte';
  import BotonSonido from './componentes/BotonSonido.svelte';
  import { sonido } from './lib/sonido.ts';
  import { crearAvance, almacenLocal } from './lib/avance.ts';
  import { datos, capitulo } from './lib/libro.ts';
  import { leerHash, escribirHash, type Ruta } from './lib/rutas.ts';
  import { tipoDeCambio, movimientoReducido } from './lib/movimiento.ts';

  let ruta = $state<Ruta>(leerHash(location.hash, datos));
  let indiceAbierto = $state(false);
  let avance = $state(0);
  let seccionActual = $state<string | null>(null);

  const avanceLectura = crearAvance(almacenLocal());
  let version = $state(0);
  const completos = $derived.by(() => {
    void version;
    return new Set(datos.capitulos.filter((c) => avanceLectura.capituloCompleto(c)).map((c) => c.clave));
  });
  function marcarLeida(clave: string) {
    if (avanceLectura.leidas().has(clave)) return;
    avanceLectura.marcar(clave);
    version++;
    sonido.tocar('marca');
  }

  // Marca de llegada: una regla color sangre de buey junto al título de la sección a la que se saltó.
  function marcarLlegada(id: string) {
    const h2 = document.getElementById(`seccion-${id}`)?.querySelector('h2');
    if (!h2) return;
    const reducido = movimientoReducido();
    const kf: Keyframe[] = reducido
      ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }]
      : [{ opacity: 0, transform: 'scaleY(0.3)', easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }, { opacity: 1, transform: 'scaleY(1)', offset: 0.25 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }];
    h2.animate(kf, { duration: 1100, delay: 120, pseudoElement: '::before' });
  }

  // En un capítulo, «dónde se está» es la sección en pantalla, no la última pedida por enlace.
  const enPantalla = (): Ruta => (ruta.vista === 'capitulo' ? { ...ruta, seccion: seccionActual } : ruta);

  /** Aplica el hash actual (se lee aquí, no antes: si dos cambios se pisan, gana siempre el último). */
  function aplicarRuta() {
    const nueva = leerHash(location.hash, datos);
    const tipo = tipoDeCambio(enPantalla(), nueva);
    ruta = nueva;
    if (tipo === 'vista') { sonido.tocar('hoja'); if (nueva.vista !== 'capitulo') window.scrollTo(0, 0); }
    const canon = escribirHash(nueva);
    if (location.hash !== canon && !(location.hash === '' && canon === '#/')) history.replaceState(null, '', canon);
    flushSync();
    if (tipo === 'seccion' && nueva.vista === 'capitulo') {
      // También cuando se vuelve a pedir la sección que se pidió antes (el capítulo no se entera).
      const el = nueva.seccion ? document.getElementById(`seccion-${nueva.seccion}`) : null;
      if (el) { el.scrollIntoView({ block: 'start' }); marcarLlegada(nueva.seccion!); } else window.scrollTo(0, 0);
    }
  }

  let listo = false;
  let transicion: ViewTransition | null = null;
  function alCambiarHash() {
    const tipo = listo ? tipoDeCambio(enPantalla(), leerHash(location.hash, datos)) : null;
    listo = true;
    transicion?.skipTransition();
    if (!tipo || typeof document.startViewTransition !== 'function') { aplicarRuta(); return; }
    const t = document.startViewTransition(async () => { aplicarRuta(); await tick(); });
    transicion = t;
    // Saltarse una transición (otro cambio llegó antes de terminar) no es un error.
    t.ready.catch(() => {}); t.updateCallbackDone.catch(() => {});
    t.finished.catch(() => {}).finally(() => { if (transicion === t) transicion = null; });
  }
  onMount(() => {
    alCambiarHash();
    addEventListener('hashchange', alCambiarHash);
    return () => removeEventListener('hashchange', alCambiarHash);
  });

  const cap = $derived(ruta.vista === 'capitulo' ? capitulo(ruta.capitulo) : undefined);
  $effect(() => {
    document.title = cap ? `${cap.numero}. ${cap.titulo} · Ingeniería Informática` : 'Ingeniería Informática: un libro verificado';
  });
</script>

<a class="saltar" href="#contenido" onclick={(e) => { e.preventDefault(); document.getElementById('contenido')?.focus(); }}>Saltar al texto</a>

<BarraSuperior {indiceAbierto} enPortada={ruta.vista === 'portada'} onindice={() => (indiceAbierto = !indiceAbierto)}>
  {#snippet acciones()}<Buscador /><BotonSonido />{/snippet}
</BarraSuperior>
<BarraAvance valor={ruta.vista === 'capitulo' ? avance : 0} />

<div class="marco">
  <aside id="lateral" class="lateral" class:abierto={indiceAbierto}>
    <Indice {ruta} {seccionActual} {completos} onelegir={() => (indiceAbierto = false)} />
  </aside>
  {#if indiceAbierto}<button class="velo" aria-label="Cerrar índice" onclick={() => (indiceAbierto = false)}></button>{/if}

  <main id="contenido" tabindex="-1">
    {#if cap && ruta.vista === 'capitulo'}
      <Capitulo {cap} seccion={ruta.seccion} onavance={(v) => (avance = v)} onseccion={(id) => (seccionActual = id)} onleida={marcarLeida} />
    {:else if ruta.vista === 'como-usar'}
      <ComoUsar />
    {:else if ruta.vista === 'bibliografia'}
      <Bibliografia fuente={ruta.fuente ?? null} />
    {:else if ruta.vista === 'temario'}
      <Temario />
    {:else}
      <Portada />
    {/if}
  </main>
</div>

<style>
  .saltar { position: absolute; left: 12px; top: 8px; z-index: 50; background: var(--papel); padding: 6px 10px; font-family: var(--f-ui); transform: translateY(-200%); }
  .saltar:focus { transform: none; }
  .marco { display: grid; grid-template-columns: var(--indice) minmax(0, 1fr); min-height: calc(100vh - var(--alto-barra)); }
  .lateral {
    view-transition-name: indice;
    position: sticky; top: calc(var(--alto-barra) + 3px); align-self: start;
    height: calc(100vh - var(--alto-barra) - 3px); overflow-y: auto; overscroll-behavior: contain;
    background: var(--papel-hondo); border-right: 1px solid var(--regla);
    scrollbar-width: thin; scrollbar-color: var(--regla-fuerte) transparent;
  }
  main { min-width: 0; outline: none; }
  .velo { display: none; }
  @media (max-width: 959px) {
    .marco { grid-template-columns: minmax(0, 1fr); }
    .lateral {
      position: fixed; z-index: 45; left: 0; top: var(--alto-barra); width: min(86vw, 320px);
      height: calc(100dvh - var(--alto-barra)); transform: translateX(-102%); transition: transform 280ms var(--ease-out);
      box-shadow: 0 0 0 1px var(--regla);
    }
    .lateral.abierto { transform: none; }
    .velo { display: block; position: fixed; inset: var(--alto-barra) 0 0 0; z-index: 44; border: 0; background: rgb(42 33 27 / 0.35); }
  }
</style>
