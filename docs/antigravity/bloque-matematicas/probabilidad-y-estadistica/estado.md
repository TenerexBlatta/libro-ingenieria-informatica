# Estado del capítulo: Probabilidad y estadística computacional

- **Fecha:** 2026-12-10
- **Prefijo ATL:** `PROB`
- **Estado general:** 5/5 secciones redactadas, autoverificadas en aislamiento y validadas con `ERRORS: 0` (todas las afirmaciones quedan en `veredicto: "pendiente"` y `estado: "fuente-unica"` para la verificación independiente final de Claude).

## Resumen por sección

| # | Clave | Afirmaciones | Autoverif. respaldadas | Doble fuente A/B estricta | Fuentes empleadas |
|---|---|---:|---:|---:|---|
| 1 | `espacios-de-probabilidad-y-bayes` | 18 | 18/18 | 0 | `SRC:axler-2020-mira` (A), `SRC:bishop-2006-prml` (A), `SRC:herzog-2019-stats` (A) |
| 2 | `variables-aleatorias-distribuciones-y-teoremas-limite` | 20 | 20/20 | 0 | `SRC:axler-2020-mira` (A), `SRC:bishop-2006-prml` (A) |
| 3 | `inferencia-frecuentista-y-diseno-experimental` | 20 | 20/20 | 1 | `SRC:herzog-2019-stats` (A), `SRC:james-2023-islp` (A) |
| 4 | `inferencia-bayesiana-y-decision` | 19 | 19/19 | 0 | `SRC:bishop-2006-prml` (A), `SRC:herzog-2019-stats` (A), `SRC:mana-2017-prob` (D) |
| 5 | `remuestreo-y-metodos-monte-carlo` | 20 | 20/20 | 0 | `SRC:bishop-2006-prml` (A), `SRC:james-2023-islp` (A), `SRC:betancourt-2018-hmc` (D), `SRC:mana-2017-prob` (D) |
| **Total** | **5 secciones** | **97** | **97/97** | **1** | **4 fuentes A + 2 preprints D atribuidos** |

## Fuentes nuevas propuestas (catálogo canónico)

1. `SRC:axler-2020-mira` (Nivel A): Sheldon Axler (2020), *Measure, Integration & Real Analysis*, Springer Open, DOI `10.1007/978-3-030-33143-6`.
2. `SRC:bishop-2006-prml` (Nivel A): Christopher M. Bishop (2006), *Pattern Recognition and Machine Learning*, Springer.
3. `SRC:herzog-2019-stats` (Nivel A): Michael H. Herzog, Gregory Francis y Aaron Clarke (2019), *Understanding Statistics and Experimental Design: How to Not Lie with Statistics*, Springer Open, DOI `10.1007/978-3-030-03499-3`.
4. `SRC:james-2023-islp` (Nivel A): Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani y Jonathan Taylor (2023), *An Introduction to Statistical Learning with Applications in Python*, Springer, DOI `10.1007/978-3-031-38747-0`.
5. `SRC:mana-2017-prob` (Nivel D, preprint sin revisión por pares, arXiv:1610.05590): P. G. L. Porta Mana (2017), *Probability and its applications*, usado únicamente como complemento explícitamente atribuido sobre inferencia bayesiana y remuestreo/MCMC.
6. `SRC:betancourt-2018-hmc` (Nivel D, preprint sin revisión por pares, arXiv:1701.02434): Michael Betancourt (2018), *A Conceptual Introduction to Hamiltonian Monte Carlo*, usado únicamente como complemento explícitamente atribuido sobre geometría de conjunto típico y HMC.

## Correcciones realizadas durante la autoverificación aislada

- `espacios-de-probabilidad-y-bayes`: se ajustó el `estatus` de `a3` y `a17` a `Consenso de manuales` y se suavizó `a17` para conservar el matiz exacto de Herzog (*molecules that seem to be similar*) sin añadir inferencias no explícitas.
- `inferencia-frecuentista-y-diseno-experimental`: se retiró `SRC:herzog-2019-stats` (y la notación `o H1`) de `a2` para que la afirmación quede 100% respaldada por `SRC:james-2023-islp`.
- `variables-aleatorias-distribuciones-y-teoremas-limite`: se dejó `a6` con fuente única `SRC:axler-2020-mira` (preservando la hipótesis exacta `X ∈ L²(P)`) y se ajustó `a16` a `Consenso de manuales`.
- Tras las 5 correcciones se regeneraron los paquetes aislados y un verificador independiente confirmó 58/58 afirmaciones `respaldada` y `estatus: "ok"` (97/97 en el capítulo).

## Vacíos y notas para Claude

- **Numeración en `axler_2020_mira.txt`:** la marca automática `impresa p.` del extractor tiene desfase `-1` respecto al encabezado impreso real del PDF; todas las fichas y manifiestos citan las páginas impresas reales (p. ej. cap. 12, pp. 380-397).
- **Cobertura de doble fuente A/B:** aunque las 5 secciones combinan 2 o 3 fuentes de nivel A complementarias (medida/Axler + modelado/Bishop + diseño experimental/Herzog + remuestreo y pruebas múltiples/ISLP), solo 1 afirmación (`inferencia-frecuentista-y-diseno-experimental#a6`) cita dos fuentes A a la vez de forma estricta; se recomienda en una fase posterior contrastar los teoremas límite (ley fuerte y TCL formal) y los intervalos de confianza con un segundo manual de probabilidad matemática.
- **Preprints de Nivel D:** `SRC:mana-2017-prob` y `SRC:betancourt-2018-hmc` se etiquetaron como Nivel D y se atribuyeron de forma explícita en el texto; si Claude prefiere sustituir las partes de HMC o inferencia bayesiana por una fuente publicada de Nivel A/B (p. ej. Neal 2011 o Gelman et al. BDA3 cuando haya copia en dominio admitido), las afirmaciones afectadas están claramente aisladas.
