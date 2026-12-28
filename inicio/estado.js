/* El inicio · los datos que comparten los guiones de esta carpeta. */

/* ---------- Traemos todo de una sola vez ---------- */
let categorias = [], tramites = [], preguntas = [], publicaciones = [], placas = [];
let mesasCongreso = [];

/* ============================================================
   LO GUARDADO DE LA VISITA ANTERIOR, MIENTRAS LLEGA LO DE AHORA

   De la memoria se pintan SOLO los accesos y el kit, y el motivo es
   el mismo que tiene sw.js para no guardar nada de la base: una
   puerta que ayer llevaba a Inscripciones hoy sigue llevando a
   Inscripciones, pero una fecha vieja mostrada como si fuera de
   ahora hace que alguien se pierda una mesa.

   Por eso la alarma de inscripción, el renglón de lo próximo, el
   calendario y las novedades no se pintan de acá ni por asomo:
   esperan a la red, igual que siempre. `publicaciones` ni se guarda.

   El buscador no hace falta pintarlo: se engancha más abajo y lee
   `tramites` y `preguntas` recién cuando alguien escribe, así que en
   cuanto llega lo fresco ya busca sobre lo fresco.
   ============================================================ */
const memoria = memoriaDe('inicio');
let huboRed = false;
