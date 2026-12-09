---
clave: calidad
titulo: Calidad del software
entradilla: Qué significa que un software sea bueno, según quién, y cómo se intenta medirlo.
---

## Qué es la calidad {#que-es .publicada}

El término calidad del software está sobrecargado. Puede referirse a las características deseables del software, al grado en que un producto concreto las tiene, que es la calidad del producto, y a los procesos, herramientas y técnicas para lograrlas, que es la calidad del proceso.[^ATL:00013#a1]

Autores y organizaciones han definido la calidad de formas distintas: Crosby, como «conformidad con los requisitos»; Humphrey, como alcanzar niveles excelentes de «idoneidad para el uso»; e IBM, como «calidad dirigida por el mercado», donde el cliente es el árbitro final.[^ATL:00013#a2]

Más recientemente, la calidad del producto se ha definido como la capacidad del software de satisfacer necesidades declaradas e implícitas en condiciones especificadas.[^ATL:00013#a3] Otra definición advierte que la calidad depende de en qué medida los requisitos establecidos representan de verdad las necesidades, deseos y expectativas de los interesados.[^ATL:00013#a4]

:::analogia
La calidad de un restaurante puede medirse por si los platos salen exactamente como dice la receta, por si al cliente le gusta lo que come o por si la gente vuelve y lo recomienda. Son tres respuestas distintas a la misma pregunta, como las de Crosby, Humphrey e IBM.

**Dónde falla:** un restaurante sirve platos que el cliente ve y prueba enseguida. Una definición reciente de la calidad del producto de software, en cambio, habla de satisfacer necesidades declaradas e implícitas en condiciones especificadas, no solo las que alguien pide.
:::

:::interpretacion
Como no hay una sola definición aceptada, saber cuál usa un autor ayuda a entender sus conclusiones.
:::

:::para-pensar
¿Puede un programa cumplir todos sus requisitos y aun así tener mala calidad? Usa la última definición para responder.

¿Qué ejemplo de necesidad implícita se te ocurre para una aplicación de mensajería?
:::

## Modelos de calidad {#modelos .publicada}

Según la norma ISO/IEC 14598-1, que recogen Yan y colaboradores, un modelo de calidad es un conjunto de características y de relaciones entre ellas que sirve de base para especificar requisitos y evaluar la calidad.[^ATL:00013#a5]

El primer modelo completo de calidad de producto lo definieron Boehm, Brown y Lipow en 1976, y le siguió el de McCall, Richards y Walters en 1977. Desde entonces se han propuesto muchos modelos, y algunos se han normalizado, como ISO/IEC 9126 y su sucesora, ISO/IEC 25010.[^ATL:00013#a9]

La norma ISO/IEC 25010:2011 describe las características de calidad medibles de un producto de software mediante modelos formados por características y subcaracterísticas, tanto para la calidad del producto como para la calidad en uso.[^ATL:00013#a6] Ejemplos de esas características son la adecuación funcional, la eficiencia de desempeño, la compatibilidad, la usabilidad, la fiabilidad, la seguridad, la mantenibilidad y la portabilidad. Se suelen llamar requisitos de calidad del producto y son requisitos no funcionales.[^ATL:00013#a7]

Algunas características de calidad tienen efectos opuestos: por ejemplo, cifrar los datos para reforzar la seguridad puede perjudicar el rendimiento.[^ATL:00013#a8]

## De los modelos a la medición {#medicion .publicada}

Modelos como ISO/IEC 9126 e ISO/IEC 25010 siguen un enfoque jerárquico: descomponen la calidad, que es un concepto abstracto, hasta llegar a unidades manejables, les asignan métricas y pueden agregar sus puntuaciones en un valor de nivel superior.[^ATL:00013#a11]

Deissenboeck y colaboradores, según recogen Yan y colaboradores, clasifican los modelos de calidad por su propósito en modelos de definición, de evaluación y de predicción. Una limitación habitual de los modelos de definición es que sus definiciones son, en su mayoría, demasiado abstractas para guiar un aseguramiento de la calidad constructivo.[^ATL:00013#a10]

Aunque muchos modelos de evaluación de la calidad parten de una norma internacional como ISO 9126 o ISO 25010, no hay un estándar para calcular índices de calidad a partir de métricas del código fuente, y la mayoría no usa un benchmark de referencia.[^ATL:00013#a12]

## Proceso de gestión de la calidad {#gestion .atl-00459}

## Proceso de aseguramiento de la calidad {#aseguramiento .atl-00465}

## Herramientas de calidad {#herramientas .atl-00474}
