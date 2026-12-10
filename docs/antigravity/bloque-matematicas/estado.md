# Estado consolidado: Bloque de Matemáticas (Parte I, Capítulos 2 a 5)

- **Fecha:** 2026-12-10
- **Alcance:** Planificación, investigación, redacción de fichas y borradores, y autoverificación aislada independiente para los cuatro capítulos matemáticos en orden secuencial:
  1. Álgebra lineal (`algebra-lineal`, prefijo `AL`)
  2. Cálculo diferencial e integral (`calculo`, prefijo `CALC`)
  3. Probabilidad y estadística computacional (`probabilidad-y-estadistica`, prefijo `PROB`)
  4. Optimización (`optimizacion`, prefijo `OPT`)
- **Restricción de escritura respetada:** todos los entregables viven exclusivamente bajo `docs/antigravity/bloque-matematicas/`; no se modificó ningún archivo en `kb/`, `verificacion/`, `herramientas/`, `src/`, `PROTOCOLO.md` ni `kb/libro/capitulos/`.
- **Estado de integración:** todas las afirmaciones conservan `"veredicto": "pendiente"` y todas las fichas `"estado": "fuente-unica"` para que Claude realice la verificación independiente final y la integración a `kb/`.

## Resumen global por capítulo

| Cap. | Carpeta | Prefijo | Secciones | Afirmaciones | Autoverif. respaldadas | Doble fuente A/B estricta | QA (`make_packet_and_qa.py`) |
|---|---|---|---:|---:|---:|---:|---|
| 2 | `algebra-lineal` | `AL` | 6 | 123 | 123/123 (100%) | 1 | `ERRORS: 0` |
| 3 | `calculo` | `CALC` | 6 | 111 | 111/111 (100%) | 0 | `ERRORS: 0` |
| 4 | `probabilidad-y-estadistica` | `PROB` | 5 | 97 | 97/97 (100%) | 1 | `ERRORS: 0` |
| 5 | `optimizacion` | `OPT` | 5 | 94 | 94/94 (100%) | 3 | `ERRORS: 0` |
| **Total** | **4 capítulos** | **4** | **22** | **425** | **425/425 (100%)** | **5** | **`ERRORS: 0`** |

## Inventario de entregables por capítulo

Cada capítulo contiene:
- `esquema.md`
- `estado.md`
- `fichas/<clave>.json` (22 fichas)
- `fichas/<clave>.fuentes-nuevas.json` (22 archivos)
- `fichas/<clave>.manifiesto.md` (22 manifiestos)
- `fichas/<clave>.borrador.md` (22 borradores con `:::interpretacion`, `:::analogia` + `**Dónde falla:**`, `:::para-pensar`, citas `[^ATL:...#aN]` y 0 rayas largas U+2014)
- `fichas/<clave>.autoverificacion.json` (22 informes de verificadores aislados en formato de lista JSON homogéneo, 425/425 `respaldada` y `estatus: "ok"`)

## Fuentes canónicas empleadas (cumplimiento `PROTOCOLO.md` §2)

- **Ya registrada en `kb/fuentes.json` (omitida de `.fuentes-nuevas.json`):**
  - `SRC:marsden-1985-calculo` (Nivel A): Marsden y Weinstein (1985), *Calculus I* y *Calculus II* (Springer / CaltechAUTHORS; *Calculus III* descartado por ser escaneo sin capa de texto).
- **Fuentes nuevas propuestas de Nivel A/B (en dominios admitidos):**
  - `SRC:axler-2024-ladr` (A): Sheldon Axler (2024), *Linear Algebra Done Right*, 4.ª ed., Springer Open.
  - `SRC:axler-2020-mira` (A): Sheldon Axler (2020), *Measure, Integration & Real Analysis*, Springer Open.
  - `SRC:bishop-2006-prml` (A): Christopher M. Bishop (2006), *Pattern Recognition and Machine Learning*, Springer.
  - `SRC:herzog-2019-stats` (A): Michael H. Herzog, Gregory Francis y Aaron Clarke (2019), *Understanding Statistics and Experimental Design*, Springer Open.
  - `SRC:james-2023-islp` (A): Gareth James et al. (2023), *An Introduction to Statistical Learning with Applications in Python*, Springer.
  - `SRC:halko-2011-randomness` (B): N. Halko, P. G. Martinsson y J. A. Tropp (2011), *Finding Structure with Randomness*, SIAM Review.
  - `SRC:baydin-2018-autodiff` (B): A. G. Baydin et al. (2018), *Automatic Differentiation in Machine Learning: a Survey*, JMLR.
  - `SRC:bubeck-2015-convex` (B): S. Bubeck (2015), *Convex Optimization: Algorithms and Complexity*, FnTML.
  - `SRC:bottou-2018-optimization` (B): L. Bottou, F. E. Curtis y J. Nocedal (2018), *Optimization Methods for Large-Scale Machine Learning*, SIAM Review.
- **Preprints de Nivel D (arXiv sin revisión por pares, usados solo como complementos explícitamente atribuidos):**
  - `SRC:mana-2017-prob` (D): P. G. L. Porta Mana (2017), arXiv:1610.05590.
  - `SRC:betancourt-2018-hmc` (D): M. Betancourt (2018), arXiv:1701.02434.
  - `SRC:garrigos-2024-handbook` (D): G. Garrigos y R. M. Gower (2024), arXiv:2301.11235.
- **Fuentes excluidas por cumplimiento estricto de `PROTOCOLO.md` §2:**
  - Boyd y Vandenberghe (*Introduction to Applied Linear Algebra* y *Convex Optimization*, Cambridge University Press) fueron excluidas al no figurar Cambridge UP en los 12 dominios admitidos sin excepción registrada.

## Notas operativas para Claude

1. **Desfases de paginación documentados:** en `axler_2020_mira.txt` la marca automática del extractor tiene desfase `-1` respecto a la página impresa real, y en `marsden_1985_calc2.txt` (caps. 11-12) tiene desfase `+4`; en todos los casos las fichas y manifiestos citan las **páginas impresas reales** verificadas contra los encabezados del PDF.
2. **Doble fuente estricta:** la mayoría de las secciones combinan 2 o 3 fuentes complementarias de Nivel A/B a nivel de sección, pero las afirmaciones atómicas suelen citar la fuente exacta de cada teorema o definición para evitar sobreafirmaciones cruzadas. Para elevar fichas de `"fuente-unica"` a `"verificada"` con doble respaldo por afirmación, conviene priorizar los manuales adicionales señalados en los `vacios` de cada `estado.md` por capítulo.
3. **Enlaces a informes de capítulo:**
   - `algebra-lineal/estado.md`
   - `calculo/estado.md`
   - `probabilidad-y-estadistica/estado.md`
   - `optimizacion/estado.md`
