/* El inicio · lo de hoy: la alarma, lo próximo, lo que vas y la pregunta de carrera. */

/* ============================================================
   LA ALARMA DE INSCRIPCIÓN

   Es lo más útil que hace esta app, y sale de un dato que ya
   estaba cargado: la ventana para anotarse a una mesa dura
   EXACTAMENTE 4 días, nueve veces al año, y la mesa es 4 a 6 días
   después. Perderse esos 4 días es perder la mesa y esperar un mes.

   Por eso la alarma aparece arriba de todo, sola, desde 5 días
   antes de que abra hasta que cierra. El resto del año no está.
   ============================================================ */
/* Lo próximo de la agenda, en el mismo lugar donde iría la alarma.
   Es un renglón, no una tarjeta: si fuera igual de grande que la
   alarma de inscripción, competiría con ella el día que las dos
   tengan algo que decir. */
function proximoDeLaAgenda(caja, publicaciones, hoy, saltear){
  const vivas = (publicaciones || [])
    /* `saltear` es la inscripción que la alerta flotante ya está
       diciendo arriba del botón de Avisanos. Repetirla acá seria
       decir lo mismo dos veces en la misma pantalla. Si la alerta se
       cerró, `saltear` viene en null y este renglón vuelve a
       hacerse cargo de avisar. */
    .filter(p => p.id !== saltear)
    /* Lo suspendido no es «lo próximo» (30/9/2026): sigue en Fechas,
       tachado, pero acá diría que va a pasar algo que ya no pasa. */
    .filter(p => !p.suspendido)
    .filter(p => p.fecha_desde && (p.fecha_hasta || p.fecha_desde).slice(0,10) >= hoy);
  if (!vivas.length){ caja.innerHTML = ''; return; }

  /* PRIMERO LO QUE TODAVÍA NO EMPEZÓ, Y RECIÉN DESPUÉS LO QUE ESTÁ EN
     CURSO.

     Antes se ordenaba todo junto por `fecha_desde`, y eso hacía ganar
     siempre a lo más viejo. Un período largo —«Desarrollo de seminarios
     de 2.º cuatrimestre», del 18/8 al 21/11— se quedaba con el renglón
     durante tres meses y tapaba todo lo que pasaba en el medio.

     Peor todavía: como `dias` daba negativo, caía en `dias <= 0` y se
     anunciaba como «Hoy». El 21 de septiembre, día del lanzamiento, la
     portada iba a decir «Hoy · Desarrollo de seminarios» y esconder
     «Día del estudiante», que era ese día.

     Un período que arrancó hace un mes no es lo próximo. Si igual hay
     que mostrarlo porque no hay nada por venir, se dice cuándo termina,
     que es la única fecha suya que todavía sirve. */
  const porVenir = vivas
    .filter(p => p.fecha_desde.slice(0,10) >= hoy)
    .sort((a, b) => a.fecha_desde.localeCompare(b.fecha_desde));
  const enCurso = vivas
    .filter(p => p.fecha_desde.slice(0,10) < hoy)
    .sort((a, b) => (a.fecha_hasta || a.fecha_desde)
                      .localeCompare(b.fecha_hasta || b.fecha_desde));

  const p = porVenir[0] || enCurso[0];
  const arranca = p.fecha_desde.slice(0,10);
  const dias = Math.round((new Date(arranca) - new Date(hoy)) / 86400000);
  const cuando = arranca < hoy
                   ? (p.fecha_hasta ? 'Hasta el ' + fechaLinda(p.fecha_hasta.slice(0,10))
                                    : 'En curso')
               : dias === 0 ? 'Hoy'
               : dias === 1 ? 'Mañana'
               : dias <= 7  ? 'En ' + dias + ' días'
               : fechaLinda(p.fecha_desde);

  caja.innerHTML = `
      <a class="proximo" href="${RAIZ}agenda/?id=${encodeURIComponent(p.id)}">
        <span class="proximo-cuando">${esc(cuando)}</span>
        <span class="proximo-que">${esc(p.titulo || '')}</span>${
        typeof voyA === 'function' && voyA(p.id) ? '<span class="hoy-marca vas">Vas</span>' : ''}
        <span class="proximo-flecha" aria-hidden="true">→</span>
      </a>`;
}

/* ============================================================
   LA TARJETA «HOY» (30/9/2026)

   Propuesta 3, tanda 2. Va arriba de todo, en el lugar del renglón
   de lo próximo, cuando hoy pasa algo: un paro, un grupo de estudio,
   una actividad, el último día de algo largo, o las clases de la
   persona. Si no pasa nada vuelve el renglón de siempre: una tarjeta
   que diga «hoy no hay nada» todos los días se aprende a saltear, y
   entonces tampoco se lee el día que sí hay algo.

   En rojo si hay paro: es lo único que cambia el día entero.

   Las clases salen de la copia que dejan Fechas y Perfil en el
   teléfono (`leerCopiaCursada`, en app.js), porque la portada no
   tiene sesión. Quien no cargó su cursada no ve esa parte, y nada
   más. Todo con `typeof`: esta pantalla llega de la red y app.js
   puede venir del caché viejo.

   Devuelve false si no dibujó nada, para que entre el renglón.
   ============================================================ */
function pintarHoy(caja, publicaciones, hoy, saltear){
  const catDe = typeof categoriaDePublicacion === 'function'
    ? categoriaDePublicacion
    : p => p.categoria || (p.tipo === 'fecha' ? 'fecha' : p.tipo === 'novedad' ? 'comunicado' : 'actividad');
  const copia = typeof leerCopiaCursada === 'function' ? leerCopiaCursada() : [];

  /* Lo mismo que la «Hoy» de la campana: lo que empieza hoy, el último
     día de algo largo y el paro que cubre hoy. Un período en el medio
     —los seminarios del cuatrimestre— no: estaría acá tres meses. */
  const deHoy = (publicaciones || []).filter(p => {
    if (!p.fecha_desde || p.id === saltear) return false;
    const desde = String(p.fecha_desde).slice(0,10);
    const hasta = String(p.fecha_hasta || p.fecha_desde).slice(0,10);
    return desde === hoy || (hasta === hoy && hasta !== desde) ||
           (catDe(p) === 'paro' && desde <= hoy && hoy <= hasta);
  }).sort((a, b) => (catDe(b) === 'paro') - (catDe(a) === 'paro') ||
                    String(a.hora || '99').localeCompare(String(b.hora || '99')));
  const hayParo = deHoy.some(p => catDe(p) === 'paro' && !p.suspendido);

  /* En la tabla `cursada` el 1 es el lunes. */
  const [anio, mes, dia] = hoy.split('-').map(Number);
  const fechaDeHoy = new Date(anio, mes - 1, dia);
  const diaCursada = ((fechaDeHoy.getDay() + 6) % 7) + 1;
  const clases = copia.filter(c => c.dia === diaCursada)
    .sort((a, b) => String(a.hora || '').localeCompare(String(b.hora || '')));

  if (!deHoy.length && !clases.length) return false;

  /* Los grupos de las materias de la persona se marcan: las de su
     cursada y las que eligió en la tarjeta de avisos. */
  const suyas = new Set([
    ...copia.map(c => normalizar(c.materia)),
    ...((typeof gustosDeAvisos === 'function' && gustosDeAvisos().materias) || []).map(normalizar)
  ].filter(Boolean));

  const item = p => {
    const cat    = catDe(p);
    const desde  = String(p.fecha_desde).slice(0,10);
    const hasta  = String(p.fecha_hasta || p.fecha_desde).slice(0,10);
    const ultimo = hasta === hoy && hasta !== desde && cat !== 'paro';
    const detalle = [p.suspendido ? 'Se suspendió' : ultimo ? 'Último día' : '', p.hora, p.lugar]
      .filter(Boolean).join(' · ');
    const suya = cat === 'grupo' && p.materia && suyas.has(normalizar(p.materia));
    const vas  = typeof voyA === 'function' && voyA(p.id);
    return `<li><a class="hoy-item${p.suspendido ? ' suspendido' : ''}"
          href="${RAIZ}agenda/?id=${encodeURIComponent(p.id)}">
          <i class="cal-punto cat-${esc(cat)}" aria-hidden="true"></i>
          <span class="hoy-texto"><b>${esc(p.titulo || '')}</b>${
          detalle || suya || vas ? `<span class="hoy-detalle">${esc(detalle)}${
            suya ? '<span class="hoy-marca">Tu materia</span>' : ''}${
            vas ? '<span class="hoy-marca vas">Vas</span>' : ''}</span>` : ''}</span>
        </a></li>`;
  };

  /* Una sola línea de lo que viene después de hoy: la misma idea que
     el renglón, así con tarjeta tampoco se pierde lo próximo. */
  const despues = (publicaciones || [])
    .filter(p => p.fecha_desde && !p.suspendido && p.id !== saltear &&
                 String(p.fecha_desde).slice(0,10) > hoy)
    .sort((a, b) => String(a.fecha_desde).localeCompare(String(b.fecha_desde)))[0];
  let lineaDespues = '';
  if (despues){
    const dias = Math.round((new Date(String(despues.fecha_desde).slice(0,10)) - new Date(hoy)) / 86400000);
    const cuando = dias === 1 ? 'Mañana' : dias <= 7 ? 'En ' + dias + ' días' : fechaLinda(despues.fecha_desde);
    lineaDespues = `
        <a class="hoy-despues" href="${RAIZ}agenda/?id=${encodeURIComponent(despues.id)}">
          <span class="proximo-cuando">${esc(cuando)}</span>
          <span class="proximo-que">${esc(despues.titulo || '')}</span>
          <span class="proximo-flecha" aria-hidden="true">→</span>
        </a>`;
  }

  const DIAS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];

  caja.innerHTML = `
      <section class="hoy-tarjeta${hayParo ? ' hay-paro' : ''}" aria-labelledby="hoy-titulo">
        <div class="hoy-cabeza">
          <h2 class="hoy-rotulo" id="hoy-titulo">${hayParo ? 'Hoy hay paro' : 'Hoy'}</h2>
          <span class="hoy-fecha">${esc(DIAS[fechaDeHoy.getDay()] + ' ' + fechaLinda(hoy))}</span>
        </div>
        ${deHoy.length ? `<ul class="hoy-lista">${deHoy.map(item).join('')}</ul>` : ''}
        ${clases.length ? `
          <div class="hoy-subtitulo">Tus clases</div>
          <ul class="hoy-clases">${clases.map(c => `
            <li class="hoy-clase"><b>${esc(c.materia)}</b>
              <span>${esc([c.hora, c.aula].filter(Boolean).join(' · '))}</span></li>`).join('')}
          </ul>
          ${hayParo ? '<p class="hoy-nota">Con paro, fijate con tu cátedra si la clase se da.</p>' : ''}` : ''}
        ${lineaDespues}
      </section>`;
  return true;
}

/* ============================================================
   LO PROXIMO DE LA AGENDA

   Aca vivia la alarma de inscripcion: una tarjeta amarilla, grande,
   arriba de todo. Desde el 5/9 esa alarma es una alerta flotante que
   aparece en TODAS las pantallas, arriba del boton de Avisanos, y no
   solo en la portada. Se mudo a app.js, que es de donde cuelga todo
   lo que se ve en cualquier pantalla.

   Lo que queda aca es lo otro que ocupaba este lugar cuando no habia
   inscripcion a la vista: el renglon de lo proximo. Ahora se muestra
   siempre, que es lo que corresponde: es lo unico de la portada que
   dice que pasa esta semana.
   ============================================================ */
function pintarProximo(){
  /* Sin red no se dibuja. Lo proximo lleva fecha, y una fecha vieja
     al lado de un cartel que aclara que el dato es de antes no ayuda
     a nadie: callarse es lo correcto. */
  if (!huboRed) return;
  const caja    = document.getElementById('alarma');
  const hoy     = hoyISO();
  const saltear = idDeLaAlertaVisible(publicaciones);
  /* Si hoy pasa algo, la tarjeta «Hoy» (que trae lo próximo abajo);
     si no, el renglón de siempre. */
  if (!pintarHoy(caja, publicaciones, hoy, saltear))
    proximoDeLaAgenda(caja, publicaciones, hoy, saltear);
  /* Lo que ya nombran la tarjeta o el renglón no se repite abajo. */
  const yaEsta = new Set([...caja.querySelectorAll('a[href*="?id="]')]
    .map(a => new URL(a.href, location.href).searchParams.get('id')));
  caja.insertAdjacentHTML('beforeend', htmlLoQueVas(publicaciones, hoy, yaEsta));
}

/* ============================================================
   «DIJISTE QUE VAS» (tanda 3, 30/9/2026)

   Lo que el teléfono marcó «Voy» en Fechas y todavía no pasó, hasta
   tres. Lo de hoy no va acá: ya está en la tarjeta Hoy, con «Vas». Lo
   que ya nombra el renglón de lo próximo, tampoco.
   Si no marcó nada, no se dibuja: esto es un recordatorio, no una
   invitación, y la invitación ya está en cada evento de Fechas.
   ============================================================ */
function htmlLoQueVas(publicaciones, hoy, yaEsta){
  if (typeof voyA !== 'function') return '';
  const vienen = (publicaciones || [])
    .filter(p => p.fecha_desde && voyA(p.id) && String(p.fecha_desde).slice(0,10) > hoy &&
                 !(yaEsta && yaEsta.has(String(p.id))))
    .sort((a, b) => String(a.fecha_desde).localeCompare(String(b.fecha_desde)))
    .slice(0, 3);
  if (!vienen.length) return '';

  const cuando = p => {
    const dias = Math.round((new Date(String(p.fecha_desde).slice(0,10)) - new Date(hoy)) / 86400000);
    return dias === 1 ? 'Mañana' : dias <= 7 ? 'En ' + dias + ' días' : fechaLinda(p.fecha_desde);
  };

  return `
      <section class="lo-que-vas" aria-labelledby="vas-titulo">
        <h2 class="lo-que-vas-rotulo" id="vas-titulo">Dijiste que vas</h2>
        <ul>${vienen.map(p => `
          <li><a class="lo-que-vas-item${p.suspendido ? ' suspendido' : ''}"
                 href="${RAIZ}agenda/?id=${encodeURIComponent(p.id)}">
            <span class="proximo-cuando">${esc(p.suspendido ? 'Se suspendió' : cuando(p))}</span>
            <span class="proximo-que">${esc(p.titulo || '')}</span>
            <span class="proximo-flecha" aria-hidden="true">→</span>
          </a></li>`).join('')}
        </ul>
      </section>`;
}

/* ============================================================
   LA PORTADA PREGUNTA  ·  qué estudiás y si querés cargar lo hecho

   Acá había una invitación: «Armá tu cursada», una tarjeta que
   contaba lo que la app podía hacer y esperaba que la tocaran. Una
   invitación es un cartel; lo que sigue es una pregunta, y una
   pregunta se contesta donde está la persona, que es la portada.

   Son dos pasos y ninguno cambia de pantalla: primero qué carrera
   —tres botones—, y recién después, ya sabiendo con quién habla, si
   quiere cargar la trayectoria. Preguntar las dos cosas juntas sería
   pedirle que decida entrar a una pantalla que todavía no sabe qué
   le va a mostrar.

   UNA PREGUNTA Y CUATRO RESPUESTAS (27/12/2026). Eran dos tarjetas,
   una arriba de la otra —«¿Empezás la facu en 2027?» y «¿Qué estás
   estudiando?»—, con un párrafo cada una: 580 px antes del primer
   acceso. «Empiezo en 2027» es una respuesta más a la misma pregunta,
   y los botones se explican solos.

   Lo que contesta acá no se queda acá: se escribe en la misma llave
   que usa «Mi año», así que al entrar no se le vuelve a preguntar la
   carrera y cae derecho en el diálogo que carga la trayectoria.
   ============================================================ */
/* Las tres carreras, la llave y cómo se escribe viven en app.js
   (CARRERAS_APP), porque desde el 13/9 la carrera se elige también
   en el menú de todas las pantallas. Siguen sin leerse de los
   planes: son decenas de kilobytes que la portada no necesita. */
const CARRERAS_PORTADA = CARRERAS_APP;
const carreraElegida = carreraElegidaApp;
/* Anota y avisa: el aviso `bolivar:carrera` es el que repinta la
   pregunta, la fila de chips y los accesos (más abajo). */
const anotarCarrera = anotarCarreraApp;

function dibujarPregunta(caja){
  const c = carreraElegida();

  if (!c){
    const respuesta = respuestaIngreso();
    const ofrecerIngreso = modoIngresoVigente() && !respuesta;
    caja.innerHTML = `
        <div class="mi-cursada pregunta">
          <strong id="pregunta-carrera">${modoIngreso() ? '¿Qué vas a estudiar?' : '¿Qué estudiás?'}</strong>
          <div class="pregunta-opciones" role="group" aria-labelledby="pregunta-carrera">
            ${CARRERAS_PORTADA.map(x => `
              <button class="pregunta-opcion" type="button" data-carrera="${esc(x.id)}"
                      title="${esc(x.largo)}">${esc(x.corto)}</button>`).join('')}
            ${ofrecerIngreso ? `
              <button class="pregunta-opcion" type="button" data-ingresante="si">Empiezo en 2027</button>` : ''}
          </div>
        </div>`;
    return;
  }

  /* Un renglón y no una tarjeta con párrafo: la carrera equivocada se
     corrige en la fila de chips, que está justo abajo. */
  caja.innerHTML = `
      <a class="mi-cursada pregunta cargar-materias" href="carrera/">
        <span><strong>Cargá tus materias</strong>
          Y mirá qué podés cursar</span>
        <span class="cuadro-flecha" aria-hidden="true">→</span>
      </a>`;
}

/* El botón que se tocó desaparece con el paso que lo contenía. Con
   el dedo eso no se nota; con teclado o lector de pantalla, el foco
   se cae al principio de la página y hay que volver a bajar hasta
   acá para enterarse de qué pasó. Se lo lleva a lo que sigue, que
   además es la forma de que el lector lea la respuesta nueva. */
function seguirElFoco(caja){
  const siguiente = caja.querySelector('.cargar-materias, .mi-cursada[href], .pregunta-opcion');
  if (siguiente) siguiente.focus();
}
