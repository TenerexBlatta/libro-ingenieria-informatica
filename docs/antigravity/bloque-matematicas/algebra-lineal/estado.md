# Estado del capítulo 2: Álgebra lineal (`algebra-lineal`)

Fecha de cierre y autoverificación: 2026-12-10.
Todas las secciones fueron redactadas desde los textos locales extraídos de los PDFs originales y auditadas de forma independiente (sin acceso al borrador ni a la ficha completa). La validación automática Python (`make_packet_and_qa.py qa`) terminó con **0 errores** y **0 rayas largas**.

## Resumen por sección

| Orden | Clave | Título | Afirmaciones | Doble fuente A/B en una afirmación | Fuentes independientes en la ficha | Autoverificación |
|---|---|---|---:|---:|---|---|
| 1 | `espacios-vectoriales-y-bases` | Espacios vectoriales, bases y dimensión | 19 | 0 | `SRC:axler-2024-ladr` (fuente única) | 19/19 `respaldada` |
| 2 | `aplicaciones-lineales-y-matrices` | Aplicaciones lineales, matrices y dualidad | 20 | 1 | `SRC:axler-2024-ladr`, `SRC:bishop-2006-prml`, `SRC:halko-2011-randomness` | 20/20 `respaldada` |
| 3 | `valores-y-vectores-propios` | Autovalores, diagonalización, traza y forma de Jordan | 21 | 1 | `SRC:axler-2024-ladr`, `SRC:bishop-2006-prml` | 21/21 `respaldada` |
| 4 | `espacios-con-producto-interno` | Espacios con producto interno, ortogonalidad y mínimos cuadrados | 20 | 0 | `SRC:axler-2024-ladr`, `SRC:bishop-2006-prml`, `SRC:halko-2011-randomness` | 20/20 `respaldada` |
| 5 | `operadores-y-descomposiciones` | Operadores en espacios con producto interno y descomposiciones matriciales | 23 | 1 | `SRC:axler-2024-ladr`, `SRC:bishop-2006-prml`, `SRC:halko-2011-randomness` | 23/23 `respaldada` |
| 6 | `formas-bilineales-determinantes-y-tensores` | Formas bilineales, determinantes y productos tensoriales | 20 | 2 | `SRC:axler-2024-ladr`, `SRC:bishop-2006-prml` | 20/20 `respaldada` |
| **Total** | **6 secciones** | | **123** | **5** | **3 fuentes canónicas A/B** | **123/123 `respaldada`** |

## Fuentes nuevas propuestas (IDs canónicos)

- `SRC:axler-2024-ladr` (Nivel A, Springer OA `link.springer.com`, DOI `10.1007/978-3-031-41026-0`).
- `SRC:bishop-2006-prml` (Nivel A, Springer / Microsoft Research, ISBN `978-0387-31073-2`).
- `SRC:halko-2011-randomness` (Nivel B, *SIAM Review* / `arXiv:0909.4061v2`, DOI `10.1137/090771806`).

## Notas y vacíos para integración

- `espacios-vectoriales-y-bases` queda en `fuente-unica` (`SRC:axler-2024-ladr`), al descartarse `boyd_vmls.pdf` (Cambridge UP sin excepción normativa) y no contar `SRC:axler-2020-mira` como autor independiente.
- En `formas-bilineales-determinantes-y-tensores` se constató que la ley de inercia de Sylvester no aparece en el cap. 9 de Axler (2024) ni en el Apéndice C de Bishop (2006), por lo que quedó registrada en `vacios`.
- Todas las afirmaciones en los `.json` conservan `"veredicto": "pendiente"` y `"estado": "fuente-unica"` para la verificación independiente final de Claude.
