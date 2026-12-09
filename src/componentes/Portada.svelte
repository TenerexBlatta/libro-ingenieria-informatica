<script lang="ts">
  import MapaLibro from './MapaLibro.svelte';
  import { datos } from '../lib/libro.ts';
  import { frasePendientes } from '../lib/tramos.ts';
  const publicados = datos.capitulos.filter((c) => c.estado === 'publicado');
  const primero = publicados[0] ?? datos.capitulos[0];
</script>

<div class="portada">
  <header class="cabeza">
    <h1>Ingeniería Informática</h1>
    <p class="sub">Un libro para aprender la carrera de principio a fin. Cada afirmación lleva su fuente al margen, y una lectura independiente comprueba que la fuente dice lo que el texto le atribuye.</p>
    <p class="cifras">
      {datos.partes.length} partes y {datos.capitulos.length} capítulos.
      {publicados.length === 0 ? 'Todavía no hay capítulos con prosa verificada.' : publicados.length === 1 ? 'Uno tiene ya prosa verificada.' : `${publicados.length} tienen ya prosa verificada.`}
      {frasePendientes(datos.capitulos)}
    </p>
    <div class="acciones">
      <a class="primario" href="#/{primero.clave}">{primero.estado === 'publicado' ? `Leer el capítulo ${primero.numero}, ${primero.titulo}` : 'Empezar por el capítulo 1'}</a>
      <a class="secundario" href="#/como-usar">Cómo usar este libro</a>
    </div>
  </header>

  <figure class="mapa">
    <MapaLibro />
    <figcaption>
      Pasa por un capítulo para ver qué conviene haber leído antes (en rojo) y adónde lleva (en ocre). El orden sigue los semestres de una malla de Ingeniería Informática; las flechas son una propuesta editorial, no prerrequisitos de ninguna fuente.
    </figcaption>
  </figure>
</div>

<style>
  .portada { padding: 40px 40px 80px 52px; max-width: 1180px; }
  .cabeza { max-width: 44rem; margin-bottom: 36px; }
  h1 { font-size: clamp(2.6rem, 1.6rem + 4vw, 4.4rem); font-weight: 500; letter-spacing: -0.015em; margin: 0 0 18px; font-variation-settings: 'SOFT' 100, 'WONK' 1, 'opsz' 144; }
  .sub { font-size: 1.28rem; line-height: 1.55; color: var(--tinta-2); margin: 0 0 14px; }
  .cifras { font-family: var(--f-ui); font-size: 0.92rem; color: var(--tinta-3); margin: 0 0 22px; }
  .acciones { display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center; font-family: var(--f-ui); font-size: 0.95rem; }
  .primario { background: var(--oxblood); color: #fbf6ee; text-decoration: none; padding: 9px 16px; border-radius: 4px; font-weight: 650; }
  .primario:hover { background: #7a3127; }
  .secundario { color: var(--olive-texto); font-weight: 650; }
  .mapa { margin: 0; padding: 22px 22px 16px; background: var(--papel-claro); border: 1px solid var(--regla); border-radius: 6px; }
  figcaption { font-family: var(--f-ui); font-size: 0.82rem; color: var(--tinta-3); margin-top: 10px; max-width: 70ch; }
  @media (max-width: 959px) { .portada { padding: 24px 20px 64px; } .mapa { padding: 14px 12px; } }
</style>
