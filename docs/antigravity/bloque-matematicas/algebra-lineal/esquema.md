# Esquema del capítulo 2: Álgebra lineal (`algebra-lineal`)

Este documento define el esquema de Fase 1 para la Parte I, Capítulo 2 (**Álgebra lineal**, clave `algebra-lineal` en `kb/libro/indice.json`), siguiendo `PROTOCOLO.md` §2 y `docs/antigravity/bloque-matematicas/algebra-lineal.md`.

## 1. Fuente principal de esquema

- **ID canónico:** `SRC:axler-2024-ladr` (Nivel **A**, Capa 1 directa en `link.springer.com`, Open Access CC BY-NC 4.0).
- **Obra:** Axler, S. (2024). *Linear Algebra Done Right* (4.ª ed.). Cham: Springer Nature Switzerland AG, serie *Undergraduate Texts in Mathematics*. DOI `10.1007/978-3-031-41026-0`.
- **URL exacta:** `https://link.springer.com/content/pdf/10.1007/978-3-031-41026-0.pdf` (408 páginas PDF).
- **Texto local y paginación:** `C:\Users\Tenerex\.gemini\antigravity\brain\ff803cc6-971f-453f-9324-3d4b07fd4c94\scratch\bloque-matematicas\textos\axler_2024_ladr.txt`. Correspondencia exacta a partir del Capítulo 1: `página impresa = página PDF - 18` (PDF p. 19 = p. impresa 1; PDF p. 408 = p. impresa 390).

## 2. Tabla de secciones del capítulo (en el orden de Axler 2024)

Los 9 capítulos de Axler (2024) se organizan en **6 secciones** coherentes y contiguas, sin añadir temas ajenos al manual:

| Orden | Clave (`#<clave>`) | Capítulos literales en inglés (Axler 2024) | Traducción propuesta al español | Localizador en `SRC:axler-2024-ladr` | Fuentes admitidas de contraste (ID, sección y páginas impresas) |
|---|---|---|---|---|---|
| 1 | `espacios-vectoriales-y-bases` | Ch. 1 *Vector Spaces* y Ch. 2 *Finite-Dimensional Vector Spaces* | Espacios vectoriales, bases y dimensión | Caps. 1-2, pp. 1-50 (1A-1C, 2A-2C) | Solo `SRC:axler-2024-ladr` (manual principal; `SRC:axler-2020-mira` es del mismo autor, por lo que no cuenta como fuente independiente). |
| 2 | `aplicaciones-lineales-y-matrices` | Ch. 3 *Linear Maps* | Aplicaciones lineales, matrices y dualidad | Cap. 3, pp. 51-118 (3A-3F) | Contraste en álgebra de matrices, inversa y propiedades: `SRC:bishop-2006-prml` (Apéndice C, Sec. C.1-C.2, pp. 695-698) y `SRC:halko-2011-randomness` (Sec. 3.1, p. 17: norma, rango y representación matricial). |
| 3 | `valores-y-vectores-propios` | Ch. 4 *Polynomials*, Ch. 5 *Eigenvalues and Eigenvectors* y Ch. 8 *Operators on Complex Vector Spaces* | Autovalores, diagonalización, traza y forma de Jordan | Cap. 4 pp. 119-131; Cap. 5 pp. 132-180 (5A-5E); Cap. 8 pp. 297-331 (8A-8D) | Contraste en ecuaciones de autovalores, traza y diagonalización de matrices simétricas: `SRC:bishop-2006-prml` (Apéndice C, Sec. C.1 y C.3, pp. 695-696, 698-700). |
| 4 | `espacios-con-producto-interno` | Ch. 6 *Inner Product Spaces* | Espacios con producto interno, ortogonalidad y mínimos cuadrados | Cap. 6, pp. 181-226 (6A-6C) | Contraste en geometría hermítica en $\mathbb{C}^n$, proyectores ortogonales y mínimos cuadrados: `SRC:halko-2011-randomness` (Sec. 3.1, p. 17; Sec. 8.1-8.2, pp. 46-47) y `SRC:bishop-2006-prml` (Sec. 3.1.1-3.1.2, pp. 140-143: mínimos cuadrados y pseudoinversa de Moore-Penrose). |
| 5 | `operadores-y-descomposiciones` | Ch. 7 *Operators on Inner Product Spaces* | Operadores en espacios con producto interno y descomposiciones matriciales | Cap. 7, pp. 227-296 (7A-7F) | Contraste amplio en QR, SVD, aproximación de rango bajo y matrices semidefinidas positivas: `SRC:halko-2011-randomness` (Sec. 1.1-1.3 pp. 2-6; Sec. 3.1-3.3 pp. 17-21; Sec. 8.1-8.2 pp. 46-47) y `SRC:bishop-2006-prml` (Apéndice C, Sec. C.3, pp. 698-700: descomposición espectral y matrices definidas positivas). |
| 6 | `formas-bilineales-determinantes-y-tensores` | Ch. 9 *Multilinear Algebra and Determinants* | Formas bilineales, determinantes y productos tensoriales | Cap. 9, pp. 332-382 (9A-9D) | Contraste en propiedades del determinante y formas cuadráticas: `SRC:bishop-2006-prml` (Apéndice C, Sec. C.1-C.3, pp. 695-700). |

## 3. Justificación de agrupaciones

1. **Capítulos 1 y 2 agrupados en `espacios-vectoriales-y-bases`:** ambos constituyen el bloque fundacional de estructura de espacio vectorial finito-dimensional (axiomas, subespacios, combinación lineal, independencia, bases y dimensión).
2. **Capítulos 4, 5 y 8 agrupados en `valores-y-vectores-propios`:** en Axler, el Capítulo 4 (*Polynomials*, 12 pp.) existe únicamente como herramienta previa para el polinomio mínimo del Capítulo 5, y el Capítulo 8 extiende directamente la teoría espectral a autovectores generalizados, forma de Jordan y traza.
3. **Capítulos 3, 6, 7 y 9 como secciones propias:** cada uno cubre un pilar de gran peso computacional (matrices/dualidad, ortogonalidad/mínimos cuadrados, descomposiciones QR/Cholesky/SVD y formas bilineales/determinantes/tensores).

## 4. Cobertura de segundas fuentes independientes (nivel A o B)

- **Con segunda fuente independiente A/B en definiciones centrales:** `aplicaciones-lineales-y-matrices`, `valores-y-vectores-propios`, `espacios-con-producto-interno`, `operadores-y-descomposiciones` y `formas-bilineales-determinantes-y-tensores` (apoyadas en `SRC:bishop-2006-prml` [A] y/o `SRC:halko-2011-randomness` [B]).
- **Fuente única:** `espacios-vectoriales-y-bases` queda en `fuente-unica` (`SRC:axler-2024-ladr`), ya que `SRC:axler-2020-mira` comparte autor y `boyd_vmls.pdf` (Cambridge UP) se excluye por no contar con aprobación normativa en `PROTOCOLO.md` §2.
