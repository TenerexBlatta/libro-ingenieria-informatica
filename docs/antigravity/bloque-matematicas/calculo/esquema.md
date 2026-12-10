# Esquema del capítulo 3: Cálculo diferencial e integral (`calculo`)

Este documento define el esquema de Fase 1 para la Parte I, Capítulo 3 (**Cálculo diferencial e integral**, clave `calculo` en `kb/libro/indice.json`), siguiendo `PROTOCOLO.md` §2 y `docs/antigravity/bloque-matematicas/calculo.md`.

## 1. Fuente principal de esquema

- **IDs canónicos:**
  - `SRC:marsden-1985-calculo` (Nivel **A**, *Calculus I*, 2.ª ed., Springer-Verlag, copia legal en CaltechAUTHORS `https://authors.library.caltech.edu/records/00arw-c5851`; **ya registrada en `kb/fuentes.json`**).
  - `SRC:marsden-1985-calculo-2` (Nivel **A**, *Calculus II*, 2.ª ed., Springer-Verlag, copia legal en CaltechAUTHORS `https://authors.library.caltech.edu/records/hb74n-f9x09`; misma excepción de `PROTOCOLO.md` §2).
- **Textos locales y paginación:**
  - `C:\Users\Tenerex\.gemini\antigravity\brain\ff803cc6-971f-453f-9324-3d4b07fd4c94\scratch\bloque-matematicas\textos\marsden_1985_calc1.txt` (332 páginas: FM y Capítulos R, 1-6; marcas `=== ChN PDF p. X | impresa p. Y ===`).
  - `C:\Users\Tenerex\.gemini\antigravity\brain\ff803cc6-971f-453f-9324-3d4b07fd4c94\scratch\bloque-matematicas\textos\marsden_1985_calc2.txt` (323 páginas: FM y Capítulos 7-12; marcas `=== ChN PDF p. X | impresa p. Y ===`).
- **Nota sobre *Calculus III*:** descartado previamente por carecer de capa de texto OCR en CaltechAUTHORS.

## 2. Tabla de secciones del capítulo (en el orden de Marsden y Weinstein 1985 I-II)

Los capítulos 1 a 12 de *Calculus I* y *Calculus II* se organizan en **6 secciones** contiguas, sin inventar temas ajenos al manual (con el complemento moderno de diferenciación automática en la sección de reglas de derivación):

| Orden | Clave (`#<clave>`) | Capítulos literales en inglés (Marsden y Weinstein 1985) | Traducción propuesta al español | Localizador en Marsden y Weinstein | Fuentes admitidas de contraste (ID, sección y páginas impresas) |
|---|---|---|---|---|---|
| 1 | `limites-continuidad-y-derivada` | Ch. 1 *Derivatives and Limits* y Ch. 3.1 *Continuity and the Intermediate Value Theorem* | Límites, continuidad y derivada | `SRC:marsden-1985-calculo`: Cap. 1 (pp. 49-98) y Sec. 3.1 (pp. 139-145) | `SRC:axler-2020-mira` (Sec. 1A-1B, pp. 1-23: continuidad en intervalos y acotación; Sec. 4A-4B, pp. 107-128: diferenciación). |
| 2 | `reglas-de-derivacion-y-diferenciacion-automatica` | Ch. 2 *Rates of Change and the Chain Rule*, Ch. 5 *Trigonometric Functions* y Ch. 6 *Exponentials and Logarithms* | Reglas de derivación, funciones trascendentes y diferenciación automática | `SRC:marsden-1985-calculo`: Cap. 2 (pp. 99-138), Cap. 5 (pp. 251-306), Cap. 6 (pp. 307-335) | `SRC:baydin-2018-autodiff` (Sec. 1-3, pp. 1-16: diferenciación simbólica, numérica y automática modo directo e inverso, regla de la cadena). |
| 3 | `extremos-concavidad-y-teorema-del-valor-medio` | Ch. 3 *Graphing and Maximum-Minimum Problems* (3.2-3.6) | Monotonía, concavidad, extremos y teorema del valor medio | `SRC:marsden-1985-calculo`: Cap. 3, Sec. 3.2-3.6 (pp. 145-200) | `SRC:axler-2020-mira` (Cap. 4, Sec. 4A-4B, pp. 107-128: diferenciabilidad y teorema fundamental/variación) y `SRC:bubeck-2015-convex` (Sec. 1.2, pp. 234-237: convexidad y condiciones de primer y segundo orden). |
| 4 | `integral-y-teorema-fundamental` | Ch. 4 *The Integral* | La integral definida y el teorema fundamental del cálculo | `SRC:marsden-1985-calculo`: Cap. 4 (pp. 201-250) | `SRC:axler-2020-mira` (Cap. 1 *Riemann Integration*, pp. 1-23; Cap. 3 *Integration* de Lebesgue, pp. 77-106; Sec. 4B *Fundamental Theorem of Calculus*, pp. 117-128). |
| 5 | `tecnicas-de-integracion-y-ecuaciones-diferenciales` | Ch. 7 *Basic Methods of Integration*, Ch. 8 *Differential Equations* y Ch. 9 *Applications of Integration* | Técnicas de integración, aplicaciones y ecuaciones diferenciales | `SRC:marsden-1985-calculo-2`: Cap. 7 (pp. 337-368), Cap. 8 (pp. 369-418), Cap. 9 (pp. 419-456) | Solo `SRC:marsden-1985-calculo-2` (cobertura clásica de técnicas elementales de integración y EDO de primer orden). |
| 6 | `sucesiones-series-y-aproximacion-de-taylor` | Ch. 11 *Taylor's Theorem and L'Hôpital's Rule* y Ch. 12 *Infinite Series* | Polinomios de Taylor, regla de L'Hôpital y series infinitas | `SRC:marsden-1985-calculo-2`: Cap. 11 (pp. 513-564) y Cap. 12 (pp. 565-618) | `SRC:axler-2020-mira` (Sec. 1A-1B y Sec. 3B, pp. 1-15, 86-96: convergencia de sucesiones y series). |

## 3. Cobertura de segundas fuentes (nivel A o B)

- **Con segunda fuente independiente A/B:** `limites-continuidad-y-derivada` (`SRC:axler-2020-mira`), `reglas-de-derivacion-y-diferenciacion-automatica` (`SRC:baydin-2018-autodiff`), `extremos-concavidad-y-teorema-del-valor-medio` (`SRC:bubeck-2015-convex`), `integral-y-teorema-fundamental` (`SRC:axler-2020-mira`), `sucesiones-series-y-aproximacion-de-taylor` (`SRC:axler-2020-mira`).
- **Fuente única:** `tecnicas-de-integracion-y-ecuaciones-diferenciales` (`SRC:marsden-1985-calculo-2`), anotado en `vacios`.
