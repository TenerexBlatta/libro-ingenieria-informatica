<script lang="ts">
  import type { Snippet } from 'svelte';
  import BotonCasa from './BotonCasa.svelte';
  let { indiceAbierto = false, enPortada = false, onindice, acciones }: { indiceAbierto?: boolean; enPortada?: boolean; onindice: () => void; acciones?: Snippet } = $props();
</script>

<header class="barra">
  <button class="menu" aria-expanded={indiceAbierto} aria-controls="lateral" onclick={onindice}>
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>
    <span>Índice</span>
  </button>
  <BotonCasa {enPortada} />
  <a class="titulo" href="#/">Ingeniería Informática</a>
  <div class="acciones">{@render acciones?.()}</div>
</header>

<style>
  .barra {
    view-transition-name: barra;
    position: sticky; top: 0; z-index: 40; height: var(--alto-barra);
    display: flex; align-items: center; gap: 14px; padding: 0 18px;
    background: var(--umber); color: var(--bone); font-family: var(--f-ui); font-size: 0.9rem;
  }
  .titulo {
    color: var(--bone); text-decoration: none; font-family: var(--f-titulo);
    font-variation-settings: 'SOFT' 100; font-weight: 600; font-size: 1.08rem; letter-spacing: 0.005em;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0;
  }
  .acciones { margin-left: auto; display: flex; align-items: center; gap: 6px; }
  .menu {
    display: none; align-items: center; gap: 6px; background: none; border: 1px solid #5a4a3e;
    border-radius: 4px; padding: 4px 9px; color: var(--bone); cursor: pointer;
  }
  .barra :global(:focus-visible) { outline-color: var(--brass); }
  @media (max-width: 959px) { .menu { display: inline-flex; } .barra { gap: 10px; padding: 0 12px; } }
  @media (max-width: 420px) { .titulo { font-size: 0.98rem; } .menu span { display: none; } }
</style>
