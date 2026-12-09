<script lang="ts">
  import type { Snippet } from 'svelte';
  let { titulo, entradilla, children }: { titulo: string; entradilla?: string; children: Snippet } = $props();
</script>

<article class="pagina">
  <header>
    <h1>{titulo}</h1>
    {#if entradilla}<p class="entradilla">{entradilla}</p>{/if}
  </header>
  {@render children()}
</article>

<style>
  .pagina { padding: 34px 40px 80px 52px; max-width: calc(var(--medida) + 92px); }
  header { margin-bottom: 26px; }
  h1 { font-size: clamp(2rem, 1.4rem + 2vw, 2.6rem); margin: 0 0 10px; font-weight: 600; }
  .entradilla { font-size: 1.15rem; color: var(--tinta-2); margin: 0; }
  .pagina :global(h2) { font-size: 1.35rem; margin: 30px 0 8px; }
  .pagina :global(p) { margin: 0 0 1em; }
  @media (max-width: 959px) { .pagina { padding: 22px 20px 64px; } }
</style>
