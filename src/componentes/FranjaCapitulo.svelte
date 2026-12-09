<script lang="ts">
  import { capitulo, datos } from '../lib/libro.ts';
  import type { CapituloD } from '../lib/datos.ts';
  let { cap }: { cap: CapituloD } = $props();
  const enlaces = (claves: string[]) => claves.map((k) => capitulo(k)).filter((c): c is CapituloD => !!c);
</script>

<nav class="franja" aria-label="Lugar del capítulo en el libro" title={datos.naturaleza}>
  <div class="grupo">
    <span class="rotulo">Conviene haber leído</span>
    {#each enlaces(cap.antes) as c (c.clave)}
      <a class="ficha" href="#/{c.clave}"><span class="n">{c.numero}</span> {c.titulo}</a>
    {:else}
      <span class="nada">Nada: puedes empezar aquí</span>
    {/each}
  </div>
  <span class="aqui" aria-current="page"><span class="n">{cap.numero}</span> {cap.titulo}</span>
  <div class="grupo">
    <span class="rotulo">Lleva a</span>
    {#each enlaces(cap.llevaA) as c (c.clave)}
      <a class="ficha" href="#/{c.clave}"><span class="n">{c.numero}</span> {c.titulo}</a>
    {:else}
      <span class="nada">Cierre del libro</span>
    {/each}
  </div>
</nav>

<style>
  .franja {
    display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px;
    padding: 10px 0 12px; margin-bottom: 26px; border-bottom: 1px solid var(--regla);
    font-family: var(--f-ui); font-size: 0.8rem; color: var(--tinta-3);
  }
  .grupo { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .rotulo { color: var(--tinta-4); margin-right: 2px; }
  .ficha, .aqui { border: 1px solid var(--regla-fuerte); border-radius: 3px; padding: 2px 8px; background: var(--papel-claro); white-space: nowrap; }
  .ficha { color: var(--tinta-2); text-decoration: none; }
  .ficha:hover { border-color: var(--oxblood); color: var(--oxblood); }
  .aqui { background: var(--oxblood); border-color: var(--oxblood); color: #fbf6ee; }
  .n { font-variant-numeric: tabular-nums; opacity: 0.75; }
  .nada { font-style: italic; color: var(--tinta-4); }
</style>
