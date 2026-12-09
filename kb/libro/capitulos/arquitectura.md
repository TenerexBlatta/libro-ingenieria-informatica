---
clave: arquitectura
titulo: Arquitectura de software
entradilla: Qué decisiones dan forma a un sistema entero, para quién se toman y cómo se describen.
---

## Qué es la arquitectura {#que-es .publicada}

La palabra «arquitectura» tiene varios sentidos en ingeniería de software: una disciplina, el arte y la ciencia de construir sistemas intensivos en software; los procesos con los que se lleva a cabo esa disciplina; y el resultado de aplicarlos, que se expresa en descripciones de arquitectura.[^ATL:00003#a5]

Una definición de 1990 entendía la arquitectura como la estructura organizativa de un sistema o componente. El SWEBOK la considera insuficiente porque no permite distinguir el diseño detallado de un módulo de su Makefile, y añade que el énfasis en la estructura solía limitarse a la del código, en lugar de abarcar todas las estructuras del sistema.[^ATL:00003#a6]

Una definición actual describe la arquitectura de un sistema como los conceptos o propiedades fundamentales de un sistema en su entorno, plasmados en sus elementos, sus relaciones y los principios de su diseño y evolución. Sus dos ideas clave son que trata de lo fundamental (no todo elemento o interfaz lo es) y que mira al sistema en su entorno.[^ATL:00003#a7]

Garlan señala que hay numerosas definiciones de arquitectura de software, pero que en el núcleo de todas está la idea de que describe la estructura general del sistema. Esa estructura pone de manifiesto las decisiones de diseño de más alto nivel: por ejemplo, cómo se compone el sistema de partes que interactúan, cuáles son las principales vías de interacción y qué propiedades clave tienen las partes.[^ATL:00003#a8]

El SWEBOK v4 crea un área de arquitectura separada del área de diseño debido al interés y el crecimiento significativos de la disciplina desde los años noventa.[^ATL:00003#a1] Su capítulo la trata desde cuatro perspectivas: conceptos; representación y productos de trabajo; contexto, proceso y métodos; y análisis y evaluación.[^ATL:00003#a2] El diseño arquitectónico es la primera de las tres etapas del diseño de software y forma parte del trabajo de arquitectura.[^ATL:00003#a3]

:::analogia
La arquitectura de un sistema se parece al plan urbanístico de un barrio: decide dónde van las zonas, las calles principales y las redes que lo conectan todo, antes de diseñar cada edificio. Como la estructura general de la que habla Garlan, el plan muestra de qué partes se compone el conjunto y por dónde pasan las principales vías que las conectan.

**Dónde falla:** un plan urbanístico es un documento sobre algo físico. La palabra «arquitectura», en cambio, nombra también una disciplina y los procesos con los que se lleva a cabo, no solo su resultado.
:::

## Para quién se hace: preocupaciones y usos {#preocupaciones-y-usos .publicada}

Las partes interesadas de un sistema tienen intereses distintos, llamados preocupaciones (concerns) por la separación de preocupaciones de Dijkstra. Lo que es fundamental en un sistema, y por tanto sus estructuras, varía según esas preocupaciones: al cliente le importa cuándo estará listo y cuánto costará, y a los usuarios, qué hace y cómo se usa.[^ATL:00003#a9]

Las preocupaciones no son estáticas: evolucionan durante la vida del sistema y a medida que cambian las tecnologías, las políticas y otras influencias. Por ejemplo, la conciencia sobre el cambio climático ha aumentado el interés por la eficiencia energética y la sostenibilidad.[^ATL:00003#a10]

Un uso principal de la arquitectura es dar a quienes trabajan con el sistema una comprensión compartida que guíe su diseño y construcción. También sirve como concepción preliminar para analizar y evaluar alternativas, y para entender un sistema existente antes de mantenerlo o modificarlo, lo que se llama ingeniería inversa.[^ATL:00003#a11]

Garlan identifica al menos seis aspectos en los que la arquitectura puede desempeñar un papel importante en el desarrollo: comprensión, reutilización, construcción, evolución, análisis y gestión. En el de la evolución, por ejemplo, hacer explícitos los «muros de carga» de un sistema ayuda a entender las consecuencias de un cambio y a estimar mejor su coste.[^ATL:00003#a12]

## Cómo se describe una arquitectura {#como-se-describe .publicada}

Entre las formas de describir una arquitectura, el SWEBOK incluye las vistas y los puntos de vista; los patrones, estilos y arquitecturas de referencia; los lenguajes y marcos de descripción; y la arquitectura entendida como conjunto de decisiones significativas.[^ATL:00003#a4]

Un estilo arquitectónico suele especificar un vocabulario de diseño, restricciones sobre cómo usarlo y supuestos semánticos. Por ejemplo, en el estilo de tuberías y filtros los componentes transforman datos y se comunican por flujos que conservan el orden. Cada estilo es adecuado para ciertos propósitos y no para otros.[^ATL:00003#a13]

Perry y Wolf proponen modelar una arquitectura de software como elementos, forma y justificación (rationale), y distinguen tres clases de elementos: de procesamiento, de datos y de conexión. Las llamadas a procedimiento, los datos compartidos y los mensajes son ejemplos de elementos de conexión, el «pegamento» de la arquitectura.[^ATL:00003#a14]

Los diagramas informales de cajas y líneas tienen problemas: su significado puede no ser claro, no se pueden analizar formalmente y las restricciones de diseño no se hacen cumplir cuando el sistema evoluciona. Para resolverlo se propusieron los lenguajes de descripción de arquitectura (ADL).[^ATL:00003#a17]

:::para-pensar
Si la arquitectura puede entenderse como «un conjunto de decisiones significativas», ¿qué haría que una decisión fuese significativa y otra no?

¿Por qué podría convenir describir un mismo sistema con varias vistas y no con un único diagrama?
:::

## Arquitectura, diseño y deterioro {#arquitectura-y-diseno .publicada}

Según Perry y Wolf, la arquitectura se ocupa de elegir los elementos, sus interacciones y las restricciones que dan un marco para satisfacer los requisitos y sirven de base al diseño; el diseño se ocupa de la modularización, las interfaces detalladas, los algoritmos y los tipos de datos. Ellos mismos advierten que es una simplificación de un continuo.[^ATL:00003#a15]

Perry y Wolf señalan también que la evolución de un sistema suele ir acompañada de una fragilidad creciente, y la atribuyen en parte a dos problemas: la erosión arquitectónica, causada por violaciones de la arquitectura, y la deriva arquitectónica, causada por la falta de atención a ella, que la vuelve menos clara y más fácil de violar.[^ATL:00003#a16]

En 2000, Garlan consideraba que la arquitectura de software estaba mucho más asentada que una década antes, pero que aún no era una disciplina enseñada y practicada de forma universal en la industria.[^ATL:00003#a18]

## Descripción de la arquitectura {#descripcion .atl-00070}

## Proceso de arquitectura {#proceso .atl-00075}

## Evaluación de la arquitectura {#evaluacion .atl-00084}
