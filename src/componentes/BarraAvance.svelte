<script lang="ts">
  let { valor = 0 }: { valor?: number } = $props();
</script>

<div class="avance" role="progressbar" aria-label="Avance de lectura del capítulo"
  aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(valor * 100)}>
  <div style:transform="scaleX({Math.max(0, Math.min(1, valor))})"></div>
</div>

<style>
  .avance { view-transition-name: avance; position: sticky; top: var(--alto-barra); z-index: 30; height: 3px; background: var(--regla); }
  .avance div { height: 100%; background: var(--oxblood); transform-origin: left; transition: transform 120ms linear; }
</style>
