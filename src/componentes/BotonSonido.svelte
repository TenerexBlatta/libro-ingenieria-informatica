<script lang="ts">
  import { sonido } from '../lib/sonido.ts';
  let activo = $state(sonido.activo);
</script>

{#if sonido.disponible}
  <button type="button" aria-pressed={activo} title={activo ? 'Silenciar el sonido' : 'Activar el sonido'} onclick={() => (activo = sonido.alternar())}>
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <path d="M4 8h3l4-3v10l-4-3H4z" fill="currentColor" />
      {#if activo}<path d="M13.5 7.5a3.5 3.5 0 010 5M15.5 5.5a6.4 6.4 0 010 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      {:else}<path d="M13.5 8l4 4M17.5 8l-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />{/if}
    </svg>
    <span class="solo-lector">Sonido</span>
  </button>
{/if}

<style>
  button { display: inline-flex; align-items: center; background: none; border: 1px solid transparent; border-radius: 4px; padding: 5px 6px; color: var(--bone); cursor: pointer; }
  button:hover { border-color: #5a4a3e; }
  button[aria-pressed='false'] { color: #9c8d78; }
</style>
