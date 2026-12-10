# Esquema del capítulo 5: Optimización (`optimizacion`)

Este documento define el esquema de Fase 1 para la Parte I, Capítulo 5 (**Optimización**, clave `optimizacion` en `kb/libro/indice.json`), siguiendo `PROTOCOLO.md` §2 y `docs/antigravity/bloque-matematicas/optimizacion.md`.

## 1. Fuente principal de esquema y fuentes de contraste

- **Fuente de esquema:** `SRC:bubeck-2015-convex` (Bubeck 2015, *Convex Optimization: Algorithms and Complexity*, *Foundations and Trends in Machine Learning* 8(3-4), pp. 231-358, copia `arXiv:1405.4980v2`, alojada en `arxiv.org` Capa 1, Nivel B/A; texto local en `scratch\bloque-matematicas\textos\bubeck_2015_convex.txt`, paginación impresa `231`-`358`).
- **Fuentes de contraste admitidas:**
  - `SRC:bottou-2018-optimization` (Nivel B, *SIAM Review* 60(2), copia `arXiv:1606.04838v3`, 95 pp. en `scratch\bloque-matematicas\textos\bottou_2018_optimization.txt`).
  - `SRC:bishop-2006-prml` (Nivel A, Springer / Microsoft Research: Apéndice E *Lagrange Multipliers* pp. 707-710 y Sec. 5.2 *Network Training / Gradient Descent* pp. 232-241).
  - Complemento rotulado **Nivel D (preprint sin revisión):** `SRC:garrigos-2024-handbook` (`arXiv:2301.11235v3`, 84 pp. en `scratch\bloque-matematicas\textos\garrigos_2024_handbook.txt`).
- **Exclusión documentada:** `boyd_cvxbook.pdf` (Cambridge UP) no se utiliza por pertenecer a una editorial sin excepción aprobada en `PROTOCOLO.md` §2.

## 2. Tabla de secciones del capítulo (en el orden de Bubeck 2015)

| Orden | Clave (`#<clave>`) | Capítulos literales en inglés (Bubeck 2015) | Traducción propuesta al español | Localizador en `SRC:bubeck-2015-convex` | Fuentes admitidas de contraste (ID, sección y páginas impresas) |
|---|---|---|---|---|---|
| 1 | `convexidad-y-modelos-de-oraculo` | Ch. 1 *Introduction* (1.1-1.6) | Convexidad, multiplicadores de Lagrange y modelos de oráculo | Cap. 1, pp. 232-243 | `SRC:bishop-2006-prml` (Apéndice E *Lagrange Multipliers*, pp. 707-710: restricciones de igualdad y desigualdad / condiciones KKT); `SRC:bottou-2018-optimization` (Sec. 3.1-3.2, pp. 13-16: planteamiento de optimización empírica y esperada); complemento Nivel D `SRC:garrigos-2024-handbook` (Sec. 2, pp. 8-18: suavidad, convexidad y condición de Polyak-Lojasiewicz). |
| 2 | `metodos-en-dimension-finita-y-gradiente-conjugado` | Ch. 2 *Convex optimization in finite dimension* (2.1-2.4) | Métodos en dimensión finita, planos de corte y gradiente conjugado | Cap. 2, pp. 244-261 | Solo `SRC:bubeck-2015-convex` (método del centro de gravedad, elipsoide, Vaidya y gradiente conjugado; anotar en `vacios` la ausencia de segunda fuente dedicada). |
| 3 | `descenso-por-gradiente-y-aceleracion` | Ch. 3 *Dimension-free convex optimization* (3.1-3.7) | Descenso por gradiente, suavidad, convexidad fuerte y aceleración | Cap. 3, pp. 262-295 | `SRC:bottou-2018-optimization` (Sec. 3.1-3.2 pp. 13-16 y Sec. 7.1 pp. 68-71: gradiente, momentum y aceleración de Nesterov); `SRC:bishop-2006-prml` (Sec. 5.2.4, pp. 240-241: descenso por gradiente); complemento Nivel D `SRC:garrigos-2024-handbook` (Sec. 3-4, pp. 19-34). |
| 4 | `descenso-espejo-y-optimizacion-estructurada` | Ch. 4 *Almost dimension-free convex optimization in non-Euclidean spaces* y Ch. 5 *Beyond the black-box model* | Descenso espejo, métodos proximales, puntos de silla y punto interior | Caps. 4-5, pp. 296-328 | `SRC:bottou-2018-optimization` (Sec. 8 *Methods for Regularized Models*, pp. 74-81: ISTA, métodos proximales y regularización L1/L2). |
| 5 | `optimizacion-estocastica-y-segundo-orden` | Ch. 6 *Convex optimization and randomness* (6.1-6.7) | Optimización estocástica, reducción de varianza y métodos de segundo orden | Cap. 6, pp. 329-348 | `SRC:bottou-2018-optimization` (Sec. 4 pp. 21-39 SGD; Sec. 5 pp. 40-49 SVRG/SAGA/reducción de varianza; Sec. 6 pp. 50-67 Newton inexacto, quasi-Newton, Gauss-Newton y gradiente natural; Sec. 7.2 pp. 71-73 descenso por coordenadas); complemento Nivel D `SRC:garrigos-2024-handbook` (Sec. 5-7, pp. 35-60). |

## 3. Cobertura de segundas fuentes (nivel A o B)

- **Con segunda fuente independiente A/B:** `convexidad-y-modelos-de-oraculo`, `descenso-por-gradiente-y-aceleracion`, `descenso-espejo-y-optimizacion-estructurada` y `optimizacion-estocastica-y-segundo-orden`.
- **Fuente única:** `metodos-en-dimension-finita-y-gradiente-conjugado` (`SRC:bubeck-2015-convex`).
