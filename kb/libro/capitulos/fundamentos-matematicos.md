---
clave: fundamentos-matematicos
titulo: Fundamentos matemáticos
entradilla: La lógica, los conjuntos, los grafos y el resto de herramientas con las que se razona con precisión sobre lo que hace un programa.
---

## Por qué lógica y no aritmética {#por-que-logica .publicada}

Solo se puede escribir código para algo que sigue una lógica bien entendida y sin ambigüedad. El área de Fundamentos matemáticos ayuda a comprender esa lógica.[^ATL:00018#a1]

El área se centra en la lógica y el razonamiento más que en la aritmética.[^ATL:00018#a2]

El área cubre técnicas básicas para identificar un conjunto de reglas de razonamiento en el contexto del sistema que se estudia. Todo lo que se deduce siguiendo esas reglas es una certeza absoluta dentro del contexto de ese sistema.[^ATL:00018#a3]

:::analogia
Un sistema formal se parece a un juego de mesa: hay piezas, una posición inicial y reglas. Todo lo que se alcanza moviendo según las reglas es una jugada válida, sin discusión posible.

**Dónde falla:** en un juego de mesa, las reglas son el mundo entero. En ingeniería, el sistema formal es un modelo de un dominio real: lo deducido es cierto dentro del modelo, pero solo vale para el mundo si el modelo lo representa bien.
:::

:::para-pensar
Si algo es absolutamente cierto dentro de un sistema, ¿qué tendría que pasar para que fuese falso en el mundo real?
:::

## Lógica básica {#logica-basica .publicada .atl-00666}

Una proposición es un enunciado que es verdadero o falso, pero no ambas cosas. «2 + 3 = 5» es una proposición. «a + 3 = b» no lo es, porque que sea verdadero depende de los valores de las variables a y b.[^ATL:00666#a1]

Dos leyes fijan ese comportamiento. La del tercero excluido dice que toda proposición es verdadera o falsa, y la de contradicción, que ninguna es a la vez verdadera y falsa.[^ATL:00666#a2]

La lógica proposicional es la parte de la lógica que trata de las proposiciones. Una tabla de verdad muestra las relaciones entre los valores de verdad de las proposiciones.[^ATL:00666#a3]

Una variable booleana es una variable cuyo valor es verdadero o falso. Las operaciones con bits de un computador corresponden a operaciones lógicas sobre variables booleanas.[^ATL:00666#a4]

Con operadores lógicos como la negación (no), la conjunción (y), la disyunción (o) y la implicación se forman proposiciones compuestas a partir de otras más simples.[^ATL:00666#a5] El SWEBOK incluye también la exclusión entre los operadores básicos.[^ATL:00666#a19]

Una proposición compuesta que siempre es verdadera es una tautología; una que siempre es falsa es una contradicción, y una que no es ni lo uno ni lo otro es una contingencia.[^ATL:00666#a6]

Dos proposiciones compuestas que siempre tienen el mismo valor de verdad son lógicamente equivalentes. Entre las equivalencias comunes están las leyes de identidad, de dominación, de idempotencia, de la doble negación, las conmutativas, las asociativas, las distributivas y las de De Morgan.[^ATL:00666#a7] En la lógica clásica, las de De Morgan establecen que ¬(p ∧ q) equivale a ¬p ∨ ¬q, y que ¬(p ∨ q) equivale a ¬p ∧ ¬q.[^ATL:00666#a20]

La lógica proposicional se queda corta para muchas afirmaciones de las matemáticas, la informática y la ingeniería de software. «a es mayor que 1» no es una proposición, porque no se sabe si es verdadera sin conocer el valor de a. Tampoco capta que «No todos los hombres son fumadores» y «Algunos hombres no fuman» son equivalentes, porque trata cada proposición por separado.[^ATL:00666#a12]

La lógica de predicados, también llamada lógica de primer orden o cálculo de predicados, aborda esas limitaciones: en cierto sentido, extiende la lógica proposicional a fórmulas con términos y predicados.[^ATL:00666#a13]

Un predicado es una plantilla de frase verbal que describe una propiedad de objetos, o una relación entre ellos, representados por variables. Si R es el nombre del predicado «es rojo», R(x) se lee «x es rojo».[^ATL:00666#a8]

Los cuantificadores permiten afirmar algo sobre una colección entera de objetos sin nombrarlos uno por uno.[^ATL:00666#a21] El universal (∀x) afirma que un enunciado vale para todos los valores de x, y el existencial (∃x), que vale para al menos uno.[^ATL:00666#a9]

La cuantificación universal usa la implicación: «∀x Tigre(x) → Mamífero(x)» significa que todos los tigres son mamíferos. La existencial usa de forma natural la conjunción: «∃x Tigre(x) ∧ Comehombres(x)» significa que existe al menos un tigre que come personas.[^ATL:00666#a10]

Una variable a la que se aplica un cuantificador queda ligada a él, y una que no está ligada a ningún cuantificador es libre.[^ATL:00666#a11] Si varios cuantificadores la encierran, queda ligada al más cercano.[^ATL:00666#a22]

:::interpretacion
Una consecuencia de esa regla, a modo de interpretación: en una fórmula como ∃x (Gato(x) ∧ ∀x Negro(x)), la x de Negro quedaría ligada al cuantificador universal, que es el más cercano, y no al existencial, así que la fórmula no diría «hay un gato negro». Parece el mismo descuido que ocultar sin querer una variable en un bloque interior de un programa.
:::

<!-- transicion -->
¿Para qué sirve todo esto a quien programa? Veamos dos ejemplos.

Según Halpern y sus coautores, en los treinta años anteriores la lógica había impregnado la informática mucho más de lo que impregnó las matemáticas en cien años, y sus conceptos y métodos ocupan un lugar central en la informática, hasta el punto de que se la ha llamado «el cálculo de la informática».[^ATL:00666#a14]

El primer ejemplo son los sistemas de bases de datos modernos: la lógica de primer orden está en su núcleo, y los lenguajes de consulta estándar como SQL y QBE son variantes sintácticas de ella.[^ATL:00666#a15]

El segundo es la verificación formal, que usa técnicas matemáticas para garantizar que un diseño es correcto respecto de un comportamiento especificado. Su primer paso es escribir una especificación formal del comportamiento deseado, y uno de los lenguajes de especificación más usados para diseños es la lógica temporal.[^ATL:00666#a16]

En la lógica temporal lineal (LTL), las fórmulas se construyen a partir de proposiciones atómicas con los conectivos booleanos habituales y con conectivos temporales como «siguiente», «eventualmente», «siempre» y «hasta».[^ATL:00666#a17]

La lógica también tiene límites demostrados. Que algo sea decidible significa, informalmente, que existe una regla mecánica para determinar si un enunciado matemático dado es verdadero o falso. Church y Turing demostraron que el conjunto de todas las oraciones válidas de la lógica de primer orden es indecidible.[^ATL:00666#a18]

:::analogia
Una proposición se parece a un interruptor: está encendido (verdadero) o apagado (falso), nunca a medias ni en los dos estados a la vez.

**Dónde falla:** la analogía no alcanza a los predicados. «x es rojo» no está ni encendido ni apagado mientras no se sepa quién es x, y ese tipo de enunciado es justo el que la lógica proposicional no puede expresar.
:::

:::para-pensar
¿Por qué «a + 3 = b» no es una proposición y «2 + 3 = 5» sí? ¿Qué tendrías que añadir a la primera para que lo fuera?

Si la cuantificación universal usa la implicación, ¿qué afirmaría «∀x Tigre(x) ∧ Mamífero(x)», con conjunción en lugar de implicación?
:::

## Técnicas de demostración {#tecnicas-de-demostracion .publicada .atl-00669}

Una demostración es un argumento que establece con rigor la verdad de un enunciado. Las propias demostraciones pueden representarse formalmente como estructuras discretas.[^ATL:00669#a1]

Para demostrar algo se usan axiomas y postulados, que son en esencia los supuestos de partida sobre las estructuras matemáticas, además de las hipótesis del teorema que se quiere demostrar y de teoremas demostrados antes.[^ATL:00669#a2]

Un teorema es un enunciado que se puede demostrar verdadero. Un lema es un teorema sencillo que se usa para demostrar otros teoremas, y un corolario es una proposición que se establece directamente a partir de un teorema ya demostrado.[^ATL:00669#a3]

Una conjetura es un enunciado cuyo valor de verdad se desconoce. Si se encuentra su demostración, pasa a ser un teorema; muchas veces, en cambio, se demuestra que es falsa y, por tanto, no es un teorema.[^ATL:00669#a4]

Una regla de inferencia es un patrón que establece que, si todas las premisas de un conjunto son verdaderas, se puede deducir que cierta conclusión es verdadera.[^ATL:00669#a7]

La demostración directa establece que la implicación p → q es verdadera mostrando que q tiene que ser verdadera cuando p lo es. También se la llama demostración por deducción.[^ATL:00669#a5]

Para demostrar una proposición p por contradicción, se supone ¬p, es decir, que p es falsa, y se deriva de ello una contradicción.[^ATL:00669#a6] Dicho de otro modo, p queda demostrada cuando se prueba que la implicación ¬p → q es verdadera, siendo q una contradicción. Por ejemplo, para mostrar que la suma de 2x + 1 y 2y − 1 es par, se supone que es impar; eso equivale a decir que 2(x + y), que es múltiplo de 2, es impar, lo cual es una contradicción.[^ATL:00669#a20]

La demostración por contraposición prueba una implicación p → q suponiendo que la conclusión es falsa (¬q) y deduciendo que la hipótesis también lo es (¬p).[^ATL:00669#a8] Está muy relacionada con la anterior: si ¬q → ¬p es verdadera, p → q también tiene que serlo.[^ATL:00669#a21]

Una demostración por inducción tiene dos partes: primero se demuestra que la propiedad vale para un caso base, y después, que si vale para un número arbitrario k también vale para el siguiente, k + 1.[^ATL:00669#a9] En la presentación del SWEBOK, el caso base es típicamente el entero positivo 1, y la técnica se basa en una regla de inferencia que establece la verdad de una secuencia infinita de proposiciones P(n).[^ATL:00669#a22] En la de Gallier, el caso base es el 0; el primer paso suele llamarse paso base, el segundo es el paso inductivo, y la suposición P(n) del segundo paso es la hipótesis de inducción.[^ATL:00669#a23]

En el segundo paso no se supone que P(k) sea verdadera para todos los enteros positivos k. Basta con demostrar que, si se supone que P(k) es verdadera para un k arbitrario, entonces P(k + 1) también lo es.[^ATL:00669#a10]

Un ejemplo: la suma de los n primeros enteros positivos impares es n², y se puede demostrar por inducción.[^ATL:00669#a11] Vale para n = 1, porque S(1) = 1 = 1². Y si 1 + 3 + … + (2k − 1) = k², al sumar el siguiente impar, 2k + 1, se obtiene k² + 2k + 1 = (k + 1)².[^ATL:00669#a24]

La demostración por ejemplo solo es válida cuando el núcleo de lo que se demuestra es un «existe» y basta mostrar al menos un caso válido. En general, mostrar uno o unos pocos ejemplos en los que se cumple p → q no basta para demostrar que se cumple en todos los casos; a esa práctica se la ha llamado a menudo generalización inapropiada.[^ATL:00669#a12]

Hay un isomorfismo entre proposiciones y tipos por el que las demostraciones en deducción natural de una proposición corresponden a elementos de su tipo asociado.[^ATL:00669#a13] Halpern y sus coautores lo llaman principio de proposiciones como tipos y señalan que se extiende a todos los conectivos lógicos y cuantificadores, incluidos los de la lógica de segundo orden y de orden superior.[^ATL:00669#a25] Gallier lo llama isomorfismo de Curry-Howard o principio de fórmulas como tipos, y dice que establece una correspondencia profunda entre la noción de demostración y la de computación.[^ATL:00669#a26]

:::analogia
La inducción se parece a una fila de fichas de dominó: si cae la primera y cada ficha que cae tumba a la siguiente, caen todas.

**Dónde falla:** una fila de dominó real es finita y se puede ver caer entera. En la presentación del SWEBOK, la inducción establece la verdad de una secuencia infinita de proposiciones, y nadie comprueba cada caso: lo que se demuestra es el caso base y el paso de k a k + 1.
:::

<!-- transicion -->
Hasta aquí, qué es una demostración. Otra pregunta es cómo llega una comunidad a creer en ella, y si lo mismo vale para los programas.

De Millo, Lipton y Perlis sostienen que una demostración matemática es, ante todo, un mensaje que pasa por filtros sucesivos: primero se cuenta a colegas y, si les resulta interesante y creíble, se escribe, circula como borrador, pasa por árbitros y se publica. Cuando se cree, quien la lee intenta reformularla con sus propias palabras; si es creíble se usa, y a veces se conecta con otras áreas de las matemáticas (las importantes, siempre).[^ATL:00669#a14]

Según estos autores, las demostraciones matemáticas aumentan la confianza en la verdad de un enunciado solo después de pasar por los mecanismos sociales de la comunidad matemática. Un teorema se considera verdadero en el sentido de que podría demostrarse por lógica deductiva formal, aunque para casi todos los teoremas esa deducción nunca se ha hecho ni se hará.[^ATL:00669#a15]

Hay demostraciones publicadas por matemáticos competentes que resultaron erróneas: la demostración de la conjetura de los cuatro colores que Kempe publicó en 1879 se mantuvo once años, hasta que Heawood descubrió un error fatal en su razonamiento.[^ATL:00669#a16]

Los mismos autores sostienen que las verificaciones formales de programas, se obtengan como se obtengan, no desempeñarán en la informática y la ingeniería de software el papel clave que las demostraciones desempeñan en las matemáticas.[^ATL:00669#a17]

Plantean además una objeción desde el propio rigor formalista: como el requisito de un programa es informal y el programa es formal, el paso de uno a otro tiene que ser informal. Aclaran que ellos, como antiformalistas, no objetan la verificación por ese motivo. Dicen que esa afirmación les parecía evidente y que les inquietó saber que era controvertida.[^ATL:00669#a18]

Otra objeción: demostrar formalmente que un programa es consistente con su especificación solo tiene valor si programa y especificación se obtuvieron de forma independiente. En el diseño real, cuando un programa falla se cambia a la vista de la especificación, o se cambia la especificación a la vista del programa, y esa independencia deja de cumplirse.[^ATL:00669#a19]

:::interpretacion
Una lectura posible: las dos mitades de esta sección no se contradicen del todo. La primera describe lo que una demostración establece; la segunda, según De Millo, Lipton y Perlis, cómo se llega en la práctica a aceptarla.
:::

:::para-pensar
Si compruebas una propiedad con mil números y en todos se cumple, ¿qué has demostrado y qué no? ¿Qué técnica de esta sección necesitarías?

Si cada vez que un programa falla se corrige mirando su especificación, ¿siguen siendo independientes programa y especificación?
:::

## Conjuntos, relaciones y funciones {#conjuntos-relaciones-funciones .publicada .atl-00674}

Un conjunto es una colección de objetos, llamados elementos. Se puede representar escribiendo sus elementos entre llaves, como S = {1, 2, 3}; se escribe ∈ para indicar que un elemento pertenece al conjunto y ∉ para indicar que no pertenece.[^ATL:00674#a1]

También se puede describir un conjunto por comprensión: {x | P(x)} es el conjunto de todos los x que cumplen la propiedad P(x).[^ATL:00674#a2]

Un conjunto con un número finito de elementos es finito, y uno que no lo tiene es infinito, como el de los números naturales. La cardinalidad de un conjunto finito S, que se escribe |S|, es su número de elementos.[^ATL:00674#a3]

Dos conjuntos son iguales si y solo si tienen los mismos elementos.[^ATL:00674#a4]

X es subconjunto de Y (X ⊆ Y) si todo elemento de X es también elemento de Y. Es subconjunto propio si, además, no es igual a Y, es decir, si hay algún elemento de Y que no está en X.[^ATL:00674#a5] Si X es subconjunto de Y, se dice que Y es un superconjunto de X.[^ATL:00674#a6]

El conjunto vacío es el que no tiene elementos y se escribe ∅.[^ATL:00674#a7] Por el axioma de extensionalidad, solo hay uno.[^ATL:00674#a29]

El conjunto potencia de X es el conjunto de todos sus subconjuntos. Si X = {a, b, c}, su conjunto potencia tiene 8 elementos, entre ellos ∅ y el propio X; en general, si X tiene n elementos, su conjunto potencia tiene 2ⁿ.[^ATL:00674#a8]

Los diagramas de Venn representan los conjuntos como regiones cerradas del plano. En el ejemplo del SWEBOK, el rectángulo representa el conjunto universal y la región sombreada, un conjunto X.[^ATL:00674#a9]

La intersección de X e Y (X ∩ Y) es el conjunto de los elementos que están a la vez en X y en Y.[^ATL:00674#a10] Si es vacía, los conjuntos son disjuntos.[^ATL:00674#a30]

La unión de X e Y (X ∪ Y) es el conjunto de los elementos que están en X, en Y o en ambos.[^ATL:00674#a11] Si X e Y son finitos, el número de elementos de su unión cumple |X ∪ Y| = |X| + |Y| − |X ∩ Y|.[^ATL:00674#a12]

La diferencia X − Y, o complemento relativo, es el conjunto de los elementos que están en X pero no en Y. El complemento de un conjunto está formado por los elementos que no le pertenecen dentro de un conjunto de referencia: el conjunto universal en el SWEBOK, un conjunto dado del que es subconjunto en Gallier.[^ATL:00674#a13]

Entre las propiedades importantes de los conjuntos, el SWEBOK enumera las leyes asociativas, conmutativas, distributivas, de identidad, de complemento, de idempotencia, de acotación, de absorción y de De Morgan.[^ATL:00674#a16] Según Gallier, como los conectivos lógicos «o», «y» y «no» cumplen las leyes de De Morgan en la lógica clásica, la unión, la intersección y el complemento de subconjuntos de un conjunto también las cumplen, junto con varias leyes asociativas, conmutativas y distributivas.[^ATL:00674#a17]

En un conjunto el orden de los elementos no importa: {p, q} es igual a {q, p}.[^ATL:00674#a31] En un par ordenado (p, q), en cambio, sí importa: (p, q) y (q, p) son distintos salvo que p = q, y (p, q) = (s, t) si y solo si p = s y q = t.[^ATL:00674#a14]

El producto cartesiano X × Y es el conjunto de todos los pares ordenados (p, q) con p en X y q en Y. Por ejemplo, {a, b} × {1, 2} = {(a, 1), (a, 2), (b, 1), (b, 2)}.[^ATL:00674#a15]

Una relación es una asociación entre dos conjuntos de información, como la que empareja a los habitantes de una ciudad con sus números de teléfono. El conjunto del que sale el primer elemento de cada par se llama dominio, y el otro, rango.[^ATL:00674#a18] Dicho con precisión, una relación binaria entre dos conjuntos A y B es cualquier subconjunto de pares ordenados de A × B.[^ATL:00674#a19]

Codd usa el término relación en su sentido matemático aceptado: dados n conjuntos S1, …, Sn, no necesariamente distintos, una relación sobre ellos es un conjunto de n-tuplas cuyo primer elemento sale de S1, el segundo de S2, y así sucesivamente; dicho de forma más concisa, un subconjunto del producto cartesiano S1 × … × Sn. Las relaciones de grado 1 suelen llamarse unarias; las de grado 2, binarias; las de grado 3, ternarias, y las de grado n, n-arias.[^ATL:00674#a20]

Codd propone ver la totalidad de los datos de un banco de datos como una colección de relaciones que varían con el tiempo: a cada relación n-aria se le pueden insertar n-tuplas nuevas, borrar las existentes y modificar sus componentes.[^ATL:00674#a28]

Según el SWEBOK, una función es una relación bien comportada: cada elemento del dominio corresponde a un único elemento del rango. Por eso todas las funciones son relaciones, pero no todas las relaciones son funciones; la que asocia personas con sus números de teléfono no es una función si una persona puede tener más de uno.[^ATL:00674#a21]

La relación {(3, −9), (5, 8), (7, −6), (3, 9), (6, 3)} no es una función, porque al valor 3 le corresponden dos valores distintos, −9 y 9. La relación {(5, 8), (7, 8), (3, 8), (6, 8)} sí lo es, aunque todos los valores vayan a parar al mismo, 8.[^ATL:00674#a24]

La prueba de la recta vertical sirve para saber si una relación es una función: si en su gráfica se puede trazar una recta vertical que la corte en más de un punto, la relación no es una función.[^ATL:00674#a25]

Gallier llama funcional a una relación entre A y B si a cada elemento de A le corresponde como mucho un elemento de B. Una función parcial puede no estar definida para todos los valores de entrada; si su dominio es todo A, es una función total.[^ATL:00674#a22] Para Codd, una función es una relación binaria que es uno a uno o muchos a uno, pero no uno a muchos.[^ATL:00674#a23]

Hay funciones bien definidas matemáticamente que no son computables. Gallier pone el ejemplo de la función que vale 1 si una proposición de primer orden es demostrable (en lógica clásica) y 0 si no lo es: por el teorema de Church, ningún programa puede terminar para todas las entradas dando la respuesta en un número finito de pasos.[^ATL:00674#a27]

La paradoja de Russell muestra que no cualquier propiedad define un conjunto: el «conjunto de todos los conjuntos que no son miembros de sí mismos» lleva a una contradicción, porque si pertenece a sí mismo no pertenece, y si no pertenece, pertenece. La salida que encontró Zermelo fue restringir la propiedad y exigir que escoja elementos de un conjunto ya dado.[^ATL:00674#a26]

:::interpretacion
Una lectura posible: el SWEBOK pide que a cada elemento del dominio le corresponda exactamente un elemento, mientras que Gallier se conforma con «como mucho uno» y distingue funciones parciales y totales. Quizá esa distinción sea útil al programar, cada vez que una operación no tenga sentido para algunas de sus entradas, igual que una función parcial puede no estar definida para todos sus valores de entrada.
:::

:::analogia
Un conjunto se parece a una bolsa de objetos distintos: importa qué hay dentro, no en qué orden se metió. Un par ordenado, en cambio, se parece a un formulario con dos campos, nombre y teléfono: cambiar el orden cambia el significado.

**Dónde falla:** en una bolsa real puede haber dos objetos idénticos, mientras que un conjunto solo registra si algo pertenece o no. Y la bolsa no sirve para pensar en conjuntos infinitos, como el de los números naturales.
:::

:::para-pensar
Si una tabla asocia a cada estudiante con su número de matrícula, ¿es una relación? ¿Es una función? ¿Y si asocia a cada estudiante con las asignaturas que cursa?
:::

## Grafos y árboles {#grafos-y-arboles .publicada .atl-00678}

Los grafos tienen muchas aplicaciones en informática, ingeniería eléctrica y la ingeniería en general, y también en ciencias como la biología, la lingüística y la sociología. Las relaciones entre objetos suelen poder codificarse con grafos, y siempre que un sistema tiene una noción de estado y de función de transición entre estados, pueden aplicarse métodos de grafos.[^ATL:00678#a1]

Un grafo está formado por un conjunto de vértices, también llamados nodos, y un conjunto de aristas, también llamadas arcos, que los conectan.[^ATL:00678#a2]

En la presentación del SWEBOK, un grafo es G = (V, E), con V el conjunto de vértices y E el de aristas, y una función F lleva cada arista a un par ordenado o no ordenado de vértices.[^ATL:00678#a3] En la presentación de Gallier, un grafo dirigido es una cuádrupla G = (V, E, s, t), donde las funciones s y t dan el origen y el destino de cada arista; en un grafo no dirigido, una función st asigna a cada arista el conjunto de sus extremos.[^ATL:00678#a4]

En un grafo dirigido, cada arista tiene un origen y un destino, de modo que el orden de sus extremos importa, y puede haber lazos.[^ATL:00678#a5] Un lazo es una arista que une un vértice consigo mismo, y dos aristas son paralelas si unen los mismos vértices.[^ATL:00678#a6]

En la terminología del SWEBOK, un grafo simple consta de vértices y de aristas que conectan pares no ordenados; sus aristas no tienen dirección, y por eso también se llama grafo no dirigido. En un multigrafo, más de una arista puede conectar los mismos dos vértices, y en un pseudografo se admiten lazos.[^ATL:00678#a7] Gallier llama simple a un grafo no dirigido sin lazos ni aristas paralelas. Advierte que algunos autores llaman multigrafo a un grafo sin lazos pero quizá con aristas paralelas, y pseudografo a uno con lazos y aristas paralelas, y que él prefiere usar «grafo» para el concepto más general.[^ATL:00678#a8]

Gallier señala que, a diferencia de la mayoría de las ramas de las matemáticas, la terminología de la teoría de grafos parece no estar estandarizada todavía, y que una de las peores nociones en ese sentido es la de camino.[^ATL:00678#a9]

En un grafo ponderado, cada arista tiene asociado un peso numérico.[^ATL:00678#a10] El peso de una arista representa típicamente un valor numérico asociado a la relación entre sus dos vértices: si los vértices representan ciudades, los pesos podrían ser, por ejemplo, las distancias en kilómetros entre ellas.[^ATL:00678#a11]

En un grafo no dirigido, si una arista e une los vértices u y v, se dice que u y v son adyacentes o vecinos, que la arista e es incidente con u y con v, y que u y v son los extremos de e.[^ATL:00678#a12] En un grafo no dirigido, el grado de un vértice v, deg(v), es su número de aristas incidentes, salvo que los lazos cuentan dos veces. Un vértice de grado 0 se llama aislado, y uno de grado 1, colgante.[^ATL:00678#a13]

En un grafo dirigido, el grado de salida de un vértice es el número de aristas que salen de él, el grado de entrada es el número de aristas que llegan a él, y su grado es la suma de ambos.[^ATL:00678#a14] Según el SWEBOK, un lazo en un vértice suma 1 a su grado de entrada y 1 a su grado de salida.[^ATL:00678#a15]

En todo grafo finito, la suma de los grados de todos los vértices es igual al doble del número de aristas, y hay un número par de vértices de grado impar.[^ATL:00678#a16]

En un grafo no dirigido, un camino de longitud n de u a v es una sucesión de n aristas adyacentes que va del vértice u al vértice v. Un camino es un circuito si u = v, y es simple si no contiene ninguna arista más de una vez.[^ATL:00678#a17] Gallier llama cadena a una sucesión de vértices y aristas en la que cada arista une el vértice anterior con el siguiente, y ciclo a una cadena cerrada en la que ninguna arista aparece dos veces.[^ATL:00678#a18]

El ciclo de n vértices, Cₙ, para n ≥ 3, es el grafo simple con vértices v1, v2, …, vn y aristas {v1, v2}, {v2, v3}, …, {vn−1, vn} y {vn, v1}.[^ATL:00678#a19]

Una lista de adyacencia es una tabla con una fila por vértice en la que se enumeran los vértices adyacentes a él; en un grafo dirigido, se enumeran los vértices de destino de las aristas que salen de cada vértice. El SWEBOK señala que hay que estudiar las distintas representaciones de un grafo, como la matriz de adyacencia, la matriz de incidencia y las listas de adyacencia.[^ATL:00678#a20] Gallier define la matriz de adyacencia para grafos finitos, dirigidos, sin lazos y sin aristas paralelas: si los vértices son v1, …, vm, es la matriz de m × m cuya entrada aij vale 1 si alguna arista une vi con vj, en cualquier sentido, y 0 si no; esa matriz es simétrica y su diagonal vale 0.[^ATL:00678#a21]

Un árbol puede definirse como un grafo no dirigido conexo y sin ciclos.[^ATL:00678#a22] En la presentación del SWEBOK, un árbol T(N, E) es una estructura de datos jerárquica de n = |N| nodos con un nodo raíz R designado, bajo el cual los n − 1 nodos restantes forman subárboles. El número de aristas de un árbol es siempre |N| − 1.[^ATL:00678#a23]

Un grafo no dirigido es un árbol si y solo si hay un único camino simple entre dos cualesquiera de sus vértices.[^ATL:00678#a24] Gallier demuestra que, para un grafo finito con m ≥ 2 vértices, son equivalentes: ser conexo y acíclico; ser conexo y mínimo con esa propiedad (si se borra cualquier arista, deja de ser conexo); ser conexo y tener m − 1 aristas; ser acíclico y máximo con esa propiedad (si se añade cualquier arista, deja de ser acíclico); ser acíclico y tener m − 1 aristas, y que dos vértices cualesquiera estén unidos por una única cadena.[^ATL:00678#a25]

Según el SWEBOK, un árbol es estrictamente jerárquico, mientras que un grafo es plano: en un árbol, cada nodo hijo está asociado con un solo nodo padre, una restricción que no tiene sentido en un grafo.[^ATL:00678#a26] El padre de un nodo que no es la raíz es el único nodo del que sale una arista hacia él; la raíz no tiene padre. Un nodo que tiene hijos es un nodo interno, y el grado de un nodo en un árbol es su número de hijos.[^ATL:00678#a27]

El nivel de un nodo es su distancia a la raíz en número de saltos, y la raíz está en el nivel 0. La altura de un árbol es el máximo de los niveles de sus nodos.[^ATL:00678#a28]

En la terminología del SWEBOK, un nodo es una hoja si no tiene hijos, y el grado de una hoja es 0.[^ATL:00678#a29] En la terminología de Gallier, una hoja o extremo de un grafo es un vértice de grado 1, y todo árbol finito con al menos dos vértices tiene al menos dos hojas.[^ATL:00678#a30]

Los ancestros de un nodo que no es la raíz son todos los nodos del camino que va de la raíz a él, y sus descendientes son todos los nodos que lo tienen como ancestro. Dos o más nodos con el mismo padre son hermanos: los hermanos están en el mismo nivel, pero dos nodos del mismo nivel no son necesariamente hermanos.[^ATL:00678#a31]

Gallier define una versión dirigida del árbol: un grafo dirigido con al menos dos vértices es una arborescencia con raíz a si hay un camino de a a cualquier vértice y, visto como grafo no dirigido, es un árbol.[^ATL:00678#a32]

Un árbol es ordenado si importa la posición relativa de los hijos de cada nodo, y no ordenado si esa posición no tiene importancia y puede alterarse arbitrariamente.[^ATL:00678#a33]

En un árbol binario hay un nodo raíz y los demás nodos forman un par ordenado de subárboles bajo la raíz; ningún nodo interno puede tener más de dos hijos. Un árbol binario siempre es ordenado: si se intercambian los subárboles izquierdo y derecho de un nodo, se obtiene un árbol distinto.[^ATL:00678#a34]

Según la referencia que sigue el SWEBOK, un árbol binario es lleno, o estrictamente binario, si todo nodo interno tiene exactamente dos hijos. Es completo si todos sus niveles están llenos salvo quizá el último, y en ese caso los nodos del último nivel ocupan las posiciones disponibles más a la izquierda. Un árbol binario de altura H está equilibrado si todas sus hojas están en los niveles H o H − 1.[^ATL:00678#a35] Un árbol binario de altura H tiene como mucho 2^H hojas.[^ATL:00678#a36]

Un árbol binario de búsqueda es un árbol binario en el que cada nodo contiene un valor de clave distinto, y la clave de cada nodo es menor que todas las claves de su subárbol derecho y mayor que todas las de su subárbol izquierdo.[^ATL:00678#a37]

Un algoritmo de recorrido es un procedimiento para visitar sistemáticamente todos los nodos de un árbol binario, y los recorridos pueden definirse recursivamente. Si R es la raíz y TL y TR son los subárboles izquierdo y derecho, el recorrido en preorden visita R, luego TL en preorden y luego TR en preorden; el recorrido en postorden visita TL, luego TR y al final R, y el recorrido en inorden visita TL, luego R y luego TR.[^ATL:00678#a38] En el ejemplo del SWEBOK, el recorrido en inorden de un árbol binario de búsqueda da sus claves en orden creciente: 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15.[^ATL:00678#a39]

:::interpretacion
Una lectura posible: los términos de este tema cambian de un autor a otro. El SWEBOK llama simple al grafo cuyas aristas unen pares no ordenados, mientras que Gallier exige que no tenga lazos ni aristas paralelas; para los recorridos, Gallier usa cadena y ciclo donde otros textos usan camino y circuito, con definiciones que no coinciden del todo, y una hoja tiene grado 0 en el SWEBOK, que cuenta los hijos, y grado 1 en Gallier, que cuenta las aristas. Quizá convenga comprobar las definiciones de cada texto antes de comparar sus resultados.
:::

:::analogia
Un grafo se parece a un mapa de metro: las estaciones son los vértices y los tramos entre estaciones, las aristas. Un árbol se parece a un organigrama: hay una persona arriba de todo y cada persona depende de un solo jefe.

**Dónde falla:** En un mapa de metro importan la geografía y las distancias dibujadas; un grafo, en cambio, está formado solo por vértices y aristas, con la dirección de cada arista si es dirigido y su peso si es ponderado. Y en un organigrama real puede haber dependencias dobles o informales que un árbol no admite: en un árbol, cada nodo salvo la raíz tiene un solo padre.
:::

:::para-pensar
Si los vértices son personas y las aristas indican quién sigue a quién en una red social, ¿el grafo debería ser dirigido o no dirigido? ¿Y si las aristas indican amistad mutua?
:::

## Máquinas de estados finitos {#maquinas-de-estados .publicada .atl-00681}

Un sistema informático puede abstraerse como una correspondencia de estado a estado impulsada por entradas: una función de transición T: S × I → S × O, donde S es el conjunto de estados, I las entradas y O las salidas. Si el conjunto de estados S es finito, el sistema se llama máquina de estados finitos.[^ATL:00681#a1]

Si el dominio S × I es razonablemente pequeño, T puede especificarse explícitamente con diagramas parecidos a un grafo de flujo que muestran cómo avanza la lógica para cada entrada, pero según el SWEBOK eso solo es práctico para máquinas con una capacidad de información muy pequeña.[^ATL:00681#a2]

Una máquina de estados finitos tiene una memoria interna finita, una entrada que lee símbolos uno a uno en secuencia y una salida.[^ATL:00681#a3] El funcionamiento de una máquina de estados finitos empieza en un estado inicial, pasa por transiciones a distintos estados según la entrada y puede terminar en cualquier estado válido; solo unos pocos estados marcan que la operación ha tenido éxito, y se llaman estados de aceptación.[^ATL:00681#a4]

La capacidad de información de una máquina de estados finitos es C = log |S|: si se representa como máquina de estados finitos una máquina con una capacidad de información de C bits, su grafo de transiciones tendrá |S| = 2^C nodos.[^ATL:00681#a5]

Formalmente, una máquina de estados finitos es M = (S, I, O, f, g, s0): S es el conjunto de estados, I el de símbolos de entrada, O el de símbolos de salida, f la función de transición de estados, g la función de salida y s0 el estado inicial. Ante una entrada x en un estado, la máquina pasa al estado que indica f y produce la salida que indica g.[^ATL:00681#a6]

En el ejemplo del SWEBOK, con estados S0, S1 y S2, entradas 0 y 1, salidas 2 y 3, S0 como estado inicial y S1 como estado final, desde S0 la entrada 1 lleva a S1 con salida 2, y la entrada 0 lleva a S2 con salida 3.[^ATL:00681#a7] Las transiciones y salidas de una máquina de estados finitos pueden representarse también con una tabla de estados, en la que cada par asociado a un símbolo de entrada indica el nuevo estado y el símbolo de salida.[^ATL:00681#a8]

Gruber y Holzer definen un autómata finito no determinista con transiciones vacías (ε) como una quíntupla A = (Q, Σ, δ, q0, F): Q es el conjunto finito de estados, Σ el conjunto finito de símbolos de entrada, q0 el estado inicial, F el conjunto de estados de aceptación y δ la función de transición, que da un conjunto de estados. Sin transiciones vacías, es un autómata finito no determinista; si δ da exactamente un estado para cada estado y cada símbolo, es determinista.[^ATL:00681#a9]

El lenguaje que acepta un autómata finito es el conjunto de las palabras con las que, partiendo del estado inicial, se puede llegar a algún estado de aceptación.[^ATL:00681#a10]

Las expresiones regulares sobre un alfabeto se definen inductivamente: el conjunto vacío, la palabra vacía y cada letra son expresiones regulares, y si s y t lo son, también lo son su unión (s + t), su concatenación (s · t) y su estrella (s*), que describen la unión, la concatenación y la estrella de sus lenguajes.[^ATL:00681#a11] Es bien sabido que los autómatas finitos y las expresiones regulares son formalismos equivalentes, una equivalencia que se remonta al artículo seminal de Kleene de 1956.[^ATL:00681#a12]

Según Gruber y Holzer, las expresiones regulares son adecuadas para usuarios humanos y se usan a menudo como interfaz para especificar patrones o lenguajes: herramientas de UNIX como awk, ed, emacs, egrep, lex, sed o vi usan expresiones regulares o parecidas a ellas. Los autómatas, en cambio, se traducen inmediatamente en estructuras de datos eficientes y se prestan bien a la programación.[^ATL:00681#a13]

Para los autómatas finitos hay dos medidas comúnmente aceptadas: el número de estados y el número de transiciones.[^ATL:00681#a14] Para un lenguaje regular, el menor autómata determinista que lo acepta tiene al menos tantos estados como el menor autómata no determinista, y como mucho 2ⁿ si este tiene n.[^ATL:00681#a15]

:::interpretacion
Una lectura posible: las dos fuentes no describen exactamente el mismo modelo. La máquina del SWEBOK produce una salida en cada transición; el autómata de Gruber y Holzer no tiene salidas y solo distingue las palabras que acepta. Parecen dos usos de la misma idea, un número finito de estados y de transiciones entre ellos, uno orientado a describir sistemas y otro a reconocer lenguajes.
:::

:::analogia
Una máquina de estados finitos se parece a un torniquete de metro: está cerrado o abierto, y lo que pase depende del estado en que esté y de lo que reciba, una moneda o un empujón.

**Dónde falla:** El torniquete es un objeto físico con dos estados y dos entradas; una máquina de estados finitos es un modelo matemático que puede tener muchos más estados y cuyo número de estados mide, según el SWEBOK, su capacidad de información.
:::

:::para-pensar
Piensa en un semáforo o en un ascensor. ¿Cuáles serían sus estados, sus entradas y sus salidas si los modelaras como una máquina de estados finitos?
:::

## Gramáticas {#gramaticas .publicada .atl-00682}

Según el SWEBOK, la gramática de un lenguaje natural define si una combinación de palabras es una oración válida. A diferencia de los lenguajes naturales, la sintaxis de un lenguaje formal se especifica con un conjunto bien definido de reglas, llamadas reglas de producción, con las que una gramática puede describir las oraciones válidas del lenguaje.[^ATL:00682#a1] Un lenguaje formal es un conjunto de palabras o cadenas de longitud finita sobre un alfabeto finito, y una gramática especifica las reglas para formar esas palabras o cadenas. El conjunto de todas las palabras válidas para una gramática constituye el lenguaje de la gramática.[^ATL:00682#a2] Según el SWEBOK, la gramática G es cualquier definición matemática compacta y precisa de un lenguaje L, en contraste con un listado en bruto de todas las oraciones legales de ese lenguaje o de ejemplos de ellas.[^ATL:00682#a3] Según el SWEBOK, una gramática implica un algoritmo que puede generar todas las oraciones legales del lenguaje, y existen distintos tipos de gramáticas.[^ATL:00682#a4]

Según el SWEBOK, una gramática de estructura de frase (PSG) o de Tipo 0 es una cuádrupla G = (V, T, S, P): V es el vocabulario, es decir, el conjunto de palabras; T ⊆ V es un conjunto de palabras llamadas terminales; S es una palabra especial llamada símbolo inicial; y P es el conjunto de reglas de producción para sustituir un fragmento de oración por otro.[^ATL:00682#a5] Según el SWEBOK, existe otro conjunto, N = V − T, de palabras llamadas no terminales, que representan conceptos como el sustantivo. Las reglas de producción se aplican sobre cadenas que contienen no terminales hasta que ya no queda ninguno en la cadena. El símbolo inicial S es un no terminal.[^ATL:00682#a6] El lenguaje generado por una gramática formal G, que se escribe L(G), es el conjunto de todas las cadenas sobre el conjunto V que pueden generarse, empezando por el símbolo inicial, aplicando reglas de producción hasta que todos los no terminales de la cadena han sido sustituidos.[^ATL:00682#a7]

En el ejemplo del SWEBOK, la gramática G = ({S, A, a, b}, {a, b}, S, {S → aA, S → b, A → aa}) tiene tres reglas de producción: P1: S → aA; P2: S → b; P3: A → aa.[^ATL:00682#a8] En el ejemplo del SWEBOK, aplicando las reglas de todas las formas posibles desde el símbolo inicial se obtiene S → aA (con P1) → aaa (con P3) y S → b (con P2); no se puede derivar nada más de G, de modo que el lenguaje de G tiene solo dos palabras: L(G) = {aaa, b}.[^ATL:00682#a9]

Según el SWEBOK, las gramáticas formales pueden clasificarse según los tipos de producciones que permiten, y la jerarquía de Chomsky, introducida por Noam Chomsky en 1956, describe un esquema de clasificación de este tipo.[^ATL:00682#a10] A partir de la figura 17.22 (jerarquía de Chomsky de las gramáticas, con los tipos 0: PSG, 1: CSG, 2: CFG y 3: gramática regular), el SWEBOK infiere que toda gramática regular es una gramática libre de contexto (CFG), toda CFG es una gramática sensible al contexto (CSG) y toda CSG es una gramática de estructura de frase (PSG).[^ATL:00682#a11]

Según el SWEBOK, en una gramática sensible al contexto (CSG) todos los fragmentos del lado derecho de las reglas son más largos que los fragmentos correspondientes del lado izquierdo, o son vacíos; es decir, si β → α, entonces |β| < |α| o α = φ. Un lenguaje formal es sensible al contexto si lo genera una CSG.[^ATL:00682#a12]

Según el SWEBOK, en una gramática libre de contexto (CFG) todos los fragmentos del lado izquierdo tienen longitud 1; es decir, si A → α, entonces |A| = 1 para todo A ∈ N. Un lenguaje formal es libre de contexto si lo genera una CFG.[^ATL:00682#a13] Según el SWEBOK, el término libre de contexto procede de que A siempre puede sustituirse por α, sea cual sea el contexto en que aparezca.[^ATL:00682#a14] Según el SWEBOK, los lenguajes libres de contexto son la base teórica de la sintaxis de la mayoría de los lenguajes de programación.[^ATL:00682#a15]

Según el SWEBOK, en una gramática regular todos los fragmentos del lado derecho son terminales sueltos o un par formado por un terminal y un no terminal; es decir, si A → α, entonces α ∈ T, α = cD o α = Dc, con c ∈ T y D ∈ N.[^ATL:00682#a16] Según el SWEBOK, si α = cD la gramática se llama lineal por la derecha, y si α = Dc se llama lineal por la izquierda; las gramáticas lineales por la derecha y por la izquierda son gramáticas regulares o de Tipo 3.[^ATL:00682#a17] Según el SWEBOK, el lenguaje L(G) generado por una gramática regular G se llama lenguaje regular.[^ATL:00682#a18]

Según el SWEBOK, una expresión regular A es una cadena (o patrón) formada a partir de a ∈ Σ (el conjunto de los alfabetos), ε, 0 y las operaciones que el SWEBOK llama OR (+), PRODUCTO (·) y CONCATENACIÓN (*); su lenguaje es el conjunto de las cadenas x ∈ Σ* que coinciden con ella.[^ATL:00682#a19] El lenguaje descrito por ε es {ε}; el de A + B es L(A) ∪ L(B); y el de A · B es L(A) · L(B), el producto de los lenguajes de A y de B.[^ATL:00682#a20] Según el SWEBOK, el asterisco (*) denota lo que llama concatenación: L(A*) = {x1x2 … xn | xi ∈ L(A) y n ≥ 0}.[^ATL:00682#a21] En el SWEBOK, la expresión regular (ab)* encaja con el conjunto de cadenas {ε, ab, abab, ababab, abababab, …}; (aa)* encaja con las cadenas de una sola letra a de longitud par; y (aaa)* + (aaaaa)* encaja con las cadenas de longitud igual a un múltiplo de 3 o de 5.[^ATL:00682#a22]

Según Gruber y Holzer, las expresiones regulares sobre un alfabeto Σ y los lenguajes que describen se definen inductivamente de la forma habitual: ∅, ε y cada letra a ∈ Σ son expresiones regulares, y cuando s y t son expresiones regulares, también lo son (s + t), (s · t) y (s*).[^ATL:00682#a23] Según Gruber y Holzer, es bien sabido que los autómatas finitos y las expresiones regulares son formalismos equivalentes, y fechan esa equivalencia en el artículo seminal de Kleene de 1956.[^ATL:00682#a24]

Según Chomsky (1956), una gramática de estructura de frase se define por un vocabulario (alfabeto) finito, un conjunto finito Σ de cadenas iniciales en ese vocabulario y un conjunto finito F de reglas de la forma X → Y, donde X e Y son cadenas del vocabulario; cada regla se interpreta como la instrucción de reescribir X como Y.[^ATL:00682#a25] Según Chomsky (1956), en cada una de sus gramáticas [Σ, F] se exige que cada Yi se forme a partir de Xi sustituyendo un solo símbolo de Xi por una cadena.[^ATL:00682#a26] En la terminología de Chomsky (1956), una derivación de una cadena St es una sucesión D = (S1, …, St) de cadenas en la que S1 pertenece a Σ y cada Si+1 se sigue de Si por una regla; una derivación está terminada si no hay ninguna cadena que se siga de St, y una cadena es terminal si es la última línea de una derivación terminada.[^ATL:00682#a27] Según Chomsky (1956), un lenguaje L es un lenguaje terminal si es el conjunto de las cadenas terminales de algún sistema [Σ, F].[^ATL:00682#a28] Chomsky (1956) compara una derivación con una demostración, en la que Σ hace de sistema de axiomas y F de reglas de inferencia.[^ATL:00682#a29]

Chomsky (1956) dice haber definido tres tipos de lenguaje: los lenguajes de estados finitos (secc. 2.1) y los lenguajes derivables y terminales (secc. 3.2).[^ATL:00682#a30] Según Chomsky (1956), todo lenguaje de estados finitos es un lenguaje terminal, pero no al revés.[^ATL:00682#a31]

:::interpretacion
Una lectura posible: el SWEBOK presenta una jerarquía de cuatro tipos de gramáticas, mientras que Chomsky (1956) define tres tipos de lenguaje, los de estados finitos, los derivables y los terminales. Quizá la clasificación en cuatro tipos que reproduce el SWEBOK se formalizó después, algo que aquí no se ha comprobado. Parece también que la definición de Chomsky (1956) y la cuádrupla del SWEBOK describen la misma idea con formulaciones distintas, por eso se presentan por separado.
:::

:::analogia
Una gramática se parece a un conjunto de reglas de un juego de construcción: partes de una pieza inicial y vas sustituyendo piezas por otras según las reglas permitidas hasta que ya no queda ninguna pieza sustituible, y lo que has construido es una palabra del lenguaje.

**Dónde falla:** Un juego de construcción no distingue tipos de reglas ni tiene un símbolo inicial fijo; en una gramática, según el SWEBOK, el tipo de producciones que se permiten es lo que sitúa la gramática en la jerarquía de Chomsky.
:::

:::para-pensar
Con la gramática del ejemplo del SWEBOK, G = ({S, A, a, b}, {a, b}, S, {S → aA, S → b, A → aa}), ¿qué pasaría con su lenguaje si añadieras la regla S → aS? ¿Seguiría teniendo solo dos palabras?
:::

## Teoría de números {#teoria-de-numeros .publicada .atl-00684}

Según el SWEBOK, la teoría de números es una de las ramas más antiguas de la matemática pura y una de las más grandes, y trata cuestiones sobre los números, que normalmente son los números naturales junto con el 0 y los fraccionarios o racionales.[^ATL:00684#a1]

En la presentación del SWEBOK, los números naturales empiezan en 1 y siguen con 2, 3, 4, 5 y así sucesivamente; el cero no está en ese grupo, y no hay números negativos ni fraccionarios entre ellos. El símbolo habitual del conjunto de los naturales es N.[^ATL:00684#a2] En la presentación del SWEBOK, el grupo que llama whole numbers está formado por todos los naturales más el número 0.[^ATL:00684#a3]

El SWEBOK reconoce que no todo el mundo acepta esas definiciones de natural y whole, y que no hay acuerdo general sobre si incluir el 0 entre los naturales. Según el SWEBOK, muchos matemáticos consideran que en Europa la sucesión de los naturales empezó tradicionalmente en 1, y que en el siglo XIX los teóricos de conjuntos y otros matemáticos empezaron la convención de incluir el 0 en el conjunto de los naturales.[^ATL:00684#a4] En las notas de Gallier, el conjunto de los naturales es N = {0, 1, 2, …}. El autor señala que algunos autores excluyen el 0 de N y dice que no le gusta esa discriminación contra el cero.[^ATL:00684#a5]

El conjunto de los enteros se designa con Z e incluye los números negativos, el 0 y los positivos: …, −3, −2, −1, 0, 1, 2, 3, ….[^ATL:00684#a6] Según el SWEBOK, los números racionales son los que pueden expresarse como una razón de dos enteros, y el símbolo habitual del conjunto de los racionales es Q.[^ATL:00684#a7] Según el SWEBOK, los racionales pueden clasificarse en tres tipos según el comportamiento de sus decimales: (1) no hay decimales (por ejemplo, 15); (2) hay decimales y terminan (por ejemplo, 15.6); (3) hay decimales y se repiten con un patrón, como en 1.666… (que es 5/3).[^ATL:00684#a8]

Según el SWEBOK, los números irracionales no pueden expresarse como un entero dividido por un entero, y sus decimales nunca terminan ni se repiten con un patrón (por ejemplo, π o √2).[^ATL:00684#a9] En la presentación del SWEBOK, los números reales comprenden todos los racionales y los irracionales, los números que usa el álgebra son reales, y el símbolo habitual del conjunto de los reales es R.[^ATL:00684#a10]

En la presentación del SWEBOK, los números imaginarios se basan en el número imaginario i, igual a la raíz cuadrada de −1, y cualquier múltiplo real de i es un número imaginario (por ejemplo, i, 5i, 3.2i, −2.6i).[^ATL:00684#a11] En la presentación del SWEBOK, un número complejo es la combinación de un número real y uno imaginario con la forma a + bi, donde a es la parte real y b se llama parte imaginaria. El símbolo habitual del conjunto de los complejos es C; por ejemplo, 2 + 3i y 3 − 5i son números complejos.[^ATL:00684#a12]

En la presentación del SWEBOK, dados dos enteros a y b con a ≠ 0, se dice que a divide a b, y que b es múltiplo de a, cuando existe un entero c tal que b = ac.[^ATL:00684#a13] El SWEBOK enuncia la definición de divisibilidad para enteros a y b con a ≠ 0.[^ATL:00684#a14] Según el ejemplo del SWEBOK, 3 divide a −12, pero 3 no divide a 7.[^ATL:00684#a15]

En la presentación del SWEBOK, si a divide a b, se dice también que a es un factor o un divisor de b.[^ATL:00684#a16] Al tratar los números naturales, Gallier dice que, para a y b naturales con b ≠ 0, b divide a a si y solo si a = bq para algún natural q; en ese caso, a es divisible por b y b es un factor de a.[^ATL:00684#a17] En su sección sobre factorización prima y máximo común divisor, Gallier admite el 0 como divisor entre enteros, a diferencia de su definición anterior para naturales, y observa que el único entero divisible por 0 es el 0.[^ATL:00684#a18]

Un entero es par si y solo si es divisible por 2.[^ATL:00684#a19] En la presentación del SWEBOK, para enteros a y d con d > 0, a mod d es el resto r de la división con dividendo a y divisor d, es decir, el resto de dividir a entre d. Puede calcularse como a − d·⌊a/d⌋, donde ⌊a/d⌋ es la parte entera inferior (el suelo) del número real a/d.[^ATL:00684#a20] Gallier demuestra el lema de la división euclídea para los enteros: dados dos enteros a y b, con b ≠ 0, existen un único entero q (el cociente) y un único natural r (el resto o residuo) tales que a = bq + r con 0 ≤ r < |b|.[^ATL:00684#a21]

Dado un entero positivo m, se dice que a es congruente con b módulo m, y se escribe a ≡ b (mod m), si y solo si m divide a a − b.[^ATL:00684#a22] Según el SWEBOK, a es congruente con b módulo m también si y solo si (a − b) mod m = 0.[^ATL:00684#a23]

Un número primo es mayor que 1, y sus únicos divisores positivos son 1 y él mismo.[^ATL:00684#a24] En la presentación del SWEBOK, un entero p > 1 es primo si y solo si no es el producto de dos enteros mayores que 1.[^ATL:00684#a25] En el SWEBOK, 2, 13, 29 y 61 son ejemplos de números primos. Los enteros mayores que 1 que no son primos se llaman compuestos, y un número compuesto puede formarse multiplicando dos enteros mayores que 1.[^ATL:00684#a26]

Gallier da como ejemplos de primos 2, 3, 5, 7, 11, 13 y 17, y como ejemplo de número que no es primo el 9. Señala que cualquier primo salvo el 2 debe ser impar, pero que lo contrario es falso.[^ATL:00684#a27]

Según el SWEBOK, entre las aplicaciones de los números primos está el esquema de criptografía de clave pública, que implica el intercambio de claves públicas que contienen el producto p·q de dos primos grandes aleatorios p y q (una clave privada) que cada parte debe mantener en secreto.[^ATL:00684#a28] En el método de Rivest, Shamir y Adleman, la clave pública incluye n, el producto de dos primos p y q muy grandes y «aleatorios». Según los autores, aunque n se hace público, los factores p y q quedan efectivamente ocultos para los demás por la enorme dificultad de factorizar n.[^ATL:00684#a29] En el método de Rivest, Shamir y Adleman, el entero d se elige grande y aleatorio, de modo que sea primo relativo con (p − 1)·(q − 1), es decir, que gcd(d, (p − 1)·(q − 1)) = 1, donde gcd significa máximo común divisor.[^ATL:00684#a30]

Gallier demuestra que todo número natural n ≥ 2 puede escribirse como un producto de primos, n = p₁^m₁ ⋯ pₖ^mₖ, donde los pᵢ son primos distintos entre sí y mᵢ ≥ 1.[^ATL:00684#a31] Gallier demuestra que, dado cualquier natural n ≥ 1, existe un primo p con p > n, y que en consecuencia hay infinitos primos.[^ATL:00684#a32]

Gallier demuestra la factorización prima única en N: para todo natural a ≥ 2 existe un único conjunto {(p₁, k₁), …, (pₘ, kₘ)}, donde los pᵢ son primos distintos y los kᵢ son enteros (no necesariamente distintos) con m ≥ 1 y kᵢ ≥ 1, tal que a = p₁^k₁ ⋯ pₘ^kₘ.[^ATL:00684#a33] Según Gallier, el teorema de la factorización prima única se aplica también a cualquier entero a no nulo distinto de −1 y de +1, añadiendo un signo adecuado delante de la factorización prima.[^ATL:00684#a34] Gallier considera que el teorema de la factorización prima única es un resultado básico pero muy importante de la teoría de números, con muchas aplicaciones, y que revela la importancia de los primos como bloques constructores de todos los números.[^ATL:00684#a35]

Gallier demuestra la proposición de Euclides: si a, b, c son enteros, a divide a bc y a es primo relativo con b, entonces a divide a c.[^ATL:00684#a36] Gallier concluye que, si p es primo y divide a ab, con a y b enteros no nulos, entonces p divide a a o p divide a b.[^ATL:00684#a37]

Según el SWEBOK, el máximo común divisor gcd(a, b) de dos enteros a y b es el mayor entero d que divide a la vez a a y a b.[^ATL:00684#a38] Según el SWEBOK, gcd(24, 36) = 12.[^ATL:00684#a39] Según el SWEBOK, dos enteros a y b se llaman primos relativos o coprimos si y solo si gcd(a, b) = 1. Por ejemplo, ni 35 ni 6 son primos, pero son coprimos porque gcd(35, 6) = 1.[^ATL:00684#a40] En el SWEBOK, un conjunto de enteros X = {i1, i2, …} es relativamente primo si todos los pares posibles ih, ik con h ≠ k tomados de X son primos relativos.[^ATL:00684#a41]

En la definición de Gallier, un entero d es un máximo común divisor de a y b si d divide a a y a b y, para cualquier entero h, si h divide a a y a b, entonces h divide a d. Gallier llama primos relativos a a y b si 1 es un máximo común divisor de a y b.[^ATL:00684#a42] Según Gallier, si (a, b) ≠ (0, 0), los máximos comunes divisores no son únicos, pero exactamente uno de d o −d es positivo, y a ese lo llama «el» máximo común divisor y lo escribe gcd(a, b). Con su definición, gcd(0, 0) = 0.[^ATL:00684#a43] Gallier explica que no usó «el mayor divisor común» como condición de su definición porque esa condición no se generaliza a otros anillos donde no hay un orden total, y añade como razón menor que, como todo entero divide a 0, gcd(0, 0) quedaría sin definir.[^ATL:00684#a44]

Gallier demuestra que, para dos enteros cualesquiera a y b, existen un único natural d y enteros u y v tales que d divide a a y a b y ua + vb = d (identidad de Bézout); además, d = 0 si y solo si a = 0 y b = 0.[^ATL:00684#a45] Gallier demuestra que un natural d es el máximo común divisor de a y b si y solo si d divide a a y a b y existen enteros u y v con ua + vb = d. En particular, a y b son primos relativos si y solo si existen enteros u y v con ua + vb = 1.[^ATL:00684#a46]

:::interpretacion
Una lectura posible: el 0 parece un caso de frontera en varias definiciones de este tema. El SWEBOK reconoce que no hay acuerdo general sobre si el 0 es un número natural, mientras que Gallier lo incluye en N; el SWEBOK enuncia la divisibilidad para a ≠ 0, mientras que Gallier admite el 0 como divisor; y Gallier define el máximo común divisor sin exigir que sea el mayor, y entre sus razones da que, si se exigiera, gcd(0, 0) quedaría sin definir. Quizá convenga comprobar qué convención usa cada texto con el 0 antes de aplicar sus resultados.
:::

:::analogia
Dividir un número entre otro se parece a repartir caramelos en bolsas del mismo tamaño: si el reparto es exacto y no sobra ninguno, el tamaño de la bolsa divide al total; si sobran caramelos, lo que sobra es el resto.

**Dónde falla:** En el reparto de caramelos solo hay cantidades positivas y bolsas que se pueden contar. El SWEBOK, en cambio, define la divisibilidad entre enteros, que incluyen los negativos (por ejemplo, 3 divide a −12), y Gallier admite el 0 como divisor, algo que no tiene sentido como tamaño de bolsa.
:::

:::para-pensar
Según el SWEBOK, un primo es un entero p > 1 que no es el producto de dos enteros mayores que 1. ¿Cumple el 1 esa definición? ¿Y el 0 o un número negativo?
:::

## Fundamentos de conteo {#conteo .publicada .atl-00689}

La regla de la suma dice que si una tarea t1 puede hacerse de n1 maneras y una segunda tarea t2 de n2 maneras, y si esas tareas no pueden hacerse a la vez, hay n1 + n2 maneras de hacer una de las dos.[^ATL:00689#a1] En términos de conjuntos, si A y B son conjuntos disjuntos, |A ∪ B| = |A| + |B|; en general, si A1, A2, …, An son conjuntos disjuntos, |A1 ∪ A2 ∪ … ∪ An| = |A1| + |A2| + … + |An|.[^ATL:00689#a2] En el ejemplo del SWEBOK, si 200 atletas hacen pruebas de velocidad y otros 30 participan en salto de longitud, hay 200 + 30 = 230 maneras de elegir a un atleta que sea velocista o saltador.[^ATL:00689#a3]

La regla del producto dice que si una tarea t1 puede hacerse de n1 maneras y una segunda tarea t2 de n2 maneras después de haber hecho la primera, hay n1 * n2 maneras de llevar a cabo el procedimiento.[^ATL:00689#a4] En términos de conjuntos, el SWEBOK enuncia que si A y B son conjuntos disjuntos, |A × B| = |A| * |B|, y que en general, si A1, A2, …, An son conjuntos disjuntos, |A1 × A2 × … × An| = |A1| * |A2| * … * |An|.[^ATL:00689#a5] En el ejemplo del SWEBOK, con los mismos 200 velocistas y 30 saltadores, hay 200 * 30 = 6.000 maneras de elegir a dos atletas de modo que uno sea velocista y el otro saltador.[^ATL:00689#a6]

En la presentación del SWEBOK, el principio de inclusión-exclusión dice que si una tarea t1 puede hacerse de n1 maneras y una segunda tarea t2 de n2 maneras al mismo tiempo que t1, para hallar el total de maneras de hacer las dos tareas hay que restar de n1 + n2 el número de maneras de hacer ambas.[^ATL:00689#a7] Para dos conjuntos finitos A y B, que pueden no ser disjuntos, la fórmula |A ∪ B| = |A| + |B| − |A ∩ B| da el cardinal de su unión.[^ATL:00689#a8] En la fórmula de inclusión-exclusión para dos conjuntos, la resta de |A ∩ B| sirve para que los elementos de la intersección no se cuenten más de una vez.[^ATL:00689#a9] Gallier escribe la fórmula para tres conjuntos: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|.[^ATL:00689#a10] Gallier demuestra el principio de inclusión-exclusión para cualquier sucesión A1, …, An de n ≥ 2 subconjuntos de un conjunto finito X: |A1 ∪ … ∪ An| es la suma, sobre los subconjuntos no vacíos I de {1, …, n}, de (−1)^(|I|−1) por el cardinal de la intersección de los Ai con i en I.[^ATL:00689#a11] Gallier señala que esta identidad se atribuye según el autor a Nicholas Bernoulli, de Moivre, Sylvester y Poincaré, y que tiene muchas aplicaciones a problemas de conteo y a la teoría de la probabilidad.[^ATL:00689#a12]

Según el SWEBOK, la recursión es el término general para definir un objeto en términos de sí mismo, y hay algoritmos recursivos, funciones, relaciones y conjuntos definidos recursivamente, entre otros.[^ATL:00689#a13] En el SWEBOK, una función recursiva es una función que se llama a sí misma; como ejemplo, se puede definir f(n) = 3 * f(n − 1) para todo n natural distinto de 0, con f(0) = 5.[^ATL:00689#a14] En el SWEBOK, un algoritmo es recursivo si resuelve un problema reduciéndolo a una instancia del mismo problema con una entrada menor.[^ATL:00689#a15] Gallier llama definición recursiva (o definición por recursión primitiva) a la manera de definir una función h de los naturales en un conjunto A dando un elemento fijo a de A y una función g de A en A, de modo que h(0) = a y h(n + 1) = g(h(n)) para todo n natural.[^ATL:00689#a16] Gallier enuncia el teorema de recursión sobre los naturales: dados un conjunto A, un elemento a de A y una función g de A en A, existe una única función h de los naturales en A tal que h(0) = a y h(n + 1) = g(h(n)) para todo n. Gallier no da la demostración completa, solo su idea, y remite a Enderton.[^ATL:00689#a17] Gallier define la función factorial recursivamente: 0! = 1 y (n + 1)! = (n + 1) n!.[^ATL:00689#a18]

En el SWEBOK, una permutación es una disposición de objetos en la que importa el orden y no hay repetición; por ejemplo, se pueden elegir r objetos en un orden particular de entre n objetos de nPr maneras, con nPr = n! / (n − r)!.[^ATL:00689#a19] Según el SWEBOK, para el número de permutaciones de un conjunto de n objetos tomados de r en r se usan notaciones como nPr y P(n, r).[^ATL:00689#a20] Gallier demuestra que el número de permutaciones de un conjunto de n elementos, es decir, de biyecciones del conjunto consigo mismo, es n!.[^ATL:00689#a21] Gallier demuestra que el número de inyecciones de un conjunto A de m elementos en un conjunto B de n elementos, con m ≤ n, es n!/(n − m)! = n(n − 1)⋯(n − m + 1).[^ATL:00689#a22] Gallier demuestra que si A y B son conjuntos finitos con |A| = m y |B| = n, el conjunto de las funciones de A en B tiene nᵐ elementos.[^ATL:00689#a23] Gallier deduce que, para todo conjunto finito A con |A| = n, el conjunto de sus partes tiene 2ⁿ elementos.[^ATL:00689#a24]

En el SWEBOK, una combinación es una selección de objetos en la que el orden no importa y no hay repetición. Se distingue de la permutación porque, si solo cambia el orden y no los miembros, no se forma una combinación nueva.[^ATL:00689#a25] Según el SWEBOK, se pueden elegir r objetos en cualquier orden de entre n objetos de nCr maneras, con nCr = n! / [r! * (n − r)!].[^ATL:00689#a26] Gallier llama C(n, k) (se lee «n sobre k») al número de subconjuntos de cardinal k de un conjunto de cardinal n, con 0 ≤ k ≤ n, y llama coeficientes binomiales a estos números.[^ATL:00689#a27] Gallier establece que, para 0 ≤ k ≤ n, C(n, k) = n! / (k! (n − k)!), y que C(n, k) = C(n, n − k).[^ATL:00689#a28] Gallier demuestra que C(0, 0) = 1, que C(n, k) = 0 si k no está en {0, 1, …, n}, y que C(n, k) = C(n − 1, k) + C(n − 1, k − 1) para n ≥ 1 (recurrencia de Pascal), que permite calcular los coeficientes binomiales formando el triángulo de Pascal.[^ATL:00689#a29] Gallier demuestra la fórmula del binomio: para dos reales a y b (o, más en general, dos variables que conmutan), (a + b)ⁿ es la suma, para k de 0 a n, de C(n, k) aⁿ⁻ᵏ bᵏ.[^ATL:00689#a30]

Según el SWEBOK, un fenómeno es aleatorio si los resultados individuales son inciertos pero el patrón a largo plazo de muchos resultados individuales es predecible.[^ATL:00689#a31] En el SWEBOK, la probabilidad de un resultado de un fenómeno aleatorio es la proporción de veces que ocurriría el resultado en una serie muy larga de repeticiones.[^ATL:00689#a32] Según el SWEBOK, la probabilidad P(A) de cualquier suceso A cumple 0 ≤ P(A) ≤ 1, y si S es el espacio muestral de un modelo de probabilidad, P(S) = 1.[^ATL:00689#a33] En el SWEBOK, dos sucesos son disjuntos si no tienen resultados en común y por tanto nunca pueden ocurrir juntos; si A y B son disjuntos, P(A o B) = P(A) + P(B), lo que se conoce como la regla de la adición para sucesos disjuntos.[^ATL:00689#a34]

:::interpretacion
Una lectura posible: en la regla de la suma las tareas «no pueden hacerse a la vez», y en la del producto la segunda tarea se hace «después» de la primera. Parece que de ahí sale la diferencia entre sumar y multiplicar: las alternativas que no coinciden se suman y los pasos encadenados se multiplican. La inclusión-exclusión parecería el paso siguiente, para cuando los conjuntos no son disjuntos y hay que restar la intersección.
:::

:::analogia
Contar maneras de vestirse se parece a la regla de la suma y a la del producto. Si se elige una sola prenda, de entre dos cajones distintos, se suman las opciones de ambos cajones. Si se elige una camiseta y después un pantalón, se multiplican las opciones de cada paso.

**Dónde falla:** la imagen de los cajones separados no muestra el caso de la inclusión-exclusión: cuando algunos elementos pertenecen a los dos conjuntos, hay que restar |A ∩ B| para no contarlos más de una vez. Tampoco muestra la diferencia entre permutación y combinación, que depende de si importa el orden.
:::

:::para-pensar
Si 200 atletas hacen pruebas de velocidad, 30 participan en salto de longitud y algunos de ellos hacen las dos cosas, ¿qué regla de conteo usarías para saber cuántos atletas distintos hay y qué dato adicional necesitarías?
:::

## Probabilidad discreta {#probabilidad-discreta .publicada .atl-00690}

Según el SWEBOK, la probabilidad es la descripción matemática de la aleatoriedad.[^ATL:00690#a1] En la presentación del SWEBOK, un modelo probabilístico es una descripción matemática de un fenómeno aleatorio que consta de dos partes: un espacio muestral S y una forma de asignar probabilidades a eventos.[^ATL:00690#a2]

Según el SWEBOK, el espacio muestral define el conjunto de todos los resultados posibles, y un evento es un subconjunto del espacio muestral que representa un resultado posible o un conjunto de resultados.[^ATL:00690#a3]

El SWEBOK define una variable aleatoria como una función o regla que asigna un número a cada resultado, y añade que básicamente es un símbolo que representa el resultado de un experimento; por ejemplo, X podría ser el número de caras al lanzar una moneda n veces.[^ATL:00690#a4]

Según el SWEBOK, los valores de una variable aleatoria pueden ser discretos o continuos, según el experimento: una variable aleatoria discreta puede contener todos los valores posibles (es decir, representar todos los resultados posibles) sin omitir ninguno, aunque podría llevar un tiempo infinito, mientras que una variable aleatoria continua sirve para medir una cantidad no numerable de valores aunque se disponga de un tiempo infinito.[^ATL:00690#a5]

En el ejemplo del SWEBOK, si la variable aleatoria X representa un resultado que es un número real entre 1 y 100, X puede tener un número infinito de valores y no se pueden listar todos sus resultados posibles aunque se permita un tiempo infinito, así que X es continua; en cambio, para el mismo intervalo de 1 a 100, otra variable aleatoria Y puede servir para listar todos los valores enteros del rango, y Y es discreta.[^ATL:00690#a6]

En la notación del SWEBOK, una letra mayúscula, por ejemplo X, representa el nombre de la variable aleatoria y su minúscula, x, representa el valor de la variable; la probabilidad de que X sea igual a x se escribe P(X = x) o, más sencillamente, P(x).[^ATL:00690#a7]

El SWEBOK llama función de distribución (densidad) de probabilidad (PDF, por sus siglas en inglés) a una tabla, fórmula o gráfica que describe los valores de una variable aleatoria y las probabilidades asociadas a esos valores.[^ATL:00690#a8] Según el SWEBOK, las probabilidades asociadas a variables aleatorias discretas cumplen dos propiedades: 0 ≤ P(x) ≤ 1 para todo x, y la suma de todos los P(x) es 1.[^ATL:00690#a9]

El SWEBOK ilustra la función de probabilidad discreta con el lanzamiento de un dado (figura 17.23): los valores X = 1, 2, 3, 4, 5 y 6 tienen cada uno P(x) = 1/6.[^ATL:00690#a10]

El SWEBOK afirma que una distribución de probabilidad discreta puede representarse como una variable aleatoria discreta.[^ATL:00690#a11]

Según el SWEBOK, la media μ de un modelo de distribución de probabilidad es la suma de los productos de cada evento por la probabilidad de su resultado: para los resultados posibles x1, x2, ..., xn de un espacio muestral S, si pk es la probabilidad del resultado xk, la media es μ = x1p1 + x2p2 + ... + xnpn.[^ATL:00690#a12] Para la distribución del dado (figura 17.23), el SWEBOK calcula la media como 1·(1/6) + 2·(1/6) + 3·(1/6) + 4·(1/6) + 5·(1/6) + 6·(1/6) = 21·(1/6) = 3,5.[^ATL:00690#a13]

Según el SWEBOK, la varianza σ² de un modelo de probabilidad discreto es σ² = (x1 − μ)²p1 + (x2 − μ)²p2 + ... + (xk − μ)²pk, y la desviación estándar σ es la raíz cuadrada de la varianza.[^ATL:00690#a14]

El SWEBOK presenta la media y la varianza como números que pretenden obtener el valor promedio de experimentos repetidos, y lo basa en lo que llama el principio más importante de la probabilidad: es probable que el valor promedio de experimentos repetidos esté cerca del valor esperado de un experimento.[^ATL:00690#a15] Según el SWEBOK, es más probable que el valor promedio esté más cerca del valor esperado de cualquier experimento individual a medida que aumenta el número de experimentos.[^ATL:00690#a16]

:::interpretacion
Una lectura posible: el SWEBOK llama función de distribución (densidad) de probabilidad a la tabla, fórmula o gráfica que describe los valores de una variable aleatoria y sus probabilidades, y en la misma sección distingue las variables discretas de las continuas. Quizá convenga leer ese nombre con cuidado y no suponer que «densidad» se refiere aquí a una variable continua.
:::

:::analogia
Un modelo probabilístico se parece a una ficha técnica de un dado: lista todas las caras posibles y cuánto pesa cada una dentro del total. La media sería el punto de equilibrio de esa lista, y los promedios de muchas tiradas tenderían a acercarse a él.

**Dónde falla:** La media de 3,5 del dado del SWEBOK no es uno de los valores posibles de una tirada, que van de 1 a 6. Y según el SWEBOK el acercamiento del promedio al valor esperado es solo probable, no seguro.
:::

:::para-pensar
Si un dado justo nunca puede dar 3,5, ¿en qué sentido es 3,5 el valor esperado de una tirada, y qué debería pasar con el promedio de muchas tiradas?
:::

## Precisión numérica, exactitud y error {#precision-numerica .publicada .atl-00691}

El objetivo principal del análisis numérico, según el SWEBOK, es desarrollar algoritmos eficientes para calcular valores numéricos precisos de funciones, así como para hallar soluciones de ecuaciones algebraicas y diferenciales, problemas de optimización, etc.[^ATL:00691#a1] Los computadores digitales solo pueden almacenar números finitos: no pueden representar ningún número infinitamente grande, sea entero, racional, real o complejo. Según el SWEBOK, las matemáticas de la aproximación son críticas para trabajar con los números del rango finito que un computador puede manejar.[^ATL:00691#a2] Cada número en un computador tiene asignada una ubicación (por ejemplo, una dirección o un registro) y consta de cierta cantidad de dígitos binarios, o bits. Una ubicación de k bits puede almacenar N = 2ᵏ números distintos: una de 32 bits, N = 2³² ≈ 4,3 × 10⁹, y una de 64 bits, N = 2⁶⁴ ≈ 1,84 × 10¹⁹.[^ATL:00691#a3]

Una opción es distribuir los números de manera uniforme, lo que lleva a la aritmética de punto fijo. Según el SWEBOK, en este sistema el primer bit representa el signo y los bits restantes representan la magnitud, y el punto decimal (más propiamente, el punto binario, la transición entre valores enteros y fraccionarios) puede estar en cualquier lugar.[^ATL:00691#a4] En el punto fijo del SWEBOK, los números enteros se representan colocando el punto binario inmediatamente a la derecha del bit menos significativo; colocarlo a la izquierda del bit menos significativo permite representar valores no enteros.[^ATL:00691#a5] Otra opción, según el SWEBOK, es espaciar los números muy juntos, por ejemplo con un hueco uniforme de 2⁻ⁿ, y así distribuir los N números de forma uniforme sobre un intervalo.[^ATL:00691#a6] Los números reales que quedan entre los huecos se representan por redondeo (el representante exacto más cercano) o por truncamiento, llamado chopping en el SWEBOK (el representante exacto inmediatamente inferior, o superior si el número es negativo).[^ATL:00691#a7] Los números fuera del rango deben representarse con el mayor número representable (o el mayor negativo). Según el SWEBOK, esto se convierte en un símbolo de desbordamiento (overflow), que ocurre cuando un cálculo produce un valor fuera del rango.[^ATL:00691#a8] Según el SWEBOK, cuando la velocidad de procesamiento es un cuello de botella importante, las representaciones de punto fijo pueden ser una alternativa atractiva y más rápida a la aritmética de punto flotante, a la que califica de más engorrosa.[^ATL:00691#a9] El punto flotante es la aritmética o representación más usada en la práctica.[^ATL:00691#a10]

Según Goldberg, comprimir infinitos números reales en un número finito de bits exige una representación aproximada: dado cualquier número fijo de bits, la mayoría de los cálculos con números reales producen cantidades que no pueden representarse exactamente con esa cantidad de bits, de modo que el resultado de un cálculo de punto flotante a menudo debe redondearse para caber de nuevo en su representación finita. El error de redondeo resultante es, según Goldberg, la característica propia del cálculo en punto flotante.[^ATL:00691#a21] En la terminología de Goldberg, las representaciones de punto flotante tienen una base β (que siempre se supone par) y una precisión p, y un número se representa en general como ± d.dd…d × βᵉ, donde d.dd…d, de p dígitos, se llama significando (significand). Por ejemplo, con β = 10 y p = 3, el número 0,1 se representa como 1,00 × 10⁻¹.[^ATL:00691#a22] Según Goldberg, hay dos motivos por los que un número real puede no ser representable exactamente como número de punto flotante. El más común, ilustrado por el decimal 0,1, es que tenga representación decimal finita pero una representación binaria infinita y periódica, de modo que con β = 2 queda estrictamente entre dos números de punto flotante y ninguno lo representa exactamente. El menos común es que esté fuera de rango, es decir, que su valor absoluto sea mayor que β × β^emax o menor que 1,0 × β^emin.[^ATL:00691#a23]

Según el SWEBOK, la exactitud (accuracy) es la cercanía con la que un valor medido o calculado concuerda con el valor verdadero.[^ATL:00691#a11] Según el SWEBOK, la precisión (precision) es la cercanía con la que concuerdan dos o más valores medidos o calculados de la misma cosa; dicho de otro modo, la cercanía con la que un número representa un valor exacto.[^ATL:00691#a12] Sea x un número real y x* una aproximación. En el SWEBOK, el error absoluto de la aproximación se define como |x* − x| y el error relativo como el cociente del error absoluto entre el tamaño de x, |x* − x| / |x|, lo que supone x ≠ 0; en otro caso el error relativo no está definido.[^ATL:00691#a13] Una medida del error de una aproximación es el error relativo, que se obtiene dividiendo la diferencia entre la aproximación y el número real entre el propio número real.[^ATL:00691#a14] Ejemplos del SWEBOK: 1.000.000 es una aproximación de 1.000.001 con un error absoluto de 1 y un error relativo de 10⁻⁶, mientras que 10 es una aproximación de 11 con un error absoluto de 1 y un error relativo de 0,1.[^ATL:00691#a15] Según el SWEBOK, el error relativo suele ser más intuitivo y es el determinante preferido del tamaño del error.[^ATL:00691#a16] Según el SWEBOK, la convención actual es que los errores son siempre ≥ 0 y valen 0 si y solo si la aproximación es exacta.[^ATL:00691#a17]

Según el SWEBOK, una aproximación x* tiene k dígitos decimales significativos si su error relativo es < 5 × 10⁻ᵏ⁻¹; esto significa que los primeros k dígitos de x* a partir de su primer dígito distinto de cero coinciden con los de x.[^ATL:00691#a18] Según el SWEBOK, los dígitos significativos son los dígitos de un número que se sabe que son correctos; en una medición se incluye un dígito incierto.[^ATL:00691#a19] Ejemplo del SWEBOK: la medición de una longitud con una regla, 15,5 mm con un error máximo permitido de ±0,5 mm, tiene dos dígitos significativos, mientras que la misma longitud medida con un calibre y anotada como 15,47 mm con un error máximo permitido de ±0,01 mm tiene tres.[^ATL:00691#a20]

Goldberg mide el error de un resultado en ulps (unidades en el último lugar, units in the last place): con β = 10 y p = 3, si el resultado de un cálculo es 3,12 × 10⁻² y la respuesta calculada con precisión infinita es 0,0314, el error es de 2 ulps. Si el resultado es el número de punto flotante más cercano al correcto, aun así puede tener un error de hasta 1/2 ulp.[^ATL:00691#a24] Según Goldberg, cuando un número real se redondea al número de punto flotante más cercano, el error relativo está siempre acotado por ε = (β/2)β⁻ᵖ, a la que llama épsilon de la máquina (machine epsilon).[^ATL:00691#a25] Ejemplo de Goldberg (β = 10, p = 3): el real x = 12,35 se aproxima por 1,24 × 10¹, con un error de 0,5 ulps y un error relativo de 0,8 ε; para 8x, cuyo valor exacto es 98,8 y cuyo valor calculado es 9,92 × 10¹, el error pasa a 4,0 ulps pero el error relativo sigue siendo 0,8 ε. En general, un error relativo fijo expresado en ulps puede oscilar en un factor de hasta β.[^ATL:00691#a26] Según Goldberg, la forma más natural de medir el error de redondeo es en ulps, pero al analizar el error de redondeo causado por distintas fórmulas el error relativo es una medida mejor.[^ATL:00691#a27] Según Goldberg, cuando solo interesa el orden de magnitud del error de redondeo, las ulps y ε pueden usarse indistintamente: si un número de punto flotante tiene un error de n ulps, o si el error relativo de un cálculo es nε, el número de dígitos contaminados es del orden de log_β n.[^ATL:00691#a28] Teorema 1 de Goldberg: con un formato de parámetros β y p, calculando las diferencias con p dígitos, el error relativo del resultado puede ser tan grande como β − 1.[^ATL:00691#a29]

En el estándar IEEE, según Goldberg, por defecto redondear significa redondear hacia el más cercano, y el estándar exige además que se ofrezcan otros tres modos de redondeo: hacia 0, hacia +∞ y hacia −∞.[^ATL:00691#a30] Según Goldberg, los infinitos del estándar IEEE permiten continuar un cálculo cuando ocurre un desbordamiento (overflow), y esto es mucho más seguro que devolver simplemente el mayor número representable.[^ATL:00691#a31]

En un preprint de Hopkins et al. (manuscrito en arXiv), un número de punto fijo se define con tres partes: el bit más significativo es un bit de signo, una parte entera de i bits y una parte fraccionaria de p bits, con una longitud de palabra w = i + p + 1.[^ATL:00691#a32] En el preprint de Hopkins et al., el épsilon de la máquina de un formato de punto fijo es 2⁻ᵖ, el menor valor positivo representable, que representa el hueco entre dos valores vecinos cualesquiera del rango representable.[^ATL:00691#a33] Según el preprint de Hopkins et al., el hueco del punto fijo es absoluto en todo el rango y no relativo al exponente como en el punto flotante, lo que obliga a considerar solo el error absoluto al medir la exactitud de las funciones implementadas en punto fijo.[^ATL:00691#a34] En el preprint de Hopkins et al., cuando un número de punto fijo lleva signo hay que usar el complemento a dos al interpretar los números.[^ATL:00691#a35] Según el preprint de Hopkins et al., truncar o desplazar a la derecha un número binario en complemento a dos da como resultado un redondeo hacia abajo, mientras que en el punto flotante, que no usa complemento a dos, truncar bits da un redondeo hacia cero.[^ATL:00691#a36] Según el preprint de Hopkins et al., los tipos de punto flotante tienen una exactitud relativa al exponente: el hueco entre dos números vecinos es el épsilon de la máquina correspondiente multiplicado por 2 elevado al exponente sesgado.[^ATL:00691#a37]

:::interpretacion
Una lectura posible: según el SWEBOK la precisión es la cercanía con la que concuerdan valores de la misma cosa, mientras que en la terminología de Goldberg la precisión p es un parámetro del formato de punto flotante, el número de dígitos del significando. Parecen dos usos de la misma palabra, así que quizá convenga fijarse en cuál de los dos usa cada texto.
:::

:::analogia
Piensa en una regla con marcas fijas: lo que cae entre dos marcas hay que anotarlo en la marca más cercana o en la de abajo, y por eso toda medida con la regla es una aproximación.

**Dónde falla:** una regla solo dice cuánto mide algo y no explica el desbordamiento, que según el SWEBOK ocurre cuando un cálculo produce un valor fuera del rango.
:::

:::para-pensar
Si 1.000.000 aproxima a 1.000.001 y 10 aproxima a 11, los dos con error absoluto 1, ¿por qué crees que el SWEBOK prefiere por lo general el error relativo para juzgar el tamaño del error?
:::

## Estructuras algebraicas {#estructuras-algebraicas .publicada .atl-00692}

Según el SWEBOK, una estructura algebraica consta de uno o dos conjuntos cerrados bajo ciertas operaciones y que satisfacen varios axiomas, incluso ninguno.[^ATL:00692#a1] El SWEBOK da como ejemplos de estructura algebraica el grupo, el monoide, el anillo y el retículo (lattice), y define en esa sección el grupo, el monoide y el anillo.[^ATL:00692#a2]

Un grupo es un conjunto S con una operación binaria que cumple cuatro condiciones: la clausura (el resultado de operar dos elementos de S está en S), la asociatividad, la existencia de un elemento identidad y la existencia de un inverso para cada elemento respecto de la operación.[^ATL:00692#a3] Un grupo cuya operación es conmutativa se llama grupo conmutativo o abeliano.[^ATL:00692#a4] Los enteros con la suma forman un grupo: su elemento identidad es el 0 y el inverso de cada entero x es −x.[^ATL:00692#a5]

Según el SWEBOK, los números naturales con la suma no forman un grupo, porque ningún x > 0 tiene inverso en los naturales; se incumple el criterio del inverso.[^ATL:00692#a6] Los números naturales (con el 0) con la suma forman un monoide, pero no un grupo.[^ATL:00692#a9]

Un semigrupo es un conjunto con una operación binaria cerrada y asociativa, y un monoide es un semigrupo con un elemento identidad.[^ATL:00692#a7] Un grupo es un monoide en el que, además, todo elemento tiene inverso.[^ATL:00692#a8] Según el SWEBOK, los números naturales forman también un monoide con la multiplicación, con identidad 1, y los enteros positivos forman un monoide conmutativo con la multiplicación, con identidad 1.[^ATL:00692#a10] Según Grinberg, un monoide es un conjunto con una operación binaria asociativa y un elemento neutro, y viene a ser un grupo sin inversos.[^ATL:00692#a11]

Un subgrupo de un grupo es un subconjunto que, con la operación del grupo restringida a él, es a su vez un grupo.[^ATL:00692#a12] Según el SWEBOK, un subgrupo H de un grupo G contiene la identidad de G y, siempre que h₁ y h₂ están en H, también lo están h₁ • h₂ y el inverso de h₁.[^ATL:00692#a13] Según el SWEBOK, dado un subconjunto S de un grupo G, el subgrupo generado por S consta de los productos de elementos de S y de sus inversos, y es el menor subgrupo de G que contiene a S.[^ATL:00692#a14] En el ejemplo del SWEBOK, los elementos 0, 2, 4, 6, 1, 3, 5, 7 con la suma módulo 8 forman un grupo abeliano que tiene dos subgrupos no triviales, J = {0, 4} y H = {0, 2, 4, 6}, y J es también subgrupo de H.[^ATL:00692#a15]

Un grupo es cíclico si tiene un elemento a tal que todo elemento del grupo es una potencia aⁿ de a, con n entero y la operación escrita de forma multiplicativa.[^ATL:00692#a16] En la terminología del SWEBOK, el elemento a con el que se escribe así cada elemento de un grupo cíclico se llama generador del grupo.[^ATL:00692#a17] En el ejemplo del SWEBOK, el grupo con la suma módulo 8 de los elementos 0, 2, 4, 6, 1, 3, 5, 7 es cíclico, y sus subgrupos J = {0, 4} y H = {0, 2, 4, 6} también lo son.[^ATL:00692#a18]

Un anillo tiene dos operaciones binarias, la suma y la multiplicación (escritas + y •): con la suma es un grupo abeliano, la multiplicación es asociativa y la multiplicación es distributiva sobre la suma.[^ATL:00692#a19] Un anillo es conmutativo si su multiplicación es conmutativa.[^ATL:00692#a20] Se dice que un anillo tiene identidad si su multiplicación tiene un elemento identidad.[^ATL:00692#a21]

En la definición de anillo de Grinberg, la multiplicación forma un monoide, con un elemento unidad 1 que es neutro para ella; no se exige que la multiplicación sea conmutativa ni que sus elementos tengan inverso.[^ATL:00692#a22] Grinberg llama anillo no unital a una estructura definida como su anillo pero sin exigir unidad y con la multiplicación solo asociativa, y señala que otro manual (Dummit y Foote) define así los anillos.[^ATL:00692#a23]

Los enteros con la suma y la multiplicación usuales forman un anillo conmutativo.[^ATL:00692#a24] Según el SWEBOK, en un anillo la segunda operación puede no tener elemento identidad, y no hace falta que todo elemento tenga inverso respecto de ella.[^ATL:00692#a25] Según Grinberg, el conjunto de los enteros no negativos con la suma y la multiplicación usuales no es un anillo, porque con la suma es un monoide pero no un grupo; es lo que se llama un semianillo.[^ATL:00692#a26]

Según el SWEBOK, un cuerpo (field) es un anillo en el que los elementos distintos de 0 forman un grupo abeliano con la segunda operación.[^ATL:00692#a27] En un cuerpo, todo elemento distinto de 0 tiene inverso multiplicativo.[^ATL:00692#a28] Según Grinberg, un cuerpo es un anillo conmutativo, con 0 ≠ 1, en el que todo elemento no nulo es una unidad, es decir, tiene inverso multiplicativo.[^ATL:00692#a29] En la presentación de Gerbessiotis, un cuerpo es un anillo con identidad 1 ≠ 0 en el que todo elemento distinto de 0 tiene inverso para la multiplicación (un anillo de división) y cuya multiplicación es conmutativa.[^ATL:00692#a30] Los números racionales con la suma y la multiplicación usuales forman un cuerpo.[^ATL:00692#a31]

Un retículo (lattice) es, en la presentación de Gallier, un conjunto parcialmente ordenado en el que todo par de elementos tiene un ínfimo (meet) y un supremo (join).[^ATL:00692#a32] Según Gallier, un ejemplo típico de retículo es el conjunto potencia ordenado por inclusión, donde el ínfimo es la intersección y el supremo es la unión.[^ATL:00692#a33] Según Gallier, los enteros positivos con el orden de divisibilidad forman un retículo en el que el ínfimo es el máximo común divisor y el supremo es el mínimo común múltiplo, pero no es un retículo completo.[^ATL:00692#a34] En un retículo, el ínfimo y el supremo cumplen la conmutatividad, la asociatividad, la idempotencia y la absorción.[^ATL:00692#a35]

:::interpretacion
Una lectura posible: el SWEBOK y Grinberg parecen no usar exactamente el mismo concepto de anillo. El SWEBOK habla de «anillo con identidad» como un caso particular, mientras que Grinberg incluye la unidad en la definición y llama no unital al anillo sin ella; quizá convenga comprobar qué definición usa cada texto antes de comparar resultados. Parece también que el SWEBOK presenta el retículo como ejemplo de estructura algebraica sin definirlo, y que Gallier lo define desde el orden, de modo que el vínculo entre ambos puntos de vista queda sin desarrollar en este tema.
:::

:::analogia
Los niveles de estructura se parecen a una lista de requisitos que se va ampliando: cada estructura cumple los de la anterior y añade uno más, hasta llegar a las más exigentes.

**Dónde falla:** La lista sugiere un único orden de requisitos que todos los textos comparten, pero no es así: el SWEBOK trata la identidad de la multiplicación como opcional en un anillo, mientras que Grinberg la incluye en la definición y llama anillo no unital al caso sin ella.
:::

:::para-pensar
El SWEBOK explica por qué los números naturales con la suma no forman un grupo. ¿Qué elementos habría que añadir al conjunto para que sí lo formaran?
:::

## Cálculo para ingeniería {#calculo .publicada .atl-00695}

Según el SWEBOK, el cálculo es una rama de las matemáticas que trata del estudio de la transición continua, las derivadas y las integrales de funciones, con métodos basados originalmente en la suma de diferencias infinitesimales.[^ATL:00695#a1] Según el SWEBOK, el cálculo para ingeniería se centra en aprender geometría analítica y vectores para aplicaciones de ingeniería.[^ATL:00695#a2]

El SWEBOK enumera como contenido del cálculo para ingeniería los límites, la continuidad, la diferenciación, la integración, las funciones trascendentes y el cálculo vectorial.[^ATL:00695#a3] Según el SWEBOK, el cálculo vectorial trata de la diferenciación y la integración de campos vectoriales en el espacio euclídeo tridimensional.[^ATL:00695#a4]

El SWEBOK recomienda que los ingenieros de software aprendan cálculo para ingeniería con casos de estudio.[^ATL:00695#a5] Según el SWEBOK, los conceptos del cálculo para ingeniería hacen falta para analizar y extrapolar datos.[^ATL:00695#a6]

Según el SWEBOK, los límites son los bloques con los que se construye el cálculo.[^ATL:00695#a7] En la presentación del SWEBOK, para una función f(x), el límite de la función en un punto a es el valor que la función alcanza en ese punto.[^ATL:00695#a8]

Una función es continua en un intervalo si es continua en cada punto del intervalo.[^ATL:00695#a9] Junto a la definición de continuidad en un intervalo [a, b], el SWEBOK muestra la expresión lim_{x→a} f(x) = f(a).[^ATL:00695#a10]

Según el SWEBOK, los dos elementos principales del cálculo son el cálculo diferencial y el cálculo integral.[^ATL:00695#a11] Según el SWEBOK, el cálculo diferencial analiza la tasa de cambio de una magnitud en relación con la tasa de cambio de otra; geométricamente, es la pendiente de la recta tangente a la gráfica de la función.[^ATL:00695#a12] Según el SWEBOK, la tasa de cambio de y con respecto a x se expresa como dy/dx.[^ATL:00695#a13]

Según el SWEBOK, el cálculo integral analiza conceptos como el área o el volumen encerrados por una función.[^ATL:00695#a14] Según el SWEBOK, una función trascendente, a diferencia de una función algebraica, es una función analítica que no satisface una ecuación polinómica.[^ATL:00695#a15]

Según Marsden y Weinstein, si f(x) está definida para todo x cercano a x₀ (no necesariamente en x₀ mismo) y f(x) se aproxima a un número l cuando x se acerca a x₀, se dice que l es el límite de f(x) cuando x tiende a x₀, y se escribe lim_{x→x₀} f(x) = l.[^ATL:00695#a16] Marsden y Weinstein reconocen que esta definición de límite es demasiado vaga para quien quiera una definición sin fisuras, y remiten a la secc. 11.1 de su libro para verla.[^ATL:00695#a17] Según Marsden y Weinstein, el límite de f(x) cuando x tiende a x₀ depende de los valores de f(x) para x cercano a x₀, pero no del valor para x igual a x₀: aunque f(x₀) esté definida, se puede cambiar arbitrariamente sin afectar al límite.[^ATL:00695#a18]

Marsden y Weinstein definen que una función f(x) es continua en x = x₀ si lim_{x→x₀} f(x) = f(x₀).[^ATL:00695#a19]

Marsden y Weinstein presentan el cálculo diferencial como el que describe y analiza el cambio, e introducen la derivación como la operación para medir la tasa de cambio.[^ATL:00695#a23] Marsden y Weinstein definen que f es derivable en x₀ cuando existe el límite del cociente incremental Δy/Δx cuando Δx tiende a 0, y llaman a ese límite la derivada de f en x₀, f′(x₀).[^ATL:00695#a20] Según Marsden y Weinstein, f′(x₀) es la pendiente de la recta tangente a la gráfica de f en x₀ y, si f(x) representa la distancia en función del tiempo, f′(x₀) es la velocidad instantánea en el instante x₀.[^ATL:00695#a21] Según Marsden y Weinstein, dy/dx se lee «la derivada de y con respecto a x» y es solo una notación, sinónimo de f′(x), que no representa una división.[^ATL:00695#a22]

Según Marsden y Weinstein, la integración en cálculo es una operación sobre funciones que da una suma continua de todos los valores de una función en un intervalo.[^ATL:00695#a24] Marsden y Weinstein definen el área bajo la gráfica de una función f en un intervalo [a, b], suponiendo f(x) ≥ 0 en [a, b], como el área de la región del plano encerrada por la gráfica y = f(x), el eje x y las rectas verticales x = a y x = b.[^ATL:00695#a25] Según Marsden y Weinstein, el teorema fundamental del cálculo tiene dos versiones: integrar la derivada de F da el cambio de F, es decir, ∫ₐᵇ F′(x) dx = F(b) − F(a); y derivar la integral de f con respecto al límite superior da f.[^ATL:00695#a26]

:::interpretacion
Una lectura posible: la definición de límite del SWEBOK parece una simplificación poco precisa. Según Marsden y Weinstein, el límite depende de los valores de la función cerca de x₀ y no del valor en x₀, y definen la continuidad exigiendo que el límite coincida con f(x₀); el propio SWEBOK muestra esa expresión lim f(x) = f(a) junto a la continuidad, lo que parece poco natural si el límite fuera ya el valor en a. Quizá el SWEBOK la use como idea intuitiva para un lector sin formación previa, pero las fuentes leídas no lo dicen.
:::

:::analogia
Derivar e integrar se parecen a mirar una carretera de dos maneras: fijarse en cuánto sube en un punto concreto, o ir sumando lo que sube a lo largo de todo el tramo.

**Dónde falla:** La carretera es un objeto físico; Marsden y Weinstein definen la derivada mediante un límite y la integración como una operación sobre funciones, y la imagen no recoge esas definiciones.
:::

:::para-pensar
El SWEBOK dice que el límite de f en un punto es el valor que la función alcanza en ese punto, y Marsden y Weinstein dicen que el límite no depende del valor en x₀. ¿Qué función bastaría para decidir cuál de las dos frases describe mejor un límite?
:::

## Avances recientes {#avances-recientes .publicada .atl-00696}

El SWEBOK reúne bajo el título «New Advancements» dos temas: Computational Neurosciences y Genomics.[^ATL:00696#a1] En la matriz de temas y material de referencia del capítulo 17 del SWEBOK, la lista de temas llega hasta la sección 12 y no incluye la sección 13.[^ATL:00696#a2]

Según el SWEBOK, la neurociencia computacional (Computational Neurosciences) es una rama de las neurociencias que usa modelos matemáticos, simulaciones por computadora y abstracción del cerebro para comprender y analizar las capacidades cognitivas de los sistemas nerviosos.[^ATL:00696#a3] El SWEBOK añade que esto permite aprender teoría de control, cibernética, psicología cuantitativa, aprendizaje automático, inteligencia artificial, creatividad, imaginación y conexionismo, entre otros.[^ATL:00696#a4] Según el SWEBOK, el supuesto central de la neurociencia computacional es que el cerebro computa.[^ATL:00696#a5] El SWEBOK dice que, en términos generales, un computador es un sistema dinámico cuyas variables de estado codifican información sobre el mundo exterior, y lo resume así: computación es codificación más dinámica.[^ATL:00696#a6] Según el SWEBOK, algunos neurocientíficos estudian cómo se codifica la información en la actividad neuronal y en otras variables dinámicas del cerebro, y otros intentan caracterizar cómo evolucionan esas variables con el tiempo.[^ATL:00696#a7] El SWEBOK distingue dentro del estudio de la dinámica neuronal dos corrientes: una, ejemplificada por el trabajo de Hodgkin y Huxley, se centra en la biofísica de neuronas individuales; la otra se centra en la dinámica de redes y se ocupa de fenómenos que emergen de las interacciones entre neuronas.[^ATL:00696#a8] Por ello, según el SWEBOK, la neurociencia computacional puede dividirse en tres subespecialidades: codificación neuronal, biofísica de las neuronas y redes neuronales.[^ATL:00696#a9]

Según Kriegeskorte y Douglas, la neurociencia computacional ha investigado cómo neuronas que interactúan pueden implementar funciones componentes de la computación cerebral, pero todavía no ha explicado cómo interactúan esos componentes para dar cuenta de la cognición y la conducta humanas.[^ATL:00696#a10] En la caracterización de Kriegeskorte y Douglas, la neurociencia computacional ha seguido un enfoque de abajo arriba: muestra cómo las interacciones dinámicas entre neuronas biológicas pueden implementar funciones computacionales componentes.[^ATL:00696#a11] Según Kriegeskorte y Douglas, en las dos últimas décadas (contadas desde su artículo de 2018) la neurociencia computacional desarrolló modelos matemáticos de componentes computacionales elementales y de su implementación con neuronas biológicas; entre ellos hay componentes para la codificación sensorial, la normalización, la memoria de trabajo, la acumulación de evidencia y los mecanismos de decisión, y el control motor. Según ellos, la mayoría de estas funciones es computacionalmente simple, pero sirve de bloque de construcción para la cognición.[^ATL:00696#a12] Según Kriegeskorte y Douglas, en la neurociencia computacional los modelos de redes neuronales, a distintos niveles de detalle biológico, han sido esenciales para entender las dinámicas de las redes neuronales biológicas y las funciones computacionales elementales.[^ATL:00696#a13] Kriegeskorte y Douglas contraponen los modelos biológicamente detallados, que pueden captar potenciales de acción y dinámicas en varios compartimentos de cada neurona, a los modelos de redes neuronales, que abstraen esos detalles biológicos pero pueden explicar ciertas funciones cognitivas, como el reconocimiento visual de objetos.[^ATL:00696#a14] Según Kriegeskorte y Douglas, es controvertido si el cerebro usa un algoritmo como la retropropagación para aprender.[^ATL:00696#a15] Kriegeskorte y Douglas sostienen que los modelos computacionales capaces de realizar tareas, que expliquen cómo surge la cognición a partir de componentes dinámicos neurobiológicamente plausibles, serán centrales en una nueva neurociencia computacional cognitiva.[^ATL:00696#a16]

Según el SWEBOK, el análisis in silico de las secuencias de nucleótidos de los cromosomas de un organismo dado se llama «genoma».[^ATL:00696#a17] Según el SWEBOK, el genoma es el material genético de los organismos vivos, contiene sus características hereditarias y está constituido por ADN.[^ATL:00696#a18] Según el SWEBOK, los estudios genómicos buscan entender cómo se organizan los genes y la información genética dentro del genoma y cómo esa organización determina su función.[^ATL:00696#a19] Según el SWEBOK, la genómica se ocupa de la estructura, la función, el mapeo, la evolución y la edición de genomas, incluidas su secuenciación y su análisis.[^ATL:00696#a20] Según el SWEBOK, la genómica abarca diversas técnicas y enfoques, entre ellos la secuenciación de ADN, el análisis bioinformático, el estudio de la variación genética y el modelado computacional, y mucho más.[^ATL:00696#a21]

La secuenciación de genomas produce una gran cantidad de datos en forma de secuencias de nucleótidos.[^ATL:00696#a22] Según el SWEBOK, por esa gran cantidad de datos se requiere la informática para manejarlos.[^ATL:00696#a23] El SWEBOK dice que el desarrollo del software específico del campo depende en gran medida de la ingeniería de software.[^ATL:00696#a24] Los avances en las tecnologías de secuenciación de ADN han permitido estudiar los genomas de organismos diversos.[^ATL:00696#a25] Según el SWEBOK, el avance de las tecnologías de secuenciación de ADN y del análisis bioinformático ha impulsado de forma significativa el progreso de la genómica.[^ATL:00696#a26] Según el SWEBOK, se están realizando trabajos de investigación significativos en salud preventiva y terapéutica, sobre todo en la detección, el análisis y la reparación de trastornos genéticos.[^ATL:00696#a27] El SWEBOK menciona entre esos trabajos la seguridad de los datos del genoma, su compartición y la eficiencia de su análisis, entre otros.[^ATL:00696#a28] Según Alser y colaboradores, la alineación de lecturas por fuerza bruta exige comprobar más de 3.000 millones de posiciones en el genoma humano y, con las plataformas modernas, que producen cientos de millones de lecturas, es inviable en la práctica; en su lugar, algoritmos bioinformáticos eficientes permiten una alineación rápida y precisa.[^ATL:00696#a29]

Según Lander y colaboradores (2001), el último cuarto de siglo ha estado marcado por un empeño constante en descifrar primero genes y luego genomas enteros, lo que dio origen al campo de la genómica.[^ATL:00696#a30] Según Lander y colaboradores, secuenciar el genoma humano dependió de muchas mejoras tecnológicas en la producción y el análisis de datos de secuencia, y entre los avances importantes citan paquetes de software para analizar esos datos.[^ATL:00696#a31] Según Lander y colaboradores, navegar por una información que abarca casi diez órdenes de magnitud requiere herramientas computacionales; el consorcio creó y puso a disposición libremente varios «navegadores del genoma» (Genome Browsers).[^ATL:00696#a32] Según Lander y colaboradores, la disponibilidad de la secuencia del genoma permite identificar con rapidez parálogos de genes de enfermedades, algo valioso por dos razones: una mutación en un gen parálogo puede dar lugar a una enfermedad genética relacionada, y el parálogo puede ofrecer una oportunidad de intervención terapéutica.[^ATL:00696#a33] Lander y colaboradores ponen como ejemplo la acromatopsia: la búsqueda computacional en las secuencias del genoma reveló el gen parálogo CNGB3, que no había resultado evidente en las bases de datos de EST, y se demostró con rapidez que causa acromatopsia en otras familias.[^ATL:00696#a34] En 2001, Lander y colaboradores señalaron que los costes de secuenciación habían bajado 100 veces en los diez años anteriores, es decir, aproximadamente a la mitad cada 18 meses, un ritmo similar al de la «ley de Moore» en la fabricación de semiconductores, y que esa mejora requiere una innovación tecnológica agresiva impulsada por una gran inversión.[^ATL:00696#a35]

:::interpretacion
Una lectura posible: el SWEBOK parece presentar la neurociencia computacional y la genómica como dos campos que usan modelos y computación, y en genómica afirma que se requiere la informática y que el software del campo depende en gran medida de la ingeniería de software. En neurociencia, en cambio, Kriegeskorte y Douglas señalan lo que todavía no se ha explicado y sostienen una dirección de trabajo, mientras que el SWEBOK expone el supuesto central y las tres subespecialidades sin esas reservas. Quizá convenga leer los dos temas como un punto de partida y no como un estado cerrado de cada campo.
:::

:::analogia
Un genoma leído con ayuda de software se parece a un libro larguísimo que nadie puede recorrer a ojo: hace falta un buscador para moverse por él y encontrar lo que importa.

**Dónde falla:** Un libro tiene un orden de lectura y se escribe para ser leído; según el SWEBOK, el genoma es material genético constituido por ADN, y los estudios genómicos buscan entender cómo se organizan los genes y la información genética y cómo esa organización determina su función.
:::

:::para-pensar
El SWEBOK resume que computación es codificación más dinámica. Si eliges un sistema cualquiera, como un termostato, ¿qué parte describirías como codificación y cuál como dinámica?
:::
