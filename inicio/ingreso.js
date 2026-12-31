/* El inicio · el modo ingreso: las etapas y sus pasos. */

/* ---------- El modo ingreso: el recorrido (24/10 y 11/11/2026) ----------
   Quien empieza en 2027 entra a una app pensada para quien ya cursa.
   Con el modo prendido (ver «EL MODO INGRESO 2027» en app.js) esto le
   da vuelta la portada: arriba de todo, el recorrido de acá a marzo.

   ES UN RECORRIDO Y NO UNA LISTA FIJA. Hasta el 11/11 eran tres
   tarjetas que decían lo mismo en noviembre y en marzo. Ahora son
   cuatro etapas con fecha, y la de hoy va abierta: qué hacer ahora,
   cuántos días quedan y cuánto llevás. Lo que se puede saber solo se
   sabe solo (el grupo, los papeles tildados en Ingreso, los avisos,
   la app instalada, el paso a paso visto); lo que pasa afuera de la
   app —el formulario, Ventanilla— se tilda a mano y queda en
   `bolivar-ingreso-pasos`. Las etapas que pasaron y las que vienen
   quedan cerradas, a un toque.

   A QUIÉN SE LE PREGUNTA. Solo a quien todavía no eligió carrera ni
   contestó: quien ya la eligió casi seguro cursa, y preguntarle en
   cada visita sería ruido. Quien dijo que no lo prende desde el ☰. */
const LLAVE_PASOS_INGRESO = 'bolivar-ingreso-pasos';
const leerDelTelefono = (llave, siNo) => {
  try { return JSON.parse(localStorage.getItem(llave) || 'null') || siNo; }
  catch(e){ return siNo; }
};
let pasosEnVivo = null;                /* si el teléfono no deja guardar */
const pasosTildados = () => pasosEnVivo || leerDelTelefono(LLAVE_PASOS_INGRESO, []);

/* Cuántos de los papeles de Ingreso están tildados. El del idioma no
   cuenta: es solo para quien no habla español. */
const papelesListos = ids => {
  const t = leerDelTelefono('bolivar-ingreso-papeles', []);
  return ids.filter(id => t.indexOf(id) !== -1).length;
};

function etapasDeIngreso(){
  const enElGrupo = !!leerDelTelefono('bolivar-ingreso-grupo', {}).anotada;
  const subir = papelesListos(['dni', 'foto', 'secundario', 'mail']);
  const vistos = leerDelTelefono('bolivar-recorridos-vistos', []);
  /* La facultad siguió anotando hasta el 5/2/2027 (nota del 16/12/2026).
     La etapa de anotarse ya pasó para la mayoría: a quien le falta se
     le dice acá, en la etapa de hoy, mientras esté a tiempo. */
  const aTiempo = hoyISO() <= '2027-02-05' ? [
    { id:'a-tiempo', aMano:true, url:'ingreso/#tramite',
      titulo:'¿Todavía no te anotaste? Estás a tiempo',
      texto:'El formulario sigue abierto hasta el 5 de febrero. Los papeles se llevan del 1 al 5 de febrero.' }
  ] : [];
  return [
    { id:'anotarte', hasta:'2026-12-11', cuando:'Hasta el 11 de diciembre',
      nombre:'Anotarte en la facu',
      cuenta: d => d === 0 ? 'Hoy cierra la inscripción.'
                 : d === 1 ? 'Mañana cierra la inscripción.'
                 : `Faltan ${d} días para que cierre la inscripción.`,
      pasos: [
        enElGrupo
          ? { id:'grupo', hecho:true, url:'ingreso/#grupo', titulo:'Ya estás en el grupo de ingresantes',
              texto:'Alguien de la agrupación te va a escribir por WhatsApp para sumarte.' }
          : { id:'grupo', hecho:false, url:'ingreso/#grupo', titulo:'Sumate al grupo de ingresantes',
              texto:'Un grupo de WhatsApp por carrera, para conocer gente antes de empezar.' },
        { id:'papeles', hecho: subir >= 4, url:'ingreso/#papeles', detalle: subir + ' de 4',
          titulo:'Juntá lo que hay que subir',
          texto:'Foto del DNI, una foto tuya, el título del secundario y un mail que revises.' },
        { id:'formulario', aMano:true, url:'ingreso/#tramite',
          titulo:'Completá el formulario por internet',
          texto:'En el SIU Guaraní: creás tu usuario, elegís la carrera y subís los papeles.' },
        { id:'ventanilla', aMano:true, url:'ingreso/#tramite',
          titulo:'Llevá los originales a Ventanilla',
          texto:'En 9 y 63, de lunes a viernes de 9 a 16. Sin eso la inscripción no queda firme.' }
      ] },
    { id:'verano', hasta:'2027-01-31', cuando:'Diciembre y enero',
      nombre:'El verano',
      cuenta: d => d <= 1 ? 'El 16 de febrero arranca el curso introductorio.'
                 : `Faltan ${d} días para febrero.`,
      pasos: [
        ...aTiempo,
        { id:'avisos', hecho: tieneAvisosAlCelular(), url:'primeros-pasos/#avisos',
          titulo:'Prendé los avisos',
          texto:'Te llega al celular lo importante, como un cambio de fecha del curso introductorio.' },
        { id:'instalar', hecho: yaEstaInstalada(), url:'primeros-pasos/#instalar',
          titulo:'Instalá la app en el celular',
          texto:'Queda como cualquier otra app y se abre aunque no tengas señal.' },
        { id:'paso-a-paso', hecho: vistos.length > 0, url:'primeros-pasos/',
          titulo:'Mirá cómo se usa la app',
          texto:'Cada parte, con un recorrido en la pantalla. Cinco minutos.' },
        { id:'plan', aMano:true, url:'ingreso/#tramite',
          titulo:'Guardá el plan de estudios',
          texto:'Te llega por mail cuando confirman tu inscripción: ahí están todas tus materias.' }
      ] },
    /* El curso va del 16/2 al 5/3 (nota de la FTS del 22/12/2026): la
       etapa dura hasta que termina, y `d` son los días para ese final.
       El primer día es d === 17. */
    { id:'febrero', hasta:'2027-03-05', cuando:'Del 16 de febrero al 5 de marzo',
      nombre:'El curso introductorio',
      cuenta: d => d > 18 ? `Faltan ${d - 17} días para que empiece el curso.`
                 : d === 18 ? 'Mañana empieza el curso.'
                 : d === 17 ? 'Hoy empieza el curso.'
                 : d > 1 ? `Faltan ${d} días para que termine el curso.`
                 : d === 1 ? 'Mañana termina el curso.'
                 : 'Hoy termina el curso.',
      pasos: [
        ...aTiempo,
        { id:'curso', aMano:true, url:'ingreso/#tramite',
          titulo:'Anotá los días y horarios del curso',
          texto:'Es obligatorio: del 16 de febrero al 5 de marzo. Los horarios de tu carrera están en Ingreso.' },
        { id:'llegar', aMano:true, url:'llegar/',
          titulo:'Fijate cómo llegar a la facu',
          texto:'Qué micro tomar desde la estación, la terminal o el centro.' },
        { id:'glosario', aMano:true, url:'previa/',
          titulo:'Aprendé las palabras de la facu',
          texto:'Jugá La Previa: diez preguntas sobre cursada, final, promoción y correlativa.' }
      ] },
    { id:'marzo', hasta: FIN_MODO_INGRESO, cuando:'Marzo y abril',
      nombre:'Empiezan las clases',
      cuenta: () => 'Ya sos estudiante: cuando quieras, pasá a la app completa.',
      pasos: [
        { id:'mi-anio', aMano:true, url:'carrera/',
          titulo:'Mirá qué cursás en primer año',
          texto:'Las materias de tu carrera y cómo se aprueba cada una.' },
        { id:'aula', aMano:true, url:'donde-curso/',
          titulo:'Buscá tu aula',
          texto:'Dónde es cada clase, y guardala para no buscarla de nuevo.' },
        { id:'espacios', aMano:true, url:'espacios/',
          titulo:'Conocé el buffet y la fotocopiadora',
          texto:'Horarios, y el WhatsApp para pedir tus apuntes.' }
      ] }
  ];
}

const diasHasta = iso => {
  const [y, m, d] = iso.split('-').map(Number);
  const [hy, hm, hd] = hoyISO().split('-').map(Number);
  return Math.round((new Date(y, m - 1, d) - new Date(hy, hm - 1, hd)) / 86400000);
};

function htmlPasoIngreso(p, n, etapa){
  const tildado = p.aMano && pasosTildados().indexOf(p.id) !== -1;
  const hecho = p.hecho || tildado;
  /* A la izquierda, o la casilla para tildar a mano o el círculo que
     dice cómo va lo que la app sabe sola. La casilla es una de
     verdad, con su nombre: «Ya lo hice: …». */
  const izquierda = p.aMano
    ? `<label class="paso-ingreso-tilde">
           <input type="checkbox" data-paso-ingreso="${esc(p.id)}" id="paso-${esc(etapa)}-${esc(p.id)}"${tildado ? ' checked' : ''}>
           <span class="solo-lectores">Ya lo hice: ${esc(p.titulo)}</span>
         </label>`
    : `<span class="paso-ingreso-circulo" aria-hidden="true">${hecho ? '✓' : n + 1}</span>`;
  const estado = p.aMano ? '' : hecho ? 'Listo' : (p.detalle ? p.detalle + ' listos' : 'Falta');
  return `
      <li class="paso-ingreso${hecho ? ' hecho' : ''}">
        ${izquierda}
        <a class="paso-ingreso-enlace" href="${p.url}">
          <strong>${esc(p.titulo)}</strong>
          <span>${esc(p.texto)}</span>
          ${estado ? `<em class="paso-ingreso-estado">${esc(estado)}</em>` : ''}
        </a>
      </li>`;
}

function pintarModoIngreso(){
  const caja = document.getElementById('modo-ingreso');
  if (!caja) return;
  const respuesta = respuestaIngreso();

  /* Sin respuesta no hay nada acá: la pregunta la hace la tarjeta de
     la carrera (dibujarPregunta). */
  if (!modoIngresoVigente() || !respuesta || respuesta === 'no'){
    caja.innerHTML = '';
    return;
  }

  /* Las etapas que estaban abiertas siguen abiertas al repintar:
     tildar algo en una etapa vieja no tiene que cerrarla. */
  const abiertas = [...caja.querySelectorAll('details[open][data-etapa]')].map(d => d.dataset.etapa);
  const yaPintado = caja.querySelector('.ingreso-etapas');

  const hoy = hoyISO();
  const etapas = etapasDeIngreso();
  const actual = etapas.findIndex(e => hoy <= e.hasta);

  const html = etapas.map((e, i) => {
    const listos = e.pasos.filter(p => p.hecho || (p.aMano && pasosTildados().indexOf(p.id) !== -1)).length;
    const total = e.pasos.length;
    const esHoy = i === actual, paso = i < actual;
    const abierta = yaPintado ? abiertas.indexOf(e.id) !== -1 : esHoy;
    const rotulo = esHoy ? 'Ahora' : paso ? 'Ya pasó' : 'Después';
    return `
        <li class="etapa-ingreso${esHoy ? ' ahora' : paso ? ' paso' : ''}"${esHoy ? ' aria-current="step"' : ''}>
          <details data-etapa="${esc(e.id)}"${abierta ? ' open' : ''}>
            <summary>
              <span class="etapa-ingreso-cuando">${rotulo} · ${esc(e.cuando)}</span>
              <span class="etapa-ingreso-nombre">${esc(e.nombre)}</span>
              <span class="etapa-ingreso-cuenta">${listos} de ${total} listos</span>
            </summary>
            ${esHoy ? `
              <p class="etapa-ingreso-falta">${esc(e.cuenta(diasHasta(e.hasta)))}</p>
              <div class="barra" aria-hidden="true">
                <div class="barra-llena" style="--llena:${Math.round(listos / total * 100)}"></div>
              </div>` : ''}
            <ol class="pasos-ingreso">${e.pasos.map((p, n) => htmlPasoIngreso(p, n, e.id)).join('')}</ol>
          </details>
        </li>`;
  }).join('');

  caja.innerHTML = `
      <section class="modo-ingreso" aria-labelledby="modo-ingreso-titulo">
        <h2 class="sello chico" id="modo-ingreso-titulo" tabindex="-1">
          <span class="sello-ingreso">Tu ingreso</span>
          <span class="sello-anio">2027</span>
          <span class="sello-casa">FTS <span aria-hidden="true">·</span><span class="solo-lectores">,</span> UNLP</span>
        </h2>
        <ol class="ingreso-etapas">${html}</ol>
        <p class="modo-ingreso-salir">
          <button class="boton texto" type="button" data-ingresante="no">Ver la app completa</button>
          <span>Lo volvés a prender desde el menú ☰.</span>
        </p>
      </section>`;

  caja.querySelector('[data-ingresante="no"]').addEventListener('click', () => {
    ponerModoIngreso(false);
    pintarModoIngreso();
    /* El bloque se fue: el foco va al buscador, que es lo que sigue
       arriba de todo, y no se pierde al principio del documento. */
    const b = document.getElementById('busqueda');
    if (b) b.focus();
  });
}

function engancharModoIngreso(){
  /* Tildar a mano. Se repinta todo el bloque —cambian la cuenta y la
     barra— y el foco vuelve a la misma casilla. */
  document.getElementById('modo-ingreso').addEventListener('change', ev => {
    const c = ev.target.closest('[data-paso-ingreso]');
    if (!c) return;
    const t = pasosTildados().filter(id => id !== c.dataset.pasoIngreso);
    if (c.checked) t.push(c.dataset.pasoIngreso);
    pasosEnVivo = t;
    try { localStorage.setItem(LLAVE_PASOS_INGRESO, JSON.stringify(t)); } catch(e){}
    const id = c.id;
    pintarModoIngreso();
    const igual = document.getElementById(id);
    if (igual) igual.focus();
  });

  pintarModoIngreso();

  /* Al volver de Ingreso con el botón de atrás, la página puede salir
     de la memoria del navegador tal como estaba: los papeles recién
     tildados allá no estarían contados acá. */
  addEventListener('pageshow', ev => { if (ev.persisted) pintarModoIngreso(); });
}
