/* El inicio · el buscador. */

/* ---------- Buscador ---------- */
const entrada    = document.getElementById('busqueda');
const zonaRes    = document.getElementById('zona-resultados');
const zonaNormal = document.getElementById('zona-normal');
const zonaFondo   = document.getElementById('zona-fondo');
const listaRes   = document.getElementById('resultados');

function engancharEntradaAlBajar(){
  /* EL MOVIMIENTO AL BAJAR (13/9). Lo de más abajo —el kit, las
     novedades, el calendario, Instagram— entra al llegar. `soloAbajo`
     porque lo que se ve al abrir NO espera: los accesos están escritos
     a mano justamente para verse desde el primer cuadro, y hacerlos
     aparecer sería inventar la demora que se sacó.
     El `typeof` es la regla de «MENOS MOVIMIENTO, CON PLAN B» de arriba:
     con un armazón de ayer, movimiento.js puede no estar. */
  if (typeof entrarAlLlegar === 'function'){
    entrarAlLlegar(zonaFondo,
      '.titulo-seccion, .verano-puerta, .decilo-puerta, .lme, .feriazo-puerta, #kit > *, #novedades > .tarjeta, .calendario, .carrusel',
      { soloAbajo: true });
  }
}
const tituloRes  = document.getElementById('titulo-resultados');

function engancharAnotarBusqueda(){
  /* Lo que la gente busca acá es la lista de lo que falta cargar en
     «Info útil», escrita con sus palabras. Se anota cuando deja de
     tipear, no en cada tecla. */
  entrada.addEventListener('input', function(){ anotarBusqueda(entrada.value); });
}

/* ============================================================
   QUÉ MIRA EL BUSCADOR

   Hasta el 7/9/2026 miraba dos cosas: los trámites y las preguntas
   frecuentes. O sea que quien escribía «mesa de septiembre»,
   «promoción» o «anatomo» recibía SIN RESULTADOS, aunque las tres
   estuvieran cargadas en la app: en Fechas, en el glosario y en
   Cátedras. Un buscador que no encuentra algo que la app sí tiene es
   peor que no tener buscador, porque enseña que eso no está.

   Ahora mira seis. Cinco no cuestan un solo byte de más:

   · trámites y preguntas — ya estaban
   · fechas — vienen del mismo pedido que dibuja la portada
   · glosario y pantallas — texto fijo que viaja con la app

   La sexta, las cátedras, es la única que sale a la red, y sale
   RECIÉN cuando alguien escribe la segunda letra. Quien entra a la
   portada y no busca nada no paga nada por esto, que es la regla de
   toda la app: el peso está en el navegador, no en la base.
   ============================================================ */

/* Las once palabras del glosario, copiadas y no leídas de
   `glosario/index.html`: para poder buscarlas habría que bajar esa
   pantalla entera —21 KB— en cada visita al inicio. Es la misma
   decisión que ya está tomada allá, y por el mismo motivo: el texto
   del reglamento viaja con la app y no cambia de un mes al otro.

   Si se agrega una palabra en el glosario, se agrega acá. Son dos
   renglones y pasa una vez por año. `mas` son las palabras con las
   que la gente la busca, que casi nunca son el título. */
const GLOSARIO = [
  { id:'cursada', palabra:'La cursada',
    corta:'El trayecto cuatrimestral o anual de una materia, con clases teóricas y prácticas.',
    mas:'cursar asistencia 75 parciales recuperatorio trabajos practicos' },
  { id:'regular', palabra:'Condición de regular',
    corta:'El estado que te permite rendir el examen final durante 3 años.',
    mas:'regularidad vence vencimiento tres anos alumno regular' },
  { id:'final-regular', palabra:'Examen final regular',
    corta:'La evaluación final de una materia que ya tenés cursada.',
    mas:'rendir final mesa nota' },
  { id:'promocion', palabra:'Promoción directa',
    corta:'Aprobar la materia durante el cuatrimestre, sin examen final.',
    mas:'promocionar promociona promo sin final siete' },
  { id:'final-libre', palabra:'Examen final libre',
    corta:'Rendir una materia completa sin haber aprobado la cursada.',
    mas:'libre rendir libre sin cursar' },
  { id:'correlatividades', palabra:'Correlatividades',
    corta:'El orden: qué materias tenés que tener aprobadas para cursar las siguientes.',
    mas:'correlativas que puedo cursar requisitos destraba habilitada' },
  { id:'siu-guarani', palabra:'SIU Guaraní',
    corta:'El sistema web oficial de gestión académica de la UNLP.',
    mas:'guarani siu inscribirme sistema clave usuario historia academica' },
  { id:'certificado', palabra:'Certificado de alumno regular',
    corta:'El documento oficial digital, con código de verificación nacional.',
    mas:'constancia certificado alumno regular papel trabajo' },
  { id:'mesa', palabra:'Mesa de examen y ventana de inscripción',
    corta:'La semana de exámenes, y los 4 días clave para anotarte.',
    mas:'mesa turno llamado anotarse inscripcion final' },
  { id:'comision', palabra:'Comisión y banda horaria',
    corta:'El horario concreto en el que cursás los Trabajos Prácticos.',
    mas:'comision horario banda turno manana tarde noche cambio' },
  { id:'cefts', palabra:'CEFTS · el Centro de Estudiantes',
    corta:'La herramienta gremial colectiva de les estudiantes de la Facultad de Trabajo Social.',
    mas:'centro de estudiantes cefts gremial agrupacion' }
];

/* Las pantallas salen de INDICE_PIE, que ya es la lista completa y
   está en app.js: repetirla acá sería tener dos listas que se
   desincronizan. Lo único propio son las palabras con las que
   alguien busca una pantalla, que no son su nombre: nadie escribe
   «Mi año», escribe «correlativas» o «plan de estudios». */
const PALABRAS_DE_PANTALLA = {
  inicio:     'portada principal',
  tramites:   'info util tramites guias paso a paso preguntas frecuentes como se hace boleto beca',
  carrera:    'mi ano plan de estudios correlativas materias organizador cursada promedio mapa final',
  estudiemos: 'materiales resumenes apuntes grupos de estudio fichas bibliografia',
  agenda:     'fechas calendario cronograma mesas de examen finales asueto receso inscripcion',
  mi:         'perfil mi cuenta mis datos entrar salir registrarme',
  quienes:    'quienes somos agrupacion simon bolivar contacto avisanos escribinos consejo',
  catedras:   'catedras mails mail contacto profesores titular equipo docente correo',
  glosario:   'glosario vocabulario palabras que significa que es diccionario',
  trayecto:   'trayecto optativo tramo 120 horas actividades acreditar seminarios optativos 255',
  'salud-mental': 'salud mental psicologo psicologa psicologia terapia angustia ansiedad ayuda urgencia hospital guardia 0800 135 suicidio ley 26657 derechos consumos adicciones caps inclusion educativa genero violencia de genero 144 uda acoso abuso protocolo denuncia identidad de genero menstrual disidencias lgbt consejeria',
  llegar:     'como llegar llego micro micros colectivo colectivos bondi linea lineas ramal parada direccion donde queda ubicacion 9 y 63 tren roca terminal estacion sube avenida 7 la plata ciudad perdido',
  ingreso:    'ingreso ingresante ingresantes inscripcion inscribirme anotarme anotarse empezar la facu 2027 carrera nueva papeles documentacion dni foto titulo secundario certificado vacunas declaracion jurada curso de ingreso curso introductorio preinscripcion guarani ventanilla originales profesorado grupo de whatsapp grupo de ingresantes',
  'primeros-pasos': 'primeros pasos como se usa la app tutorial instructivo ayuda instalar instalarla descargar avisos notificaciones recorrido guia explicacion',
  arsenal:    'arsenal libros libro pelis peliculas pelicula cine documentales cortos revistas lecturas leer ver escuchar discos musica recomendaciones recomendados para el finde'
};

/* ---------- Las cátedras, recién cuando hace falta ----------

   No entran en el pedido grande de arriba a propósito: son 60 filas
   que la portada no usa para nada, y hacerlas viajar en cada visita
   para el caso de que alguien busque una materia es cobrarle a todo
   el mundo lo que usa una parte.

   Si la persona ya pasó por Cátedras alguna vez, están guardadas en
   el teléfono y aparecen sin pedir nada. Si no, se piden una sola
   vez, y cuando llegan se vuelve a dibujar lo que haya escrito: no
   se hace esperar a nadie mirando una pantalla en blanco. */
let catedras = null, yaPediCatedras = false;

/* Las materias salen de los planes, que se piden con la segunda letra. */
let materiasBuscables = null;
function pedirMaterias(){
  if (materiasBuscables) return;
  cargarPlanes('').then(lista => {
    if (materiasBuscables) return;
    materiasBuscables = lista;
    if (entrada.value.trim().length >= 2) buscar();
  }, () => { /* sin red se busca en lo demás */ });
}

function pedirCatedras(){
  if (yaPediCatedras || !db) return;
  yaPediCatedras = true;

  const guardado = memoriaDe('catedras');
  if (guardado && (guardado.datos || []).length) catedras = guardado.datos;

  db.from('catedras').select('carrera,materia_cod,materia,mails,anio')
    .eq('publicado', true)
    .then(function(r){
      if (r.error || !r.data || !r.data.length) return;
      catedras = r.data;
      /* Solo si todavía hay algo escrito: si ya borró la búsqueda,
         redibujar le haría aparecer resultados de la nada. */
      if (entrada.value.trim().length >= 2) buscar();
    }, function(){ /* sin red se busca en lo demás, que es casi todo */ });
}

/* ---------- Las fichas de Estudiemos, igual que las cátedras ----------

   (8/10/2026) Lo que más se buscaba acá sin encontrarlo era material
   de estudio: «ficha», «resumen», «intro», «teoría», «trabajo social
   ii». El buscador mandaba a la portada de Estudiemos y ahí había que
   buscar de nuevo; ahora trae la ficha.

   La lista no se copia: sale de las tarjetas de `estudiemos/fichas/`,
   como en el buscador de Estudiemos (`traerCatalogo()` en
   estudiemos/portada.js). Así una ficha nueva aparece en los dos sin
   tocar nada más. Se pide recién con la segunda letra, por lo mismo
   que las cátedras. «Para imprimir» queda afuera: son los PDF de los
   trípticos, que cada ficha ya tiene adentro. */
let fichas = null, yaPediFichas = false;

function pedirFichas(){
  if (yaPediFichas) return;
  yaPediFichas = true;
  const base = new URL('estudiemos/fichas/', location.href);
  fetch(base.href)
    .then(function(r){ return r.ok ? r.text() : Promise.reject(r.status); })
    .then(function(html){
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const lista = [], vistas = {};
      const texto = el => (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
      /* De qué carrera es cada sección: «FONOAUDIOLOGÍA» y las de sus
         materias que vienen abajo son de Fono hasta que arranca
         «TRABAJO SOCIAL». Sirve para mostrar primero lo de cada uno. */
      let carrera = null;
      doc.querySelectorAll('.titulo-seccion').forEach(function(t){
        if (t.id === 'fichas-fono') carrera = 'fono';
        if (t.id === 'fichas-ts') carrera = 'ts';
        const grupo = t.nextElementSibling;
        if (t.id === 'fichas-imprimir' || !grupo || !grupo.classList.contains('lista')) return;
        grupo.querySelectorAll('a.tarjeta').forEach(function(a){
          /* Con el `?`: las de Anatomo 3 a 6 son todas `leer/?f=…`. Y
             las comunes a las dos carreras están en las dos listas:
             salen una vez, marcadas de las dos. */
          const destino = new URL(a.getAttribute('href'), base);
          if (vistas[destino.href]){
            if (carrera) vistas[destino.href].carreras.push(carrera);
            return;
          }
          lista.push(vistas[destino.href] = {
            carreras: carrera ? [carrera] : [],
            /* La dirección entera, no la ruta: así sirve igual con la
               app en la raíz que en una subcarpeta. */
            url: destino.href,
            titulo: texto(a.querySelector('h3')),
            detalle: texto(a.querySelector('p')),
            tipo: texto(a.querySelector('.material-tipo')) || 'Ficha',
            /* La materia está en la sección o en `.meta`: es lo que se
               escribe («historia social», «anatomo»), no el título. */
            mas: texto(t) + ' ' + texto(a.querySelector('.meta'))
          });
        });
      });
      fichas = lista;
      if (entrada.value.trim().length >= 2) buscar();
    })
    .catch(function(){ /* sin red se busca en lo demás */ });
}

/* Una tarjeta de resultado. Todas iguales por fuera: lo único que
   cambia es el rótulo de abajo, que dice de qué parte de la app
   salió. Es lo que evita que «Promoción directa» y «Promoción de
   materias» parezcan la misma cosa. */
function resultado(url, titulo, detalle, rotulo){
  return `
      <a class="tarjeta" href="${esc(urlSegura(url))}">
        <h3>${esc(titulo)}</h3>
        ${detalle ? `<p>${esc(detalle)}</p>` : ''}
        <div class="meta"><span>${esc(rotulo)}</span></div>
      </a>`;
}

function recortar(t, largo){
  const s = String(t || '').trim();
  return s.length > largo ? s.slice(0, largo) + '…' : s;
}

function buscar(){
  const escrito = entrada.value.trim();
  const q = normalizar(escrito);

  if (q.length < 2){
    zonaRes.hidden = true;
    zonaNormal.hidden = false; zonaFondo.hidden = false;
    return;
  }
  zonaRes.hidden = false;
  zonaNormal.hidden = true;  zonaFondo.hidden = true;

  pedirCatedras();
  pedirFichas();
  pedirMaterias();

  const hoy = hoyISO();
  const tiene = (...partes) => normalizar(partes.filter(Boolean).join(' ')).includes(q);

  /* El tope por tipo existe para que un tipo no se coma la lista:
     buscar «inscripción» daba doce trámites y empujaba fuera de la
     pantalla la fecha de la mesa, que era lo que se estaba
     buscando. */
  const tHit = tramites.filter(t => tiene(t.titulo, t.resumen, t.palabras_clave)).slice(0, 6);
  const fHit = preguntas.filter(p => tiene(p.pregunta, p.respuesta)).slice(0, 4);

  /* Las fechas que todavía vienen van primero, y las que ya pasaron
     después: buscar «mesa de examen» tiene que traer la que viene,
     no la de febrero. Pero las viejas no se esconden, porque a veces
     lo que se busca es justamente qué decía aquel comunicado. */
  const pHit = publicaciones
    .filter(p => tiene(p.titulo, p.cuerpo, p.lugar))
    .sort((a, b) => {
      const va = (a.fecha_hasta || a.fecha_desde || '') >= hoy ? 0 : 1;
      const vb = (b.fecha_hasta || b.fecha_desde || '') >= hoy ? 0 : 1;
      if (va !== vb) return va - vb;
      return String(a.fecha_desde || '').localeCompare(String(b.fecha_desde || ''));
    })
    /* Un grupo de todas las semanas sale una vez, con el próximo
       encuentro (que es el primero después de ordenar), no cuatro. */
    .filter((p, i, todas) => !p.serie_id || todas.findIndex(x => x.serie_id === p.serie_id) === i)
    .slice(0, 4);

  /* Las de tu carrera primero: es lo que ordena materias y fichas. */
  const tuya = (carreraElegidaApp() || {}).id;
  const mHit = buscarMaterias(materiasBuscables || [], escrito, tuya).slice(0, 4);

  /* La cátedra de una materia que ya sale arriba no se repite: el
     contacto está en su página. */
  const cHit = (catedras || [])
    .filter(c => tiene(c.materia, c.materia_cod, (c.mails || []).join(' ')))
    .filter(c => !mHit.some(m => m.carrera === c.carrera && m.cod === c.materia_cod))
    .slice(0, 4);

  /* Las de tu carrera primero: «ficha» a secas trae las de todas, y
     sin esto las cuatro primeras eran siempre de Fono. */
  const eHit = (fichas || [])
    .filter(f => tiene(f.titulo, f.detalle, f.tipo, f.mas))
    .sort((a, b) => (b.carreras.includes(tuya) ? 1 : 0) - (a.carreras.includes(tuya) ? 1 : 0))
    .slice(0, 4);

  const gHit = GLOSARIO.filter(g => tiene(g.palabra, g.corta, g.mas)).slice(0, 3);

  const sHit = INDICE_PIE
    .filter(s => tiene(s.texto, PALABRAS_DE_PANTALLA[s.id]))
    .slice(0, 3);

  const total = tHit.length + fHit.length + pHit.length +
                eHit.length + mHit.length + cHit.length + gHit.length + sHit.length;

  tituloRes.textContent = total
    ? `${total} ${total === 1 ? 'RESULTADO' : 'RESULTADOS'}`
    : 'SIN RESULTADOS';

  if (!total){
    listaRes.innerHTML = `<div class="vacio" role="status">
          <span class="vacio-icono" aria-hidden="true">🤔</span>
          <strong class="vacio-titulo">No encontramos resultados</strong>
          <p>No apareció nada con «${esc(escrito)}». Probá otra palabra o escribinos por Instagram y lo resolvemos a mano.</p>
        </div>`;
    return;
  }

  /* El orden es de lo más resolutivo a lo más general: primero lo que
     contesta la pregunta entera (un trámite), al final la pantalla
     donde seguir mirando. */
  listaRes.innerHTML =
    tHit.map(t => resultado('tramites/?id=' + t.id, t.titulo,
      t.resumen, 'Trámite')).join('') +

    fHit.map(p => resultado('tramites/?faq=' + p.id, p.pregunta,
      recortar(p.respuesta, 140), 'Pregunta frecuente')).join('') +

    pHit.map(p => resultado('agenda/?id=' + p.id, p.titulo,
      [rangoLindo(p.fecha_desde, p.fecha_hasta), p.hora, p.lugar]
        .filter(Boolean).join(' · ') || recortar(p.cuerpo, 120),
      (p.fecha_hasta || p.fecha_desde || '') >= hoy ? 'Fecha' : 'Fecha que ya pasó')).join('') +

    mHit.map(m => resultado(urlMateria('', m.carrera, m.cod), m.nombre,
      { ts:'Trabajo Social', fono:'Fonoaudiología', tgcr:'Gestión del Riesgo' }[m.carrera] +
      ' · ' + m.anio + '° año', 'Materia')).join('') +

    /* Antes que la cátedra: quien busca «laringe» quiere estudiarla,
       no el mail de la materia. */
    eHit.map(f => resultado(f.url, f.titulo, f.detalle,
      f.tipo + ' · Estudiemos')).join('') +

    cHit.map(c => resultado('catedras/?q=' + encodeURIComponent(c.materia),
      c.materia, (c.mails || []).join(' · '), 'Cátedra')).join('') +

    gHit.map(g => resultado('glosario/#' + g.id, g.palabra,
      g.corta, 'Glosario')).join('') +

    sHit.map(s => resultado(s.url, s.texto, '', 'Pantalla de la app')).join('');
}
