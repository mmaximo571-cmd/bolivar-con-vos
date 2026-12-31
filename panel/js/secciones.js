/* El panel · el mapa de secciones y el índice. */

/* ============================================================
   EL MAPA DEL PANEL

   Esta tabla es lo único que hay que tocar para agregar, mover o
   renombrar una sección. De acá salen las cuatro cosas que antes
   estaban repartidas en cuatro lugares distintos:

     · el renglón del índice de la izquierda,
     · el título de la sección,
     · la línea que dice QUÉ se edita ahí,
     · el enlace a DÓNDE se ve eso en la app.

   Ese último dato no estaba escrito en ninguna parte. Quien entra
   por primera vez al panel abre «Guía de materia» y no tiene cómo
   saber que eso sale en la pantalla de Anatomofisiología: lo
   averigua tocando y mirando. Ahora lo dice la pantalla.
   ============================================================ */
const GRUPOS = [
  { id:'estudiante', nombre:'Para el estudiante' },
  { id:'estudio',    nombre:'Estudio' },
  { id:'agrupacion', nombre:'La agrupación' },
  { id:'equipo',     nombre:'Herramientas del equipo' }
];

const SECCIONES_PANEL = [
  { p:'tramites', grupo:'estudiante', emoji:'🧭', nombre:'Trámites',
    que:'Cada gestión explicada paso a paso: qué papeles pide, cuándo se hace y en qué ventanilla.',
    enlace:'../tramites/', donde:'Trámites' },

  { p:'faq', grupo:'estudiante', emoji:'❓', nombre:'Preguntas',
    que:'Las dudas que se repiten, con su respuesta corta. El chat «Avisanos» contesta con estas mismas.',
    enlace:'../tramites/', donde:'Trámites' },

  { p:'agenda', grupo:'estudiante', emoji:'📅', nombre:'Agenda',
    que:'Fechas, novedades y las alarmas de inscripción y de mesas de final.',
    enlace:'../agenda/', donde:'Agenda' },

  { p:'materias', grupo:'estudio', emoji:'🗓', nombre:'Materias',
    que:'Qué tiene cada materia y qué le falta: horarios, guía, programa, cátedra y material. Desde acá se cargan los horarios y las guías.',
    enlace:'../donde-curso/', donde:'Dónde curso' },

  { p:'materiales', grupo:'estudio', emoji:'📚', nombre:'Estudiemos',
    que:'Apuntes, resúmenes, programas y grupos de estudio, ordenados por materia.',
    enlace:'../estudiemos/', donde:'Estudiemos' },

  { p:'programas', grupo:'estudio', emoji:'📖', nombre:'Programas',
    que:'El programa de cada materia con sus unidades y su bibliografía. Se puede cargar leyendo el PDF.',
    enlace:'../carrera/', donde:'Mi carrera' },

  { p:'guia', grupo:'estudio', emoji:'🧠', nombre:'Guía de materia',
    que:'La guía de cursada de cada materia: programa por módulos, fechas clave, prácticos y cómo se aprueba.',
    enlace:'../anatomo/', donde:'Anatomofisiología' },

  { p:'catedras', grupo:'estudio', emoji:'✉️', nombre:'Cátedras',
    que:'El correo de cada cátedra, por carrera y por año.',
    enlace:'../catedras/', donde:'Cátedras' },

  { p:'quienes', grupo:'agrupacion', emoji:'✊', nombre:'Quiénes somos',
    que:'El texto, las fotos y las redes de la página de presentación de la agrupación.',
    enlace:'../quienes/', donde:'Quiénes somos' },

  { p:'consejosmateria', grupo:'agrupacion', emoji:'💡', nombre:'Consejos de materias',
    que:'Lo que deja quien ya cursó una materia espera acá: nada sale en la página de la materia sin que alguien lo lea.',
    enlace:'../materia/', donde:'Materias' },

  { p:'consejo', grupo:'agrupacion', emoji:'🏛', nombre:'Consejo',
    que:'Quién nos representa en el Consejo Directivo y qué se consiguió ahí.',
    enlace:'../consejo/', donde:'Consejo' },

  { p:'congreso', grupo:'agrupacion', emoji:'🎤', nombre:'Congreso',
    que:'Las mesas de «Voces que habitan» (fecha, hora, aula, quién expone) y la moderación de las preguntas y los aportes que manda la gente.',
    enlace:'../congreso/', donde:'Congreso' },

  { p:'ingresantes', grupo:'agrupacion', emoji:'🙋', nombre:'Ingresantes',
    que:'Quienes empiezan en 2027 y dejaron su WhatsApp para entrar al grupo de su carrera. Se marcan a medida que se suman.',
    enlace:'../ingreso/#grupo', donde:'Ingreso 2027' },

  { p:'previa', grupo:'agrupacion', emoji:'🎲', nombre:'La Previa',
    que:'El juego de ingresantes: cuánto se juega, qué preguntas se fallan, los cupones y el interruptor del premio.',
    enlace:'../previa/', donde:'La Previa' },

  { p:'instagram', grupo:'agrupacion', emoji:'📸', nombre:'Instagram',
    que:'Los posteos que se muestran en la portada. Se cargan a mano: la agrupación elige cuál va.',
    enlace:'../', donde:'la portada' },

  { p:'buzon', grupo:'equipo', emoji:'📮', nombre:'Buzón',
    que:'Los pedidos que llegan a Decilo: se contestan, se publican o se descartan. La bandeja está en Cargar, pensada para el celular.',
    enlace:'../decilo/', donde:'Decilo' },

  { p:'avisanos', grupo:'equipo', emoji:'💬', nombre:'Avisanos',
    que:'Lo que el chat no supo contestar, y los contactos a los que deriva cuando no sabe.',
    enlace:'../', donde:'el chat, en toda la app' },

  { p:'categorias', grupo:'equipo', emoji:'🗂', nombre:'Categorías',
    que:'Los cuadraditos de la portada. Son los que agrupan los trámites y las preguntas.',
    enlace:'../', donde:'la portada' },

  { p:'riesgo', grupo:'equipo', emoji:'🗺', nombre:'Mapa de riesgo',
    que:'Los puntos que carga la gente esperan acá: nada sale al mapa público sin que alguien lo mire.',
    enlace:'../mapa/', donde:'Mapa' },

  { p:'cartografias', grupo:'equipo', emoji:'🧭', nombre:'Cartografías',
    que:'Los grupos que piden publicar su cartografía social esperan acá: se lee lo dibujado y se aprueba o se rechaza con un motivo.',
    enlace:'../cartografias/', donde:'Cartografías sociales' },

  { p:'registro', grupo:'equipo', emoji:'📈', nombre:'Registro',
    que:'Cuánto se usó la app y qué se buscó. Es la única sección que se mira y no se edita.',
    enlace:null, donde:null }
];

const seccion = clave => SECCIONES_PANEL.find(x => x.p === clave);
const grupoDe = clave => GRUPOS.find(g => g.id === seccion(clave).grupo);

function htmlIndice(){
  return GRUPOS.map(g => `
      <div class="indice-grupo">
        <h2 class="indice-rotulo" id="rotulo-${g.id}">${esc(g.nombre)}</h2>
        <ul aria-labelledby="rotulo-${g.id}">
          ${SECCIONES_PANEL.filter(x => x.grupo === g.id).map(x => `
            <li><button type="button" class="indice-item" data-p="${x.p}">
              <span class="emoji" aria-hidden="true">${x.emoji}</span>
              <span class="nombre">${esc(x.nombre)}</span>
              <span class="flechita" aria-hidden="true">▸</span>
            </button></li>`).join('')}
        </ul>
      </div>`).join('');
}
