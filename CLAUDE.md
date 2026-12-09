# Atlas de ingeniería de software

Antes de modificar cualquier cosa en `kb/`, lee `PROTOCOLO.md` completo. Es la memoria del proyecto y sus reglas no se relajan caso por caso.

- La fuente de verdad es `kb/`. `dist/libro.html` se genera con `node herramientas/atlas.ts compilar` y nunca se edita a mano.
- Una petición del tipo "Investiga ATL:xxxxx ..." activa el flujo del §5 del protocolo: fuentes filtradas, ficha, verificación por un subagente independiente, validación y compilación.
- Ninguna afirmación entra sin fuente y localizador. Ningún ID se reutiliza. Ningún mapeo (SWEBOK, ACM CCS) se escribe sin haberlo leído.
- Después de cualquier cambio en `kb/`, ejecuta `node herramientas/atlas.ts validar` y no des el trabajo por terminado con errores.
- Escribe en español, sin rayas largas.
