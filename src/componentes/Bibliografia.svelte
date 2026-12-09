<script lang="ts">
  import Pagina from './Pagina.svelte';
  import { tick } from 'svelte';
  import { datos } from '../lib/libro.ts';
  let { fuente = null }: { fuente?: string | null } = $props();
  // Al llegar desde una nota: ir a esa fuente y señalarla (con rutas por hash, :target no se activa).
  $effect(() => {
    const id = fuente;
    tick().then(() => {
      const el = id ? document.getElementById(`fuente-${id.slice(4)}`) : null;
      if (el) el.scrollIntoView({ block: 'center' }); else window.scrollTo(0, 0);
    });
  });
  const NIVELES: [string, string][] = [
    ['A', 'Libros de texto universitarios estándar, artículos seminales y cuerpos de conocimiento oficiales.'],
    ['B', 'Surveys y tutoriales publicados en un venue revisado.'],
    ['C', 'Artículos revisados por pares.'],
    ['D', 'Preprints sin revisión. Solo complementan y siempre se rotulan como tales.'],
  ];
  const grupos = NIVELES.map(([n, d]) => ({ n, d, fuentes: datos.fuentes.filter((f) => f.nivel === n).sort((a, b) => a.etiqueta.localeCompare(b.etiqueta, 'es')) }))
    .filter((g) => g.fuentes.length);
</script>

<Pagina titulo="Bibliografía" entradilla="Todas las fuentes que respaldan el libro, agrupadas por nivel.">
  {#each grupos as g (g.n)}
    <section>
      <h2>Nivel {g.n}</h2>
      <p class="def">{g.d}</p>
      <ol class="fuentes">
        {#each g.fuentes as f (f.id)}
          <li id="fuente-{f.id.slice(4)}" class:senalada={f.id === fuente}>
            <span class="etq">{f.etiqueta}</span>
            <span class="cita">{f.cita}</span>
            {#if f.doi}<a href="https://doi.org/{f.doi}" rel="noreferrer">doi:{f.doi}</a>{/if}
            {#if f.url}<a href={f.url} rel="noreferrer">Copia consultada</a>{/if}
          </li>
        {/each}
      </ol>
    </section>
  {/each}
</Pagina>

<style>
  .def { font-family: var(--f-ui); font-size: 0.86rem; color: var(--tinta-3); }
  .fuentes { list-style: none; padding: 0; margin: 0 0 10px; display: grid; gap: 14px; }
  .fuentes li { display: grid; gap: 2px; padding-left: 12px; border-left: 2px solid var(--regla-fuerte); }
  .fuentes li.senalada { border-left-color: var(--oxblood); background: var(--papel-claro); }
  .etq { font-family: var(--f-ui); font-weight: 700; font-size: 0.9rem; }
  .cita { font-size: 0.95rem; color: var(--tinta-2); overflow-wrap: anywhere; }
  .fuentes a { font-family: var(--f-ui); font-size: 0.82rem; overflow-wrap: anywhere; }
</style>
