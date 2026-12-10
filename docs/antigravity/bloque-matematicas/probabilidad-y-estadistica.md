# Fuentes para el capítulo: Probabilidad y estadística computacional

## 1. Fuente que da el esquema

### Datos bibliográficos y de verificación

- **Cita completa:** Maña, Carlos (2017). *Three Lectures on Probability and Statistics*. Departamento de Investigación Básica, CIEMAT (Madrid). Notas de curso de posgrado en arXiv (`arXiv:1610.05590v3`).
- **DOI:** No aplica (identificador persistente de arXiv: `arXiv:1610.05590`).
- **URL exacta de la copia legible:** `https://arxiv.org/pdf/1610.05590.pdf` (ficha en `https://arxiv.org/abs/1610.05590`)
- **Alojamiento:** `arxiv.org` (dominio admitido de Capa 1).
- **Nivel propuesto y justificación:** **Nivel A** (como manual/curso extenso de posgrado en acceso abierto en `arxiv.org`, 171 páginas PDF, 165 páginas de contenido numerado). A diferencia de manuales puramente teóricos o puramente aplicados, articula de forma autocontenida y con rigor matemático los tres pilares exactos del capítulo: (1) teoría axiomática de la probabilidad y teoremas límite, (2) inferencia estadística (bayesiana y contraste con la escuela frecuentista) y (3) estadística computacional y simulación de Monte Carlo (generadores pseudoaleatorios, bootstrap, muestreo por importancia, MCMC, Metropolis-Hastings y Gibbs).
- **Versión:** Versión `arXiv:1610.05590v3 [physics.data-an]` (10 de enero de 2017), basada en el curso semestral de doctorado de la Universidad Complutense de Madrid y preparada para la CERN Latin-American School of High Energy Physics (2017). Todas las referencias se citan por la paginación impresa de este documento (págs. 1-165).
- **Verificación de capa de texto:** Verificada con `pypdf` sobre el archivo descargado (171 páginas PDF, 15.931.767 bytes). Capa de texto nativa y legible en las páginas muestreadas (págs. PDF 1, 3, 6, 11, 21 con 176, 4135, 0 [página en blanco de separación], 2889 y 1438 caracteres respectivamente).

### Índice completo de capítulos y secciones (literal de la fuente, páginas verificadas en el PDF)

Fuente: página PDF 5 (numeración romana `iii` del documento; las páginas indicadas corresponden a la paginación impresa de las notas, verificadas en el cuerpo del PDF):

- **Lecture 1: Probability**
  - **1 The Elements of Probability $(\Omega, \mathcal{B}, \mu)$** (p. 1): Events and Sample Space (p. 1); $\sigma$-algebras and Measurable Spaces (p. 3); Set Functions and Measure Space (p. 5); Probability Measure (p. 6); What is probability? (p. 7); Random Quantities (p. 8)
  - **2 Conditional Probability and Bayes Theorem** (p. 11): Statistically Independent Events (p. 12); Theorem of Total Probability (p. 14); Bayes Theorem (p. 15)
  - **3 Distribution Function** (p. 18): Discrete and Continuous Distribution Functions (p. 19); Radon-Nikodym Theorem (p. 19); Distributions in more dimensions, Marginal and Conditional Distributions (p. 23)
  - **4 Stochastic Characteristics** (p. 27): Mathematical Expectation (p. 27); Moments of a Distribution (p. 27); Position parameters (p. 29); Dispersion parameters (p. 30); Asymmetry and Peakiness (p. 30); Correlation Coefficient (p. 32); Information as a measure of independence (p. 33); The "Error Propagation Expression" (p. 34)
  - **5 Integral Transforms** (p. 34): The Fourier Transform (p. 34) [Inversion Theorem (p. 37), Changes of variable (p. 37), Sum of random quantities (p. 38), Moments of a distribution (p. 39)]; The Mellin Transform (p. 40) [Inversion (p. 40), Useful properties (p. 41), Some useful examples (p. 42), Distributions with support in $\mathbb{R}$ (p. 46)]
  - **6 Ordered Samples** (p. 47)
  - **7 Limit Theorems and Convergence** (p. 51): Chebyshev's Theorem (p. 51); Convergence in Probability - Weak Law of Large Numbers (p. 52); Almost Sure Convergence - Strong Law of Large Numbers (p. 53); Convergence in Distribution - Central Limit Theorem (p. 53); Convergence in $L^p$ Norm (p. 56); Uniform Convergence and Glivenko-Cantelli Theorem (p. 56); Divergence of measures (p. 62)
- **Lecture 2: Bayesian Inference**
  - **1 Elements of Parametric Inference** (p. 64)
  - **2 Exchangeable sequences** (p. 65)
  - **3 Predictive Inference** (p. 67)
  - **4 Sufficient Statistics** (p. 68)
  - **5 Exponential Family** (p. 69)
  - **6 Prior functions** (p. 70): Principle of Insufficient Reason (p. 70); Parameters of position and scale (p. 71); Covariance under reparameterizations (p. 75); The Fisher's Matrix (p. 76); Invariance under a Group of Transformations (p. 81); Conjugated Distributions (p. 85); Probability Matching Priors (p. 88); Reference Analysis (p. 92)
  - **7 Hierarchical Structures** (p. 97)
  - **8 Priors for discrete parameters** (p. 99)
  - **9 Constrains on parameters and priors** (p. 100)
  - **10 Decision Problems** (p. 101): Loss and Risk functions (p. 101); Hypothesis testing, Bayes Factor and BIC (p. 102); Point estimation (p. 106)
  - **11 Credible Regions** (p. 107)
  - **12 Bayesian vs Classical Philosophy** (p. 108): Confidence Intervals, Neyman Construction, Feldman-Cousins Confidence Belts
  - **13 Some worked examples:** Regression (p. 113); Characterization of a Possible Source of Events (p. 116); Anisotropies of Cosmic Rays (p. 118)
- **Lecture 3: Monte Carlo Methods**
  - **1 Pseudo-Random Sequences** (p. 125)
  - **2 Basic Algorithms** (p. 127): Inverse Transform (p. 127); Simulation of a Photomultiplier Tube (p. 130); Bootstrap (p. 132); Acceptance-Rejection (p. 132); Incorrect estimation of $\max_x\{p(x|\cdot)\}$ (p. 134); Weighted events (p. 135); Importance Sampling (p. 136); Stratified Sampling (p. 136); Decomposition of the probability density (p. 137)
  - **3 Everything at work** (p. 138): The Compton Scattering (p. 138); An incoming flux of particles (p. 143); Sampling some continuous distributions of interest (p. 145) (Beta, Cauchy, Chi-squared, Dirichlet, Generalized Dirichlet, Exponential, Gamma, Laplace, Logistic, Normal, Pareto, Snedecor, Student, Uniform, Weibull)
  - **4 Markov Chain Monte Carlo** (p. 148): Metropolis-Hastings (p. 150); Path Integrals in Quantum Mechanics (p. 154); Sampling from Conditionals and Gibbs Sampling (p. 160)
  - **5 Evaluation of definite integrals** (p. 162)
- **References** (p. 165)

---

## 2. Fuentes adicionales para contrastar definiciones centrales

### Fuente de contraste 1 (estrictamente Capa 1, Nivel A)

- **Cita completa:** Herzog, Michael H.; Francis, Gregory; Clarke, Aaron (2019). *Understanding Statistics and Experimental Design: How to Not Lie with Statistics*. Cham: Springer Nature Switzerland AG. Serie *Learning Materials in Biosciences*. ISBN 978-3-030-03498-6 (tapa blanda), ISBN 978-3-030-03499-3 (eBook).
- **DOI:** `10.1007/978-3-030-03499-3`
- **URL exacta de la copia legible:** `https://link.springer.com/content/pdf/10.1007/978-3-030-03499-3.pdf` (página del libro: `https://link.springer.com/book/10.1007/978-3-030-03499-3`)
- **Alojamiento:** `link.springer.com` (dominio admitido de Capa 1).
- **Nivel propuesto y justificación:** **Nivel A**. Libro de texto universitario oficial Open Access (CC BY-NC 4.0) publicado por Springer, basado en cursos de la EPFL. Es especialmente valioso para contrastar la perspectiva frecuentista de pruebas de hipótesis, p-valores, errores tipo I y II, comparaciones múltiples, potencia estadística, correlación, regresión y reproducibilidad experimental (aspectos que complementan la orientación bayesiana de Maña).
- **Versión:** Edición publicada oficial (2019, Open Access en SpringerLink).
- **Verificación de capa de texto:** Verificada con `pypdf` (146 páginas PDF, 3.527.516 bytes; págs. PDF 1, 3, 6, 11, 26 con 164, 1019, 2486, 3241 y 2492 caracteres legibles).
- **Localizadores precisos (paginación impresa verificada en el índice de las págs. PDF 9-11):**
  - Probabilidad básica, probabilidad condicional, teorema de Bayes y razón de momios (*odds ratio*): Cap. 1 (págs. 3-11).
  - Distribución muestral de la media, errores tipo I y II, p-valor y potencia: Cap. 3 (págs. 23-50; 3.2 págs. 26-38).
  - Contraste de hipótesis nula, pruebas t y enfoque no paramétrico: Cap. 4 (págs. 51-59).
  - Problema de pruebas múltiples, ANOVA, potencia y diseño experimental, covarianza, correlación y regresión: Caps. 5-8 (págs. 63-102).
  - Metaanálisis y crisis de replicación (sesgo de publicación, parada opcional, HARKing): Caps. 9-12 (págs. 105-139).

### Fuente de contraste 2 (estrictamente Capa 1, Nivel B)

- **Cita completa:** Betancourt, Michael (2018). *A Conceptual Introduction to Hamiltonian Monte Carlo*. Preprint en arXiv (`arXiv:1701.02434v2`).
- **DOI:** No aplica (identificador persistente de arXiv: `arXiv:1701.02434`).
- **URL exacta de la copia legible:** `https://arxiv.org/pdf/1701.02434.pdf` (ficha en `https://arxiv.org/abs/1701.02434`)
- **Alojamiento:** `arxiv.org` (dominio admitido de Capa 1).
- **Nivel propuesto y justificación:** **Nivel B**. Revisión de referencia en estadística computacional moderna sobre muestreo MCMC en alta dimensión (geometría de distribuciones de alta dimensión, algoritmo de Metropolis-Hastings, Monte Carlo Hamiltoniano, integradores simplécticos y diagnósticos de convergencia).
- **Versión:** Versión `arXiv:1701.02434v2 [stat.ME]` (16 de julio de 2018, 60 páginas).
- **Verificación de capa de texto:** Verificada con `pypdf` (60 páginas PDF, 1.673.324 bytes; págs. 1, 3, 6, 11, 26 con 1261, 3343, 2296, 2388 y 2569 caracteres legibles).
- **Localizadores precisos (verificados en el índice de la pág. 2 del PDF):**
  - Cálculo de esperanzas y geometría de distribuciones en alta dimensión: Sección 1 (págs. 3-8).
  - Cadenas de Markov Monte Carlo, comportamiento ideal/patológico y algoritmo de Metropolis-Hastings: Sección 2 (págs. 8-16; 2.4 págs. 15-16).
  - Fundamentos e implementación práctica de Hamiltonian Monte Carlo (ecuaciones de Hamilton, integradores simplécticos, NUTS y diagnósticos): Secciones 3-6 y Apéndice A (págs. 16-58).

### Fuente de contraste 3 (estrictamente Capa 1, Nivel A)

- **Cita completa:** Axler, Sheldon (2020). *Measure, Integration & Real Analysis*. Cham: Springer Nature Switzerland AG. Serie *Graduate Texts in Mathematics*, vol. 282. DOI `10.1007/978-3-030-33143-6`.
- **URL exacta de la copia legible:** `https://link.springer.com/content/pdf/10.1007/978-3-030-33143-6.pdf`
- **Alojamiento:** `link.springer.com` (dominio admitido de Capa 1).
- **Nivel propuesto y justificación:** **Nivel A** (edición publicada oficial Open Access en SpringerLink, CC BY-NC 4.0). Sirve para contrastar con máximo rigor axiomático los fundamentos de teoría de la medida aplicados a la probabilidad.
- **Verificación de capa de texto:** Verificada con `pypdf` (430 páginas PDF, 6.166.598 bytes; capa de texto nativa limpia).
- **Localizadores precisos (paginación impresa verificada en el índice de la pág. PDF 13):**
  - Espacios de probabilidad, eventos y variables aleatorias independientes, varianza y desviación estándar, probabilidad condicional y teorema de Bayes, funciones de distribución y densidad, y ley débil de los grandes números: Cap. 12 (*Probability Measures*, págs. 380-399).

---

## 3. Qué se buscó y no se encontró (o se descartó)

- **Belhaouari, S. B., Bensmail, H. y Mehrdoust, F. (2025), *Discrete Mathematics, Probability Theory and Stochastic Processes: For Applications in Engineering and Computer Science* (Springer, DOI `10.1007/978-3-031-80589-9`):** Aunque apareció citado como Open Access en buscadores, la descarga directa de `https://link.springer.com/content/pdf/10.1007/978-3-031-80589-9.pdf` devolvió la página HTML del libro bajo paywall (no es Open Access). Descartado.
- **Hastie, T., Tibshirani, R. y Friedman, J. (2009), *The Elements of Statistical Learning* (2.ª ed., Springer, DOI `10.1007/978-0-387-84858-7`):** Se intentó verificar la copia de los autores en `https://hastie.su.domains/ElemStatLearn/`, pero la portada HTML no expuso enlaces directos descargables a `.pdf` y las rutas habituales (`Papers/ESLII.pdf`, `printings/ESLII_print12.pdf`, `printings/ESLII_print12_toc.pdf`) devolvieron HTTP 404. Descartado por no haberse podido descargar y verificar su PDF directamente.
- **Wasserman, L. (2004), *All of Statistics* (Springer):** Bajo paywall en `link.springer.com`, sin copia legal de autor verificada en acceso abierto.
- **Blitzstein, J. K. y Hwang, J. (*Introduction to Probability*, CRC Press) y Grinstead, C. M. y Snell, J. L. (*Introduction to Probability*, AMS):** Publicados por editoriales que no figuran entre los 12 dominios de Capa 1; se priorizaron fuentes estrictamente alojadas en `arxiv.org` y `link.springer.com`.
