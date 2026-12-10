# Estado del capítulo 3: Cálculo diferencial e integral (`calculo`)

Fecha de cierre y autoverificación: 2026-12-10.
Todas las secciones fueron redactadas desde los textos locales extraídos de los PDFs originales y auditadas de forma independiente (sin acceso al borrador ni a la ficha completa). La validación automática Python (`make_packet_and_qa.py qa`) terminó con **0 errores** y **0 rayas largas**.

## Resumen por sección

| Orden | Clave | Título | Afirmaciones | Doble fuente A/B en una afirmación | Fuentes independientes en la ficha | Autoverificación |
|---|---|---|---:|---:|---|---|
| 1 | `limites-continuidad-y-derivada` | Límites, continuidad y derivada | 18 | 1 | `SRC:marsden-1985-calculo`, `SRC:axler-2020-mira` | 18/18 `respaldada` |
| 2 | `reglas-de-derivacion-y-diferenciacion-automatica` | Reglas de derivación, funciones trascendentes y diferenciación automática | 19 | 0 | `SRC:marsden-1985-calculo`, `SRC:baydin-2018-autodiff` | 19/19 `respaldada` |
| 3 | `extremos-concavidad-y-teorema-del-valor-medio` | Monotonía, concavidad, extremos y teorema del valor medio | 18 | 0 | `SRC:marsden-1985-calculo`, `SRC:bubeck-2015-convex` | 18/18 `respaldada` |
| 4 | `integral-y-teorema-fundamental` | La integral definida y el teorema fundamental del cálculo | 18 | 1 | `SRC:marsden-1985-calculo`, `SRC:axler-2020-mira` | 18/18 `respaldada` |
| 5 | `tecnicas-de-integracion-y-ecuaciones-diferenciales` | Técnicas de integración, aplicaciones y ecuaciones diferenciales | 18 | 0 | `SRC:marsden-1985-calculo-2` (fuente única) | 18/18 `respaldada` |
| 6 | `sucesiones-series-y-aproximacion-de-taylor` | Polinomios de Taylor, regla de L'Hôpital y series infinitas | 20 | 0 | `SRC:marsden-1985-calculo-2`, `SRC:axler-2020-mira` | 20/20 `respaldada` |
| **Total** | **6 secciones** | | **111** | **2** | **5 fuentes canónicas A/B** | **111/111 `respaldada`** |

## Fuentes nuevas propuestas (IDs canónicos)

- `SRC:marsden-1985-calculo` (**ya registrada en `kb/fuentes.json`**, omitida en todos los `.fuentes-nuevas.json`).
- `SRC:marsden-1985-calculo-2` (Nivel A, Springer-Verlag / CaltechAUTHORS, ISBN `0387909753`, misma excepción de `PROTOCOLO.md` §2 que *Calculus I*).
- `SRC:axler-2020-mira` (Nivel A, Springer OA `link.springer.com`, DOI `10.1007/978-3-030-33143-6`).
- `SRC:baydin-2018-autodiff` (Nivel B, JMLR / `arXiv:1502.05767v4`).
- `SRC:bubeck-2015-convex` (Nivel B, *Foundations and Trends in Machine Learning* / `arXiv:1405.4980v2`).

## Notas y vacíos para integración

- *Calculus III* de Marsden y Weinstein fue descartado previamente por carecer de capa de texto OCR en CaltechAUTHORS.
- `tecnicas-de-integracion-y-ecuaciones-diferenciales` queda en `fuente-unica` (`SRC:marsden-1985-calculo-2`).
- Los manifiestos documentan con exactitud el desfase `-1` en las marcas del extractor de `axler_2020_mira.txt` y `+4` en `marsden_1985_calc2.txt` (Caps. 11-12); todas las citas `loc` usan la numeración impresa real.
- Todas las afirmaciones en los `.json` conservan `"veredicto": "pendiente"` y `"estado": "fuente-unica"` para la verificación independiente final de Claude.
