# Protocolo del Atlas

Este documento es la memoria del sistema. Cualquier sesión de Claude que trabaje en el atlas lo lee entero antes de tocar `kb/`. Si una regla de aquí choca con lo que parezca razonable en el momento, gana la regla: existe para que el pozo no se degrade entre conversaciones.

## 1. Qué es

Un pozo de conocimiento verificado sobre informática, empezando por la ingeniería de software, y un libro digital para aprender Ingeniería en Informática que se escribe sobre él (`dist/libro.html`). El pozo y los capítulos de `kb/libro/` son la fuente de verdad; el libro se genera a partir de ellos y nunca se edita a mano.

```
kb/
  registro.json          contador de IDs y lista de IDs retirados
  fuentes.json           registro bibliográfico (una entrada por fuente, con nivel A-D)
  estructura/            la ontología: un archivo por área (ka01.json ... ka18.json) y campo.json
  contenido/             una ficha por nodo investigado (ATL-00006.json)
  indices/               índices de fuentes extraídos tal cual (p. ej. el índice del SWEBOK)
  libro/indice.json      partes y capítulos del libro (orden, antes/lleva a, nodos ATL que cubre cada uno)
  libro/capitulos/       un capítulo por archivo Markdown (requisitos.md ...)
  libro/verificacion/    veredictos de la verificación de prosa, por capítulo
src/                     la app del libro (Svelte 5 + TypeScript)
herramientas/atlas.ts    validar, compilar, reservar IDs, preparar y aplicar verificaciones
herramientas/plantillas/ instrucciones para los subagentes verificadores (fichas y prosa)
verificacion/            paquetes y resultados de verificación (trazabilidad)
dist/libro.html          el libro compilado (un único archivo, sin peticiones de red)
```

## 2. Fuentes: tres capas (heredadas de la skill explicame)

**Capa 1. Filtro mínimo, no se negocia.** Solo se admiten:

- material que aporte el alumno (PDF, Drive);
- conectores académicos, si están conectados (alphaXiv, SciSpace);
- WebSearch con `allowed_domains` fijado a: arxiv.org, dl.acm.org, ieeexplore.ieee.org, link.springer.com, sciencedirect.com, semanticscholar.org, openreview.net, aclanthology.org, nature.com, pnas.org, jstor.org, dblp.org.

**Excepción documentada: fuentes normativas primarias.** Un estándar o cuerpo de conocimiento publicado por el propio organismo que lo emite (IEEE Computer Society, ISO, ACM) se admite desde su dominio oficial, porque es la fuente primaria del propio estándar. Hoy la única fuente admitida por esta vía es el SWEBOK v4.0a. Cada excepción se anota en el campo `admision` de su entrada en `fuentes.json`.

**Excepción documentada: copias legales de artículos de venues admitidos.** Si el dominio del editor de la lista (por ejemplo, dl.acm.org) bloquea la lectura automática, se admite una copia pública y legal de la misma versión publicada, alojada por una universidad o por el autor. No se eluden verificaciones anti-bot ni CAPTCHAs, y no se usan sitios de copias no autorizadas. El nivel de la fuente es el de la versión publicada, y la `url` y el campo `admision` dicen de dónde salió la copia. Autorizada por el usuario el 2026-12-08.

**Excepción documentada: versiones de autor de obras publicadas por editores admitidos.** La versión de autor (preprint, manuscrito o notas previas) de un libro o artículo que después publicó un editor o venue de la lista recibe el nivel de la obra publicada, si está alojada en un dominio admitido (p. ej. arxiv.org) o en la página de una universidad o del autor. Se cita siempre por la sección y la página de la copia que se leyó, no por las de la edición publicada, y el campo `admision` dice que es una versión de autor y en qué se sabe que difiere. Autorizada por el usuario el 2026-12-09.

**Excepción documentada: libros publicados alojados por una universidad con permiso del editor.** La versión publicada de un libro de un editor de la lista (p. ej. Springer), alojada por la universidad del autor con permiso del editor, se admite con el nivel de la obra. El campo `admision` dice de dónde sale la copia y qué permiso consta. (Autorizada por el usuario el 2026-12-09; primer caso: Marsden y Weinstein 1985 en CaltechAUTHORS.)

**Excepción documentada: CS2023 como fuente normativa del capítulo de inteligencia artificial.** El informe *Computer Science Curricula 2023* (ACM, IEEE-CS y AAAI), alojado en csed.acm.org, se admite con nivel A como fuente normativa para el esquema y las definiciones del área *Artificial Intelligence*, igual que el SWEBOK para las áreas de ingeniería de software. (Autorizada por el usuario el 2026-12-09.)

No se usan foros, blogs, wikis, tutoriales, páginas de empresas ni búsquedas sin filtro de dominio.

**Capa 2. Juicio de calidad.** Cada fuente lleva un nivel:

- A: libro de texto universitario estándar (edición vigente), paper seminal, cuerpo de conocimiento oficial;
- B: survey o tutorial publicado en un venue revisado;
- C: paper revisado por pares;
- D: preprint sin revisión; solo complementa y siempre se rotula como tal.

Para un principiante se parte de A o B.

**Capa 3. Cruce y verificación independiente.** Ver §5. Quien redacta no verifica su propio texto.

Límite honesto: el verificador comprueba que la fuente respalda la afirmación, no que la fuente tenga razón. Por eso existen la capa 2 y la mirada crítica.

## 3. Ontología e identificadores

- Formato: `ATL:` seguido de cinco dígitos (`ATL:00006`). El ID es opaco: no codifica capítulo ni jerarquía.
- Un ID **nunca se reutiliza**. Para crear nodos se reserva con `node herramientas/atlas.ts nuevo-id [n]`. Si un nodo se elimina, su ID pasa a `registro.retirados`.
- Tipos: `campo` > `area` > `tema` > `subtema`, y `concepto` para nodos que no vienen del índice de una fuente (por ejemplo, "acoplamiento"). Un concepto cuelga del tema donde mejor encaja y declara sus relaciones.
- Cada fuente lleva `etiqueta`, un nombre corto para la interfaz (p. ej. "Böhme 2018 (STADS)").
- `titulo.en` es el título literal de la fuente; `titulo.es` es traducción propia (puede ser `null`, entonces se muestra el original).
- `mapeos` enlaza el nodo con clasificaciones reales: `swebok_v4a` (capítulo y sección) y `acm_ccs2012` (código numérico de la ACM CCS 2012). **Un mapeo solo se escribe si se ha leído en la fuente.** Hoy todos los `acm_ccs2012` están en `null` porque dl.acm.org bloqueó la lectura automática; ver §9.
- `relaciones`: `relacionada`, `prerrequisito`, `parte-de`, `contrasta-con`. Toda relación lleva `fuente` con `ref` y `loc`. Las relaciones sin fuente no existen.

## 4. Estados de un nodo

| Estado | Criterio |
|---|---|
| `esqueleto` | Solo estructura: título y lugar en el índice. No tiene archivo en `contenido/`. |
| `fuente-unica` | Tiene ficha con contenido de una sola fuente, y cada afirmación ha pasado la verificación independiente contra su pasaje. |
| `verificado` | Todas las afirmaciones respaldadas y las centrales apoyadas en al menos dos fuentes independientes (nivel A o B). El validador lo exige. |
| `disputado` | Dos fuentes de calidad discrepan en algo central. Se presentan ambas posturas y de dónde nace la diferencia. |

El estado solo sube cuando se cumplen sus criterios; el validador rechaza un `verificado` que no los cumple.

## 5. Flujo "investiga X"

Cuando el usuario pida investigar un nodo (el libro genera la petición en cada sección en preparación: `Investiga ATL:00174 «...» siguiendo PROTOCOLO.md`):

1. **Situar.** `node herramientas/atlas.ts buscar <texto o ID>`. Si el tema no existe, reserva ID(s) con `nuevo-id` y añade el nodo a la estructura del área que corresponda (tipo `concepto` si no viene de un índice).
2. **Buscar fuentes** siguiendo la capa 1. Para conceptos centrales, al menos dos fuentes independientes. Abre cada enlace antes de citarlo y comprueba que dice lo que vas a afirmar.
3. **Registrar** cada fuente nueva en `kb/fuentes.json` (id `SRC:autor-anio-palabra`, nivel, cita completa, url/doi/isbn, fecha de consulta).
4. **Redactar la ficha** en `kb/contenido/ATL-xxxxx.json` (esquema en §6), con tus palabras sobre el planteamiento de la fuente. Las afirmaciones nacen con `verificacion.veredicto: "pendiente"`.
5. **Verificar por separado.**
   - `node herramientas/atlas.ts paquete ATL:xxxxx` genera `verificacion/ATL-xxxxx.paquete.json`.
   - Lanza un subagente con `herramientas/plantillas/verificador.md`. Recibe **solo** el paquete y el texto de las fuentes, nunca tu borrador ni tu razonamiento.
   - Guarda su resultado en `verificacion/ATL-xxxxx.resultado.json` y aplícalo con `node herramientas/atlas.ts aplicar verificacion/ATL-xxxxx.resultado.json`.
6. **Corregir.** Las `parcial` se reescriben y vuelven a `pendiente`; las `no_respaldada` se corrigen o se eliminan. Repite el paso 5 solo con las corregidas.
7. **Fijar el estado** según §4 y añadir una línea al `historial` de la ficha.
8. **Escribir la prosa del libro** (§7 bis) en el capítulo que cubre el nodo, si las afirmaciones respaldadas permiten publicar alguna sección.
9. **Validar y compilar:** `node herramientas/atlas.ts compilar`. Si hay errores, no se compila.
10. **Informar al usuario** de qué entró, con qué fuentes, qué quedó pendiente y en qué estado queda el nodo.

Si no hay fuente que pase el filtro, no se escribe contenido: se dice qué se buscó y qué no se encontró, y se anota en `vacios` del nodo padre.

## 6. Esquema de una ficha de contenido

```json
{
 "id": "ATL:00006",
 "estado": "fuente-unica",
 "actualizado": "AAAA-MM-DD",
 "resumen": "Explicación breve con palabras propias (mínimo 80 caracteres).",
 "afirmaciones": [{
   "id": "a1",
   "texto": "Una sola idea comprobable.",
   "estatus": "Demostrado | Evidencia empírica | Convención o estándar | Consenso de manuales | Disputado o abierto",
   "fuentes": [{ "ref": "SRC:...", "loc": "cap. 5, p. 5-1" }],
   "verificacion": { "veredicto": "pendiente | respaldada | parcial | no_respaldada", "fecha": null, "metodo": null }
 }],
 "adaptacion": { "texto": "Analogía construida solo con lo que dicen las fuentes.", "donde_falla": "Obligatorio." },
 "para_pensar": ["Una o dos preguntas socráticas."],
 "mirada_critica": "Supuestos, límites, discrepancias.",
 "vacios": ["Lo que no se encontró o falta investigar."],
 "siguiente_lectura": [{ "ref": "SRC:...", "loc": "cap. 5, secc. 3" }],
 "historial": [{ "fecha": "AAAA-MM-DD", "cambio": "Qué cambió y por qué." }]
}
```

## 7. Reglas de redacción

- Ninguna afirmación sin fuente con localizador (capítulo, página o sección).
- Afirmaciones atómicas: una idea por afirmación, para poder verificarla sola. Conserva las matizaciones de la fuente ("suele", "en algunos ciclos"); perderlas es el fallo más común.
- Palabras propias. Citas textuales solo si hacen falta, de menos de 15 palabras y una por fuente.
- La analogía (adaptación didáctica) no introduce hechos nuevos y siempre dice dónde falla.
- Las preguntas no contrabandean afirmaciones sin respaldo.
- Lo inferido se rotula como interpretación y va en `mirada_critica`, no en `afirmaciones`.
- Español claro, sin rayas largas (—).
- El orden de los capítulos y sus relaciones «antes» y «lleva a» son una propuesta editorial y `kb/libro/indice.json` lo declara en `naturaleza`.

## 7 bis. Prosa del libro

- Un capítulo es `kb/libro/capitulos/<clave>.md` con frontmatter `clave`, `titulo` y `entradilla`, y está en `kb/libro/indice.json`.
- Una sección es `## Título {#id}` (en preparación, sin prosa) o `## Título {#id .publicada}`. Solo se esbozan secciones sacadas de una fuente leída (p. ej. los temas del SWEBOK). Si desarrolla un tema del pozo, lleva su ID: `{#proceso-de-pruebas .atl-00251}`; ese nodo debe estar bajo lo que cubre el capítulo, y la petición de investigación de la sección usa ese ID.
- La prosa usa **solo** afirmaciones `respaldada`. Cada párrafo de una sección publicada lleva su nota `[^ATL:00006#a7]` y conserva los matices de la afirmación. Un párrafo de enlace sin hechos va precedido de `<!-- transicion -->`.
- La adaptación, «para pensar» y la interpretación de `mirada_critica` van en bloques `:::analogia` (con «**Dónde falla:**»), `:::para-pensar` y `:::interpretacion`.
- Verificación de prosa: `node herramientas/atlas.ts paquete-prosa <clave>`; un subagente nuevo con `herramientas/plantillas/verificador-prosa.md` recibe **solo** el paquete y escribe `verificacion/prosa-<clave>.resultado.json`; se aplica con `aplicar`, que contrasta cada veredicto con el paquete que vio el verificador (`prosa-<clave>….paquete.json`, junto al resultado) y rechaza los bloques que cambiaron desde entonces. Los bloques `parcial` o `infiel` se reescriben y se verifican de nuevo solo ellos (`paquete-prosa <clave> <salida>` incluye solo los que no tienen un «fiel» vigente).
- La clave de cada bloque sale de su contenido, así que añadir o mover un párrafo no invalida los veredictos de los demás. No se admite texto antes del primer `##`, una sección `.publicada` vacía ni imágenes en la prosa (el libro no hace peticiones de red).
- Una sección publicada exige «fiel» vigente en todos sus bloques. El veredicto guarda una huella del texto del bloque y del texto de las afirmaciones que cita (en un bloque didáctico, las de toda la sección): editar el párrafo o reescribir una de esas afirmaciones lo invalida.

## 8. Comandos

```
node herramientas/atlas.ts estado          resumen del pozo
node herramientas/atlas.ts validar         comprueba todas las reglas
node herramientas/atlas.ts compilar        valida, genera src/generado/libro.json y dist/libro.html
node herramientas/atlas.ts nuevo-id 3      reserva tres IDs
node herramientas/atlas.ts buscar pruebas  busca por título o ID
node herramientas/atlas.ts paquete ATL:00006
node herramientas/atlas.ts aplicar verificacion/ATL-00006.resultado.json
node herramientas/atlas.ts paquete-prosa pruebas
node herramientas/atlas.ts aplicar verificacion/prosa-pruebas.resultado.json
npm test                                    pruebas (Vitest)
npm run check                               tipos (svelte-check y tsc)
npm run dev                                 el libro en modo desarrollo (Vite)
```

## 9. Pendientes conocidos

- **ACM CCS 2012.** dl.acm.org devuelve 403 a la lectura automática. Para rellenar `acm_ccs2012`, hay que leer el árbol en un navegador (por ejemplo, el panel de navegador de la app) o que el usuario aporte el XML SKOS de la CCS; después, cada código se anota solo si se ha leído.
- **Títulos de subtemas.** Los 593 subtemas solo tienen el título original en inglés.
- **Segunda fuente.** En `verificado`: Pruebas de software (ATL:00006; SWEBOK, Zhu, Hall y May 1997, Bertolino 2007, más Böhme 2018 como complemento) Requisitos de software (ATL:00002; SWEBOK, Nuseibeh y Easterbrook 2000, Cheng y Atlee 2007) Calidad del software (ATL:00013; SWEBOK, Yan et al. 2019, Galli et al. 2020; las definiciones de calidad siguen con una sola fuente) y Arquitectura de software (ATL:00003; SWEBOK, Perry y Wolf 1992, Garlan 2000). Las otras 14 áreas siguen en `fuente-unica`: su contenido sale de la introducción de cada capítulo del SWEBOK. Para pasar a `verificado` necesitan una segunda fuente independiente de nivel A o B.
- **Libro.** Publicados en parte: Fundamentos matemáticos, Requisitos, Arquitectura, Pruebas y Calidad. Los otros 24 capítulos están en preparación; los que no cubren ningún nodo del pozo (p. ej. Panorama y los capítulos de áreas que el SWEBOK no trata) aún no tienen esquema y piden investigarlo.
- **Temas en boga.** La parte VII recoge temas de actualidad. Las señales que los motivan (redes, noticias) están en `docs/actualidad/`: orientan qué investigar, pero no son fuentes y no se citan. El capítulo 30 (`ingenieria-desplegada-en-el-cliente`) tiene su esquema desde el 2026-12-23: área ATL:00771 con cuatro temas (ATL:00772 rol, ATL:00773 requisitos, ATL:00774 MCP, ATL:00775 RAG), 42 afirmaciones respaldadas y prosa fiel, todo en `fuente-unica`. Es el capítulo con fuentes más débiles: el rol y los requisitos se apoyan en Bhatnagar 2026 (IEEE RE, nivel C, solo resumen y primer párrafo, porque el texto completo exige iniciar sesión) y en un preprint (Liu et al. 2026, nivel D); MCP, en un preprint (Hou et al. 2025, nivel D, porque dl.acm.org bloqueó la lectura con una verificación anti-bot que no se eludió) y en el resumen de Nandish et al. (Springer, nivel C); RAG, en Fan et al. 2024 (KDD, nivel B, versión larga de autor) y en un preprint (Gao et al. 2024, nivel D). Para subirlo hace falta leer completo a Bhatnagar, confirmar la versión publicada de Hou et al., leer la versión de KDD de Fan et al. y conseguir una fuente de nivel A o B para el flujo de indexación, recuperación y generación. Las afirmaciones de moda de la nota de `docs/actualidad/` (demanda del rol, certificaciones) no se usaron.
- **Vista de la máquina.** El área Fundamentos de computación (ATL:00017) es el punto de enlace previsto con una vista de arquitectura, sistemas operativos y redes.
- **Texto del SWEBOK.** El PDF se lee desde la `url` de `fuentes.json`. Para verificar, extrae el texto con `pdftotext` y dáselo al verificador.
- **Temas investigados.** Se investigan en el orden del libro (capítulo 1 en adelante, tema a tema del SWEBOK). Hecho: Lógica básica (ATL:00666, `fuente-unica`: Gallier respalda los operadores, De Morgan, los cuantificadores y las variables libres y ligadas, pero la proposición, la tabla de verdad, la tautología y el predicado solo tienen el SWEBOK; Halpern et al. 2001, en versión de los autores, respalda las aplicaciones) y Técnicas de demostración (ATL:00669, `verificado`: SWEBOK y Gallier en las técnicas; De Millo, Lipton y Perlis 1979 aporta la discusión, disputada, sobre cómo se aceptan las demostraciones). Conjuntos, relaciones y funciones (ATL:00674, `verificado`: las definiciones centrales tienen el SWEBOK y las notas de Gallier 2008, versión de autor del libro de Springer de 2011; Codd 1970 respalda relación y función). Grafos y árboles (ATL:00678, `fuente-unica`: SWEBOK y Gallier en grafo, grafo dirigido, grados y árbol; el camino, los árboles binarios, los de búsqueda y los recorridos solo tienen el SWEBOK). Máquinas de estados finitos (ATL:00681, `fuente-unica`: la máquina con salidas solo tiene el SWEBOK; Gruber y Holzer 2014 respaldan el autómata finito y su equivalencia con las expresiones regulares). Gramáticas (ATL:00682), Teoría de números (ATL:00684), Fundamentos de conteo (ATL:00689), Probabilidad discreta (ATL:00690), Precisión numérica (ATL:00691), Estructuras algebraicas (ATL:00692), Cálculo (ATL:00695) y Avances recientes (ATL:00696), todos `fuente-unica`: investigados en paralelo por agentes (Sonnet) con fichas y borradores, integrados y verificados por subagentes independientes el 2026-12-09. Fuentes nuevas: Chomsky 1956 (copia del autor), Rivest et al. 1978 (copia del autor), Goldberg 1991 (copia legal en ENS Lyon), Marsden y Weinstein 1985 (Caltech), Lander et al. 2001, Kriegeskorte y Douglas 2018, Alser et al. 2021, y tres preprints de nivel D rotulados (Gerbessiotis, Grinberg, Hopkins). Las fuentes de nivel D llevan «(preprint, sin revisión)» en su etiqueta. Capítulo 1 completo. Capítulo 14 (Inteligencia artificial): área ATL:00731 con 13 temas (ATL:00732 a ATL:00744) en el orden de las 12 unidades de CS2023 (AI-ML partida en dos); fichas y borradores redactados por Antigravity (encargo 3, `docs/antigravity/bloque-ia/`), integrados por Claude y verificados por subagentes independientes (336 afirmaciones respaldadas y 167 bloques de prosa fieles) el 2026-12-09; todos `fuente-unica`. Capítulos 2 a 5 (Álgebra lineal, Cálculo diferencial e integral, Probabilidad y estadística computacional, Optimización): áreas ATL:00745, ATL:00752, ATL:00759 y ATL:00765 con 22 temas (ATL:00746 a ATL:00770 salvo las áreas); fichas y borradores redactados por Antigravity (`docs/antigravity/bloque-matematicas/`, 425 afirmaciones), integrados por Claude el 2026-12-10 y verificados por subagentes independientes (todas las afirmaciones respaldadas tras corregir las que salieron parciales, y todos los bloques de prosa fieles tras varias rondas de reescritura); todos `fuente-unica`. Fuentes nuevas: Axler 2020 y 2024, Herzog et al. 2019, Marsden y Weinstein 1985 (cálculo II), Baydin et al. 2018, Bottou et al. 2018, Bubeck 2015, Halko et al. 2011 y tres preprints de nivel D rotulados (Betancourt, Garrigos, Maña). Siguiente: capítulo 6. Antigravity busca fuentes candidatas para los temas siguientes en `docs/antigravity/` (ver su `encargo.md`); lo que proponga pasa por el flujo del §5 como cualquier otra fuente. La segunda fuente para las definiciones de matemáticas discretas es Gallier (arXiv:0805.0585v1), admitido por la excepción de versiones de autor; con él subió ATL:00669 a `verificado`. ATL:00666 sigue esperando una fuente para la semántica (proposición, tabla de verdad, tautología).
