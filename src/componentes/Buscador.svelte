<script lang="ts">
  import { datos } from '../lib/libro.ts';
  import { buscar, type Resultado } from '../lib/buscar.ts';
  import { escribirHash } from '../lib/rutas.ts';

  let dialogo: HTMLDialogElement;
  let entrada = $state<HTMLInputElement>();
  let q = $state('');
  let sel = $state(0);
  const resultados: Resultado[] = $derived(buscar(datos, q));
  $effect(() => { void q; sel = 0; });

  export function abrir() { dialogo.showModal(); entrada?.select(); }
  function ir(r: Resultado | undefined) { if (!r) return; location.hash = escribirHash(r.ruta); dialogo.close(); }

  function teclas(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, resultados.length - 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); }
    else if (e.key === 'Enter') { e.preventDefault(); ir(resultados[sel]); }
  }
  function atajo(e: KeyboardEvent) {
    const t = e.target as HTMLElement;
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable) { e.preventDefault(); abrir(); }
  }
</script>

<svelte:window onkeydown={atajo} />

<button class="abrir" type="button" onclick={abrir} aria-haspopup="dialog">
  <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M13 13l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
  <span>Buscar</span><kbd>/</kbd>
</button>

<dialog bind:this={dialogo} aria-label="Buscar en el libro" onclick={(e) => { if (e.target === dialogo) dialogo.close(); }}>
  <div class="caja">
    <input bind:this={entrada} bind:value={q} type="search" placeholder="Busca un tema, una sección o una palabra"
      role="combobox" aria-expanded={resultados.length > 0} aria-controls="resultados" aria-autocomplete="list"
      aria-activedescendant={resultados.length ? `res-${sel}` : undefined} onkeydown={teclas} />
    {#if q.trim() && resultados.length === 0}
      <p class="vacio">Nada coincide con «{q.trim()}». Prueba con otra palabra o mira el temario.</p>
    {/if}
    <ul id="resultados" role="listbox" aria-label="Resultados">
      {#each resultados as r, i}
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <li id="res-{i}" role="option" aria-selected={i === sel} class:sel={i === sel} onclick={() => ir(r)} onmousemove={() => (sel = i)}>
          <span class="t">{r.titulo}</span>
          {#if r.contexto}<span class="ctx">{r.contexto}</span>{/if}
        </li>
      {/each}
    </ul>
  </div>
</dialog>

<style>
  .abrir { display: inline-flex; align-items: center; gap: 7px; background: rgb(255 255 255 / 0.06); border: 1px solid #5a4a3e; border-radius: 4px; padding: 4px 8px 4px 9px; color: var(--bone); cursor: pointer; }
  .abrir:hover { border-color: var(--brass); }
  kbd { font-family: var(--f-mono); font-size: 0.72rem; border: 1px solid #5a4a3e; border-radius: 3px; padding: 0 5px; color: #b8a991; }
  dialog { width: min(640px, calc(100vw - 24px)); margin: 10vh auto auto; padding: 0; border: 1px solid var(--regla-fuerte); border-radius: 6px; background: var(--papel); color: var(--tinta); box-shadow: 0 18px 50px rgb(42 33 27 / 0.28); }
  dialog::backdrop { background: rgb(42 33 27 / 0.4); }
  .caja { padding: 12px; font-family: var(--f-ui); }
  input { width: 100%; font: inherit; font-size: 1rem; padding: 10px 12px; border: 1px solid var(--regla-fuerte); border-radius: 4px; background: var(--papel-claro); color: var(--tinta); }
  input:focus { outline: 2px solid var(--oxblood); outline-offset: 0; }
  ul { list-style: none; margin: 8px 0 0; padding: 0; max-height: 55vh; overflow-y: auto; }
  li { padding: 8px 10px; border-radius: 4px; cursor: pointer; display: grid; gap: 2px; }
  li.sel { background: var(--papel-hondo); }
  .t { font-weight: 650; font-size: 0.92rem; }
  li.sel .t { color: var(--oxblood); }
  .ctx { font-family: var(--f-texto); font-size: 0.86rem; color: var(--tinta-3); }
  .vacio { margin: 10px 4px 2px; font-size: 0.88rem; color: var(--tinta-3); }
  @media (max-width: 600px) { .abrir span { display: none; } kbd { display: none; } }
</style>
