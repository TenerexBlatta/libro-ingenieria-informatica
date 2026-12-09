---
clave: pruebas
titulo: Pruebas de software
entradilla: Por qué probar es indispensable y, a la vez, por qué nunca basta para demostrar que un programa es correcto.
---

## Qué es probar {#que-es-probar .publicada}

Probar software es validar de forma dinámica, ejecutándolo, que un sistema bajo prueba (en inglés, SUT) produce los comportamientos esperados sobre un conjunto finito de casos de prueba, seleccionados adecuadamente de un dominio de ejecución que normalmente es infinito.[^ATL:00006#a1]

Un caso de prueba especifica todo lo necesario para ejecutarlo: los valores de entrada, las condiciones de ejecución y de temporización, el procedimiento y los resultados esperados. Las entradas por sí solas no siempre bastan, porque el sistema puede reaccionar de manera distinta a la misma entrada según su estado o su entorno.[^ATL:00006#a2]

En otra formulación, un caso de prueba es una entrada con la que se ejecuta el programa bajo prueba, y un conjunto de pruebas es un conjunto de casos.[^ATL:00006#a12]

Validar y verificar no son lo mismo: contrastar lo observado con las necesidades del usuario se llama validación, y contrastarlo con una especificación, verificación.[^ATL:00006#a5] Las pruebas dinámicas se complementan con técnicas estáticas, que el SWEBOK trata en el área de Calidad.[^ATL:00006#a6]

:::analogia
Probar software se parece al trabajo de quien inspecciona un puente antes de abrirlo. No puede hacer pasar todos los camiones posibles, así que elige cargas representativas y casos extremos, y comprueba que el puente responde como se espera.

**Dónde falla:** el inspector cuenta con las leyes físicas del material para generalizar a partir de pocas cargas. En software, el sistema puede reaccionar distinto a la misma entrada según su estado o su entorno, y por eso un caso de prueba tiene que especificar también las condiciones de ejecución.
:::

## Lo que una prueba no puede demostrar {#lo-que-no-demuestra .publicada}

Incluso en un sistema sencillo, ejecutar todos los casos posibles, lo que se llama prueba exhaustiva, podría llevar meses o años; por eso, en la práctica se prueba un subconjunto elegido según distintos criterios.[^ATL:00006#a3]

En la práctica, un conjunto de pruebas tiene que ser finito, porque la prueba debe completarse en un periodo de tiempo limitado. Un programa con bucles puede tener infinitos caminos distintos, y por eso exigir cubrirlos todos resulta demasiado fuerte para ser útil en la mayoría de los programas.[^ATL:00006#a11]

El SWEBOK y Zhu, Hall y May recogen el aforismo de Dijkstra: las pruebas pueden mostrar la presencia de defectos, pero nunca su ausencia. El SWEBOK lo explica porque probarlo todo no es factible en software realista.[^ATL:00006#a7]

Según Böhme, un verificador formal que termina sin encontrar un contraejemplo garantiza la ausencia de vulnerabilidades para todas las entradas, aunque solo respecto de la especificación dada, que puede ser incompleta. En cambio, que un fuzzer no exponga ninguna vulnerabilidad no significa que no exista.[^ATL:00006#a16]

Seleccionar un conjunto finito de pruebas supone tomarlo como muestra representativa de muchas ejecuciones posibles. Los supuestos que justifican esa elección, llamados hipótesis de prueba, suelen quedar implícitos, salvo en algunos enfoques formales, y Bertolino defiende que convendría hacerlos explícitos.[^ATL:00006#a13]

:::interpretacion
Una lectura posible del aforismo de Dijkstra: no sería una razón para dejar de probar, sino para cambiar la pregunta, de «¿es correcto el programa?» a «¿qué casos no hemos probado todavía?».
:::

:::para-pensar
Si toda tu batería de pruebas pasa, ¿qué has demostrado exactamente y qué no? Relaciónalo con la palabra «finito» de la definición.
:::

## El oráculo: pasa o falla {#el-oraculo .publicada}

Una prueba solo tiene sentido si se puede decidir si su resultado observado es correcto. El oráculo es el agente, humano o mecánico, que lo decide según los resultados esperados y emite un veredicto: «pasa» o «falla».[^ATL:00006#a8]

Decidir si el comportamiento observado ante una entrada es correcto se conoce como el problema del oráculo. Weyuker conjeturó que, en general, no existe un mecanismo capaz de decidirlo con exactitud.[^ATL:00006#a9]

:::para-pensar
Piensa en una calculadora. Si pruebas la suma de dos números, ¿quién o qué decide si el resultado que muestra es correcto, y con qué lo compara?
:::

## Criterios de selección y cobertura {#criterios-y-cobertura .publicada}

Distintos criterios de selección de casos de prueba pueden dar grados de efectividad muy diferentes.[^ATL:00006#a4] Exigir que cada sentencia del programa se ejecute al menos una vez es un criterio de adecuación, la cobertura de sentencias; el porcentaje de sentencias ejecutadas sirve como medida de adecuación.[^ATL:00006#a12]

Varios estudios empíricos recientes han encontrado que las métricas de cobertura de código (de sentencias, de ramas o MC/DC) son malos indicadores de la efectividad de una batería de pruebas cuando las pruebas se generan automáticamente.[^ATL:00006#a10]

Ya en 2000 se señaló que hacía falta más evidencia analítica, estadística o empírica sobre la efectividad de los criterios de selección para revelar fallos y sobre qué clases de fallos detecta cada uno; en 2007, Bertolino consideraba que ese reto seguía abierto.[^ATL:00006#a15] Según Bertolino (2007), las pruebas son un método de validación muy extendido en la industria, pero todavía en gran medida improvisado, caro y de efectividad impredecible.[^ATL:00006#a14]

## Niveles de prueba {#niveles-de-prueba .atl-00191}

## Técnicas de prueba {#tecnicas-de-prueba .atl-00210}

## Medidas relacionadas con las pruebas {#medidas .atl-00240}

## Proceso de pruebas {#proceso-de-pruebas .atl-00251}

## Las pruebas en los procesos de desarrollo y los dominios de aplicación {#pruebas-en-los-procesos .atl-00269}

## Pruebas de y mediante tecnologías emergentes {#tecnologias-emergentes .atl-00274}

## Herramientas de pruebas {#herramientas .atl-00277}
