<script lang="ts">
  import Pagina from './Pagina.svelte';
</script>

<Pagina titulo="Cómo usar este libro" entradilla="Qué hay en cada página, de dónde sale lo que dice y cuánto puedes fiarte de ello.">
  <h2>Cómo está organizado</h2>
  <p>El libro tiene seis partes: matemáticas; programación y algoritmos; la máquina y los datos; inteligencia artificial; ingeniería de software; y la profesión. El orden sigue los semestres de una malla de Ingeniería Informática, pero no es obligatorio. Al principio de cada capítulo, la franja «Conviene haber leído» y «Lleva a» propone de dónde venir y adónde ir. Es una propuesta editorial: ninguna fuente fija esos prerrequisitos.</p>
  <p>El índice de la izquierda siempre dice dónde estás. Muestra la parte abierta, el capítulo y sus secciones, y marca la sección que tienes en pantalla. En el móvil se abre con el botón «Índice».</p>

  <h2>Qué es una nota</h2>
  <p>Los números pequeños del texto son llamadas a notas. Cada nota, en el margen derecho o al final de la sección si la pantalla es estrecha, dice de qué fuente sale lo afirmado y dónde: capítulo, sección o página. Debajo aparece, en cursiva, qué tipo de conocimiento es:</p>
  <ul>
    <li><b>Demostrado:</b> hay una prueba formal.</li>
    <li><b>Evidencia empírica:</b> sale de estudios o mediciones.</li>
    <li><b>Convención o estándar:</b> es una definición o la forma en que una norma organiza el tema.</li>
    <li><b>Consenso de manuales:</b> se acepta en general, sin que la fuente lo demuestre.</li>
    <li><b>Disputado o abierto:</b> las fuentes presentan posturas distintas.</li>
  </ul>
  <p>Si pulsas una llamada, su nota se resalta. La bibliografía completa está en el apéndice «Bibliografía».</p>

  <h2>Cómo se verifica</h2>
  <p>Nada entra en el libro sin fuente. Las fuentes se filtran: libros de texto y cuerpos de conocimiento oficiales, surveys y artículos revisados de editoriales académicas. Cada afirmación la comprueba después una lectura independiente, que no vio cómo se escribió y solo tiene delante la afirmación y el pasaje de la fuente. Luego, otra lectura independiente comprueba que la prosa del capítulo no diga más, ni otra cosa, que esas afirmaciones.</p>
  <p>Ese control tiene un límite que conviene saber: el verificador comprueba que la fuente dice lo que el texto le atribuye, no que la fuente tenga razón. Por eso se prefieren fuentes de alto nivel, se cruzan al menos dos independientes antes de dar un tema por verificado y se señalan los puntos discutidos.</p>
  <p>Los recuadros «Una forma de verlo», «Para pensar» e «Interpretación» no son afirmaciones de una fuente. Son ayudas para entender: una analogía siempre dice dónde falla, y una interpretación se rotula como tal.</p>

  <h2>Qué significa «en preparación»</h2>
  <p>Un capítulo o una sección está en preparación mientras su prosa no ha pasado la verificación. Si hay un índice leído en una fuente, el capítulo muestra su esquema; si no, dice «Esquema pendiente de investigar» en lugar de inventar uno. El botón «Copiar petición de investigación» copia el texto que pone en marcha la investigación de ese tema.</p>

  <h2>Tu avance</h2>
  <p>Una sección cuenta como leída cuando llegas a su final. El avance se guarda en este navegador (no en ningún servidor): si cambias de navegador o borras sus datos, empieza de cero. Los capítulos leídos enteros llevan un punto verde en el índice. La barra fina bajo la cabecera muestra cuánto llevas del capítulo abierto.</p>
</Pagina>

<style>
  ul { padding-left: 1.2em; margin: 0 0 1em; }
  li { margin-bottom: 0.35em; }
</style>
