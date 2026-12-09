<script lang="ts">
  let { enPortada = false }: { enPortada?: boolean } = $props();
</script>

<a
  class="casa"
  href="#/"
  aria-current={enPortada ? 'page' : undefined}
  title="No hay lugar como 127.0.0.1 (cd ~): volver a la portada"
>
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
    <path
      d="M3 9.5L10 3.5l7 6"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M5.5 8.5v7.5h9V8.5"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M7.4 12.7c.7-1.1 1.7-1.1 2.6 0 .9 1.1 1.9 1.1 2.6 0"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
    />
  </svg>
  <span class="ruta" aria-hidden="true">~/</span>
  <span class="solo-lector">Volver a la portada</span>
</a>

<style>
  .casa {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    flex-shrink: 0;
    background: rgb(255 255 255 / 0.04);
    border: 1px solid #5a4a3e;
    border-radius: 4px;
    padding: 4px 8px;
    color: var(--bone);
    text-decoration: none;
    line-height: 1;
    transition: border-color 150ms, color 150ms;
  }
  .casa:hover {
    border-color: var(--brass);
    color: #f6eedf;
  }
  .casa[aria-current='page'] {
    border-color: var(--brass);
    background: rgb(192 146 74 / 0.16);
    color: #f6eedf;
  }
  .ruta {
    font-family: var(--f-mono);
    font-size: 0.78rem;
    letter-spacing: 0.02em;
  }
  @media (max-width: 480px) {
    .ruta {
      display: none;
    }
    .casa {
      padding: 5px 6px;
    }
  }
</style>
