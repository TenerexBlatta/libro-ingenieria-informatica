<script lang="ts">
  let { texto }: { texto: string } = $props();
  let estado = $state<'' | 'copiada' | 'manual'>('');
  let temporizador: ReturnType<typeof setTimeout> | undefined;

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      estado = 'copiada';
      clearTimeout(temporizador);
      temporizador = setTimeout(() => (estado = ''), 2600);
    } catch {
      estado = 'manual';
    }
  }
</script>

<div class="peticion">
  <button type="button" onclick={copiar}>Copiar petición de investigación</button>
  <span class="aviso" role="status">{estado === 'copiada' ? 'Petición copiada' : ''}</span>
  {#if estado === 'manual'}
    <p class="manual">No se pudo copiar automáticamente. Copia este texto: <code>{texto}</code></p>
  {/if}
</div>

<style>
  .peticion { font-family: var(--f-ui); font-size: 0.84rem; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 6px 0 4px; }
  button {
    background: transparent; border: 1px solid var(--regla-fuerte); color: var(--tinta-3);
    border-radius: 4px; padding: 5px 11px; cursor: pointer;
  }
  button:hover { border-color: var(--olive); color: var(--olive-texto); }
  .aviso { color: var(--olive-texto); }
  .manual { flex-basis: 100%; margin: 4px 0 0; color: var(--tinta-3); }
  code { user-select: all; background: var(--papel-claro); padding: 1px 4px; }
</style>
