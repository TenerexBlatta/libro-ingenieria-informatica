---
clave: requisitos
titulo: Requisitos de software
entradilla: Qué problema debe resolver el software, para quién, y por qué es tan difícil dejarlo escrito.
---

## Qué son los requisitos {#que-son .publicada}

A grandes rasgos, la ingeniería de requisitos es el proceso de descubrir el propósito de un sistema de software: identificar a las partes interesadas y sus necesidades, y documentarlas de forma que se puedan analizar, comunicar e implementar.[^ATL:00002#a6]

Los requisitos se consideran desde dos perspectivas: la expresión de las necesidades y restricciones de un producto o proyecto, y las actividades necesarias para desarrollarlos y mantenerlos.[^ATL:00002#a1]

Las partes interesadas son las personas u organizaciones que pueden ganar o perder con el éxito o el fracaso de un sistema; entre ellas están los clientes que lo pagan, quienes lo desarrollan y mantienen, y los usuarios.[^ATL:00002#a7]

Los requisitos residen sobre todo en el espacio del problema: idealmente describen cómo debe verse afectado el entorno por el sistema. Dicho de otro modo, la ingeniería de requisitos define con precisión qué problema debe resolver el software, mientras que las demás actividades definen y refinan una solución.[^ATL:00002#a8]

Los requisitos abarcan más que la funcionalidad deseada: los usuarios exigen cada vez más que los sistemas sean usables, fiables, seguros y económicos.[^ATL:00002#a10]

:::analogia
Los requisitos se parecen al encargo que una familia hace antes de construir su casa: tres dormitorios, acceso en silla de ruedas, un presupuesto máximo. No son los planos: describen sobre todo el problema que la casa tiene que resolver, y quienes ganan o pierden con ella, desde quien la paga hasta quien la habita, tienen algo que decir.

**Dónde falla:** el encargo de una casa es un documento que se entrega una vez. En software, los requisitos se consideran también como las actividades necesarias para desarrollarlos y mantenerlos, no solo como la expresión de unas necesidades.
:::

## Por qué es difícil {#por-que-es-dificil .publicada}

Quien analiza requisitos parte de ideas mal definidas y a menudo contradictorias sobre lo que debe hacer el sistema, y tiene que llegar a una especificación técnica única y detallada. Además, las notaciones y los procesos de requisitos tienen que mantener un equilibrio delicado: descripciones intuitivas para partes interesadas que pueden no saber de informática, y documentos lo bastante precisos para quienes desarrollan.[^ATL:00002#a9]

Los proyectos reales suelen sufrir dos problemas principales de requisitos. Uno es la incompletitud: hay necesidades o detalles que no llegan a los ingenieros. El otro es la ambigüedad: los requisitos se comunican de forma que admiten varias interpretaciones, y solo una es correcta.[^ATL:00002#a2]

Lo que suele llamarse bug se llama mejor defecto: una diferencia observable entre lo que el software debe hacer y lo que hace. La documentación de requisitos comunica esa intención a quienes mantienen el código, que quizá no fueron sus autores originales.[^ATL:00002#a3]

:::para-pensar
Si un programa hace exactamente lo que dice su código, pero no lo que el usuario necesitaba, ¿tiene un defecto según esa definición? ¿Dónde está el error?

¿Qué puede salir mal si un requisito se comunica pero admite varias interpretaciones? Compáralo con una necesidad que nunca llegó a los ingenieros.
:::

## Requisitos a lo largo de la vida del software {#a-lo-largo-del-ciclo .publicada}

Los requisitos no son necesariamente una actividad aislada del inicio del ciclo de vida: son un proceso que empieza con el proyecto y suele refinarse durante toda la vida útil del software.[^ATL:00002#a4]

El grueso del esfuerzo de requisitos se concentra al principio del proyecto, motivado por la evidencia de que los errores de requisitos, como requisitos malentendidos u omitidos, son más caros de corregir en fases posteriores del ciclo de vida.[^ATL:00002#a11]

El ciclo de vida decide cuándo se hace el trabajo de requisitos: en cascada, en una fase previa; en ágil, de forma incremental y justo a tiempo. Pero qué se hace y cómo debería depender de la naturaleza del software que se construye.[^ATL:00002#a5]

Los sistemas de software con éxito siempre evolucionan, porque cambian su entorno y los requisitos de las partes interesadas; por eso gestionar el cambio es una actividad fundamental de la ingeniería de requisitos.[^ATL:00002#a12]

:::interpretacion
Una lectura posible: la separación entre qué y cómo, que debería depender del software, y cuándo, que decide el ciclo de vida, quizá no se sostenga del todo en equipos reales si el calendario condiciona también el contenido.
:::

## Un campo con debates abiertos {#debates-abiertos .publicada}

El nombre del campo se ha discutido. Nuseibeh y Easterbrook recogen que se ha dicho que «ingeniería de requisitos» es un nombre inapropiado, y lo defienden: recuerda que los requisitos anclan el desarrollo a un problema real y que las propias especificaciones deben someterse a ingeniería. El SWEBOK reconoce que el término se usa a menudo, pero, por coherencia, no lo emplea en su área de Requisitos y reserva allí «ingeniería» para la ingeniería de software.[^ATL:00002#a13]

Según Cheng y Atlee (2007), hasta entonces se había evaluado sorprendentemente poco si los resultados de la investigación en requisitos resolvían problemas industriales: la mayoría de los estudios empíricos eran pruebas de concepto o pilotos.[^ATL:00002#a14]

:::interpretacion
Una lectura posible: si, según Cheng y Atlee, hasta 2007 la mayoría de los estudios empíricos en requisitos eran pruebas de concepto o pilotos, conviene leer con cautela las promesas de que una técnica concreta «funciona», al menos cuando se apoyan en estudios de esa época.
:::

## Elicitación de requisitos {#elicitacion .atl-00032}

## Análisis de requisitos {#analisis .atl-00035}

## Especificación de requisitos {#especificacion .atl-00040}

## Validación de requisitos {#validacion .atl-00047}

## Actividades de gestión de requisitos {#gestion .atl-00051}

## Consideraciones prácticas {#consideraciones-practicas .atl-00055}

## Herramientas de requisitos {#herramientas .atl-00062}
