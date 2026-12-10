# Fuentes para el capítulo: Optimización

## 1. Fuente que da el esquema

### Datos bibliográficos y de verificación

- **Cita completa:** Bubeck, Sébastien (2015). *Convex Optimization: Algorithms and Complexity*. *Foundations and Trends in Machine Learning*, vol. 8, no. 3-4, pp. 231-358. Now Publishers.
- **DOI:** `10.1561/2200000050`
- **URL exacta de la copia legible:** `https://arxiv.org/pdf/1405.4980.pdf` (ficha en `https://arxiv.org/abs/1405.4980`)
- **Alojamiento:** `arxiv.org` (dominio admitido de Capa 1).
- **Nivel propuesto y justificación:** **Nivel A**. Se trata de una monografía extensa de referencia (128 páginas publicadas en *Foundations and Trends in Machine Learning*, 130 páginas en el PDF de arXiv) que sistematiza de forma autocontenida los fundamentos de convexidad, los modelos de oráculo (black-box), los métodos de plano de corte, gradiente y gradiente acelerado, descenso espejo, optimización estructurada (proximal, puntos de silla, puntos interiores) y optimización estocástica.
- **Versión:** Versión de autor `arXiv:1405.4980v2 [math.OC]` (16 de noviembre de 2015). Conserva la paginación publicada de la revista (pp. 231-358, con portadilla e índice en las páginas PDF 1-4 y comienzo del capítulo 1 en la p. 232, página PDF 5). No se conocen divergencias de contenido respecto a la edición impresa de *Foundations and Trends in Machine Learning* (2015); todas las referencias se citan por la paginación impresa que aparece en esta copia de arXiv.
- **Verificación de capa de texto:** Verificada con `pypdf` sobre el archivo descargado (130 páginas PDF, 1.163.209 bytes). Extracción limpia en las páginas muestreadas (págs. PDF 1, 3, 6, 11, 26 con 280, 1332, 1872, 1527 y 1806 caracteres legibles respectivamente).

### Índice completo de capítulos y secciones (literal de la fuente, páginas verificadas en el PDF)

Fuente: páginas PDF 2-3 (numeración romana `ii`-`iii` del índice; las páginas indicadas corresponden a la paginación impresa de la monografía, verificadas en el cuerpo del PDF):

- **1 Introduction** (p. 232)
  - 1.1 Some convex optimization problems in machine learning (p. 233)
  - 1.2 Basic properties of convexity (p. 234)
  - 1.3 Why convexity? (p. 237)
  - 1.4 Black-box model (p. 238)
  - 1.5 Structured optimization (p. 240)
  - 1.6 Overview of the results and disclaimer (p. 240)
- **2 Convex optimization in finite dimension** (p. 244)
  - 2.1 The center of gravity method (p. 245)
  - 2.2 The ellipsoid method (p. 247)
  - 2.3 Vaidya's cutting plane method (p. 250)
  - 2.4 Conjugate gradient (p. 258)
- **3 Dimension-free convex optimization** (p. 262)
  - 3.1 Projected subgradient descent for Lipschitz functions (p. 263)
  - 3.2 Gradient descent for smooth functions (p. 266)
  - 3.3 Conditional gradient descent, aka Frank-Wolfe (p. 271)
  - 3.4 Strong convexity (p. 276)
  - 3.5 Lower bounds (p. 279)
  - 3.6 Geometric descent (p. 284)
  - 3.7 Nesterov's accelerated gradient descent (p. 289)
- **4 Almost dimension-free convex optimization in non-Euclidean spaces** (p. 296)
  - 4.1 Mirror maps (p. 298)
  - 4.2 Mirror descent (p. 299)
  - 4.3 Standard setups for mirror descent (p. 301)
  - 4.4 Lazy mirror descent, aka Nesterov's dual averaging (p. 303)
  - 4.5 Mirror prox (p. 305)
  - 4.6 The vector field point of view on MD, DA, and MP (p. 307)
- **5 Beyond the black-box model** (p. 309)
  - 5.1 Sum of a smooth and a simple non-smooth term (p. 310)
  - 5.2 Smooth saddle-point representation of a non-smooth function (p. 312)
  - 5.3 Interior point methods (p. 318)
- **6 Convex optimization and randomness** (p. 329)
  - 6.1 Non-smooth stochastic optimization (p. 330)
  - 6.2 Smooth stochastic optimization and mini-batch SGD (p. 332)
  - 6.3 Sum of smooth and strongly convex functions (p. 334)
  - 6.4 Random coordinate descent (p. 338)
  - 6.5 Acceleration by randomization for saddle points (p. 342)
  - 6.6 Convex relaxation and randomized rounding (p. 343)
  - 6.7 Random walk based methods (p. 347)
- **Acknowledgements** (p. 349)
- **References** (p. 351)

---

## 2. Fuentes adicionales para contrastar definiciones centrales

### Fuente de contraste 1 (estrictamente Capa 1, Nivel B)

- **Cita completa:** Bottou, Léon; Curtis, Frank E.; Nocedal, Jorge (2018). *Optimization Methods for Large-Scale Machine Learning*. *SIAM Review*, vol. 60, no. 2, pp. 223-311.
- **DOI:** `10.1137/16M1080173` (versión publicada en *SIAM Review*; la copia leída es la versión de autor en arXiv).
- **URL exacta de la copia legible:** `https://arxiv.org/pdf/1606.04838.pdf` (ficha en `https://arxiv.org/abs/1606.04838`)
- **Alojamiento:** `arxiv.org` (dominio admitido de Capa 1).
- **Nivel propuesto y justificación:** **Nivel B**. Artículo de revisión (*survey*) de referencia en *SIAM Review* sobre optimización numérica a gran escala, con análisis riguroso del método de gradiente estocástico (SG), reducción de ruido (SVRG, SAGA, muestreo dinámico), métodos de segundo orden (Newton inexacto, quasi-Newton estocástico, Gauss-Newton, gradiente natural) y regularización.
- **Versión:** Versión de autor `arXiv:1606.04838v3 [stat.ML]` (8 de febrero de 2018; fecha en portada: 12 de febrero de 2018, 95 páginas). La paginación difiere de la versión maquetada de *SIAM Review* (pp. 223-311); todas las citas deben referirse a las páginas de esta copia de arXiv (pp. 1-95).
- **Verificación de capa de texto:** Verificada con `pypdf` (95 páginas PDF, 1.954.019 bytes; págs. 1, 3, 6, 11, 26 con 2625, 3423, 3710, 3721 y 2384 caracteres legibles).
- **Localizadores precisos (verificados en el índice de las págs. 1-2 del PDF):**
  - Planteamiento formal de problemas de optimización y contraste batch vs. estocástico: Sección 3 (*Overview of Optimization Methods*, págs. 13-20; en particular 3.1 págs. 13-15 y 3.2 págs. 15-16).
  - Análisis de convergencia de descenso por gradiente estocástico (objetivos fuertemente convexos y generales, complejidad computacional): Sección 4 (*Analyses of Stochastic Gradient Methods*, págs. 21-39; 4.2 págs. 25-30, 4.3 págs. 31-33, 4.4 págs. 34-36).
  - Reducción de varianza (SVRG, SAGA, promediado de iterados): Sección 5 (*Noise Reduction Methods*, págs. 40-49).
  - Métodos de segundo orden (Newton sin Hessiano explícito, quasi-Newton estocástico, Gauss-Newton, gradiente natural, escalado diagonal): Sección 6 (*Second-Order Methods*, págs. 50-67).
  - Momentum, métodos acelerados y descenso por coordenadas: Sección 7 (*Other Popular Methods*, págs. 68-73).
  - Optimización de modelos regularizados (ISTA, métodos proximales de Newton): Sección 8 (*Methods for Regularized Models*, págs. 74-81).

### Fuente de contraste 2 (estrictamente Capa 1, Nivel B)

- **Cita completa:** Garrigos, Guillaume; Gower, Robert M. (2024). *Handbook of Convergence Theorems for (Stochastic) Gradient Methods*. Preprint en arXiv.
- **DOI:** No aplica (preprint de referencia en `arxiv.org`, versión `v3` de marzo de 2024).
- **URL exacta de la copia legible:** `https://arxiv.org/pdf/2301.11235.pdf` (ficha en `https://arxiv.org/abs/2301.11235`)
- **Alojamiento:** `arxiv.org` (dominio admitido de Capa 1).
- **Nivel propuesto y justificación:** **Nivel B**. Manual técnico de referencia en `arxiv.org` con definiciones autocontenidas (diferenciabilidad, funciones Lipschitz, convexidad, convexidad fuerte, condición de Polyak-Łojasiewicz, suavidad, subdiferencial y operador proximal) y demostraciones completas de tasas de convergencia y complejidad para 9 familias de métodos de gradiente y gradiente estocástico.
- **Versión:** Preprint de autor `arXiv:2301.11235v3 [math.OC]` (9 de marzo de 2024; fecha en portada: 12 de marzo de 2024, 84 páginas).
- **Verificación de capa de texto:** Verificada con `pypdf` (84 páginas PDF, 1.123.169 bytes; págs. 1, 3, 6, 11, 26 con 1908, 2836, 1713, 2272 y 1919 caracteres legibles).
- **Localizadores precisos (verificados en el índice de las págs. 3-5 del PDF):**
  - Definiciones de Jacobiano, gradiente, Hessiano, funciones Lipschitz, convexidad, convexidad fuerte, Polyak-Łojasiewicz y suavidad: Sección 2 (*Theory: Smooth functions and convexity*, págs. 6-13).
  - Convergencia de descenso por gradiente (convexo, fuertemente convexo, Polyak-Łojasiewicz): Sección 3 (*Gradient Descent*, págs. 14-19).
  - Convergencia de SGD, minibatch SGD y momentum estocástico: Secciones 5, 6 y 7 (págs. 25-43).
  - Teoría no suave (subdiferencial y operador proximal) y métodos proximales / subgradiente: Secciones 8, 9, 11 y 12 (págs. 43-71).
  - Tabla resumen de teoremas y complejidades: Tabla 1 (pág. 5).

### Fuente complementaria (nota de admisión sobre Capa 1)

- **Cita completa:** Boyd, Stephen; Vandenberghe, Lieven (2004). *Convex Optimization* (7.ª reimpresión con correcciones, 2009). Cambridge University Press. ISBN 978-0-521-83378-3.
- **URL exacta de la copia legible:** `https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf` (página oficial del libro: `https://web.stanford.edu/~boyd/cvxbook/`)
- **Alojamiento:** Universidad de Stanford (`web.stanford.edu`), copia legal gratuita publicada por los propios autores.
- **Estatus respecto a Capa 1 (requiere nota de admisión):** Aunque es el manual estándar de referencia mundial en optimización convexa (Nivel A por calidad académica) y la copia está alojada legalmente en un dominio universitario `.edu` por sus autores, la editorial publicada (Cambridge University Press) no forma parte de los 12 dominios editoriales de Capa 1. Se documenta aquí como contraste complementario sujeto a aprobación explícita del usuario; el esquema principal (Bubeck) y las dos fuentes de contraste anteriores (Bottou et al., Garrigos y Gower) cumplen Capa 1 de forma estricta.
- **Verificación de capa de texto:** Verificada con `pypdf` (714 páginas PDF, 6.881.335 bytes; texto real legible en el índice de las págs. PDF 7-10 y en el cuerpo, p. ej. pág. PDF 15 con 2747 caracteres y pág. PDF 26 con 3074 caracteres).
- **Localizadores precisos (paginación impresa verificada en el índice de las págs. PDF 7-10):**
  - Conjuntos convexos e hiperplanos separadores: Cap. 2 (págs. 21-59).
  - Funciones convexas y conjugadas: Cap. 3 (págs. 67-112).
  - Problemas de optimización convexa (LP, QP, GP, SDP): Cap. 4 (págs. 127-188).
  - Dualidad lagrangiana y condiciones de optimalidad KKT: Cap. 5 (págs. 215-272; condiciones de optimalidad en 5.5, págs. 241-248).
  - Algoritmos de minimización sin restricciones, con restricciones de igualdad y métodos de punto interior: Caps. 9, 10 y 11 (págs. 457-621).

---

## 3. Qué se buscó y no se encontró (o se descartó)

- **Nocedal, J. y Wright, S. J. (2006), *Numerical Optimization* (2.ª ed., Springer):** Obra de referencia en optimización numérica publicada por Springer, pero bajo paywall en `link.springer.com` y sin versión de autor legal verificada en acceso abierto.
- **Nesterov, Y. (2018), *Lectures on Convex Optimization* (2.ª ed., Springer):** Bajo paywall en `link.springer.com`; descartada por falta de copia legal abierta verificable.
- **Manuales generales de optimización en Open Access en `link.springer.com`:** Se buscaron libros de texto introductorios o generales de optimización en acceso abierto bajo `10.1007/978-*`; los títulos OA localizados en SpringerLink corresponden a monografías especializadas (por ejemplo, *Branch-and-Price*, DOI `10.1007/978-3-031-96917-1`, centrada en programación lineal entera mixta y generación de columnas, o guías de ajuste de hiperparámetros en R), insuficientes para dar el esquema general de un capítulo de Optimización.
- **Gallier, J. y Quaintance, J., *Fundamentals of Optimization Theory with Applications to Machine Learning*:** Aunque los autores alojan borradores en `cis.upenn.edu/~jean`, la obra está publicada por World Scientific (editorial fuera de la lista de Capa 1), por lo que se priorizaron las fuentes estrictamente en `arxiv.org`.
