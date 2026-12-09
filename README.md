# Libro de Ingeniería en Informática

Un libro digital para aprender Ingeniería en Informática, escrito sobre un pozo de conocimiento verificado. Cada párrafo publicado lleva su nota con fuente y localizador.

- **Leer en línea:** https://tenerexblatta.github.io/libro-ingenieria-informatica/ (se publica solo con cada push a `main`).
- **Leer el libro:** `dist/libro.html` en cualquier navegador. Es un único archivo y no necesita conexión.
- **Hacerlo crecer:** en una sección en preparación, pulsa *Copiar petición de investigación* y pégala en Claude dentro de esta carpeta. Claude sigue `PROTOCOLO.md`.
- **Compilar y abrir:** doble clic en `libro.cmd`, o `.\libro.ps1` en PowerShell (Node 24). Instala las dependencias si faltan, valida y abre `dist/libro.html`. Opciones: `-Dev` (servidor de desarrollo), `-Pruebas` (pruebas, tipos y validación), `-SinAbrir`, `-Reinstalar`.
- **Comprobar el estado:** `node herramientas/atlas.ts estado`.

La estructura sale del índice oficial del SWEBOK v4.0a (IEEE Computer Society): 18 áreas, 118 temas y 593 subtemas, cada uno con un ID estable `ATL:xxxxx`. Los capítulos del libro siguen la malla de la carrera como mínimo, no como techo.
