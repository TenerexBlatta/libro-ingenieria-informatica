# Libro digital de Ingeniería Informática: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** sustituir el explorador `dist/atlas.html` por un libro digital en un único HTML sin conexión. La prosa va en Markdown, y cada nota al pie apunta a una afirmación verificada del pozo. Todo el código queda en TypeScript.

**Architecture:**
- La CLI del pozo pasa a TypeScript y Node 24 la ejecuta sin compilar.
- Un módulo nuevo `herramientas/libro/` lee `kb/libro/` (índice y capítulos en Markdown), valida las notas y la verificación de prosa, y genera `src/generado/libro.json`.
- Una aplicación Svelte 5 + Vite lee ese JSON y `vite-plugin-singlefile` la empaqueta en `dist/libro.html`.

**Tech Stack:** Node 24 (type stripping), TypeScript 5, Svelte 5 (runes), Vite, vite-plugin-singlefile, markdown-it, d3 (solo los módulos de fuerza o jerarquía que haga falta), Vitest, svelte-check, @fontsource-variable/fraunces, @fontsource-variable/literata y @fontsource-variable/nunito-sans.

**Spec:** `docs/superpowers/specs/2026-12-08-libro-digital-design.md`. Léela antes de cada tarea; el plan la da por conocida.

## Global Constraints

- Salida: un único archivo `dist/libro.html`, con fuentes, datos y código incrustados. **Cero peticiones de red** al abrirlo.
- `kb/` es la fuente de verdad. El HTML se genera y nunca se edita a mano. Las reglas actuales de `PROTOCOLO.md` siguen vigentes: IDs `ATL:00000` opacos y nunca reutilizados, fuentes con localizador, verificador independiente y estados de nodo.
- Texto de interfaz y contenido en español, sin rayas largas (—).
- Paleta:
  - papel `#f1ebe0`
  - tinta `#2a231e`
  - umber `#2a211b`
  - bone `#e2d5bf`
  - oxblood `#8e3b2f`
  - brass `#c0924a`
  - olive `#6f7552`
- Tipografía:
  - títulos: Fraunces con `font-variation-settings: "SOFT" 100`
  - texto: Literata
  - interfaz: Nunito Sans
  - código e IDs: `"Cascadia Mono", Consolas, monospace`
- Sin brillos, neón ni emojis. Foco visible, navegable con teclado y `prefers-reduced-motion` respetado (sin animaciones y sin sonido).
- Medida de lectura: entre 65 y 75 caracteres.
- Node 24.x. La CLI se ejecuta con `node herramientas/atlas.ts`. El código TS de `herramientas/` usa solo sintaxis borrable (`erasableSyntaxOnly`), con importaciones relativas terminadas en `.ts`.
- El proyecto **no es un repositorio git**. Cada tarea termina con un punto de control (tests y `validar` en verde) en lugar de un commit. Si el usuario inicializa git y pide commits, van solo a su nombre, sin `Co-Authored-By` ni menciones a Claude.

## Review Focus

1. **Una nota apunta a una afirmación que después pasa a `parcial` o desaparece.** `validar` debe fallar y nombrar el capítulo, la sección y la nota. Test en la Tarea 4.
2. **Se edita un párrafo ya verificado.** Su hash cambia, la sección deja de poder estar `publicada` y `validar` falla hasta que se vuelva a verificar. Test en la Tarea 4.
3. **Enlaces viejos a `#/mapa/ATL:00006`, o un hash desconocido.** El primero redirige al capítulo que cubre ese nodo; si ninguno lo cubre, a la portada. El segundo lleva a la portada. Test en la Tarea 6.
4. **`localStorage` no disponible o con basura** (modo privado o JSON corrupto). El libro funciona y el avance queda vacío. Test en la Tarea 7.
5. **Búsqueda con tildes y mayúsculas.** «tecnica» encuentra «Técnicas de prueba». Test en la Tarea 8.

---

### Task 1: Toolchain y CLI del pozo en TypeScript

**Files:**
- Create:
  - `package.json` (`"type": "module"`; scripts `test`, `check`, `dev`, `build`)
  - `tsconfig.json` (`strict`, `noEmit`, `allowImportingTsExtensions`, `erasableSyntaxOnly`, `module`/`moduleResolution` `nodenext`)
  - `herramientas/atlas.ts`
  - `herramientas/kb/tipos.ts`
  - `herramientas/kb/cargar.ts`
  - `herramientas/kb/validar.ts`
  - `herramientas/kb/verificacion.ts`
  - `herramientas/kb/compilar-atlas.ts` (temporal, se borra en la Tarea 10)
- Test:
  - `herramientas/kb/validar.test.ts`
  - fixtures en `herramientas/kb/__fixtures__/kb-min/` (un campo, un área, una ficha con dos fuentes A y B, `registro.json`, `fuentes.json`)
- Delete: `herramientas/atlas.mjs`, al final de la tarea, cuando la versión TS dé la misma salida.

**Interfaces:**
- Produces:
  - `tipos.ts`: tipos `Registro`, `Fuente`, `Nodo`, `Afirmacion`, `Ficha` y `Kb = { registro, fuentes, nodos, origen: Map<string,string>, contenido: Map<string, Ficha & {_archivo:string}>, rutas }`. Constantes `ESTADOS`, `ESTATUS`, `TIPOS`, `NIVELES` y `VEREDICTOS`, con los mismos valores que `atlas.mjs`.
  - `cargar.ts`: `cargar(raiz = RAIZ): Kb` y `RAIZ: string`.
  - `validar.ts`: `validar(kb: Kb): { errores: string[]; avisos: string[] }`. Mismas reglas y mensajes que `atlas.mjs:53-145`.
  - `verificacion.ts`: `paquete(kb, id, salida?)`, `aplicar(kb, archivo)`, `nuevoId(cant)`. Mismo formato de JSON que hoy.

- [ ] **Step 1: Instalar dependencias de desarrollo.** `npm i -D typescript vitest @types/node` y comprobar que `npx vitest --version` responde.
- [ ] **Step 2: Escribir los tests que fallan.** En `validar.test.ts`:
  - `test('el kb mínimo valida sin errores')`: `expect(validar(cargar(FIX)).errores).toEqual([])`.
  - `test('verificado con una sola fuente A/B es error')`: en el fixture, cambiar la ficha a una sola fuente y esperar un error que contenga `"dos fuentes distintas de nivel A o B"`.
  - `test('afirmación sin localizador es error')`: esperar un error que contenga `"sin localizador"`.
  - `test('ID mayor o igual que registro.siguiente es error')`.
- [ ] **Step 3: Ejecutar `npx vitest run herramientas/kb`.** Esperado: FAIL, porque los módulos no existen.
- [ ] **Step 4: Portar el código.** Pasar `atlas.mjs` a los módulos de arriba, tipado, sin cambiar el comportamiento. `cargar` recibe la raíz para poder apuntar a los fixtures. `atlas.ts` conserva los comandos `estado`, `validar`, `compilar` (vía `compilar-atlas.ts`), `nuevo-id`, `buscar`, `paquete` y `aplicar`.
- [ ] **Step 5: Ejecutar `npx vitest run herramientas/kb`.** Esperado: PASS.
- [ ] **Step 6: Comprobar la equivalencia con el pozo real.** `node herramientas/atlas.ts validar` debe imprimir `Sin errores (2 aviso(s)).`, y `node herramientas/atlas.ts estado` lo mismo que la versión `.mjs`, que se compara antes de borrarla.
- [ ] **Step 7: Punto de control.** `npm test` y `node herramientas/atlas.ts validar` en verde. Borrar `atlas.mjs`.

### Task 2: Índice del libro y su validación

**Files:**
- Create:
  - `kb/libro/indice.json`
  - `herramientas/libro/tipos.ts`
  - `herramientas/libro/cargar.ts`
  - `herramientas/libro/validar.ts`
- Test: `herramientas/libro/validar.test.ts`, con un fixture `__fixtures__/libro-min/` encima de `kb-min`.

**Interfaces:**
- Consumes: `Kb` y `cargar()` de la Tarea 1.
- Produces:
  - `tipos.ts`:
    - `IndiceLibro = { naturaleza: string; partes: Parte[] }`
    - `Parte = { clave: string; numero: string; titulo: string; capitulos: CapituloIndice[] }`, con `numero` en romanos: "I" a "VI"
    - `CapituloIndice = { clave: string; numero: number; titulo: string; cubre: string[]; antes: string[]; llevaA: string[] }`
  - `cargar.ts`: `cargarLibro(raiz = RAIZ): Libro`, donde `Libro = { indice: IndiceLibro; capitulos: Map<string, CapituloFuente>; verificaciones: Map<string, VerificacionProsa> }`. Los dos mapas se llenan en las Tareas 3 y 4; aquí pueden quedar vacíos.
  - `validar.ts`: `validarLibro(kb: Kb, libro: Libro): { errores: string[]; avisos: string[] }`, que se ampliará en las Tareas 3 y 4.

- [ ] **Step 1: Escribir `kb/libro/indice.json`.** Las 6 partes y los 29 capítulos de la spec §6, con claves en kebab-case (`requisitos`, `arquitectura`, `pruebas`, `calidad`, …).
  - `naturaleza`: `"Propuesta editorial: el orden sigue los semestres de una malla de Ingeniería Informática; «antes» y «lleva a» no son prerrequisitos declarados por ninguna fuente."`
  - `cubre` de los capítulos con área SWEBOK:
    - `requisitos`: `["ATL:00002"]`
    - `arquitectura`: `["ATL:00003"]`
    - `modelamiento-y-diseno`: `["ATL:00004","ATL:00012"]`
    - `construccion`: `["ATL:00005"]`
    - `pruebas`: `["ATL:00006"]`
    - `configuracion-y-operaciones`: `["ATL:00007","ATL:00009"]`
    - `mantenimiento`: `["ATL:00008"]`
    - `proceso-y-gestion`: `["ATL:00010","ATL:00011"]`
    - `calidad`: `["ATL:00013"]`
    - `ciberseguridad`: `["ATL:00014"]`
    - `etica-y-legislacion`: `["ATL:00015"]`
    - `fundamentos-matematicos`: `["ATL:00018"]`
  - Antes de escribirlos, confirmar cada ID con `node herramientas/atlas.ts buscar <título>`.
  - El resto lleva `cubre: []`.
- [ ] **Step 2: Escribir los tests que fallan.**
  - `test('índice real válido')`: `validarLibro(cargar(), cargarLibro()).errores` vacío.
  - `test('clave de capítulo repetida es error')`.
  - `test('antes/llevaA a capítulo inexistente es error')`.
  - `test('cubre a nodo inexistente es error')`.
  - `test('sin naturaleza es error')`.
- [ ] **Step 3: Ejecutar `npx vitest run herramientas/libro`.** Esperado: FAIL.
- [ ] **Step 4: Implementar `cargarLibro` y `validarLibro`,** con las reglas de la spec §8.3, punto 4. Conectar `validarLibro` en `atlas.ts validar`: los errores de ambos validadores se suman.
- [ ] **Step 5: Ejecutar `npx vitest run herramientas/libro`.** Esperado: PASS.
- [ ] **Step 6: Punto de control.** `npm test` y `node herramientas/atlas.ts validar` en verde.

### Task 3: Capítulos en Markdown y resolución de notas

**Files:**
- Create: `herramientas/libro/markdown.ts`
- Modify: `herramientas/libro/cargar.ts` (lee `kb/libro/capitulos/*.md`), `herramientas/libro/validar.ts`
- Test: `herramientas/libro/markdown.test.ts`

**Interfaces:**
- Consumes: `Libro`, `Kb` y `validarLibro`.
- Produces:
  - `CapituloFuente = { clave: string; titulo: string; entradilla: string; secciones: SeccionFuente[] }`
  - `SeccionFuente = { id: string; titulo: string; estado: 'publicada' | 'en-preparacion'; bloques: Bloque[] }`
  - `Bloque = { clave: string; tipo: 'parrafo' | 'transicion' | 'analogia' | 'para-pensar' | 'interpretacion'; md: string; notas: string[][] }`
    - `clave` = `` `${capitulo}#${seccion}#${indice}` ``
    - `notas` es una lista de grupos: las notas pegadas forman un grupo
  - `parseCapitulo(clave: string, texto: string): CapituloFuente`
  - `renderBloque(b: Bloque, numeroInicial: number): { html: string; usadas: number }`: sustituye cada grupo por `<sup class="nota" id="ref-N"><a href="#nota-N">N</a></sup>`.

**Sintaxis que fija este plan:**
- Frontmatter YAML mínimo, entre `---`, con `clave`, `titulo` y `entradilla`.
- Sección: `## Título {#id}` está en preparación; `## Título {#id .publicada}` está publicada.
- Nota: `[^ATL:00006#a7]`. Las notas contiguas (`[^A][^B]`) forman un solo grupo.
- Bloques didácticos: `:::analogia` … `:::` (con una línea `**Dónde falla:**` dentro), `:::para-pensar` y `:::interpretacion`.
- Transición: un párrafo precedido por `<!-- transicion -->`.

- [ ] **Step 1: Instalar `markdown-it` y `@types/markdown-it`.**
- [ ] **Step 2: Escribir los tests que fallan.**
  - `test('separa secciones con id y estado')`: con dos `##`, uno `.publicada`, esperar `estados` igual a `['publicada','en-preparacion']`.
  - `test('agrupa notas contiguas')`: `"a.[^ATL:00006#a1][^ATL:00006#a7] b.[^ATL:00006#a2]"` da `notas` igual a `[["ATL:00006#a1","ATL:00006#a7"],["ATL:00006#a2"]]`.
  - `test('reconoce bloques didácticos y transiciones')`.
  - `test('renderBloque numera desde numeroInicial')`: con `numeroInicial = 3` y dos grupos, el HTML contiene `id="ref-3"` y `id="ref-4"` y `usadas` es `2`.
  - En `validar.test.ts`:
    - `test('nota a afirmación inexistente es error')`
    - `test('nota a afirmación no respaldada es error')`
    - `test('párrafo sin nota en sección publicada es error')`
    - `test('analogía sin "Dónde falla" es error')`
- [ ] **Step 3: Ejecutar `npx vitest run herramientas/libro`.** Esperado: FAIL.
- [ ] **Step 4: Implementar.** La regla inline de markdown-it reconoce `[^ATL:\d{5}#a\d+]`, sin definiciones de nota. En `validarLibro`, añadir las reglas 1 y 2 de la spec §8.3. Cada error nombra `capitulo#seccion` y la nota.
- [ ] **Step 5: Ejecutar `npx vitest run herramientas/libro`.** Esperado: PASS.
- [ ] **Step 6: Punto de control.** `npm test` y `validar` en verde. Todavía no hay capítulos reales.

### Task 4: Verificación de prosa

**Files:**
- Create:
  - `herramientas/libro/prosa.ts`
  - `herramientas/plantillas/verificador-prosa.md`
  - el directorio `kb/libro/verificacion/`
- Modify: `herramientas/atlas.ts` (comandos `paquete-prosa <clave> [salida]` y `aplicar` con detección del tipo), `herramientas/libro/validar.ts`, `herramientas/libro/cargar.ts`
- Test: `herramientas/libro/prosa.test.ts`

**Interfaces:**
- Consumes: `CapituloFuente`, `Bloque` y `Kb`.
- Produces:
  - `hashTexto(s: string): string`: SHA-256 en hex, 16 primeros caracteres, de `md` normalizado (espacios colapsados y recortado).
  - `paqueteProsa(kb, libro, clave): ItemProsa[]`, con `ItemProsa = { clave: string; tipo: Bloque['tipo']; texto: string; hash: string; afirmaciones: { clave: string; texto: string }[] }`.
    - Para los bloques didácticos, `afirmaciones` son todas las citadas en la sección.
    - El paquete incluye solo los bloques de las secciones `.publicada` cuyo veredicto falta o tiene otro hash.
  - `VerificacionProsa = { capitulo: string; bloques: Record<string, { veredicto: 'fiel' | 'parcial' | 'infiel'; hash: string; fecha: string; problema: string | null }> }`, guardado en `kb/libro/verificacion/<clave>.json`.
  - `aplicarProsa(archivoResultado: string): number`. El resultado es un array de `{ clave, veredicto, problema }`.
  - `aplicar` trata como prosa las claves con dos `#`, y como afirmación las demás.

- [ ] **Step 1: Escribir los tests que fallan.**
  - `test('hash estable ante espacios')`: `hashTexto('a  b\n') === hashTexto('a b')`.
  - `test('paquete incluye solo bloques sin veredicto vigente')`.
  - `test('aplicarProsa guarda veredicto y hash')`.
  - En `validar.test.ts`:
    - `test('sección publicada con un bloque sin veredicto fiel es error')`
    - `test('párrafo editado tras verificar invalida la sección')`, que cubre el punto 2 de Review Focus: alterar el `md` del fixture y esperar un error que contenga `"cambió desde su verificación"`.
    - `test('nota a afirmación que pasó a parcial es error')`, que cubre el punto 1 de Review Focus.
- [ ] **Step 2: Ejecutar `npx vitest run herramientas/libro`.** Esperado: FAIL.
- [ ] **Step 3: Implementar `prosa.ts`, conectar los comandos y la regla 3 de la spec §8.3.**
- [ ] **Step 4: Escribir `verificador-prosa.md`.** Mismo tono que `verificador.md`, en inglés para el subagente. El subagente recibe solo el paquete. Veredictos:
  - `fiel`: no afirma nada fuera de sus afirmaciones y conserva los matices.
  - `parcial`: añade, exagera o pierde un matiz.
  - `infiel`: contradice o inventa.
  - Para `analogia`, además, exige que diga dónde falla y que no introduzca hechos. Para `transicion`, que no contenga hechos.
  - Salida JSON: `[{"clave","veredicto","problema"}]`.
- [ ] **Step 5: Ejecutar `npx vitest run herramientas/libro`.** Esperado: PASS.
- [ ] **Step 6: Punto de control.** `npm test` y `validar` en verde.

### Task 5: Generación de los datos del libro

**Files:**
- Create:
  - `herramientas/libro/generar.ts`
  - `src/lib/datos.ts` (tipos compartidos por la CLI y la app)
- Modify: `herramientas/atlas.ts` (`compilar` escribe `src/generado/libro.json`; el HTML viejo se sigue generando hasta la Tarea 10)
- Test: `herramientas/libro/generar.test.ts`

**Interfaces:**
- Consumes: `Kb`, `Libro`, `parseCapitulo`, `renderBloque` y las verificaciones.
- Produces (`src/lib/datos.ts`):
  - `DatosLibro = { generado: string; naturaleza: string; partes: ParteD[]; capitulos: CapituloD[]; fuentes: FuenteD[]; temario: NodoTemario[] }`
  - `CapituloD = { clave; numero; parte; titulo; entradilla: string | null; estado: 'publicado' | 'en-preparacion'; antes: string[]; llevaA: string[]; secciones: SeccionD[]; esquemaPendiente: boolean; peticion: string }`
  - `SeccionD = { id; titulo; estado; html: string | null; notas: NotaD[]; peticion: string | null }`
  - `NotaD = { n: number; refs: { etiqueta: string; loc: string }[] }`: un grupo de notas, con las fuentes de todas sus afirmaciones y sin duplicados.
  - `FuenteD = { id; etiqueta; cita; nivel; url?; doi? }`
  - `NodoTemario = { id; titulo: string; tituloEn: string; capitulo: string | null; hijos: NodoTemario[] }`
  - `generarDatos(kb: Kb, libro: Libro): DatosLibro`

**Reglas que fija este plan:**
- La numeración de las notas reinicia en 1 en cada sección.
- Las secciones de un capítulo sin archivo `.md` salen de los nodos `tema` hijos de sus `cubre`, en estado `en-preparacion` y con `html: null`.
- Si `cubre` está vacío y no hay archivo, `esquemaPendiente: true` y `secciones: []`.
- Una sección del archivo `.md` en preparación muestra su título, sin prosa.
- `peticion` sigue el formato `` `Investiga ${claveOId} «${titulo}» siguiendo PROTOCOLO.md` ``. Usa el ID ATL del tema si existe, y si no, `capitulo#seccion`.
- `temario.capitulo` es la clave del capítulo cuyo `cubre` contiene el nodo o un ancestro suyo.

- [ ] **Step 1: Escribir los tests que fallan.**
  - `test('capítulo sin md ni cubre tiene esquema pendiente')`
  - `test('capítulo sin md con cubre toma sus temas como secciones en preparación')`
  - `test('notas reinician por sección y deduplican fuentes')`
  - `test('temario enlaza subtemas al capítulo del ancestro cubierto')`
  - `test('estado publicado si hay al menos una sección publicada')`
- [ ] **Step 2: Ejecutar `npx vitest run herramientas/libro/generar.test.ts`.** Esperado: FAIL.
- [ ] **Step 3: Implementar `generarDatos` y su escritura en `compilar`.** Añadir `src/generado/` a la lista de archivos generados que menciona el README.
- [ ] **Step 4: Ejecutar los tests y `node herramientas/atlas.ts compilar`.** Esperado: PASS, y `src/generado/libro.json` con 29 capítulos.
- [ ] **Step 5: Punto de control.**

### Task 6: Esqueleto de la aplicación, rutas y estilos base

**Files:**
- Create:
  - `vite.config.ts` (svelte y viteSingleFile; `build.outDir: 'dist'`; entrada `index.html`; nombre de salida final `dist/libro.html`, renombrado en el script `build` si el plugin no lo permite)
  - `svelte.config.js`
  - `index.html`
  - `src/main.ts`
  - `src/App.svelte`
  - `src/estilos/tokens.css`
  - `src/estilos/tipografia.css`
  - `src/lib/rutas.ts`
  - `src/lib/libro.ts` (carga de `libro.json` y búsquedas por clave)
  - `src/componentes/BarraSuperior.svelte`
  - `src/componentes/BarraAvance.svelte`
  - `src/componentes/Indice.svelte`
- Modify: `package.json` (`dev`: `vite`; `build`: `node herramientas/atlas.ts compilar`, que llama a `vite build` al final en la Tarea 10; `check`: `svelte-check && tsc`), `.claude/launch.json` (configuración `libro`: `npm run dev`, puerto 5173)
- Test: `src/lib/rutas.test.ts`

**Interfaces:**
- Consumes: `DatosLibro`.
- Produces:
  - `Ruta = { vista: 'portada' } | { vista: 'como-usar' } | { vista: 'bibliografia' } | { vista: 'temario' } | { vista: 'capitulo'; capitulo: string; seccion: string | null }`
  - `leerHash(hash: string, datos: DatosLibro): Ruta`
  - `escribirHash(r: Ruta): string`
  - Formatos de hash: `#/`, `#/como-usar`, `#/bibliografia`, `#/temario`, `#/<capitulo>` y `#/<capitulo>/<seccion>`.
  - `#/mapa/ATL:xxxxx` redirige al capítulo cuyo `cubre` contiene el nodo o su ancestro, usando `temario`.

- [ ] **Step 1: Instalar** `svelte`, `@sveltejs/vite-plugin-svelte`, `vite`, `vite-plugin-singlefile`, `svelte-check`, `@fontsource-variable/fraunces`, `@fontsource-variable/literata` y `@fontsource-variable/nunito-sans`.
- [ ] **Step 2: Escribir los tests que fallan.**
  - `test('hash de sección')`: `leerHash('#/pruebas/pruebas-que-demuestra')` da `{vista:'capitulo',capitulo:'pruebas',seccion:'pruebas-que-demuestra'}`.
  - `test('hash viejo del atlas redirige')`: `'#/mapa/ATL:00006'` da el capítulo `pruebas`.
  - `test('hash viejo de nodo no cubierto va a portada')`.
  - `test('hash desconocido va a portada')`.
  - `test('ida y vuelta')`: `leerHash(escribirHash(r)) == r`.
- [ ] **Step 3: Ejecutar `npx vitest run src/lib/rutas.test.ts`.** Esperado: FAIL.
- [ ] **Step 4: Implementar las rutas, el diseño en rejilla y los estilos base.**
  - Rejilla: índice de 260px, lectura y margen de notas de 220px. Por debajo de 960px el índice pasa a cajón y las notas van al final de la sección.
  - Fraunces: importar `@fontsource-variable/fraunces/full.css`, que incluye el eje SOFT.
  - Índice: partes plegables, capítulos numerados, secciones del capítulo abierto, la sección actual marcada, los capítulos en preparación atenuados y, al pie, «Cómo usar este libro». El aspecto se toma de la maqueta aprobada: `.superpowers/brainstorm/*/content/maquetacion-v2.html`.
- [ ] **Step 5: Ejecutar `npx vitest run src/lib/rutas.test.ts` y `npm run check`.** Esperado: PASS y 0 errores.
- [ ] **Step 6: Revisar en el navegador.** Arrancar `npm run dev` con la configuración `libro` y abrirlo. El índice muestra las 6 partes, no hay errores en la consola y en el móvil (375px) no hay desbordamiento horizontal.
- [ ] **Step 7: Punto de control.**

### Task 7: Vista de capítulo, notas al margen y avance

**Files:**
- Create:
  - `src/componentes/Capitulo.svelte`
  - `src/componentes/FranjaCapitulo.svelte`
  - `src/componentes/Seccion.svelte`
  - `src/componentes/NotasMargen.svelte`
  - `src/componentes/PeticionInvestigacion.svelte`
  - `src/lib/avance.ts`
- Test: `src/lib/avance.test.ts`

**Interfaces:**
- Consumes: `CapituloD`, `SeccionD`, `NotaD` y `Ruta`.
- Produces:
  - `crearAvance(almacen: Pick<Storage,'getItem'|'setItem'> | null): { leidas(): Set<string>; marcar(claveSeccion: string): void; capituloCompleto(c: CapituloD): boolean }`
  - Clave de almacenamiento: `libro.avance`, que guarda un array JSON de `capitulo#seccion`. Si el almacén es `null` o el JSON es inválido, el conjunto queda vacío y no se lanza ningún error.

- [ ] **Step 1: Escribir los tests que fallan.**
  - `test('marcar y leer')`
  - `test('almacén null no rompe')` y `test('JSON corrupto da conjunto vacío')`, que cubren el punto 4 de Review Focus.
  - `test('capítulo completo cuenta solo secciones publicadas')`
- [ ] **Step 2: Ejecutar `npx vitest run src/lib/avance.test.ts`.** Esperado: FAIL.
- [ ] **Step 3: Implementar `avance.ts` y los componentes.**
  - Cabecera: número, título y entradilla.
  - Franja: «Conviene haber leído» y «Lleva a», con enlaces y el texto de `naturaleza` en un `title`.
  - Prosa con `{@html seccion.html}`.
  - Notas al margen: alineadas con su `sup`, posicionadas tras medir en `onMount` y `resize`. Una nota que se solaparía se desplaza hacia abajo.
  - Al final de cada sección: enlaces a la anterior y a la siguiente, pasando de capítulo cuando toque.
  - Una sección se marca como leída cuando su final entra en pantalla (`IntersectionObserver`).
  - La barra de avance refleja el scroll del capítulo.
  - En las secciones en preparación y en el esquema pendiente aparece el botón «Copiar petición de investigación», que copia `peticion` con `navigator.clipboard` y confirma con un aviso breve.
  - Bloques didácticos con estilo propio y rótulos «Una forma de verlo», «Para pensar» e «Interpretación».
- [ ] **Step 4: Ejecutar los tests y `npm run check`.** Esperado: PASS.
- [ ] **Step 5: Revisar en el navegador** con un capítulo de prueba temporal, que se borra al terminar. Las notas quedan alineadas y sin solaparse en escritorio, y bajan al final de la sección en móvil. La sección marcada en el índice sigue al scroll y el avance persiste al recargar.
- [ ] **Step 6: Punto de control.**

### Task 8: Portada con mapa, «Cómo usar», apéndices, búsqueda y sonido

**Files:**
- Create:
  - `src/componentes/Portada.svelte`
  - `src/componentes/MapaLibro.svelte`
  - `src/componentes/ComoUsar.svelte`
  - `src/componentes/Bibliografia.svelte`
  - `src/componentes/Temario.svelte`
  - `src/componentes/Buscador.svelte`
  - `src/lib/buscar.ts`
  - `src/lib/sonido.ts` (portado de `app/app.js:58-110`, con las mismas voces `roce`, `toque`, `hoja`, `entrar`, `salir` y `marca`, el volumen bajado a la mitad y la clave `libro.sonido`)
- Test: `src/lib/buscar.test.ts`

**Interfaces:**
- Consumes: `DatosLibro` y `Ruta`.
- Produces:
  - `normalizar(s: string): string`: minúsculas y sin diacríticos (NFD, quitando `\p{M}`).
  - `buscar(datos: DatosLibro, q: string, max = 12): { ruta: Ruta; titulo: string; contexto: string }[]`: busca en títulos de capítulo y sección y en el texto plano de las secciones publicadas; los títulos van primero.

- [ ] **Step 1: Instalar `d3-hierarchy` y `d3-shape`,** o los módulos de d3 que el mapa necesite.
- [ ] **Step 2: Escribir los tests que fallan.**
  - `test('ignora tildes y mayúsculas')`: `buscar(d,'tecnica')` incluye «Técnicas de prueba». Cubre el punto 5 de Review Focus.
  - `test('títulos antes que texto')`.
  - `test('consulta vacía no devuelve nada')`.
- [ ] **Step 3: Ejecutar `npx vitest run src/lib/buscar.test.ts`.** Esperado: FAIL.
- [ ] **Step 4: Implementar.**
  - **Portada:** título, una frase sobre qué es el libro y el mapa.
  - **Mapa:** SVG con las partes en columnas, los capítulos como nodos con el estado codificado por relleno (publicado o en preparación) y aristas `antes` → capítulo. Al pasar el ratón por un capítulo se resaltan sus aristas; al hacer clic se navega. Debe poder usarse con el teclado (nodos con `tabindex` y Enter) y llevar `aria-label` por nodo.
  - **«Cómo usar este libro»:** el texto fijo de la spec §8.5, que incluye el límite «el verificador comprueba que la fuente lo dice, no que la fuente tenga razón».
  - **Bibliografía:** agrupada por nivel, con enlaces a url o doi.
  - **Temario:** árbol plegable con enlace al capítulo.
  - **Buscador:** atajo `/`, listbox accesible y Escape para cerrar.
  - **Sonido:** botón en la barra superior; desactivado si `prefers-reduced-motion: reduce`.
- [ ] **Step 5: Ejecutar los tests y `npm run check`.** Esperado: PASS.
- [ ] **Step 6: Revisar en el navegador.** El mapa se recorre con el ratón y el teclado. La búsqueda encuentra «tecnica». Sin errores en la consola ni desbordamiento en móvil.
- [ ] **Step 7: Punto de control.**

### Task 9: Prosa de los cuatro capítulos verificados

**Files:**
- Create:
  - `kb/libro/capitulos/requisitos.md`
  - `kb/libro/capitulos/arquitectura.md`
  - `kb/libro/capitulos/pruebas.md`
  - `kb/libro/capitulos/calidad.md`
  - `kb/libro/verificacion/*.json` (generados por `aplicar`)
- Test: `node herramientas/atlas.ts validar`

- [ ] **Step 1: Redactar cada capítulo.**
  - Usar solo las afirmaciones `respaldada` de su ficha (ATL:00002, 00003, 00006 y 00013). Cada párrafo lleva su nota; los matices de las afirmaciones se conservan; no se añade nada fuera de ellas.
  - Las secciones que permiten las afirmaciones se marcan `.publicada`. Las demás secciones del tema del SWEBOK (por ejemplo, «Niveles de prueba» y «Técnicas» en pruebas) quedan sin `.publicada` y sin prosa.
  - La adaptación, «para pensar» y la parte «Interpretación» de `mirada_critica` pasan a bloques didácticos.
- [ ] **Step 2: Verificar la prosa.** Por cada capítulo, `node herramientas/atlas.ts paquete-prosa <clave>`. Lanzar un subagente nuevo con `herramientas/plantillas/verificador-prosa.md` que vea solo el paquete, y guardar su salida en `verificacion/prosa-<clave>.resultado.json`.
- [ ] **Step 3: Aplicar.** `node herramientas/atlas.ts aplicar verificacion/prosa-<clave>.resultado.json`. Reescribir los `parcial` e `infiel` y repetir los pasos 2 y 3 solo con esos bloques, hasta que todos sean `fiel`.
- [ ] **Step 4: Ejecutar `node herramientas/atlas.ts validar`.** Esperado: sin errores.
- [ ] **Step 5: Punto de control.**

### Task 10: Retirar el explorador, compilar el HTML único y actualizar la documentación

**Files:**
- Modify:
  - `herramientas/atlas.ts` (`compilar`: valida, escribe `libro.json`, ejecuta `vite build` con `child_process.execFileSync` y deja `dist/libro.html`)
  - `herramientas/kb/cargar.ts` y `herramientas/kb/validar.ts` (quitar `rutas`)
  - `.claude/launch.json` (la configuración `atlas` sirve `dist/` y abre `libro.html`)
  - `PROTOCOLO.md` (§1 estructura, §5 paso de prosa, §6 esquema del capítulo, §7 reglas de prosa, §8 comandos, §9 pendientes)
  - `README.md`
  - `CLAUDE.md` (`node herramientas/atlas.ts validar|compilar`; el libro se genera desde `kb/`)
- Delete: `app/`, `dist/atlas.html`, `kb/rutas/`, `herramientas/kb/compilar-atlas.ts`
- Test: un test de humo `herramientas/compilar.test.ts`

- [ ] **Step 1: Escribir los tests que fallan.**
  - `test('dist/libro.html es autocontenido')`: tras compilar, el HTML no contiene `src="http`, `href="http` (salvo enlaces de bibliografía dentro de `<a>`), `<link rel="stylesheet" href=` ni `import(`. Contiene `@font-face` con `data:`.
- [ ] **Step 2: Ejecutar `npx vitest run herramientas/compilar.test.ts`.** Esperado: FAIL.
- [ ] **Step 3: Implementar el nuevo `compilar`, retirar lo indicado y actualizar la documentación.**
- [ ] **Step 4: Ejecutar `npm test`, `npm run check` y `node herramientas/atlas.ts compilar`.** Esperado: todo en verde y `dist/libro.html` generado.
- [ ] **Step 5: Revisar en el navegador sin servidor de desarrollo.** Servir `dist/` con la configuración `atlas` y abrir `libro.html`. Comprobar en la pestaña de red que no hay peticiones externas y recorrer la portada, Pruebas (notas y avance), «Cómo usar», el temario y la búsqueda, en escritorio y en móvil.
- [ ] **Step 6: Punto de control final.** `node herramientas/atlas.ts validar` sin errores y `npm test` en verde.
