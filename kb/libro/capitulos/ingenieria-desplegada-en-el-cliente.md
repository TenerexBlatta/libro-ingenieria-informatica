---
clave: ingenieria-desplegada-en-el-cliente
titulo: Ingeniería desplegada en el cliente (FDE)
entradilla: Un modelo de entrega en el que el ingeniero trabaja dentro del cliente, y las piezas de IA que ese trabajo suele tocar: requisitos, MCP y RAG.
---

## El rol del ingeniero desplegado en el cliente {#rol-fde .publicada .atl-00772}

Según Bhatnagar, en la ingeniería desplegada en el cliente (FDE) los ingenieros se integran con los clientes, traducen necesidades operativas ambiguas en sistemas de producción y devuelven al producto lo aprendido en el terreno[^ATL:00772#a1]. El mismo autor afirma que la FDE ha surgido como modelo de entrega en proveedores de plataformas empresariales y en empresas de IA de frontera, y menciona entre ellas a Ramp, Rippling, Salesforce, Anthropic, OpenAI y Palantir[^ATL:00772#a2].

Según Bhatnagar, las descripciones públicas del puesto en empresas de software empresarial y de IA describen el mismo modelo operativo: ingenieros que se hacen cargo del descubrimiento, la delimitación del alcance, la integración, la construcción, el despliegue y la iteración posterior al lanzamiento para clientes estratégicos, y que además influyen en la dirección del producto[^ATL:00772#a3]. Lo que comparten estos puestos, señala, es la responsabilidad de traducir entre la realidad operativa del cliente y la capacidad reutilizable de la plataforma[^ATL:00772#a4].

Liu et al., en un preprint sin revisión, describen a los ingenieros desplegados en el cliente como quienes se integran con los equipos del cliente y asumen el descubrimiento, el diseño técnico, la implementación y la entrega[^ATL:00772#a5]. Esos autores dicen además que el rol fue pionero en Palantir y que combina ingeniería práctica con el juicio necesario para convertir un problema de negocio inicialmente incompleto en una solución que funciona[^ATL:00772#a6].

:::interpretacion
Una lectura posible: las dos fuentes coinciden en el núcleo del rol, que es hacerse cargo de todo el recorrido con el cliente, desde descubrir el problema hasta entregar la solución. Pero ninguna es un estándar ni un manual: una es un paper de congreso que parte de descripciones públicas de puestos, y la otra es un preprint. Por eso conviene leer «FDE» como una etiqueta de la industria cuyo sentido todavía no fija ningún organismo.
:::

:::analogia
Un ingeniero desplegado en el cliente es como un arquitecto que se muda a la obra del cliente: no entrega planos desde la oficina, sino que decide en el sitio, descubre lo que el cliente no supo pedir y le cuenta a su estudio qué de lo aprendido sirve para el próximo cliente.

**Dónde falla:** Un arquitecto responde de una obra con planos y permisos definidos, mientras que las fuentes describen un trabajo en el que el problema mismo está incompleto al empezar; además, la analogía no dice nada sobre la parte de IA ni sobre influir en la dirección del producto.
:::

:::para-pensar
- Si dos empresas llaman «FDE» a puestos distintos, ¿qué rasgos de la definición de Bhatnagar usarías para decidir si en verdad describen el mismo rol?
:::

## Requisitos en la frontera con el cliente {#requisitos-en-la-frontera .publicada .atl-00773}

Bhatnagar sostiene que el principal cuello de botella para escalar la ingeniería desplegada en el cliente es la ausencia de una capa de requisitos duradera que conecte la entrega específica de cada cliente con una capacidad de producto estable[^ATL:00773#a1]. En su lectura, la FDE es un rol de frontera de requisitos[^ATL:00773#a2], y basa su análisis en descripciones públicas de puestos, en literatura adyacente de ingeniería de requisitos y en una viñeta anonimizada de un despliegue[^ATL:00773#a3].

Bhatnagar identifica cuatro puntos de decisión de requisitos que se repiten: la alineación del éxito entre las partes interesadas, la elección entre convertir algo en producto o mantenerlo como alcance a medida, la deriva de requisitos durante el despliegue y la evidencia de aceptación operativa[^ATL:00773#a4]. Para conservar esa información, propone la FDE-RE Layer, un marco ligero de artefactos que guarda, a lo largo de los traspasos, la alineación entre partes interesadas, la justificación de qué se convierte en producto, el aprendizaje del despliegue y la evidencia de aceptación[^ATL:00773#a5].

Liu et al., en un preprint sin revisión, estudian un compromiso real de texto a SQL empresarial en el que un cliente simulado, basado en los requisitos del caso real, empieza con una petición ambigua y el agente debe descubrir en la fase de descubrimiento los criterios de aceptación, los permisos sobre los datos y las restricciones de hardware[^ATL:00773#a6].

En ese estudio, con 15 modelos, los más fuertes descubren más del 80 % de los requisitos retenidos y los modelos de pesos abiertos descubren entre el 40 % y el 50 %[^ATL:00773#a7]. En la fase de entrega, solo el 25 % de las ejecuciones, entre ocho configuraciones de agentes de programación, cumple todos los criterios de aceptación[^ATL:00773#a8]. Esos autores encuentran que el descubrimiento incompleto es uno de los cuellos de botella, con un 40 % de los requisitos retenidos ausentes o mal representados[^ATL:00773#a9], y concluyen que la exactitud en un benchmark no garantiza que el sistema esté listo para producción[^ATL:00773#a10].

Además, sugieren la revisión humana de los requisitos descubiertos, la supervisión del plan del agente durante la ejecución y una especificación explícita del entorno de experimento que cubra el hardware, el alcance del presupuesto y las comprobaciones de producción[^ATL:00773#a11].

:::interpretacion
Una lectura posible: las dos fuentes se refuerzan, pero no se pueden sumar. Bhatnagar propone un marco conceptual, y de su texto solo se pudo leer el resumen y el primer párrafo de la introducción, así que su evidencia no se contrastó. Liu et al. estudian un único compromiso con un cliente simulado, de modo que sus porcentajes no se generalizan sin más a otros casos ni a clientes reales.
:::

:::analogia
Un FDE que entrega sin una capa de requisitos es como un cocinero que prepara un banquete a pedido sin guardar ninguna receta: cada cena sale bien, pero la cocina no aprende y el siguiente banquete empieza de cero.

**Dónde falla:** En una cocina las recetas son completas y no cambian a mitad del banquete, mientras que las fuentes hablan de requisitos incompletos que derivan durante el despliegue; y la analogía no dice nada de la evidencia de aceptación ni de los agentes de IA.
:::

:::para-pensar
- Si el 40 % de los requisitos retenidos queda ausente o mal representado tras el descubrimiento, ¿quién debería revisarlos antes de empezar a construir, y con qué artefacto?
- ¿Qué diferencia hay entre un requisito que se resuelve preguntándole al cliente y uno que solo se resuelve inspeccionando su entorno?
:::

## Protocolo de contexto de modelo (MCP) {#mcp .publicada .atl-00774}

Según Hou et al., en un preprint sin revisión confirmada, el Protocolo de contexto de modelo (MCP) es un estándar abierto emergente que define un protocolo de comunicación bidireccional y de descubrimiento dinámico entre modelos de IA y herramientas o recursos externos, con el fin de mejorar la interoperabilidad y reducir la fragmentación[^ATL:00774#a1]. Los mismos autores describen que, antes de MCP, los desarrolladores debían establecer conexiones manuales con cada herramienta o servicio, con autenticación, transformación de datos y manejo de errores a medida para cada integración[^ATL:00774#a2], y sostienen que RAG se limita a la recuperación pasiva de información, mientras que MCP ofrece un protocolo estándar tanto para recuperar información como para actuar[^ATL:00774#a3].

Describen la arquitectura de MCP con tres componentes principales: el anfitrión, el cliente y el servidor[^ATL:00774#a4]. El anfitrión es la aplicación de IA que da el entorno para ejecutar tareas de IA mientras corre el cliente MCP[^ATL:00774#a5]. El cliente actúa de intermediario dentro del anfitrión y mantiene un vínculo de comunicación uno a uno con su servidor[^ATL:00774#a6], y el servidor ofrece tres capacidades principales: herramientas, recursos y plantillas de petición (prompts)[^ATL:00774#a7].

Hou et al. definen el ciclo de vida de un servidor MCP en cuatro fases (creación, despliegue, operación y mantenimiento), descompuestas en 16 actividades clave[^ATL:00774#a8], y construyen una taxonomía de amenazas con cuatro tipos de atacante (desarrolladores maliciosos, atacantes externos, usuarios maliciosos y fallos de seguridad) y 16 escenarios de amenaza[^ATL:00774#a9]. Afirman que el ecosistema está en una etapa temprana y que áreas clave como la seguridad, el descubrimiento de herramientas y el despliegue remoto carecen de soluciones completas[^ATL:00774#a10].

Nandish, Misra y Balasubramaniam, revisan sistemáticamente 18 estudios académicos publicados entre 2024 y 2025 sobre la seguridad de MCP y encuentran que el 50 % de la investigación se centra en ataques adversarios sofisticados, como el envenenamiento de herramientas y los rug pulls[^ATL:00774#a11]. Sostienen que, según análisis empíricos, el ecosistema benigno ya está comprometido por deficiencias estructurales fundamentales[^ATL:00774#a12]. Proponen la Taxonomía de Riesgo Inherente de MCP (MIRT), que clasifica los riesgos en deficiencias de capacidad, de privilegio, de calidad y de cadena de suministro[^ATL:00774#a13], y sostienen que los marcos defensivos actuales, como la confianza cero y las barreras de protección (guardrails), tratan los síntomas de los ataques maliciosos pero no remedian los fallos arquitectónicos de fondo[^ATL:00774#a14].

:::interpretacion
Una lectura posible: ninguna de las dos fuentes define MCP desde un organismo de estandarización, así que describen la especificación pública tal como la entienden. De Nandish et al. solo se leyó el resumen, y las comparaciones de Hou et al. con RAG son una postura de esos autores más que un hecho medido.
:::

:::analogia
MCP funciona como un enchufe estándar: en lugar de cablear cada aparato a la pared con un cable propio, el aparato (herramienta) y el tomacorriente (cliente) siguen una misma forma.

**Dónde falla:** Un enchufe físico solo transmite corriente en un sentido y no negocia nada, mientras que MCP incluye comunicación bidireccional y descubrimiento de capacidades; y la analogía no capta que lo que entra por el enchufe también puede ser un ataque.
:::

:::para-pensar
- Si una herramienta de un servidor MCP cambia su descripción después de que el usuario la aprobó, ¿qué parte de la arquitectura de Hou et al. debería detectarlo?
- ¿Qué diferencia práctica hay entre defender un servidor contra un atacante activo y corregir una deficiencia de privilegios que ya existe de fábrica?
:::

## Generación aumentada por recuperación (RAG) {#rag .publicada .atl-00775}

Fan et al. señalan que los modelos de lenguaje grandes siguen teniendo limitaciones inherentes, como las alucinaciones y un conocimiento interno desactualizado[^ATL:00775#a1]. Según esos autores, los modelos aumentados por recuperación (RA-LLM) recurren a bases de conocimiento externas y autorizadas en lugar de apoyarse solo en el conocimiento interno del modelo[^ATL:00775#a2]. Describen el marco RAG como compuesto por los procesos de recuperación, generación y aumento, además de un mecanismo para decidir si hace falta recuperar[^ATL:00775#a3].

Según Fan et al., los métodos de recuperación suelen clasificarse en dispersos y densos, según cómo codifican la información: la recuperación dispersa se basa en palabras y la densa incrusta la consulta y el conocimiento externo en espacios vectoriales[^ATL:00775#a4]. Señalan que la recuperación dispersa, como TF-IDF y BM25, suele apoyarse en un índice invertido y que, al no entrenarse, su rendimiento depende mucho de la calidad de la base de datos y de la consulta[^ATL:00775#a5].

Gao et al. describen un RAG básico (Naive RAG) que sigue los pasos de indexación, recuperación y generación, un esquema que llaman «Retrieve-Read»[^ATL:00775#a6]. En la indexación se limpian y extraen datos de formatos como PDF, HTML, Word y Markdown, se segmentan en fragmentos, se codifican como vectores con un modelo de embeddings y se guardan en una base de datos vectorial[^ATL:00775#a7]. En la recuperación, el sistema codifica la consulta con el mismo modelo, calcula la similitud con los fragmentos indexados y recupera los K más similares, que se usan como contexto ampliado del prompt[^ATL:00775#a8].

Gao et al. señalan que el RAG básico tiene dificultades de recuperación, de generación y de aumento, entre ellas fragmentos no alineados o irrelevantes, alucinaciones y redundancia cuando se recupera información parecida de varias fuentes[^ATL:00775#a9]. Describen un RAG avanzado que añade procesos de optimización antes de la recuperación, como la reescritura de consultas, y después de ella, como el reordenamiento de fragmentos y la compresión del contexto[^ATL:00775#a10]. Según esos autores, el RAG modular incorpora módulos específicos, como uno de búsqueda, y no se limita a una recuperación y una generación en secuencia, sino que admite métodos iterativos y adaptativos[^ATL:00775#a11].

:::interpretacion
Una lectura posible: Fan et al. tienen el respaldo de un venue revisado, pero de ellos se leyó la versión larga de los autores y no la de KDD. Los pasos del flujo de indexación, recuperación y generación vienen solo de Gao et al., un preprint, y no están cruzados con una fuente de nivel A o B.
:::

:::analogia
RAG es como un examen a libro abierto bien organizado: el alumno (el modelo) no depende solo de lo que recuerda, sino que busca en un archivo ordenado las páginas pertinentes antes de escribir su respuesta.

**Dónde falla:** En un examen a libro abierto el alumno elige a mano las páginas que consulta, mientras que en el RAG básico la búsqueda puede traer fragmentos no alineados o irrelevantes; y la analogía no explica el índice vectorial ni la reescritura de consultas.
:::

:::para-pensar
- Si el modelo responde con confianza a partir de un fragmento irrelevante que la búsqueda trajo, ¿en qué paso del esquema de Gao et al. se produjo el error y cómo lo detectarías?
- ¿Qué decisión de diseño, de las que describe Fan et al., te parece más difícil de revertir una vez que el índice está construido?
:::
