/* El inicio · los accesos y la fila de tu carrera. */

/* ---------- Los nueve accesos ---------- */
/* Igual que el kit: se llama con lo guardado y otra vez con lo de la
   red. Los accesos son puertas, y una puerta vieja sigue abriendo
   donde abría. */
/* LOS TRES PRIMEROS SON DE LA CARRERA. «Mi año» va primero y
   destacado en las tres; los otros dos son lo propio de cada una.
   Las herramientas de cada carrera se cambian ACÁ y en ningún otro lado.
   Estudiemos no se pierde en las otras dos: está en la barra de abajo.
   Es una función y no un `const` suelto porque `pintarAccesos` se
   llama ARRIBA de esta línea, con lo guardado: un `const` todavía no
   leído ahí no es «vacío», es un error que corta el inicio entero. */
function herramientasDe(id){ return ({
  ts: [
    { ico:'inscripciones', emoji:'🧭', nombre:'Trayecto optativo', url:'trayecto/',
      bajada:'Las 120 horas y qué se acredita' },
    { ico:'tramites',      emoji:'✉️', nombre:'Cátedras',          url:'catedras/',
      bajada:'El mail de cada materia' }
  ],
  fono: [
    { ico:'plan',          emoji:'🧠', nombre:'Anatomo\u00ADfisiología', url:'anatomo/',
      bajada:'El programa, módulo por módulo' },
    { ico:'estudiemos',    emoji:'📐', nombre:'Fichas',            url:'estudiemos/fichas/',
      bajada:'Resúmenes para repasar' }
  ],
  /* El mapa de riesgo es la primera herramienta propia (17/9/2026) y
     ocupa el lugar de Estudiemos, que igual está en la barra de abajo. */
  tgcr: [
    { ico:'donde-curso',   emoji:'🗺', nombre:'Mapa de riesgo',    url:'mapa/',
      bajada:'Lo que vemos en el barrio, marcado' },
    { ico:'tramites',      emoji:'✉️', nombre:'Cátedras',          url:'catedras/',
      bajada:'El mail de cada materia' }
  ]
})[id] || []; }

/* LA BAJADA DE CADA PUERTA. El nombre de una categoría dice de qué
   trata; la bajada dice qué hay adentro, que es lo que decide si se
   toca o no. «Dónde curso» solo no avisa que ahí están los horarios.

   Va escrita a mano y por id, no sacada de la base: son seis palabras
   por puerta y conviene elegirlas. Si aparece una categoría nueva sin
   bajada, se cuenta lo que tiene, que siempre es verdad.

   Va adentro de la función por lo mismo que `herramientasDe`: un
   `const` suelto acá abajo todavía no existe cuando se pinta lo
   guardado, y corta el inicio entero. */
function bajadaDeCategoria(c){
  const escritas = {
  5:  'Planes, idioma y tramo optativo',
  1:  'Materias, finales y SIU Guaraní',
  8:  'Buscá tu aula y guardala',
  9:  'Cómo escribirle a cada cátedra',
  10: 'Proyectos y convocatorias',
  4:  'Constancias, equivalencias y diploma',
  3:  'Facultad, UNLP, PROGRESAR y comedor',
  11: 'Cómo pedir el boleto universitario',
  12: 'Tus derechos al alquilar',
  13: 'DAE, DIVE y ventanilla de alumnos'
  };
  if (escritas[c.id]) return escritas[c.id];
  const n = tramites.filter(t => t.categoria_id === c.id).length;
  return n === 1 ? '1 guía paso a paso' : n + ' guías paso a paso';
}

/* LOS ACCESOS DEL MODO INGRESO. Nueve puertas para antes de la
   primera clase, en lugar de las de quien cursa. Becas y boleto van
   con su categoría de Info útil si ya llegó, porque la plata y el
   viaje son lo que más pesa en el primer año (el 70 % de quien entra
   a la FTS es primera generación universitaria). */
function accesosDeIngreso(){
  const categoria = (id, nombre, bajada, emoji) => {
    const c = categorias.find(x => x.id === id);
    return { dibujo: c ? iconoDeCategoria(c) : emoji, nombre,
             bajada, url: 'tramites/' + (c ? '?categoria=' + id : '') };
  };
  return [
    { dibujo: icono('inscripciones') || '📝', nombre:'Ingreso 2027',
      bajada:'Anotarte, los papeles y las fechas', url:'ingreso/', destacado:true },
    { dibujo: icono('donde-curso') || '🚌', nombre:'Cómo llegar',
      bajada:'Los micros hasta la facu', url:'llegar/' },
    { dibujo: icono('plan') || '📖', nombre:'Glosario',
      bajada:'Las palabras de la facu, explicadas', url:'glosario/' },
    categoria(3, 'Becas', 'PROGRESAR, comedor y ayudas', '🎒'),
    categoria(11, 'Boleto', 'Cómo pedir el boleto universitario', '🚍'),
    { dibujo: icono('agenda') || '📅', nombre:'Fechas',
      bajada:'El curso introductorio y lo que viene', url:'agenda/' },
    { dibujo: icono('tramites') || '🧭', nombre:'Info útil',
      bajada:'Todos los trámites, paso a paso', url:'tramites/' },
    { dibujo: icono('ayuda') || '🛟', nombre:'Salud mental y género',
      bajada:'Dónde pedir ayuda y tus derechos', url:'salud-mental/' },
    { dibujo: icono('mi') || '👤', nombre:'La app, paso a paso',
      bajada:'Cómo se usa, en cinco minutos', url:'primeros-pasos/' }
  ];
}

function pintarAccesos(){
  /* El organizador primero y destacado; después lo de la carrera y
     las categorías que tengan algo adentro, hasta completar los nueve. */
  /* La 8, «Dónde curso», entra siempre: desde el 18/9/2026 lleva a su
     pantalla propia (`donde-curso/`), que tiene contenido aunque la
     categoría de Info útil esté vacía. */
  /* La 4, «Certificados», también entra siempre, pero no como ella:
     su lugar es el de Salud mental (ver más abajo). */
  const conContenido = categorias.filter(c => c.id === 8 || c.id === 4 ||
    tramites.some(t => t.categoria_id === c.id) ||
    preguntas.some(p => p.categoria_id === c.id));

  const propias = herramientasDe(carreraActual().id).map(h => ({
    dibujo: icono(h.ico) || h.emoji, nombre: h.nombre, url: h.url,
    bajada: h.bajada }));

  /* iconoDeCategoria devuelve el SVG si ya lo cargamos, y si no el
     emoji de la base. Así se pueden ir reemplazando de a uno. */
  /* ESPACIOS AUTOGESTIVOS VA ÚLTIMO Y EN LAS TRES CARRERAS: el buffet
     y la fotocopiadora son de toda la facultad. Le hace lugar a la
     categoría repetida: con Trabajo Social «Cátedras» salía dos veces,
     una como herramienta y otra como categoría, y las dos llevan al
     mismo mail. Si la carrera ya tiene la herramienta, la categoría 9
     no entra. */
  const espacios = { dibujo: icono('espacios') || '🤝',
                     nombre:'Espacios autogestivos',
                     bajada:'Buffet y fotocopiadora',
                     url:'espacios/' };
  const yaTieneCatedras = propias.some(p => p.url === 'catedras/');
  const enFila = conContenido.filter(c => !(yaTieneCatedras && c.id === 9));

  /* SALUD MENTAL OCUPA EL LUGAR DE «CERTIFICADOS» (30/9/2026, lo
     eligió Máximo): la 4 sale de la grilla y sigue en Info útil. Es
     una pantalla propia, no una categoría, así que no puede depender
     de que haya categorías: entra siempre, también en la primera
     visita sin red, y el recorte de abajo no la saca nunca. Queda
     donde iba la 4 y, si la 4 cayera fuera de los nueve, en el
     último lugar antes de Espacios. */
  const saludMental = { dibujo: icono('ayuda') || '🛟',
                        nombre:'Salud mental y género',
                        bajada:'Dónde pedir ayuda y tus derechos',
                        url:'salud-mental/' };
  const cupo = 7 - propias.length;
  /* EL NOMBRE CORTO, SOLO PARA EL CUADRO. En Info útil la categoría se
     sigue llamando como en la base; acá hay 90 px y salían «CORRELATI…»
     e «INSCRIPCION / ES». */
  const nombreCorto = { 5:'Plan de estudios', 3:'Becas' };
  const puertas = enFila.filter(c => c.id !== 4).slice(0, cupo - 1)
    .map(c => ({
      dibujo: iconoDeCategoria(c), nombre: nombreCorto[c.id] || c.nombre,
      bajada: bajadaDeCategoria(c),
      url: c.id === 8 ? 'donde-curso/' : 'tramites/?categoria=' + c.id
    }));
  const donde = enFila.findIndex(c => c.id === 4);
  puertas.splice(donde === -1 ? puertas.length : Math.min(donde, puertas.length),
                 0, saludMental);

  const accesos = modoIngreso() ? accesosDeIngreso() : [{ dibujo: icono('carrera') || '🎓',
                     nombre:'Mi año',
                     bajada:'Qué podés cursar y promocionar',
                     url:'carrera/', destacado:true }].concat(propias,
    puertas, espacios);

  /* La flecha y la bajada van siempre en el HTML; en el celular el
     CSS las esconde, porque en un cuadro de 100 px no entran. */
  document.getElementById('accesos').innerHTML = accesos.map(a =>
    `<a class="boton-cuadro${a.destacado ? ' destacado' : ''}" href="${a.url}">
         <span class="icono">${a.dibujo}</span>
         <span class="cuadro-flecha" aria-hidden="true">→</span>
         <span class="nombre">${esc(a.nombre)}</span>
         <span class="cuadro-bajada">${esc(a.bajada || '')}</span>
       </a>`).join('');
}

/* ---------- La fila de la carrera ---------- */
function pintarFilaCarrera(){
  const fila = document.getElementById('fila-carrera');
  const elegida = carreraElegida();
  fila.hidden = !elegida;
  if (!elegida) return;
  fila.querySelector('.carrera-chips').innerHTML = CARRERAS_PORTADA.map(c => `
      <button type="button" class="carrera-chip" data-carrera-chip="${esc(c.id)}"
              title="${esc(c.largo)}"
              aria-pressed="${c.id === elegida.id ? 'true' : 'false'}">${esc(c.corto)}</button>`).join('');
}

function engancharFilaCarrera(){
  document.getElementById('fila-carrera').addEventListener('click', e => {
    const b = e.target.closest('[data-carrera-chip]');
    if (!b) return;
    anotarCarrera(b.dataset.carreraChip);
    /* Los botones se redibujaron: el foco vuelve al que quedó elegido. */
    const elegido = document.querySelector('[data-carrera-chip][aria-pressed="true"]');
    if (elegido) elegido.focus();
  });
}

function engancharCambioDeCarrera(){
  /* Se elija donde se elija —la pregunta, la fila o el menú—, el
     inicio entero se acomoda a la carrera nueva. */
  document.addEventListener('bolivar:carrera', () => {
    pintarMiCursada();
    pintarFilaCarrera();
    pintarAccesos();
  });

  /* El modo ingreso se prenda o se apague donde sea —el ☰ o el mismo
     inicio—, la portada se rehace sin recargar: el recorrido y los
     accesos. Lo demás que se esconde lo esconde el CSS. */
  document.addEventListener('bolivar:ingreso', () => {
    pintarModoIngreso();
    pintarMiCursada();
    pintarAccesos();
  });
}
