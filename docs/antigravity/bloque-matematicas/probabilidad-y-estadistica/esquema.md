# Esquema del capítulo 4: Probabilidad y estadística computacional (`probabilidad-y-estadistica`)

Este documento define el esquema de Fase 1 para la Parte I, Capítulo 4 (**Probabilidad y estadística computacional**, clave `probabilidad-y-estadistica` en `kb/libro/indice.json`), siguiendo `PROTOCOLO.md` §2 y `docs/antigravity/bloque-matematicas/probabilidad-y-estadistica.md`.

## 1. Fuentes principales de esquema (Nivel A en Capa 1) y complementos Nivel D

Bajo `PROTOCOLO.md` §2, las notas de curso en arXiv sin publicación editorial revisada (`SRC:mana-2017-prob` y `SRC:betancourt-2018-hmc`) corresponden a **Nivel D (preprint sin revisión)** y solo se usan como complemento debidamente rotulado. Por ello, los pilares de esquema y definiciones centrales de este capítulo se apoyan en **cuatro manuales universitarios de Nivel A** (todos de Springer, admitidos en Capa 1 o por Excepción 1):

- **`SRC:axler-2020-mira`** (Nivel A, Springer OA `link.springer.com`): Cap. 12 *Probability Measures* (teoría axiomática de la probabilidad, variables aleatorias, leyes de los grandes números y teorema del límite central).
- **`SRC:bishop-2006-prml`** (Nivel A, Springer / Microsoft Research): Sec. 1.2 *Probability Theory* y Sec. 1.5 *Decision Theory*, Cap. 2 *Probability Distributions*, Cap. 11 *Sampling Methods* (rechazo, importancia, MCMC, Metropolis-Hastings, Gibbs y Monte Carlo híbrido/hamiltoniano).
- **`SRC:herzog-2019-stats`** (Nivel A, Springer OA `link.springer.com`): Caps. 1 y 3-12 (probabilidad condicional, Bayes, distribución muestral, errores tipo I y II, p-valores, potencia, pruebas de hipótesis, pruebas múltiples, correlación/regresión y replicabilidad).
- **`SRC:james-2023-islp`** (Nivel A, Springer / Stanford): Cap. 5 *Resampling Methods* (validación cruzada y bootstrap) y Cap. 13 *Multiple Testing*.
- **Complementos rotulados Nivel D (preprint sin revisión):** `SRC:mana-2017-prob` (`arXiv:1610.05590v3`) y `SRC:betancourt-2018-hmc` (`arXiv:1701.02434v2`).

## 2. Tabla de secciones del capítulo (5 secciones)

| Orden | Clave (`#<clave>`) | Título en español | Pilares Nivel A (ID, sección y páginas impresas) | Complementos Nivel D (rotulados como preprint) |
|---|---|---|---|---|
| 1 | `espacios-de-probabilidad-y-bayes` | Espacios de probabilidad, probabilidad condicional y teorema de Bayes | `SRC:axler-2020-mira` (Cap. 12, Sec. 12A, pp. 380-390: espacio de probabilidad, eventos, independencia); `SRC:bishop-2006-prml` (Sec. 1.2, pp. 12-24: reglas de la suma y del producto, Bayes); `SRC:herzog-2019-stats` (Cap. 1, pp. 3-11: probabilidad condicional, teorema de Bayes y razón de momios) | `SRC:mana-2017-prob` (Lecture 1, Sec. 1-2, pp. 1-17) |
| 2 | `variables-aleatorias-distribuciones-y-teoremas-limite` | Variables aleatorias, distribuciones y teoremas límite | `SRC:axler-2020-mira` (Cap. 12, Sec. 12B-12C, pp. 390-408: esperanza, varianza, desigualdad de Chebyshev, ley débil y fuerte de los grandes números, teorema del límite central); `SRC:bishop-2006-prml` (Sec. 1.2.1-1.2.4 pp. 17-28 y Cap. 2 pp. 67-120: densidades, momentos, Bernoulli/beta, multinomial/Dirichlet, gaussiana, familia exponencial) | `SRC:mana-2017-prob` (Lecture 1, Sec. 3-4 y 7, pp. 18-34, 51-62) |
| 3 | `inferencia-frecuentista-y-diseno-experimental` | Inferencia frecuentista, contraste de hipótesis y diseño experimental | `SRC:herzog-2019-stats` (Caps. 3-8 pp. 23-102 y Caps. 9-12 pp. 105-139: distribución muestral, errores tipo I y II, p-valor, potencia, pruebas t, pruebas múltiples, ANOVA, correlación, regresión y crisis de replicación); `SRC:james-2023-islp` (Cap. 13 *Multiple Testing*, pp. 557-598: FWER, Bonferroni, FDR y Benjamini-Hochberg) | Ninguno requerido |
| 4 | `inferencia-bayesiana-y-decision` | Inferencia bayesiana y teoría de la decisión | `SRC:bishop-2006-prml` (Sec. 1.2.3 pp. 21-24, Sec. 1.2.5-1.2.6 pp. 28-32, Sec. 1.5 pp. 38-48, Sec. 2.1.1 pp. 71-74, Sec. 2.3.4-2.3.6 pp. 93-102, Sec. 2.4.2 pp. 117: a priori/a posteriori, distribuciones conjugadas, máxima verosimilitud frente a inferencia bayesiana y teoría de la decisión) | `SRC:mana-2017-prob` (Lecture 2, Sec. 6, 10-12, pp. 70-96, 101-112: contrastando enfoque bayesiano y clásico, regiones creíbles y factor de Bayes) |
| 5 | `remuestreo-y-metodos-monte-carlo` | Remuestreo y métodos de Monte Carlo | `SRC:james-2023-islp` (Cap. 5 *Resampling Methods*, pp. 201-228: validación cruzada y bootstrap); `SRC:bishop-2006-prml` (Cap. 11 *Sampling Methods*, pp. 523-556: rechazo, importancia, MCMC, Metropolis-Hastings, muestreo de Gibbs y Hybrid/Hamiltonian Monte Carlo) | `SRC:mana-2017-prob` (Lecture 3, Sec. 1-4, pp. 125-162) y `SRC:betancourt-2018-hmc` (Sec. 1-3, pp. 3-25: geometría en alta dimensión y HMC) |

## 3. Cobertura de segundas fuentes (nivel A o B)

Todas las secciones cuentan con **al menos dos manuales independientes de Nivel A** (o un manual Nivel A más complemento Nivel D claramente rotulado en `inferencia-bayesiana-y-decision`, donde se recomienda contrastar también con `SRC:herzog-2019-stats` Cap. 1 sobre Bayes para mantener doble respaldo A).
