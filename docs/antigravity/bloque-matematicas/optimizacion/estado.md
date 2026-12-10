# Estado del capítulo: Optimización

- **Fecha:** 2026-12-10
- **Prefijo ATL:** `OPT`
- **Estado general:** 5/5 secciones redactadas, autoverificadas en aislamiento y validadas con `ERRORS: 0` (todas las afirmaciones quedan en `veredicto: "pendiente"` y `estado: "fuente-unica"` para la verificación independiente final de Claude).

## Resumen por sección

| # | Clave | Afirmaciones | Autoverif. respaldadas | Doble fuente A/B estricta | Fuentes empleadas |
|---|---|---:|---:|---:|---|
| 1 | `convexidad-y-modelos-de-oraculo` | 18 | 18/18 | 0 | `SRC:bubeck-2015-convex` (B), `SRC:bottou-2018-optimization` (B), `SRC:bishop-2006-prml` (A), `SRC:garrigos-2024-handbook` (D) |
| 2 | `metodos-en-dimension-finita-y-gradiente-conjugado` | 18 | 18/18 | 0 | `SRC:bubeck-2015-convex` (B) |
| 3 | `descenso-por-gradiente-y-aceleracion` | 19 | 19/19 | 1 | `SRC:bubeck-2015-convex` (B), `SRC:bottou-2018-optimization` (B), `SRC:bishop-2006-prml` (A) |
| 4 | `descenso-espejo-y-optimizacion-estructurada` | 19 | 19/19 | 2 | `SRC:bubeck-2015-convex` (B), `SRC:bottou-2018-optimization` (B) |
| 5 | `optimizacion-estocastica-y-segundo-orden` | 20 | 20/20 | 0 | `SRC:bubeck-2015-convex` (B), `SRC:bottou-2018-optimization` (B) |
| **Total** | **5 secciones** | **94** | **94/94** | **3** | **1 fuente A + 2 fuentes B + 1 preprint D atribuido** |

## Fuentes nuevas propuestas (catálogo canónico)

1. `SRC:bubeck-2015-convex` (Nivel B): Sébastien Bubeck (2015), *Convex Optimization: Algorithms and Complexity*, Foundations and Trends in Machine Learning 8(3-4): 231-357, DOI `10.1561/2200000050` (copia de autor en arXiv:1405.4980).
2. `SRC:bottou-2018-optimization` (Nivel B): Léon Bottou, Frank E. Curtis y Jorge Nocedal (2018), *Optimization Methods for Large-Scale Machine Learning*, SIAM Review 60(2): 223-311, DOI `10.1137/16M1080173` (copia de autores en arXiv:1606.04838).
3. `SRC:bishop-2006-prml` (Nivel A): Christopher M. Bishop (2006), *Pattern Recognition and Machine Learning*, Springer (Apéndice E sobre multiplicadores de Lagrange y KKT; Sec. 5.2.4 sobre descenso por gradiente en redes neuronales).
4. `SRC:garrigos-2024-handbook` (Nivel D, preprint sin revisión por pares, arXiv:2301.11235): Guillaume Garrigos y Robert M. Gower (2024), *Handbook of Convergence Theorems for (Stochastic) Gradient Methods*, usado únicamente como complemento explícitamente atribuido en `convexidad-y-modelos-de-oraculo#a18` (condición de Polyak-Lojasiewicz).

## Correcciones realizadas durante la autoverificación aislada

- `metodos-en-dimension-finita-y-gradiente-conjugado`: corregida en `a16` la notación de búsqueda lineal (`x_{t+1} = argmin_{x ∈ {x_t + λp_t, λ ∈ ℝ}} f(x)` en lugar de `argmin_{λ ∈ ℝ}`).
- `descenso-por-gradiente-y-aceleracion`: alineada `a2` estrictamente a `SRC:bishop-2006-prml` (retirando `SRC:bottou-2018-optimization` de esa afirmación) y corregido el `estatus` de `a6` a `Demostrado`.
- `optimizacion-estocastica-y-segundo-orden`: añadido en `a12` el matiz explícito de Bottou et al. ("en ciertos casos") sobre la constante asintótica óptima de Polyak-Juditsky, y corregido en `a20` el localizador `secc. 7.2` a `secc. 7.3, pp. 71-73 (teorema 7.1)` (Coordinate Descent Methods).
- Tras las correcciones se regeneraron los paquetes aislados y un verificador independiente confirmó 57/57 afirmaciones `respaldada` y `estatus: "ok"` (94/94 en el capítulo).

## Vacíos y notas para Claude

- **Exclusión de Boyd y Vandenberghe (*Convex Optimization*):** la copia en línea de Boyd y Vandenberghe está publicada por Cambridge University Press, dominio fuera de la lista admitida de `PROTOCOLO.md` §2 sin excepción registrada, por lo que se excluyó deliberadamente; toda la teoría convexa, dualidad/KKT y métodos de punto interior queda cubierta con Bubeck (2015), Bishop (2006, Apéndice E) y Bottou, Curtis y Nocedal (2018).
- **Sección 2 (`metodos-en-dimension-finita-y-gradiente-conjugado`):** descansa únicamente en `SRC:bubeck-2015-convex` (Cap. 2, pp. 244-261); en una fase posterior podría contrastarse gradiente conjugado con Nocedal y Wright (2006) si se dispone de copia legal en dominio admitido.
- **Preprint de Nivel D:** `SRC:garrigos-2024-handbook` aparece únicamente en `convexidad-y-modelos-de-oraculo#a18` con atribución explícita como preprint sin revisión por pares.
