# Diseño: de atlas a libro digital de Ingeniería Informática

Fecha: 2026-12-08. Estado: para aprobación (revisado tras la lectura de un revisor independiente).

## 1. Intención

El explorador actual (`dist/atlas.html`) presenta el pozo de conocimiento como una lámina anatómica con fichas que muestran la maquinaria de verificación: estados, etiquetas epistémicas y veredictos. El usuario quiere otra cosa: **un libro digital para aprender Ingeniería Informática**. Debe leerse como un libro de texto (partes, capítulos y secciones, con una jerarquía visual clara) y no como un formato de páginas escaneadas.

El rigor heredado de la skill explicame se mantiene: cada afirmación sale de una fuente filtrada y pasa una verificación independiente. Pero queda por debajo, como las notas y la bibliografía de un buen manual, y no a la vista en cada página.

Motivo de la migración técnica: el usuario pidió TypeScript y un framework frontend actual, y lo que quiere ganar con ello son **visuales más ricos**: mejor jerarquía, claridad sobre qué secciones hay y sobre cómo funciona el sistema de aprendizaje.

## 2. Objetivos

1. Un libro navegable con índice lateral persistente. El índice muestra la parte abierta, el capítulo actual y sus secciones, con la sección actual marcada.
2. Un flujo de lectura claro:
   - una franja de cabecera de capítulo con lo que conviene haber leído antes y a qué capítulos lleva;
   - una barra de avance de lectura;
   - un enlace al tramo anterior y al siguiente al final de cada sección.
3. Fuentes como notas al margen, a la altura de la frase, en escritorio. En el móvil pasan al final de cada sección.
4. Una página «Cómo usar este libro» que explica la organización, las notas y cómo se verifica el contenido.
5. Temario mínimo basado en la malla del usuario (sección 6). Es un suelo, no un techo.
6. Todo el código en TypeScript: el libro y la herramienta del pozo.
7. Mantener el pozo (`kb/`) como fuente de verdad, y la verificación independiente como requisito para que algo entre en el libro.

## 3. No objetivos (en esta entrega)

- Escribir los 25 capítulos. Esta entrega construye el libro y redacta en prosa solo los capítulos que ya tienen contenido verificado. Los demás aparecen con su esquema y la marca «en preparación».
- Ejercicios, tarjetas de repaso o repetición espaciada. Se pueden añadir después; el diseño no debe impedirlo.
- Cuentas de usuario, servidor o publicación web.
- Rellenar los mapeos ACM CCS y traducir los títulos de los subtemas del SWEBOK (pendientes del PROTOCOLO §9 que siguen pendientes).

## 4. Anti-objetivos (fracaso aunque funcione)

- Prosa con afirmaciones que no remiten a una afirmación verificada del pozo.
- Que la maquinaria (estados, veredictos, etiquetas) vuelva a dominar la página.
- Aspecto de páginas escaneadas o de PDF.
- Contenido de fuentes que no pasan el filtro del PROTOCOLO §2.
- Perder el funcionamiento sin conexión.

## 5. Restricciones

- **Un único archivo HTML que funcione sin conexión** (`dist/libro.html`), con fuentes tipográficas, datos y código incrustados. Sin peticiones de red.
- `kb/` sigue siendo la fuente de verdad. El HTML se genera y nunca se edita a mano.
- Todas las reglas actuales del PROTOCOLO se mantienen: IDs opacos sin reutilizar, fuentes con localizador, verificador independiente y estados de nodo.
- Español, sin rayas largas. Accesible: teclado, foco visible, `prefers-reduced-motion`, contraste suficiente.
- Node 24 (ya instalado). Primera vez que el proyecto usa dependencias de npm.
- Sin coautoría de Claude en commits ni documentos, según las preferencias globales del usuario.

## 6. Temario

El orden sigue los semestres de la malla del usuario. Los talleres se integran en su capítulo. «Antes» y «lleva a» son una propuesta editorial y se declaran como tal, igual que las rutas actuales.

| Parte | Capítulos |
|---|---|
| I. Matemáticas | 1 Fundamentos matemáticos · 2 Álgebra lineal · 3 Cálculo diferencial e integral · 4 Probabilidad y estadística computacional · 5 Optimización |
| II. Programación y algoritmos | 6 Fundamentos de programación · 7 Algoritmos · 8 Estructuras de datos · 9 Programación avanzada |
| III. La máquina y los datos | 10 Hardware y arquitectura de computadores · 11 Sistemas operativos · 12 Redes de computadores · 13 Bases de datos |
| IV. Inteligencia artificial | 14 Inteligencia artificial |
| V. Ingeniería de software | 15 Panorama de la ingeniería de software · 16 Requisitos · 17 Modelamiento y diseño · 18 Arquitectura · 19 Construcción · 20 Pruebas · 21 Calidad · 22 Mantenimiento y evolución · 23 Configuración y operaciones · 24 Proceso y gestión de proyectos · 25 Desarrollo web y móvil · 26 Experiencia de usuario · 27 Ciberseguridad |
| VI. La profesión | 28 Ética y legislación · 29 Tecnologías emergentes |

Los capítulos 19, 22, 23 y 24 no están en la malla. Se añaden porque son áreas del SWEBOK pertinentes para un ingeniero informático, y la malla es un suelo, no un techo (decisión del autor del diseño).

Quedan fuera: inglés, formación fundamental y cristiana, bienestar, comunicación, economía y finanzas, negocios, optativos y título. También física (decisión del autor del diseño; el usuario no la pidió expresamente) y el área de Economía de la ingeniería de software, por coherencia con la exclusión de economía. Fundamentos de ingeniería (SWEBOK cap. 18) no tiene capítulo propio: sus afirmaciones pueden citarse desde otros capítulos.

**De dónde salen el orden y los «antes» y «lleva a».** La malla que el usuario compartió como captura en la conversación (8 semestres) da el orden de los ramos, pero no declara prerrequisitos. El orden de los capítulos sigue los semestres. Los «antes» y «lleva a» son una propuesta editorial inspirada en ese orden. `indice.json` lo declara en un campo `naturaleza`, como hoy `kb/rutas/swe.json`.

Capítulos con contenido verificado hoy: 16 Requisitos (ATL:00002), 18 Arquitectura (ATL:00003), 20 Pruebas (ATL:00006) y 21 Calidad (ATL:00013). Las 14 áreas restantes del SWEBOK tienen afirmaciones en estado `fuente-unica`. Pueden alimentar capítulos, pero un capítulo solo deja de estar «en preparación» cuando su prosa está verificada (sección 8).

## 7. Enfoques considerados

**Modelo de contenido**

- *Elegido:* prosa en Markdown por capítulo, con notas al pie que apuntan a afirmaciones del pozo (`[^ATL:00006#a7]`). El validador rechaza cualquier nota que no resuelva a una afirmación con veredicto `respaldada`.
- *Descartado:* generar el texto concatenando afirmaciones. La lectura sale entrecortada.
- *Descartado:* citar las fuentes directamente en la prosa. Se pierde la verificación frase a frase.

**Tecnología**

- *Elegido por el usuario (A):* Svelte 5 + Vite + TypeScript, empaquetado en un único HTML con `vite-plugin-singlefile`. Svelte trae transiciones integradas y D3 sirve para las figuras. Conserva el archivo único y el funcionamiento sin conexión. Coste: el archivo crece con el libro.
- *Descartado (B):* Astro + MDX como sitio de varias páginas. Escala mejor, pero rompe el archivo único y exige un servidor o publicarlo.

**Maquetación** (elegida en maquetas por el usuario)

- Mezcla de A y B. De A: índice lateral y notas al margen. De B: franja de antes y después, barra de avance y paso al tramo siguiente.
- Tipografía: Fraunces con el eje SOFT al máximo para títulos, Literata para el texto y Nunito Sans para la interfaz (índice, migas, franjas y notas). Las tres tienen licencia OFL y se incrustan.

## 8. Diseño

### 8.1 Estructura del repositorio

```
kb/                      (sin cambios en lo existente)
  libro/
    indice.json          partes y capítulos: clave, número, título, parte, nodos que cubre (cubre),
                         antes/lleva-a y naturaleza (editorial)
    capitulos/
      requisitos.md      prosa con frontmatter, secciones con estado y notas [^ATL:xxxxx#aN]
      ...
herramientas/
  atlas.ts               la CLI actual pasada a TypeScript (Node 24 ejecuta .ts sin compilar)
  libro/                 lectura de Markdown, resolución de notas y validación del libro
  plantillas/            verificador.md y un nuevo verificador-prosa.md
src/                     la aplicación Svelte
  App.svelte, componentes (Indice, Capitulo, Seccion, NotaMargen, FranjaCapitulo,
  BarraAvance, Buscador, Portada, MapaLibro, ComoUsar)
  lib/ (rutas, avance, sonido, tipos)
  estilos/ (tokens, tipografía)
package.json, tsconfig.json, vite.config.ts, svelte.config.js
dist/libro.html          generado
```

Se retiran `app/` y `dist/atlas.html` cuando el libro los sustituya.

### 8.2 Capítulos, secciones e identificadores

- **Los capítulos no son nodos de la ontología.** Viven solo en `kb/libro/indice.json`, con una clave propia y estable (`cap-pruebas`) que no es un ID ATL. Así no se fuerzan equivalencias dudosas entre capítulos y áreas del SWEBOK, que no se podrían deshacer porque los IDs ATL no se reutilizan.
- Cada capítulo declara en `cubre` los nodos ATL cuyo contenido usa: ninguno, uno o varios. Por ejemplo, Modelamiento y diseño cubre ATL:00004 y ATL:00012, y Pruebas cubre ATL:00006.
- La ontología (`kb/estructura/`) no cambia en esta entrega. Cuando se investigue un tema sin nodo (por ejemplo, Álgebra lineal), se crea con el flujo §5 de siempre. Si hace falta, se añade entonces un campo raíz «Informática» por encima de «Ingeniería de software», según PROTOCOLO §3.
- Los números de capítulo son de presentación y se pueden reordenar. Las claves no cambian.
- **Archivo de capítulo:** `kb/libro/capitulos/<clave>.md`, con frontmatter `clave`, `titulo` y `entradilla` (una frase que dice qué se aprende).
- **Secciones:** encabezados `##` con un identificador estable (`{#pruebas-que-demuestra}`). Cada sección tiene su propio estado, `en-preparacion` o `publicada`. Una sección publicada tiene prosa verificada (8.4). Una en preparación muestra solo su título y, en su lugar, el aviso «Sección en preparación».
- **Estado del capítulo:** se deriva de sus secciones. Está «publicado» si tiene al menos una sección publicada; en otro caso, «en preparación». El índice muestra las secciones en preparación atenuadas. El avance de lectura cuenta solo las secciones publicadas.
- **Esquemas:** solo se escriben a partir de un índice leído en una fuente, como exige PROTOCOLO §3. Para la Parte V, el esquema sale de los temas del SWEBOK que ya están en `kb/estructura/`. Para los capítulos sin fuente leída (matemáticas, sistemas operativos, redes, IA, entre otros), se muestra «Esquema pendiente de investigar», sin secciones inventadas.
- **Notas:** se escriben `[^ATL:00006#a7]`. Al compilar, cada nota se resuelve a las fuentes de esa afirmación (etiqueta y localizador) y se muestra en el margen. Varias afirmaciones en una frase dan una sola nota con varias referencias.

### 8.2 bis Material didáctico que no es afirmación

PROTOCOLO §7 ya admite tres clases de texto que no son afirmaciones verificadas. El libro las conserva como bloques marcados, para que el lector sepa qué es cada cosa:

- `:::analogia` («Una forma de verlo»): incluye siempre «Dónde falla». No introduce hechos nuevos.
- `:::para-pensar`: preguntas que no contrabandean afirmaciones sin respaldo.
- `:::interpretacion`: lo inferido por el autor, rotulado como tal. Es la parte «Interpretación» de la mirada crítica.

Estos bloques están exentos de la regla de «al menos una nota por párrafo», pero no de la verificación de prosa. El verificador comprueba que no afirmen hechos que no estén en las afirmaciones citadas en la sección, y que la analogía diga dónde falla.

### 8.3 Reglas del validador (nuevas)

1. Toda nota resuelve a una afirmación existente con veredicto `respaldada`. Si no, es un error.
2. Todo párrafo de prosa de una sección `publicada` lleva al menos una nota, salvo los bloques didácticos (8.2 bis) y los párrafos marcados como transición (`<!-- transicion -->`). Una transición solo enlaza ideas y no contiene hechos.
3. Una sección pasa a `publicada` solo si todos sus párrafos y bloques tienen veredicto `fiel` en la verificación de prosa (8.4). Si se edita un párrafo, su veredicto vuelve a pendiente. Para detectarlo, el veredicto guarda un hash del texto.
4. Las claves de capítulo y de sección son únicas. `antes`, `lleva-a` y `cubre` apuntan a capítulos y nodos existentes.

### 8.4 Verificación de la prosa

Nuevo paso en el flujo §5 del PROTOCOLO. `atlas.ts paquete-prosa <clave>` genera un paquete con cada párrafo y el texto de las afirmaciones que cita. Un subagente independiente, con `verificador-prosa.md`, comprueba si el párrafo dice algo que no está en sus afirmaciones o pierde matices. Veredictos por párrafo: `fiel`, `parcial` o `infiel`. Los resultados se guardan en `verificacion/` y se aplican con `aplicar`.

Las afirmaciones nuevas que haga falta crear siguen el flujo de siempre: fuente filtrada, ficha y verificador de afirmaciones.

### 8.5 Interfaz

- **Barra superior:** título del libro, buscador (atajo `/`) y botón de sonido. Debajo, la barra de avance de lectura del capítulo.
- **Índice lateral:** partes plegables, capítulos numerados y secciones del capítulo abierto; la sección visible se marca al hacer scroll. Los capítulos en preparación aparecen atenuados con su esquema. Al pie del índice está «Cómo usar este libro». En el móvil, el índice es un cajón.
- **Capítulo:** número, título y entradilla. La franja de cabecera muestra «Conviene haber leído» y «Lleva a» con enlaces. La prosa va en una columna de medida cómoda (unos 65 a 75 caracteres), con las notas en el margen derecho alineadas con su llamada. Al final de cada sección, enlaces al tramo anterior y al siguiente.
- **Portada:** título, cómo está organizado y el **mapa del libro**, una figura interactiva (SVG y D3) con los capítulos por partes y sus prerrequisitos editoriales. Sustituye a la lámina anatómica como figura principal: el paso a visuales más ricos se concentra aquí.
- **Cómo usar este libro:** página de texto. Explica partes y orden, qué es una nota y cómo leerla, que todo se verifica de forma independiente (y el límite de eso: el verificador comprueba que la fuente lo dice, no que la fuente tenga razón), qué significa «en preparación» y cómo se guarda el avance.
- **Crecimiento del libro:** en cada sección en preparación o esquema pendiente hay un botón discreto, «Copiar petición de investigación». Copia el texto que inicia el flujo §5 (`Investiga ... siguiendo PROTOCOLO.md`), igual que hacía el explorador.
- **Apéndices:**
  - «Bibliografía»: todas las fuentes, con su nivel.
  - «Temario del SWEBOK»: los 593 subtemas, con enlace al capítulo que los cubre cuando existe.

  Así nada del pozo queda inaccesible al retirar el explorador. La ruta de estudio `kb/rutas/swe.json` queda sustituida por el orden del libro y se retira.
- **Avance:** sección leída al llegar a su final, guardado en `localStorage`. El índice muestra los capítulos completados.
- **Rutas:** hash del tipo `#/pruebas/pruebas-que-demuestra`. Los enlaces al hash antiguo `#/mapa/ATL:xxxxx` redirigen al capítulo correspondiente.
- **Sonido:** se conserva el módulo WebAudio actual (roce, hoja, marca), más discreto, desactivable y apagado con movimiento reducido.
- **Estilo:** paleta actual (papel #f1ebe0, tinta #2a231e, umber #2a211b, oxblood #8e3b2f, brass #c0924a, olive #6f7552). Fraunces para títulos, Literata para el texto, Nunito Sans para la interfaz y Cascadia Mono para código e IDs. Sin efectos de brillo ni emojis.

### 8.6 Compilación y comandos

- `node herramientas/atlas.ts validar`: reglas actuales más las de 8.3.
- `node herramientas/atlas.ts compilar`: valida, escribe `src/generado/libro.json` (índice, prosa ya convertida a HTML con notas resueltas, fuentes) y ejecuta `vite build` para producir `dist/libro.html`.
- `npm run dev`: servidor de desarrollo de Vite. `.claude/launch.json` se actualiza.
- `npm test`: Vitest para validador, resolución de notas y conversión de Markdown. `npm run check` ejecuta `svelte-check` y `tsc`.
- El resto de comandos (`estado`, `nuevo-id`, `buscar`, `paquete`, `aplicar`) se conservan con el mismo comportamiento.

### 8.7 Documentación

`PROTOCOLO.md` se actualiza:

- §1: estructura.
- §5: el flujo gana el paso de redactar la prosa y verificarla.
- §6: esquema del capítulo.
- §7: reglas de redacción de prosa (párrafos con nota, matices conservados, sin datos nuevos fuera de las afirmaciones).
- §8: comandos.

`README.md` y `CLAUDE.md` se ajustan a lo anterior.

### 8.8 Contenido de esta entrega

- Capítulos 16 Requisitos, 18 Arquitectura, 20 Pruebas y 21 Calidad: las secciones que permiten sus afirmaciones verificadas, redactadas en prosa y con su verificación de prosa. El resto de sus secciones, en preparación.
- Los demás capítulos, en preparación: con esquema si hay índice leído (Parte V) o con «Esquema pendiente de investigar».
- Apéndices de bibliografía y temario del SWEBOK. Se retiran `app/`, `dist/atlas.html` y `kb/rutas/swe.json`.
- Página «Cómo usar este libro» y portada con el mapa.

## 9. Decidido por el usuario

- Libro digital, no fichas ni escaneo. El rigor queda por debajo.
- Temario mínimo según su malla, sin ramos no pertinentes.
- Maquetación: mezcla de A y B.
- Tipografía: Fraunces y Literata.
- Tecnología: Svelte 5 + Vite + TypeScript en un único HTML.

## 10. Decidido por el autor del diseño (corregible)

- Orden de capítulos por semestre de la malla; «antes» y «lleva a» como propuesta editorial. Física y Economía de la ingeniería de software fuera. Ética y legislación dentro.
- Cuatro capítulos que no están en la malla: Construcción, Mantenimiento y evolución, Configuración y operaciones, y Proceso y gestión de proyectos.
- Los capítulos viven en `kb/libro/indice.json` con claves propias, no como nodos ATL.
- Estado por sección. Esquemas solo desde índices leídos; si no hay, «Esquema pendiente de investigar».
- Bloques didácticos marcados (analogía, para pensar, interpretación), exentos de nota pero verificados.
- El libro sustituye al explorador: botón de petición de investigación y apéndices de bibliografía y temario.
- Nunito Sans para la interfaz y Cascadia Mono para código.
- Prosa en Markdown con notas a afirmaciones, y verificación de prosa por párrafo.
- Portada con mapa interactivo en lugar de la lámina.
- Se conserva el sonido, más discreto.
- Avance por sección, sin ejercicios en esta entrega.

## 11. Queda a criterio de quien construya

- Librerías concretas de Markdown (por ejemplo, markdown-it con plugin de notas) y la organización interna de los componentes.
- El algoritmo de colocación de notas al margen cuando se solapan.
- El diseño exacto de la figura del mapa, dentro del estilo descrito.
- Cómo se prueba la interfaz, más allá de Vitest y la revisión en el navegador.
