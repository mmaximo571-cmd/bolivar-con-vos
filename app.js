/* ============================================================
   LA BOLIVAR CON VOS · funciones compartidas por todas las pantallas
   Se carga DESPUES de config.js y de la libreria de Supabase.
   Cada pantalla define antes window.RAIZ = "./" o "../"
   ============================================================ */

const RAIZ = window.RAIZ || './';

/* LA MUDANZA A labolivarconvos.ar vive en `lib/mudanza.js`, que se
   carga antes que este archivo. */

/* ------------------------------------------------------------
   «MENOS MOVIMIENTO», PREGUNTADO CADA VEZ

   Quien tiene vértigo, migraña o sensibilidad al movimiento lo activa
   en el teléfono y toda la app tiene que hacerle caso. El CSS lo hace
   solo. El JavaScript no: había cinco lugares que leían la preferencia
   UNA vez, al cargar la pantalla, y se quedaban con esa respuesta para
   siempre. Si alguien la activaba con la app abierta —que es
   exactamente lo que hace quien empezó a marearse— no pasaba nada
   hasta recargar. Y el carrusel, que es lo primero que marea, seguía
   corriéndose solo.

   Son dos cosas. La función contesta con el valor de AHORA, así que
   preguntar es siempre barato y siempre correcto. Y alCambiarMovimiento
   avisa a quien tenga algo prendido —un reloj, un carrusel— para que lo
   apague en el momento, sin esperar a la próxima pantalla.
   ------------------------------------------------------------ */
const consultaMovimiento = window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : null;

function menosMovimiento(){
  return !!(consultaMovimiento && consultaMovimiento.matches);
}

function alCambiarMovimiento(hacer){
  if (!consultaMovimiento) return;
  /* addEventListener es lo correcto; addListener es lo único que
     entienden Safari 13 y los Android viejos, que son bastantes de los
     teléfonos que abren esto. */
  if (consultaMovimiento.addEventListener)
    consultaMovimiento.addEventListener('change', e => hacer(e.matches));
  else if (consultaMovimiento.addListener)
    consultaMovimiento.addListener(e => hacer(e.matches));
}

/* ------------------------------------------------------------
   CLIENTE DE SUPABASE

   Esta linea es la mas fragil de toda la app: si la libreria no
   esta, revienta, y como pasa ANTES que todo lo demas, no se dibuja
   ni la cabecera. La pantalla queda en "Cargando..." para siempre y
   sin decir por que. Ya paso una vez.

   Por eso ahora: si algo falta, se avisa en pantalla en castellano
   en vez de morir en silencio.
   ------------------------------------------------------------ */
function avisarQueNoArranca(motivo){
  /* Este es EL error que hay que enterarse: la app no abrió. Por eso
     `anotar` no depende del cliente de datos, que es justo lo que
     acaba de fallar. */
  try { anotar('error', 'no arranca: ' + motivo); } catch(e){}
  document.addEventListener('DOMContentLoaded', function(){
    document.body.innerHTML =
      '<div style="max-width:520px;margin:60px auto;padding:0 20px;' +
      'font-family:Roboto,sans-serif;line-height:1.5">' +
      '<h1 style="font-size:22px;margin-bottom:10px">No se pudo abrir la app</h1>' +
      '<p>' + motivo + '</p>' +
      '<p><a href="" style="font-weight:700">Probá de nuevo</a></p></div>';
  });
}

/* Hay DOS clientes posibles, y esta pantalla ya eligió cuál arriba,
   en el <script> que cargó:

     lib/supabase.js  la librería grande. La necesitan las pantallas
                      que inician sesión o suben archivos: «Info útil»,
                      «Mi año», «Perfil» y el panel.
     lib/datos.js     el cliente chico, 56 KB menos. Alcanza para
                      cualquier pantalla que solo lea datos públicos.

   Si por lo que sea estuvieran los dos, manda la grande, que hace
   todo lo que hace la chica. */
let db = null;
const armarCliente =
    (window.supabase && window.supabase.createClient)
  ? window.supabase.createClient
  : (window.datosBolivar && window.datosBolivar.crearCliente)
  ? window.datosBolivar.crearCliente
  : null;

if (!armarCliente){
  avisarQueNoArranca('No cargó una parte de la app. Suele ser la conexión: ' +
    'probá de nuevo, o con otra red.');
} else if (!window.BOLIVAR_CONFIG){
  avisarQueNoArranca('Falta la configuración de la app. Avisale al equipo.');
} else {
  db = armarCliente(
    window.BOLIVAR_CONFIG.url,
    window.BOLIVAR_CONFIG.anonKey
  );
}

/* ------------------------------------------------------------
   EL REGISTRO

   Hasta hoy la app no anotaba nada: si algo se rompía en un
   telefono ajeno, no nos enterabamos nunca. El 21 entran 4.213
   personas de una y eso es la diferencia entre saber que pasó y
   suponerlo.

   Tres reglas de como esta escrito:

   1. NO usa `db`. Va con `fetch` pelado contra la base, porque
      tiene que poder anotar justamente el error de que el cliente
      de datos no cargó. Si dependiera de `db`, el dia que falle lo
      importante no habria registro.
   2. NUNCA rompe la pantalla. Todo va adentro de try/catch y no se
      espera la respuesta. Un registro que tira la app es peor que
      no tener registro.
   3. NO identifica a nadie. No hay usuario, ni IP, ni nada que
      permita seguir a una persona entre visitas. Del aparato se
      guarda un balde grueso —iphone, android, escritorio—, que
      alcanza para saber donde se rompio algo y no para reconocer
      a nadie.
   ------------------------------------------------------------ */
function queAparato(){
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iphone';
  if (/Android/i.test(ua))          return 'android';
  if (/Mobi/i.test(ua))             return 'otro';
  return 'escritorio';
}

/* Las pruebas NO se anotan (13/9). De la visita se guarda el `pathname`
   y nada más —a propósito, para no poder seguir a nadie—, así que una
   carga desde esta máquina quedaba en la misma tabla que alguien
   entrando de Instagram y no había forma de distinguirlas después. Con
   el 18 al 20 dedicados a probar la app en el teléfono y en el servidor
   de acá, eso ensuciaba justo el número que se va a mirar el 21.

   El freno mira el host y no un ajuste que haya que acordarse de
   apagar: localhost, 127.0.0.1, la IP de la red de casa, un archivo
   abierto a mano.

   Está escrito como lista de lo que NO cuenta y no como lista de lo que
   sí, a propósito. Al revés sería más prolijo pero falla del lado malo:
   el día que la app se mude a un dominio propio y nadie se acuerde de
   agregarlo acá, el registro se apagaría **en silencio** y eso recién se
   ve cuando se lo va a mirar. Así, lo peor que pasa es que se cuenten
   visitas de más. Ojo con una: una *preview* de Vercel cuenta como
   visita real. Hoy no pasa, porque acá se pushea derecho a `main` y no
   hay pull requests, pero si algún día los hay, el número de esos días
   va a estar inflado. */
function esPrueba(){
  const h = location.hostname;
  return location.protocol === 'file:' ||
         !h || h === 'localhost' || h === '127.0.0.1' || h === '[::1]' ||
         /\.local$/i.test(h) || /^192\.168\./.test(h) || /^10\./.test(h);
}

function anotar(tipo, detalle){
  try {
    if (esPrueba()) return;
    const cfg = window.BOLIVAR_CONFIG;
    if (!cfg || !cfg.url || !cfg.anonKey) return;
    return fetch(cfg.url.replace(/\/+$/, '') + '/rest/v1/sucesos', {
      method: 'POST',
      /* `keepalive` es lo que permite que el aviso llegue aunque la
         persona cierre la pantalla en el mismo momento. */
      keepalive: true,
      headers: {
        apikey: cfg.anonKey,
        Authorization: 'Bearer ' + cfg.anonKey,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify([{
        tipo:        tipo,
        pantalla:    String(location.pathname).slice(0, 120),
        detalle:     detalle ? String(detalle).slice(0, 300) : null,
        dispositivo: queAparato()
      }])
    }).then(function(r){ return r.ok; })
      .catch(function(){ /* si no se pudo anotar, no es asunto de nadie */ });
  } catch(e){ /* idem */ }
}

/* ------------------------------------------------------------
   LOS HITOS

   Contar visitas dice cuanta gente entro. No dice si le sirvio, y
   el 21 esa es la pregunta: de los que entraron, ¿cuantos
   encontraron para que sirve la app?

   Un hito es algo que la persona logro: eligio su carrera, marco
   una materia, se la puso en la pantalla de inicio, volvio.

   COMO SE MIDE SIN SEGUIR A NADIE. La regla de no poder unir dos
   visitas de la misma persona no se toca, asi que esto NO es un
   recorrido: no se puede decir «de estas 1.000 personas, 300
   marcaron materia». Lo que se puede es contar cada cosa por
   separado y dividir: 1.000 visitas y 300 hitos de «marco
   materia» es una proporcion, y la proporcion es la metrica.
   Ninguna fila sabe de quien es.

   UNO POR VISITA Y POR NOMBRE. Quien marca treinta materias
   cuenta una vez. Si no, la persona mas entusiasta seria el
   numero, y el numero que buscamos es cuanta gente llego hasta
   ahi, no cuanto uso el que ya llego.
   ------------------------------------------------------------ */
const __hitosDeEstaVisita = {};
function anotarHito(nombre){
  const n = String(nombre || '').trim();
  if (!n || __hitosDeEstaVisita[n]) return;
  __hitosDeEstaVisita[n] = true;
  anotar('hito', n);
}

/* «Abrio una ficha» (4/10/2026). Las fichas dibujadas no cargan
   app.js, asi que no lo pueden anotar ellas: se anota al tocar el
   link, desde donde sea (la portada de Estudiemos, el indice de
   fichas, el buscador, «Segui donde dejaste»). El indice solo no
   cuenta: abrirlo no es abrir una ficha. Sin esto, el reel de
   parciales se veia como visitas y no como gente estudiando. */
document.addEventListener('click', function(ev){
  try {
    const a = ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    if (/\/estudiemos\/fichas\/[^/?#]/.test(new URL(a.href, location.href).pathname))
      anotarHito('abrió una ficha');
  } catch(e){ /* un link raro no tiene que romper el toque */ }
});

/* ------------------------------------------------------------
   TELEFONOS POR SEMANA (28/12/2026)

   Las visitas no dicen cuanta gente es. Para saberlo sin ponerle
   un numero a nadie, la cuenta la hace el telefono: guarda ACA la
   ultima semana en que aviso, y la primera visita de cada semana
   manda un solo hito. Sumando los tres salen los telefonos
   distintos de la semana, y la parte que volvió.

   A la base no llega ninguna marca: no se pueden unir dos semanas
   del mismo telefono.
   ------------------------------------------------------------ */
const LLAVE_SEMANA = 'bolivar-semana';

/* El lunes de la semana de `fecha`, como número de día: restar dos
   da la distancia sin líos de cambio de hora. */
function lunesDe(fecha){
  const dia = Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) / 864e5;
  return dia - (fecha.getDay() + 6) % 7;
}

function contarTelefono(){
  try {
    const ahora = lunesDe(new Date());
    const antes = Number(localStorage.getItem(LLAVE_SEMANA)) || 0;
    if (antes >= ahora) return;
    /* Se guarda ANTES de mandar: sin dónde guardar (modo privado)
       tira acá y no se cuenta, en vez de contarse en cada visita. */
    localStorage.setItem(LLAVE_SEMANA, String(ahora));
    const envio = anotar('hito', !antes ? 'teléfono: primera vez'
      : ahora - antes === 7 ? 'teléfono: volvió'
      : 'teléfono: volvió tras una pausa');
    /* Si no salió (sin señal, o una prueba), se intenta la próxima. */
    const deshacer = () => antes
      ? localStorage.setItem(LLAVE_SEMANA, String(antes))
      : localStorage.removeItem(LLAVE_SEMANA);
    if (!envio) return deshacer();
    envio.then(function(llego){ if (!llego) deshacer(); });
  } catch(e){ /* contar no puede romper nada */ }
}

/* ------------------------------------------------------------
   ¿TE SIRVIÓ? (28/12/2026)

   Al final de las pantallas a las que se entra a buscar algo. Se
   contesta con un toque y no se vuelve a preguntar en esa pantalla
   por un mes. Va como hito, con la pantalla en el nombre para que
   la lectura de la semana la conserve.
   ------------------------------------------------------------ */
const PANTALLAS_CON_PREGUNTA = /^\/(agenda|anatomo|catedras|donde-curso|espacios|estudiemos|glosario|ingreso|llegar|primeros-pasos|salud-mental|tramites|trayecto)\//;
const LLAVE_SIRVIO = 'bolivar-sirvio';

function leerSirvio(){
  try { return JSON.parse(localStorage.getItem(LLAVE_SIRVIO)) || {}; }
  catch(e){ return {}; }
}

function htmlTeSirvio(){
  const p = location.pathname.replace(/index\.html$/, '');
  if (!PANTALLAS_CON_PREGUNTA.test(p)) return '';
  if (Date.now() - (leerSirvio()[p] || 0) < 30 * 864e5) return '';
  return `<div class="te-sirvio" role="group" aria-labelledby="te-sirvio-pregunta">
      <p id="te-sirvio-pregunta" role="status">¿Te sirvió lo que encontraste?</p>
      <button type="button" class="chip" data-sirvio="sí">Sí</button>
      <button type="button" class="chip" data-sirvio="no">No</button>
    </div>`;
}

document.addEventListener('click', function(ev){
  const b = ev.target.closest && ev.target.closest('[data-sirvio]');
  if (!b) return;
  const caja = b.closest('.te-sirvio');
  const p = location.pathname.replace(/index\.html$/, '');
  anotarHito('sirvió ' + b.dataset.sirvio + ' ' + p);
  try {
    const g = leerSirvio(); g[p] = Date.now();
    localStorage.setItem(LLAVE_SIRVIO, JSON.stringify(g));
  } catch(e){}
  caja.querySelectorAll('button').forEach(x => x.remove());
  const texto = caja.querySelector('p');
  texto.textContent = b.dataset.sirvio === 'sí' ? '¡Gracias!' : 'Gracias. ';
  if (b.dataset.sirvio === 'no'){
    const a = document.createElement('a');
    a.href = RAIZ + 'decilo/';
    a.textContent = 'Contanos qué faltaba';
    texto.append(a);
  }
});

/* De que link vino. Es un dato del LINK, no de la persona: lo pone
   la campaña en la direccion (`?de=historia-carreras`) y sirve para
   saber que publicacion funciono. Se limpia a mano porque va
   derecho a la base: solo letras, numeros y guiones. */
function deDondeVino(){
  try {
    const v = new URLSearchParams(location.search).get('de');
    if (!v) return null;
    const limpio = String(v).toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
    return limpio || null;
  } catch(e){ return null; }
}

/* Para las pantallas que tienen buscador. Lo que se anota es el
   termino, igual que ya se hace con las preguntas de Avisanos: es
   la lista de lo que la gente busca y no encuentra, escrita con sus
   palabras. */
let relojBusqueda = null, ultimaBusqueda = '';
function anotarBusqueda(termino){
  const t = String(termino || '').trim();
  clearTimeout(relojBusqueda);
  if (t.length < 3) return;
  /* Se anota cuando deja de tipear, no en cada tecla: si no, buscar
     «certificado» dejaria once renglones y ninguno seria la
     busqueda de verdad. Y no se repite el mismo termino dos veces
     en la misma visita. */
  relojBusqueda = setTimeout(function(){
    if (t === ultimaBusqueda) return;
    ultimaBusqueda = t;
    anotar('busqueda', t);
  }, 1500);
}

(function registrar(){
  /* Los errores: como mucho tres por visita y sin repetir. Un error
     adentro de un bucle podria mandar miles, y ahi el registro pasa
     de ser util a ser el problema. */
  let cuantos = 0;
  const yaVistos = {};
  /* Lo que no es de la app: errores sin nombre de un guion ajeno y
     los que inyectan los navegadores de adentro de Instagram o
     Firefox. Se descartan para que «errores» sea lo nuestro. */
  const AJENOS = /^Script error\.?$|Java object is gone|navigation_performance_logger|__firefox__/;
  function anotarError(texto){
    if (cuantos >= 3 || AJENOS.test(texto)) return;
    const t = String(texto || '').slice(0, 300);
    if (!t || yaVistos[t]) return;
    yaVistos[t] = true; cuantos++;
    anotar('error', t);
  }

  window.addEventListener('error', function(e){
    anotarError((e.message || 'error') +
      (e.filename ? ' · ' + String(e.filename).split('/').pop() +
        (e.lineno ? ':' + e.lineno : '') : ''));
  });
  window.addEventListener('unhandledrejection', function(e){
    const r = e.reason;
    /* Las transiciones entre pantallas (`@view-transition` en `css/base/01-cimientos.css`)
       las cancela el navegador si se toca rápido o cambia el alto de la
       pantalla, y esa promesa no es un error de la app. Del 17 al 19/9
       fueron 57 de los 63 errores del registro, y gastaban el cupo de
       tres por visita antes de que llegara uno de verdad. */
    if (r && (r.name === 'AbortError' || r.name === 'InvalidStateError') &&
        /transition/i.test(String(r.message || ''))) return;
    anotarError('promesa: ' + ((r && (r.message || r)) || 'sin motivo'));
  });

  /* La visita: una sola por carga, y despues de que la pantalla ya
     este dibujada, para no competir por el ancho de banda con lo que
     la persona vino a buscar.

     Lo unico que NO se cuenta es una pagina que el navegador preparo
     de antemano sin que nadie la abriera (`prerendering`): eso no es
     una visita. Una pestaña en segundo plano SI se cuenta, porque
     alguien la abrio a proposito.

     Se probo primero descartando todo lo que estuviera escondido, y
     estaba mal: si un navegador no avisa cuando se vuelve visible,
     esa visita se perdia para siempre. Para un numero que el 21
     tiene que ser confiable, conviene contar de mas y no de menos. */
  /* La visita se anota con de donde vino, si el link lo dijo.

     Y si la app se abrio ya instalada, eso ES la vuelta: alguien que
     la puso en su pantalla de inicio y la volvio a abrir otro dia.
     Es la unica señal de retorno que se puede tener sin unir dos
     visitas de la misma persona, y por eso vale doble. */
  function contarVisita(){
    anotar('visita', deDondeVino());
    contarTelefono();
    try { if (yaEstaInstalada()) anotarHito('volvió instalada'); } catch(e){}
  }
  function programarVisita(){ setTimeout(contarVisita, 2500); }

  if (document.prerendering){
    document.addEventListener('prerenderingchange', programarVisita, { once:true });
  } else if (document.readyState === 'complete'){
    programarVisita();
  } else {
    window.addEventListener('load', programarVisita);
  }
})();

/* ------------------------------------------------------------
   UTILIDADES
   ------------------------------------------------------------ */

/* Evita que un texto cargado desde la base rompa o inyecte HTML */
function esc(t){
  return String(t ?? '').replace(/[&<>"']/g, c => (
    {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]
  ));
}

/* Un enlace que carga el equipo -> uno que no puede correr codigo.
   `esc()` no alcanza para un href: `javascript:alert(1)` no tiene nada
   que escapar y se ejecuta al tocarlo. Se aceptan http(s), mailto, tel
   y los enlaces de casa (`/catedras/`, `../estudiemos/`, `#finales`);
   cualquier otro esquema queda en `#`. Se limpian antes los espacios y
   caracteres de control porque el navegador los ignora dentro del
   esquema (`java	script:` tambien corre). */
function urlSegura(u){
  const limpia = String(u ?? '').replace(/[\u0000-\u0020\u007f]/g, '');
  const esquema = /^([a-z][a-z0-9+.-]*):/i.exec(limpia);
  if (!esquema) return String(u ?? '').trim();
  return /^(https?|mailto|tel)$/i.test(esquema[1]) ? String(u).trim() : '#';
}

/* Texto con saltos de linea -> HTML seguro */
function escMulti(t){ return esc(t).replace(/\n/g,'<br>'); }

/* Lee un parametro de la direccion: ?id=3 */
function parametro(nombre){
  return new URLSearchParams(location.search).get(nombre);
}

const MESES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const MESES_LARGO = ['enero','febrero','marzo','abril','mayo','junio',
                     'julio','agosto','septiembre','octubre','noviembre','diciembre'];

/* "2026-09-04" -> {dia:"4", mes:"sep"}  (sin lios de zona horaria) */
function partesFecha(iso){
  if(!iso) return null;
  const [a,m,d] = String(iso).slice(0,10).split('-').map(Number);
  if(!a || !m || !d) return null;
  return { anio:a, mes:m, dia:d, mesCorto:MESES[m-1], mesLargo:MESES_LARGO[m-1] };
}

function fechaLinda(iso){
  const f = partesFecha(iso);
  return f ? `${f.dia} de ${f.mesLargo}` : '';
}

/* Rango: "4 de septiembre" o "4 al 8 de septiembre" */
function rangoLindo(desde, hasta){
  const a = partesFecha(desde), b = partesFecha(hasta);
  if(!a) return '';
  if(!b || (a.dia===b.dia && a.mes===b.mes)) return fechaLinda(desde);
  if(a.mes === b.mes) return `${a.dia} al ${b.dia} de ${a.mesLargo}`;
  return `${a.dia} de ${a.mesLargo} al ${b.dia} de ${b.mesLargo}`;
}

/* Fecha de hoy como "2026-08-25", segun el reloj del celular */
function hoyISO(){
  const h = new Date();
  return `${h.getFullYear()}-${String(h.getMonth()+1).padStart(2,'0')}-${String(h.getDate()).padStart(2,'0')}`;
}

/* Compara sin acentos ni mayusculas, para que "tramite" encuentre "trámite" */
function normalizar(t){
  return String(t ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
}

/* Las dos puertas grandes de la app. El orden de acá es el orden en que se muestran. */
const NOMBRE_SECCION = {
  carrera:  'Mi carrera',
  derechos: 'Mis derechos'
};

const NOMBRE_LINEA = {
  frente:  'Frente político',
  gremial: 'Gremial',
  info:    'Info importante',
  saberes: 'Saberes colectivos'
};

/* Las categorías de la agenda (30/9/2026): lo que ve la estudiante es
   QUÉ ES cada cosa, no de qué línea editorial viene. Una fila sin
   `categoria` cae en la de su tipo, igual que en el disparador de la
   base (`sql/tabla-publicaciones.sql`, sección 8). Fechas tiene su
   propia copia de esto porque llega de la red y este archivo puede
   venir del caché viejo. */
const NOMBRE_CATEGORIA = {
  paro:       'Paro',
  grupo:      'Grupo de estudio',
  actividad:  'Actividad',
  fecha:      'Fecha académica',
  comunicado: 'Comunicado'
};

function categoriaDePublicacion(p){
  if (p && NOMBRE_CATEGORIA[p.categoria]) return p.categoria;
  if (!p) return 'comunicado';
  return p.tipo === 'fecha'    ? 'fecha'
       : p.tipo === 'novedad'  ? 'comunicado'
       : p.linea === 'gremial' ? 'paro'
       : p.linea === 'saberes' ? 'grupo'
       : 'actividad';
}

/* ------------------------------------------------------------
   CALENDARIO
   ------------------------------------------------------------ */

/* Devuelve "2026-09-04" a partir de año, mes (1-12) y día, sin pasar por
   objetos Date, que en zonas horarias negativas corren el día para atrás. */
function armarISO(anio, mes, dia){
  return `${anio}-${String(mes).padStart(2,'0')}-${String(dia).padStart(2,'0')}`;
}

/* El día de al lado. Se hace todo en UTC y se lee en UTC: con la hora
   local, en husos negativos como el nuestro, el día se corre para atrás. */
function isoVecino(iso, paso){
  const [a, m, d] = String(iso).slice(0,10).split('-').map(Number);
  const t = new Date(Date.UTC(a, m - 1, d + paso));
  return `${t.getUTCFullYear()}-${String(t.getUTCMonth()+1).padStart(2,'0')}-${String(t.getUTCDate()).padStart(2,'0')}`;
}

/* ¿Esta publicación cae en este día? Contempla los rangos de varios días. */
function caeEnElDia(p, iso){
  if (!p.fecha_desde) return false;
  const desde = String(p.fecha_desde).slice(0,10);
  const hasta = String(p.fecha_hasta || p.fecha_desde).slice(0,10);
  return iso >= desde && iso <= hasta;
}

/* PASAR UNA FECHA AL CALENDARIO DEL CELULAR vive en
   `lib/fecha-al-calendario.js`: la usa solo `agenda/`, que lo carga
   despues de este archivo. */

/* ------------------------------------------------------------
   SESION
   ------------------------------------------------------------ */

/* Devuelve {usuario, perfil} o {usuario:null, perfil:null} */
async function sesionActual(){
  /* Si el cliente de datos no cargo, `avisarQueNoArranca` ya puso el
     cartel y no hay sesion que buscar. Sin esta linea, cada pantalla
     que pregunta por la sesion tira ademas un error suelto, y esos
     errores gastan el cupo de tres por visita: el dia que falle otra
     cosa en esa misma visita, no nos vamos a enterar. */
  if (!db) return { usuario:null, perfil:null };
  const { data:{ user } } = await db.auth.getUser();
  if(!user) return { usuario:null, perfil:null };
  const { data:perfil } = await db
    .from('perfiles').select('*').eq('id', user.id).maybeSingle();
  return { usuario:user, perfil:perfil || null };
}

function esDelEquipo(perfil){ return !!perfil && perfil.rol === 'equipo'; }

/* Quien puede cargar un paro o un grupo de estudio en `cargar/`: el
   equipo y el rol liviano `comunicacion`. Son dos roles y no uno porque
   `comunicacion` NO entra al panel; si alguna vez aparece un tercero,
   se agrega acá y no en cada pantalla.
   Lo que cada uno puede guardar no lo decide esta función: lo decide la
   base (`sql/tabla-publicaciones.sql`). Esta solo abre la puerta. */
function puedeCargar(perfil){
  return !!perfil && (perfil.rol === 'equipo' || perfil.rol === 'comunicacion');
}

/* ------------------------------------------------------------
   UNA COPIA DE LA CURSADA EN EL TELÉFONO (30/9/2026)

   La tarjeta «Hoy» del inicio muestra las clases del día, y el inicio
   usa el cliente chico, que no tiene sesión (ver lib/datos.js). En vez
   de bajar la librería grande en la portada —213 KB para tres
   renglones—, Fechas y Perfil, que sí traen la cursada con la sesión,
   dejan acá una copia liviana: materia, día, hora y aula.

   Es de la persona y vive en SU teléfono. Se borra al cerrar sesión, y
   el inicio no la usa si la sesión guardada es de otra cuenta o si ya
   no hay sesión: cerrar sesión en otra pestaña alcanza para que las
   clases dejen de verse.
   ------------------------------------------------------------ */
const LLAVE_CURSADA_COPIA = 'bolivar-cursada-copia';

/* La cuenta que dejó guardada la librería grande, leída del teléfono y
   sin preguntarle a la red. Null si en este teléfono no hay sesión. */
function cuentaGuardada(){
  try {
    const llave = 'sb-' + new URL(window.BOLIVAR_CONFIG.url).hostname.split('.')[0] + '-auth-token';
    const s = JSON.parse(localStorage.getItem(llave) || 'null');
    return (s && s.user && s.user.id) || null;
  } catch(e){ return null; }
}

function guardarCopiaCursada(clases, usuarioId){
  if (!usuarioId || !Array.isArray(clases)) return;
  const liviana = clases.map(c => ({
    materia: c.materia, dia: c.dia, hora: c.hora || '', aula: c.aula || ''
  }));
  try {
    localStorage.setItem(LLAVE_CURSADA_COPIA,
      JSON.stringify({ usuario: usuarioId, t: Date.now(), clases: liviana }));
  } catch(e){}
}

function leerCopiaCursada(){
  try {
    const g = JSON.parse(localStorage.getItem(LLAVE_CURSADA_COPIA) || 'null');
    const cuenta = cuentaGuardada();
    if (!g || !Array.isArray(g.clases) || !cuenta || g.usuario !== cuenta) return [];
    return g.clases;
  } catch(e){ return []; }
}

function olvidarCopiaCursada(){
  try { localStorage.removeItem(LLAVE_CURSADA_COPIA); } catch(e){}
}

/* ------------------------------------------------------------
   PARTES VISUALES REPETIDAS
   ------------------------------------------------------------ */

/* ------------------------------------------------------------
   LAS SECCIONES DE LA APP

   El orden de acá es el orden en que aparecen arriba y en el menú.
   Para cambiar un nombre se toca SOLO este renglón: se actualiza en
   las siete pantallas de una.

   Son siete, así que la fila de arriba se desliza en el celular. Se
   ven las primeras cinco y las otras dos están a un empujón.
   ------------------------------------------------------------ */
/* ============================================================
   LA CARRERA DE LA PERSONA · una sola, para toda la app

   Vive en `bolivar-carrera-v2`, la llave de «Mi año». Acá solo se
   tocan dos campos —`carrera` y `eligioCarrera`— y NUNCA `datos`, que
   es todo lo que la persona marcó en las tres carreras, cada una por
   separado.

   Se elige en tres lugares —la pregunta del inicio, la fila de chips
   del inicio y el menú ☰— y los tres escriben por `anotarCarreraApp`.
   Cuando cambia, avisa con el evento `bolivar:carrera` y cada
   pantalla que depende de la carrera se repinta sola: Inicio, Mi año,
   Cátedras y Estudiemos. Las demás no muestran nada por carrera.

   Quien todavía no contestó ve Trabajo Social, que es la más
   numerosa, pero sigue sin haber elegido: el inicio le sigue
   preguntando. `carreraElegidaApp` distingue eso; `carreraActual`, no.

   Si alguna vez hay una cuarta carrera, se agrega acá y en carrera/.

   EL PROFESORADO EN TRABAJO SOCIAL (11/11/2026) no es una cuarta:
   comparte las cátedras, los programas y las fichas, así que para la
   app es 'ts'. Solo Mi año dibuja su plan aparte (carrera/plan-prof.js
   y `planTs` en la llave). Por eso el botón dice «Trabajo Social» y
   no «Lic.»: a quien hace el Profesorado no le dice otra carrera.
   ============================================================ */
const CARRERAS_APP = [
  { id:'ts',   corto:'Trabajo Social',     menu:'Trabajo Social',
    largo:'Licenciatura o Profesorado en Trabajo Social' },
  { id:'tgcr', corto:'Gestión del Riesgo', menu:'Tec. en Gestión del Riesgo',
    largo:'Tecnicatura en Gestión Comunitaria del Riesgo' },
  { id:'fono', corto:'Fonoaudiología',     menu:'Lic. en Fonoaudiología',
    largo:'Licenciatura en Fonoaudiología' }
];
const LLAVE_CARRERA_APP = 'bolivar-carrera-v2';

/* Modo incógnito o memoria llena: lo elegido vale igual mientras dure
   la visita, aunque el teléfono no se lo acuerde. */
let __carreraEnVivo = null;

function leerCarreraGuardada(){
  let g = null;
  try { g = JSON.parse(localStorage.getItem(LLAVE_CARRERA_APP)); } catch(e){}
  if (!g || typeof g !== 'object') g = __carreraEnVivo || {};
  return g;
}

function carreraElegidaApp(){
  const g = leerCarreraGuardada();
  if (!g.eligioCarrera) return null;
  return CARRERAS_APP.filter(c => c.id === g.carrera)[0] || null;
}

function carreraActual(){
  return carreraElegidaApp() || CARRERAS_APP[0];
}

/* `id` en null es «no estudio esto»: vuelve a no haber elegido. */
function anotarCarreraApp(id){
  const g = leerCarreraGuardada();
  const antes = g.eligioCarrera ? g.carrera : null;
  if (id) g.carrera = id;
  g.eligioCarrera = !!id;
  __carreraEnVivo = g;
  try { localStorage.setItem(LLAVE_CARRERA_APP, JSON.stringify(g)); } catch(e){}

  if (antes === (id || null)) return;
  /* El primer hito del embudo, se elija donde se elija. */
  if (!antes && id && typeof anotarHito === 'function') anotarHito('eligió carrera');
  document.dispatchEvent(new CustomEvent('bolivar:carrera', { detail:{ id: id || null } }));
}

/* ============================================================
   EL MODO INGRESO 2027 · un interruptor para toda la app (11/11/2026)

   Quien empieza en 2027 entra a una app pensada para quien ya cursa:
   la grilla de su año, las mesas, los parciales, el Feriazo. Con el
   modo prendido la barra de abajo y el ☰ se achican a lo que sirve
   antes de la primera clase —anotarse, llegar, entender las palabras,
   las fechas— y el inicio se da vuelta: arriba de todo, el recorrido
   de acá a marzo, que cambia solo según el día y lo ya hecho.

   SACA RUIDO, NO PUERTAS. Lo que sale de la barra y del ☰ sigue en el
   índice del pie y en el buscador: quien lo busca lo encuentra.

   Vive en `bolivar-ingresante` ('2027' prendido, 'no' apagado), la
   misma llave que usa la pregunta del inicio desde el 24/10, así
   quien ya contestó no tiene que volver a hacerlo. Quien se anotó en
   el grupo desde Ingreso y nunca contestó cuenta como prendido. Se
   prende y se apaga desde el ☰ y desde el inicio, y avisa con el
   evento `bolivar:ingreso`. Pasado el 30/4/2027 se apaga solo: para
   entonces ya cursan y son estudiantes como cualquiera.

   Quien decide el CSS es el atributo `data-ingreso` del <html>. En el
   inicio lo pone antes el script del <head>, porque ahí lo que se
   esconde está escrito en el HTML y se vería un instante; en las
   demás alcanza con la línea de acá abajo, que corre antes de pintar
   la navegación.
   ============================================================ */
const LLAVE_INGRESANTE = 'bolivar-ingresante';
const FIN_MODO_INGRESO = '2027-04-30';

/* Modo incógnito o memoria llena: lo elegido vale mientras dure la
   visita, como la carrera. */
let __ingresoEnVivo = null;

function respuestaIngreso(){
  let r = null, enElGrupo = false;
  try {
    r = localStorage.getItem(LLAVE_INGRESANTE);
    enElGrupo = !!(JSON.parse(localStorage.getItem('bolivar-ingreso-grupo') || '{}') || {}).anotada;
  } catch(e){}
  r = __ingresoEnVivo || r;
  if (!r && enElGrupo) r = '2027';
  return r;                            /* '2027', 'no' o null: no contestó */
}

function modoIngresoVigente(){ return hoyISO() <= FIN_MODO_INGRESO; }

function modoIngreso(){ return modoIngresoVigente() && respuestaIngreso() === '2027'; }

function marcarModoIngreso(){
  if (modoIngreso()) document.documentElement.dataset.ingreso = 'si';
  else delete document.documentElement.dataset.ingreso;
}

function ponerModoIngreso(si){
  const antes = modoIngreso();
  __ingresoEnVivo = si ? '2027' : 'no';
  try { localStorage.setItem(LLAVE_INGRESANTE, __ingresoEnVivo); } catch(e){}
  marcarModoIngreso();
  if (antes === modoIngreso()) return;
  if (si) anotarHito('soy-ingresante');
  document.dispatchEvent(new CustomEvent('bolivar:ingreso', { detail:{ prendido: !!si } }));
}

marcarModoIngreso();

const SECCIONES = [
  { id:'inicio',    texto:'Inicio',          icono:'🏠', url:RAIZ },
  { id:'tramites',   texto:'Info útil',       icono:'🧭', url:RAIZ+'tramites/' },
  { id:'carrera',    texto:'Mi año',          icono:'🎓', url:RAIZ+'carrera/' },
  { id:'estudiemos', texto:'Estudiemos',      icono:'📚', url:RAIZ+'estudiemos/' },
  { id:'agenda',     texto:'Fechas',          icono:'📅', url:RAIZ+'agenda/' },
  /* De las tres carreras: el buffet y la fotocopiadora. Va en el ☰ y en
     el pie, no en la barra de abajo, que sigue con cuatro. */
  { id:'espacios',   texto:'Espacios autogestivos', icono:'🤝', url:RAIZ+'espacios/' },
  /* Los emprendimientos de la gente de la facu (24/10/2026). Va al lado
     de Espacios porque es de la misma familia: lo que se arma entre
     quienes están en la facultad. Tiene además su puerta en el inicio. */
  { id:'feriazo',    texto:'Feriazo',         icono:'🧺', url:RAIZ+'feriazo/' },
  { id:'mi',         texto:'Perfil',          icono:'👤', url:RAIZ+'mi/' },
  { id:'quienes',    texto:'¿Quiénes somos?', icono:'✊', url:RAIZ+'quienes/' }
];

/* ------------------------------------------------------------
   LAS CUATRO DE LA BARRA DE ABAJO

   Siete secciones arriba no entraban en un celular: la fila se
   deslizaba, y lo que quedaba afuera —Fechas, Perfil, ¿Quiénes somos?—
   había que ir a buscarlo con el dedo o por el ☰. Deslizar para
   descubrir que existe una sección es pedirle a alguien que adivine.

   Ahora son cuatro, abajo, fijas y sin deslizar: las cuatro entran
   enteras y se llegan con el pulgar, que es donde está la mano cuando
   se sostiene el teléfono. Las otras tres siguen completas en el ☰, que
   no perdió nada.

   Por qué estas cuatro: Inicio y Mi año son a dónde se vuelve, y
   Estudiemos y Mi perfil son lo que estamos empujando para el 21. Info
   útil y Fechas se usan de a ratos y tienen sus propias puertas adentro
   de Inicio; ¿Quiénes somos? se lee una vez.

   El texto de acá gana sobre el de SECCIONES: arriba decía «Perfil» y
   abajo dice «Mi perfil», que es como lo nombró Máximo. */
const SECCIONES_ABAJO = [
  { id:'inicio',     texto:'Inicio'     },
  { id:'carrera',    texto:'Mi año'     },
  { id:'estudiemos', texto:'Estudiemos' },
  { id:'mi',         texto:'Mi perfil'  }
].map(a => Object.assign({}, SECCIONES.find(s => s.id === a.id), a));

/* ------------------------------------------------------------
   LA NAVEGACIÓN DEL MODO INGRESO

   Salen Mi año, Estudiemos, Espacios y el Feriazo: son de quien ya
   cursa, y en marzo el recorrido del inicio los trae de vuelta cuando
   empiezan a servir. Entran las cuatro pantallas que hasta acá solo
   estaban en el pie: Ingreso, Cómo llegar, el glosario y la app paso
   a paso. Abajo van Ingreso e Info útil en lugar de Mi año y
   Estudiemos; Mi perfil sigue arriba a la derecha, en la cabecera.

   `ico` es el dibujo de iconos.js cuando el id no tiene uno propio. */
const SECCIONES_INGRESO = [
  SECCIONES[0],
  { id:'ingreso',        texto:'Ingreso 2027',        icono:'📝', ico:'inscripciones', url:RAIZ+'ingreso/' },
  { id:'llegar',         texto:'Cómo llegar a la facu', icono:'🚌', ico:'donde-curso', url:RAIZ+'llegar/' },
  { id:'glosario',       texto:'Glosario universitario', icono:'📖', ico:'plan', url:RAIZ+'glosario/' },
  SECCIONES.find(s => s.id === 'tramites'),
  SECCIONES.find(s => s.id === 'agenda'),
  { id:'primeros-pasos', texto:'La app, paso a paso', icono:'👣', ico:'ayuda', url:RAIZ+'primeros-pasos/' },
  SECCIONES.find(s => s.id === 'mi'),
  SECCIONES.find(s => s.id === 'quienes')
];

const SECCIONES_ABAJO_INGRESO = [
  { id:'inicio',   texto:'Inicio'    },
  { id:'ingreso',  texto:'Ingreso'   },
  { id:'tramites', texto:'Info útil' },
  { id:'agenda',   texto:'Fechas'    }
].map(a => Object.assign({}, SECCIONES_INGRESO.find(s => s.id === a.id), a));

function seccionesDelMenu(){ return modoIngreso() ? SECCIONES_INGRESO : SECCIONES; }
function seccionesDeAbajo(){ return modoIngreso() ? SECCIONES_ABAJO_INGRESO : SECCIONES_ABAJO; }

/* ------------------------------------------------------------
   EL ÍNDICE DEL PIE

   La barra de abajo lleva cuatro y el ☰ lleva siete. El pie las
   lleva TODAS, en texto plano: una lista de texto se barre de un
   vistazo, y una grilla de tarjetas hay que mirarla de a una. Es lo
   que hace que el final de la pantalla se sienta como el final de un
   sitio y no como el punto donde se acabó el contenido.

   Cátedras está acá y no en SECCIONES a propósito: no entra ni en la
   barra de abajo ni en el ☰ —serían ocho— pero es una pantalla
   entera, y hoy solo se llega a ella desde adentro de Mi año o de
   Info útil. En el pie deja de estar enterrada sin mover la
   navegación de lugar.
   ------------------------------------------------------------ */
/* Las dos pantallas que no son una sección pero tampoco viven adentro
   de otra: se llega por una tarjeta y nada más. Sin esto, el glosario
   tenía UNA sola puerta en toda la app —la tarjeta del kit, en la
   portada—, y quien lo leyó una vez no tenía cómo volver. El índice del
   pie está en las doce pantallas: es la forma más barata de que algo
   deje de esconderse. */
const INDICE_PIE = SECCIONES.concat([
  { id:'catedras', texto:'Cátedras y contactos', url:RAIZ+'catedras/' },
  { id:'glosario', texto:'Glosario universitario', url:RAIZ+'glosario/' },
  { id:'trayecto', texto:'Trayecto optativo', url:RAIZ+'trayecto/' },
  /* Para las prácticas territoriales. Solo en el pie: no es de todos
     los días y la barra de abajo ya tiene sus cuatro. */
  { id:'mapa',     texto:'Mapa de riesgo', url:RAIZ+'mapa/' },
  /* Las cartografías sociales (18/11/2026): mapas de cada grupo. Como el
     mapa de riesgo, solo en el pie; acá además para que el buscador
     conteste a «cartografía» o «mapeo». */
  { id:'cartografias', texto:'Cartografías sociales', url:RAIZ+'cartografias/' },
  /* Salud mental (30/9/2026) tenía una sola puerta, el cuadro de la
     grilla del inicio, y el buscador del inicio (que sale de esta
     lista) contestaba «sin resultados» a «salud mental» o «psicólogo».
     Justo la pantalla que alguien busca cuando la necesita. Desde el
     11/10/2026 suma violencia de género: el nombre lo dice, la URL
     sigue igual. */
  { id:'salud-mental', texto:'Salud mental y género', url:RAIZ+'salud-mental/' },
  /* El congreso de octubre de 2026 (7/10). En octubre tiene además la
     tarjeta grande del inicio; acá queda para que el buscador lo
     encuentre y para después, cuando la tarjeta se va. */
  { id:'congreso', texto:'Congreso «Voces que habitan»', url:RAIZ+'congreso/' },
  /* El ex Arsenal (7/10): libros, pelis y revistas. Tiene su tarjeta
     en el inicio; acá queda para el pie y para que el buscador del
     inicio conteste a «libros» o «películas». */
  { id:'arsenal', texto:'Leé, mirá, escuchá', url:RAIZ+'estudiemos/arsenal/' },
  /* Los micros hasta la facu, para quien no es de La Plata (11/10/2026).
     Tiene la tarjeta del kit en el inicio; acá queda para volver y para
     que el buscador conteste a «micro», «colectivo» o «dónde queda». */
  { id:'llegar', texto:'Cómo llegar a la facu', url:RAIZ+'llegar/' },
  /* La inscripción para el ciclo 2027 (11/10/2026). Tiene la primera
     tarjeta del kit en el inicio; acá queda para que el buscador
     conteste a «inscripción», «ingreso» o «anotarme». */
  { id:'ingreso', texto:'Ingreso 2027', url:RAIZ+'ingreso/' },
  /* Los instructivos (24/10/2026): para quien empieza en 2027 y para
     quien nunca supo que la campana existía. Desde acá la encuentra el
     buscador del inicio («cómo se usa», «instalar», «tutorial»). */
  { id:'primeros-pasos', texto:'La app, paso a paso', url:RAIZ+'primeros-pasos/' },
  /* Las cursadas de verano 2027 (16/12/2026). Tiene su puerta en el
     inicio hasta el 24/3; acá queda para que el buscador conteste a
     «verano», «intensiva» o «cursadas». */
  { id:'verano', texto:'Cursadas de verano 2027', url:RAIZ+'verano/' }
]);

/* Los sistemas de la facultad y de la universidad. No son de la app:
   por eso van aparte, con la flecha que avisa que se sale, y con el
   aviso escrito para quien navega escuchando.

   Las cuatro direcciones son las que la app ya usa en otras pantallas,
   salvo Aulas Web, que la pasó Máximo el 13/9 —no estaba escrita en
   ninguna parte y desde acá no se podía adivinar—. NO agregar ninguna
   de memoria: una dirección mal copiada acá se publica en las doce
   pantallas de una.

   El orden no es alfabético: primero los dos sistemas donde el
   estudiante entra con usuario y contraseña, después las dos
   instituciones. */
const SISTEMAS_UNLP = [
  { texto:'SIU Guaraní',            url:'https://www.guarani-trabajosocial.unlp.edu.ar/acceso' },
  { texto:'Aulas Web',              url:'https://aulaswebgrado.ead.unlp.edu.ar/' },
  { texto:'Facultad de Trabajo Social', url:'https://trabajosocial.unlp.edu.ar/' },
  { texto:'Universidad Nacional de La Plata', url:'https://unlp.edu.ar/' }
];

/* ------------------------------------------------------------
   CABECERA
   Tres partes: el menu a la izquierda, la marca en el centro y
   Mi cuenta a la derecha. La marca queda centrada de verdad porque
   las tres columnas de los costados miden lo mismo.
   ------------------------------------------------------------ */
function htmlCabecera(){
  /* El enlace de saltar va PRIMERO de todo: es la única forma de que,
     navegando con teclado, no haya que pasar por el menú y las siete
     secciones en cada pantalla. Solo se ve cuando se lo enfoca. */
  return `<a class="saltar" href="#contenido">Saltar al contenido</a>
    <header class="cabecera">
      <div class="envoltura barra-superior">
        <button class="boton-icono" id="abrir-menu" aria-label="Abrir el menú"
                aria-expanded="false" aria-controls="menu-lateral">${icono('menu') || '☰'}</button>
        <a class="marca-centro" href="${RAIZ}">
          <img class="marca-logo" src="${RAIZ}imagenes/marca-amarilla.webp"
               alt="" width="260" height="215">
          <span class="marca-texto">
            <span class="marca">LA BOLÍVAR <em>CON VOS</em></span>
            <small>Agrupación Simón Bolívar · FTS UNLP</small>
          </span>
        </a>
        <span class="cabecera-derecha">
          ${htmlCampana()}
          <a class="boton-icono" href="${RAIZ}mi/" aria-label="Mi perfil">${icono('mi') || '👤'}</a>
        </span>
      </div>
    </header>`;
}

/* ============================================================
   LA CAMPANA  ·  la bandeja de todos los días (18/9 y 30/9/2026)

   Avisa lo que pasa en la agenda. No hay una tabla de avisos aparte:
   las novedades SON las publicaciones, así el equipo no carga nada dos
   veces.

   Hasta el 30/9 era la lista de las últimas diez publicaciones. Desde
   la tanda 2 de la propuesta 3 es una BANDEJA en cuatro partes, y cada
   publicación va una sola vez, en la primera que le toca:

     Hoy           lo que empieza hoy, el último día de algo largo, y
                   el paro que cubre hoy
     Esta semana   lo que empieza en los próximos siete días
     Cambios       lo que cambió o se suspendió en la última semana
     Nuevo         lo publicado en las últimas dos semanas

   Lo que ya pasó no va. Un período largo en el medio (los seminarios
   del cuatrimestre) tampoco: estaría en «Hoy» tres meses seguidos.

   LO LEÍDO VA POR AVISO, NO POR PUBLICACIÓN. Cada una tiene la clave de
   su estado de ahora: `pub:12:nueva`, `pub:12:cambio:<ms>` o
   `pub:12:hoy:2026-10-01`, el más reciente de los que tenga. Por eso un
   paro leído ayer vuelve a estar sin leer el día del paro, y un grupo
   leído vuelve a estarlo si le cambian el aula: son avisos nuevos,
   aunque la publicación sea la misma. Es lo que hace que la campana
   tenga algo que decir el día que importa, y nada los otros.

   Vive en el teléfono (`bolivar-novedades`: el momento hasta el que se
   marcó todo, y las claves abiertas sueltas), y con cuenta se junta en
   `campana_leidas` (ver `sql/tabla-campana.sql`).

   El pedido sale cuando la pantalla ya cargó, para no competirle a
   los datos de la pantalla, y se guarda cinco minutos en la
   pestaña: pasar de Fechas a Trámites no vuelve a preguntar.
   ============================================================ */
const NOVEDADES_DIAS  = 14;          /* cuánto dura algo como «nuevo» */
const CAMBIOS_DIAS    = 7;           /* y un cambio o una suspensión */
const SEMANA_DIAS     = 7;
const CLAVE_NOVEDADES = 'bolivar-novedades';
/* La copia de cinco minutos, en la pestaña. Otra llave que la de antes
   del 30/9, así una copia vieja sin las columnas nuevas no se reusa. */
const CLAVE_BANDEJA   = 'bolivar-bandeja';
const DIAS_BANDEJA    = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];

/* El respaldo de «campana» mientras no esté en iconos.js: misma
   grilla de 256 y mismo trazo que el resto, color heredado. */
const ICONO_CAMPANA =
  '<svg class="ico" viewBox="0 0 256 256" width="22" height="22" ' +
  'fill="currentColor" fill-rule="evenodd" aria-hidden="true" focusable="false">' +
  '<path d="M128,20c-40,0-72,32-72,72v44L34,172a12,12,0,0,0,10,20H212a12,12,0,0,0,10-20' +
  'L200,136V92C200,52,168,20,128,20Zm0,24c26,0,48,22,48,48v48a12,12,0,0,0,2,6.6L189.6,168' +
  'H66.4L78,146.6A12,12,0,0,0,80,140V92C80,66,102,44,128,44Z"/>' +
  '<path d="M104,204h48a24,24,0,0,1-48,0Z"/></svg>';

function htmlCampana(){
  return `<button type="button" class="boton-icono campana" id="abrir-novedades"
      aria-label="Novedades" aria-expanded="false" aria-controls="panel-novedades">
      ${icono('campana') || ICONO_CAMPANA}
      <span class="campana-badge" aria-hidden="true"></span>
    </button>`;
}

/* ---------- Lo leído ---------- */
function leidasNovedades(){
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE_NOVEDADES) || 'null');
    if (g && typeof g === 'object'){
      const claves = Array.isArray(g.claves) ? g.claves.filter(c => typeof c === 'string') : [];
      /* El formato de antes del 30/9 guardaba en `ids` las publicaciones
         abiertas: eran, justamente, su aviso de «nueva». */
      if (Array.isArray(g.ids)) g.ids.forEach(id => claves.push('pub:' + id + ':nueva'));
      const t = g.hasta ? Date.parse(g.hasta) : 0;
      return { hasta: t ? new Date(t).toISOString() : '', claves };
    }
  } catch(e){}
  return { hasta:'', claves:[] };
}

function guardarLeidas(l){
  const limpio = { hasta: l.hasta || '', claves: [...new Set(l.claves || [])].slice(-300) };
  try { localStorage.setItem(CLAVE_NOVEDADES, JSON.stringify(limpio)); } catch(e){}
  return limpio;
}

function avisoLeido(a, l){
  const hasta = l.hasta ? (Date.parse(l.hasta) || 0) : 0;
  return (hasta > 0 && a.momento <= hasta) || l.claves.indexOf(a.clave) !== -1;
}

/* ---------- Dónde va cada publicación ---------- */
function avisoDeBandeja(p, hoy, ahora){
  const cat   = categoriaDePublicacion(p);
  const desde = p.fecha_desde ? String(p.fecha_desde).slice(0,10) : '';
  const hasta = p.fecha_hasta ? String(p.fecha_hasta).slice(0,10) : desde;
  if (desde && hasta < hoy) return null;                    /* ya pasó */

  const DIA    = 86400000;
  const tPub   = Date.parse(p.publicado_at || p.creado_at || '') || 0;
  const tCam   = Date.parse(p.cambiado_at || '') || 0;
  const nuevo  = tPub > 0 && ahora - tPub < NOVEDADES_DIAS * DIA;
  const cambio = tCam > 0 && ahora - tCam < CAMBIOS_DIAS * DIA;

  const ultimoDia = !!desde && hasta === hoy && hasta !== desde;
  const esHoy = !!desde && (desde === hoy || ultimoDia ||
    (cat === 'paro' && desde <= hoy && hoy <= hasta));
  const enSemana = !!desde && desde > hoy && desde <= isoVecino(hoy, SEMANA_DIAS);

  const seccion = esHoy ? 'hoy' : enSemana ? 'semana'
                : cambio ? 'cambios' : nuevo ? 'nuevo' : '';
  if (!seccion) return null;

  /* Su aviso de ahora: el más reciente de los que tiene. El de «nueva»
     de un grupo de todas las semanas es de la serie, no del encuentro
     (11/11/2026): leído una vez, no vuelve cada semana con el que sigue. */
  let actual = { clave: p.serie_id ? 'serie:' + p.serie_id + ':nueva' : 'pub:' + p.id + ':nueva',
                 momento: tPub };
  if (cambio && tCam > actual.momento)
    actual = { clave: 'pub:' + p.id + ':cambio:' + tCam, momento: tCam };
  if (esHoy){
    const inicioDeHoy = new Date(hoy + 'T00:00:00').getTime();
    if (inicioDeHoy > actual.momento)
      actual = { clave: 'pub:' + p.id + ':hoy:' + hoy, momento: inicioDeHoy };
  }

  return { p, cat, seccion, ultimoDia, cambio, clave: actual.clave, momento: actual.momento };
}

/* ¿Es para la carrera de este teléfono? (17/11/2026) `carreras` vacío
   es para todas. Quien todavía no eligió carrera lo ve igual: mejor que
   le sobre un aviso a que a alguien de Fono se le pierda el suyo. */
function esParaMiCarrera(p){
  if (!Array.isArray(p.carreras) || !p.carreras.length) return true;
  const c = carreraElegidaApp();
  return !c || p.carreras.indexOf(c.id) >= 0;
}

/* LAS SERIES (11/11/2026). Un grupo de todas las semanas son varias
   filas, y sin esto la bandeja lo nombraba una vez por encuentro: el de
   esta semana en «Esta semana» y los otros en «Nuevo». Queda el
   encuentro de hoy o de esta semana, si hay; la serie en «Nuevo», si no
   hay; y un cambio, si es de otro encuentro («se suspendió el del 27»)
   o si no hay ninguno esta semana. El cambio de toda la serie de una
   vez ya lo dice el de esta semana con «Cambió»: no se repite. */
function juntarSeriesDeBandeja(avisos){
  const quedan = [], series = new Map();
  avisos.forEach(a => {
    const sid = a.p.serie_id;
    if (!sid){ quedan.push(a); return; }
    if (!series.has(sid)) series.set(sid, []);
    series.get(sid).push(a);
  });
  const fecha = a => String(a.p.fecha_desde || '');
  const tCam  = a => Date.parse(a.p.cambiado_at || '') || 0;
  const mismoCambio = (x, y) => x.cambio && y.cambio && Math.abs(tCam(x) - tCam(y)) < 60000;
  series.forEach(lista => {
    lista.sort((x, y) => fecha(x).localeCompare(fecha(y)));
    const dias = new Set(lista.map(a => {
      const [y, m, d] = fecha(a).slice(0, 10).split('-').map(Number);
      return new Date(y, m - 1, d).getDay();
    }));
    const serie = { dia: dias.size === 1 ? DIAS_BANDEJA[[...dias][0]] : null };
    const estaSemana = lista.find(a => a.seccion === 'hoy' || a.seccion === 'semana');
    const cambio = lista.find(a => a.seccion === 'cambios');
    const nuevo  = lista.find(a => a.seccion === 'nuevo');
    if (estaSemana) quedan.push(estaSemana);
    if (cambio && !(estaSemana && mismoCambio(estaSemana, cambio))){
      /* Si cambiaron varios a la vez, el renglón habla de la serie. */
      if (lista.filter(a => mismoCambio(a, cambio)).length > 1) cambio.serie = serie;
      quedan.push(cambio);
    }
    if (nuevo && !estaSemana){ nuevo.serie = serie; quedan.push(nuevo); }
  });
  return quedan;
}

function armarBandeja(lista){
  const hoy = hoyISO(), ahora = Date.now();
  const b = { hoy:[], semana:[], cambios:[], nuevo:[] };
  juntarSeriesDeBandeja((lista || []).filter(esParaMiCarrera)
    .map(p => avisoDeBandeja(p, hoy, ahora)).filter(Boolean))
    .forEach(a => b[a.seccion].push(a));
  const hora  = a => String(a.p.hora || '99');
  const fecha = a => String(a.p.fecha_desde || '');
  /* Hoy: el paro primero, después por hora. */
  b.hoy.sort((x, y) => (y.cat === 'paro') - (x.cat === 'paro') ||
                       hora(x).localeCompare(hora(y)));
  b.semana.sort((x, y) => fecha(x).localeCompare(fecha(y)) || hora(x).localeCompare(hora(y)));
  b.cambios.sort((x, y) => y.momento - x.momento);
  b.nuevo.sort((x, y) => y.momento - x.momento);
  b.todos = [...b.hoy, ...b.semana, ...b.cambios, ...b.nuevo];
  return b;
}

/* ---------- Cómo se ve ---------- */

/* El cuándo de cada renglón, dicho según la parte: en «Hoy» no hace
   falta decir la fecha; en «Esta semana», el día de la semana se
   entiende mejor que el número. */
function cuandoEnBandeja(a, hoy){
  const d = String(a.p.fecha_desde || '').slice(0,10);
  if (!d) return '';
  if (a.seccion === 'hoy') return a.ultimoDia ? 'Último día' : '';
  if (d === isoVecino(hoy, 1)) return 'Mañana';
  if (a.seccion === 'semana'){
    const [y, m, dd] = d.split('-').map(Number);
    const dia = DIAS_BANDEJA[new Date(y, m - 1, dd).getDay()];
    return dia[0].toUpperCase() + dia.slice(1) + ' ' + dd;
  }
  /* Un renglón que habla de toda la serie (ver `juntarSeriesDeBandeja`). */
  if (a.serie){
    const dia = a.serie.dia;
    return (dia ? 'Todos los ' + (/s$/.test(dia) ? dia : dia + 's') : 'Cada semana') +
           ', desde el ' + fechaLinda(d);
  }
  return rangoLindo(a.p.fecha_desde, a.p.fecha_hasta);
}

function itemDeBandeja(a, l, hoy){
  const p = a.p;
  /* «Cambió» se dice arriba del título, en rojo: es lo que alguien que
     ya lo tenía anotado necesita ver primero. Lo suspendido, además,
     va tachado. En «Nuevo» no se dice: ahí todo es de esta semana. */
  const estado  = p.suspendido ? 'Se suspendió' : (a.cambio && a.seccion !== 'nuevo') ? 'Cambió' : '';
  const detalle = [cuandoEnBandeja(a, hoy), p.hora, p.lugar].filter(Boolean).join(' · ')
                  || NOMBRE_CATEGORIA[a.cat] || '';
  const urgente = !p.suspendido && (a.cat === 'paro' || (a.cat === 'comunicado' && p.linea === 'info'));
  return `<a class="aviso-nuevo cat-${esc(a.cat)}${urgente ? ' urgente' : ''}${
      avisoLeido(a, l) ? ' leido' : ''}${p.suspendido ? ' suspendido' : ''}"
      href="${RAIZ}agenda/?id=${encodeURIComponent(p.id)}" data-novedad="${esc(a.clave)}">
      <i aria-hidden="true"></i>
      <span class="aviso-texto">
        ${estado ? `<em class="aviso-estado">${estado}</em>` : ''}
        <b>${esc(p.titulo)}</b>
        <span class="aviso-detalle">${esc(detalle)}</span>
      </span>
    </a>`;
}

/* ¿Este teléfono ya tiene los avisos al celular? Si no, la bandeja lo
   ofrece al final, en un renglón: es el mejor lugar para ofrecerlo,
   porque quien abre la campana es quien quiere enterarse. */
function tieneAvisosAlCelular(){
  try {
    return typeof Notification !== 'undefined' && Notification.permission === 'granted' &&
           !!gustosDeAvisos().endpoint;
  } catch(e){ return false; }
}

function htmlNovedades(lista){
  const l   = leidasNovedades();
  const hoy = hoyISO();
  const b   = armarBandeja(lista);
  const sinLeer = b.todos.filter(a => !avisoLeido(a, l)).length;

  const parte = (titulo, avisos, siVacia) => (avisos.length || siVacia) ? `
    <div class="novedades-seccion">${titulo}</div>
    ${avisos.length ? avisos.map(a => itemDeBandeja(a, l, hoy)).join('')
                    : `<p class="novedades-nada">${siVacia}</p>`}` : '';

  /* «Hoy» va siempre, aunque esté vacía: «hoy no hay nada» también es
     algo que alguien vino a saber (que no hay paro, por ejemplo). */
  const cuerpo = b.todos.length
    ? parte('Hoy', b.hoy, 'Nada cargado para hoy.') +
      parte('Esta semana', b.semana) +
      parte('Cambios', b.cambios) +
      parte('Nuevo', b.nuevo)
    : `<div class="vacio" role="status">
        <span class="vacio-icono" aria-hidden="true">${icono('agenda') || '🗓️'}</span>
        <strong class="vacio-titulo">No hay novedades</strong>
        <p>Nada para hoy ni para esta semana, y nada nuevo en las últimas dos
           semanas. Te avisamos acá cuando pase.</p>
      </div>`;

  return `
    <div class="novedades-fondo" data-cerrar-novedades></div>
    <aside class="novedades" id="panel-novedades" role="dialog" aria-modal="true"
           aria-labelledby="novedades-titulo" tabindex="-1">
      <div class="novedades-encabezado">
        <div>
          <div class="novedades-rotulo" id="novedades-titulo">Novedades</div>
          <div class="novedades-cuenta">${sinLeer ? `${sinLeer} sin leer` : 'Al día'}</div>
        </div>
        <button type="button" class="novedades-cerrar" data-cerrar-novedades aria-label="Cerrar">✕</button>
      </div>
      <div class="novedades-lista">
        ${cuerpo}
        ${tieneAvisosAlCelular() ? '' : `<a class="novedades-celular" href="${RAIZ}mi/#caja-avisos">
          Que te avise al celular aunque no abras la app: se prende en tu perfil →</a>`}
      </div>
      <div class="novedades-pie">
        ${sinLeer ? '<button type="button" class="boton borde ancho" id="marcar-leidas">Marcar todas como leídas</button>' : ''}
        <a class="novedades-ver-todo" href="${RAIZ}agenda/">Ver todo en Fechas →</a>
      </div>
    </aside>`;
}

function pintarCampana(lista){
  const boton = document.getElementById('abrir-novedades');
  if (!boton) return;
  const l = leidasNovedades();
  const n = armarBandeja(lista).todos.filter(a => !avisoLeido(a, l)).length;
  boton.querySelector('.campana-badge').textContent = n ? (n > 9 ? '9+' : String(n)) : '';
  boton.setAttribute('aria-label', n ? `Novedades, ${n} sin leer` : 'Novedades');
}

/* ---------- Lo que se trae ----------
   Lo de esta semana (y lo que empezó hace poco, por un paro de varios
   días), lo que sigue en curso, lo nuevo y lo que cambió. El `or` es
   de las dos librerías; si el cliente chico que quedó guardado es de
   antes del 30/9 y no lo tiene, su guardia tira un error, y se cae a lo
   de antes: lo último cargado. */
async function traerNovedades(){
  try {
    const c = JSON.parse(sessionStorage.getItem(CLAVE_BANDEJA) || 'null');
    if (c && Date.now() - c.t < 5 * 60 * 1000) return c.lista;
  } catch(e){}
  if (!db) return [];

  const hoy = hoyISO();
  const columnas = 'id,titulo,tipo,linea,categoria,materia,suspendido,fecha_desde,' +
                   'fecha_hasta,hora,lugar,creado_at,publicado_at,cambiado_at,carreras,serie_id';
  let r;
  try {
    r = await db.from('publicaciones').select(columnas).eq('publicado', true)
      .or(`fecha_desde.gte.${isoVecino(hoy, -7)},fecha_hasta.gte.${hoy},` +
          `publicado_at.gte.${isoVecino(hoy, -NOVEDADES_DIAS)},` +
          `cambiado_at.gte.${isoVecino(hoy, -CAMBIOS_DIAS)}`)
      .order('fecha_desde', { ascending:true }).limit(150);
  } catch(e){
    r = await db.from('publicaciones').select(columnas).eq('publicado', true)
      .order('creado_at', { ascending:false }).limit(40);
  }
  if (r.error || !r.data) return [];
  try { sessionStorage.setItem(CLAVE_BANDEJA, JSON.stringify({ t: Date.now(), lista: r.data })); } catch(e){}
  return r.data;
}

/* ---------- Lo leído, en la cuenta ----------
   Solo en las pantallas que cargan la librería grande (Perfil, Mi año,
   Info útil, el mapa, cargar, el panel): el cliente chico no tiene
   sesión, a propósito (ver lib/datos.js), y su guardia tira un error si
   se le pide `auth`. Por eso se pregunta con `in` y no con un punto.
   Quien tiene cuenta pasa seguido por Perfil o Mi año, y ahí se junta
   lo de todos sus teléfonos. */
async function cuentaParaLaCampana(){
  if (!db || !('auth' in db)) return null;
  try {
    const { data } = await db.auth.getSession();
    return (data && data.session && data.session.user) || null;
  } catch(e){ return null; }
}

/* Lo leído en uno de los dos lados vale para los dos. */
function juntarLeidas(a, b){
  const ta = a && a.hasta ? (Date.parse(a.hasta) || 0) : 0;
  const tb = b && b.hasta ? (Date.parse(b.hasta) || 0) : 0;
  const t  = Math.max(ta, tb);
  return {
    hasta:  t ? new Date(t).toISOString() : '',
    claves: [...new Set([...((b && b.claves) || []), ...((a && a.claves) || [])])].slice(-300)
  };
}

function mismasLeidas(a, b){
  const t = x => (x && x.hasta ? (Date.parse(x.hasta) || 0) : 0);
  const s = x => [...new Set((x && x.claves) || [])].sort().join('\n');
  return t(a) === t(b) && s(a) === s(b);
}

/* Trae lo de la cuenta, lo junta con lo del teléfono y sube lo que la
   cuenta no sabía. Devuelve true si cambió lo del teléfono, para que la
   campana se repinte. Sin la tabla (falta correr el SQL) o sin red,
   sigue todo como sin cuenta. */
async function sincronizarLeidas(){
  const usuario = await cuentaParaLaCampana();
  if (!usuario) return false;
  try {
    const { data, error } = await db.from('campana_leidas')
      .select('hasta,claves').eq('usuario_id', usuario.id).maybeSingle();
    if (error) return false;
    const local  = leidasNovedades();
    const remoto = { hasta: (data && data.hasta) || '', claves: (data && data.claves) || [] };
    const junto  = guardarLeidas(juntarLeidas(local, remoto));
    if (!mismasLeidas(junto, remoto)){
      await db.from('campana_leidas').upsert({
        usuario_id: usuario.id, hasta: junto.hasta || null, claves: junto.claves,
        actualizado_at: new Date().toISOString()
      });
    }
    return !mismasLeidas(junto, local);
  } catch(e){ return false; }
}

(function montarNovedades(){
  let lista = [];

  function abrir(){
    const boton = document.getElementById('abrir-novedades');
    if (!boton || document.getElementById('panel-novedades')) return;
    const caja = document.createElement('div');
    caja.innerHTML = htmlNovedades(lista);
    document.body.append(...caja.children);
    boton.setAttribute('aria-expanded', 'true');
    document.getElementById('panel-novedades').focus();
  }

  function cerrar(){
    const panel = document.getElementById('panel-novedades');
    const fondo = document.querySelector('.novedades-fondo');
    const boton = document.getElementById('abrir-novedades');
    if (!panel) return;
    const quitar = () => { panel.remove(); if (fondo) fondo.remove(); };
    panel.classList.add('cerrando');
    if (fondo) fondo.classList.add('cerrando');
    panel.addEventListener('transitionend', quitar, { once:true });
    setTimeout(quitar, 450);           /* por si la transición no corre */
    if (boton){ boton.setAttribute('aria-expanded', 'false'); boton.focus(); }
  }

  function repintarPanel(){
    const panel = document.getElementById('panel-novedades');
    if (!panel) return;
    const caja = document.createElement('div');
    caja.innerHTML = htmlNovedades(lista);
    panel.innerHTML = caja.querySelector('#panel-novedades').innerHTML;
    panel.focus();
  }

  document.addEventListener('click', ev => {
    if (ev.target.closest('#abrir-novedades')){ abrir(); return; }
    if (ev.target.closest('[data-cerrar-novedades]')){ cerrar(); return; }

    /* Abrir un aviso lo marca leído en el teléfono, y el enlace sigue su
       camino. A la cuenta llega la próxima vez que la persona pase por
       una pantalla con sesión: subirlo acá se cortaría con la navegación. */
    const aviso = ev.target.closest('#panel-novedades [data-novedad]');
    if (aviso){
      const l = leidasNovedades();
      l.claves.push(aviso.dataset.novedad);
      guardarLeidas(l);
      pintarCampana(lista);
      return;
    }

    if (ev.target.closest('#marcar-leidas')){
      /* Hasta el aviso más reciente de la bandeja, y no hasta la hora
         del teléfono: con el reloj adelantado, lo que se publique
         después quedaría leído sin que nadie lo vea. */
      const hasta = armarBandeja(lista).todos.reduce((m, a) => Math.max(m, a.momento), 0);
      const antes = leidasNovedades();
      guardarLeidas({
        hasta: hasta ? new Date(Math.max(hasta, Date.parse(antes.hasta) || 0)).toISOString() : antes.hasta,
        claves: []
      });
      pintarCampana(lista);
      repintarPanel();
      sincronizarLeidas();
    }
  });

  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && document.getElementById('panel-novedades')) cerrar();
  });

  /* Después de que la pantalla cargó lo suyo */
  function arrancar(){
    if (!document.getElementById('abrir-novedades')) return;
    traerNovedades().then(l => {
      lista = l;
      pintarCampana(lista);
      sincronizarLeidas().then(cambio => { if (cambio){ pintarCampana(lista); repintarPanel(); } });
    });
  }
  if (document.readyState === 'complete') setTimeout(arrancar, 0);
  else window.addEventListener('load', () => setTimeout(arrancar, 300), { once:true });
})();

/* ============================================================
   LOS TÍTULOS DE SECCIÓN SON TÍTULOS DE VERDAD

   «A DÓNDE IR», «LO QUE SE VIENE» y compañía se dibujan con un <div>.
   Para el ojo alcanza; para un lector de pantalla no existen, y la
   pantalla queda como una lista plana de sesenta elementos sin
   ninguna estructura.

   Se marcan acá, en un solo lugar, en vez de tocar los treinta lugares
   donde se generan. El observador los agarra también cuando aparecen
   después, que es lo que pasa en casi todas las pantallas: el
   contenido llega de Supabase y se dibuja recién ahí.
   ============================================================ */
/* ============================================================
   LOS COLORES DE LA PANTALLA

   Tres opciones: automático (sigue al teléfono, y es lo que viene
   puesto), claro y oscuro.

   Quien decide es el atributo data-tema del <html>, que ya dejó puesto
   el script del <head> antes de dibujar nada. Acá solo se cambia
   cuando la persona toca una opción.

   Por qué tres y no un interruptor de dos: con dos, apenas tocás una
   vez perdés para siempre la opción de seguir al teléfono. Con tres se
   puede volver.
   ============================================================ */
const TEMAS = ['auto', 'claro', 'oscuro'];

function temaGuardado(){
  let g = 'auto';
  try { g = localStorage.getItem('bolivar-tema') || 'auto'; } catch(e){}
  return TEMAS.indexOf(g) === -1 ? 'auto' : g;
}

function aplicarTema(cual){
  const oscuro = cual === 'oscuro' || (cual === 'auto' &&
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.tema = oscuro ? 'oscuro' : 'claro';

  /* La barra de arriba del navegador en el celular también acompaña */
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', oscuro ? '#17160F' : '#F9E830');
}

function pintarTema(){
  const guardado = temaGuardado();
  aplicarTema(guardado);

  document.querySelectorAll('[data-tema-op]').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.temaOp === guardado ? 'true' : 'false');
    b.onclick = () => {
      try { localStorage.setItem('bolivar-tema', b.dataset.temaOp); } catch(e){}
      pintarTema();
    };
  });
}

/* Si está en automático y la persona cambia el modo del teléfono con la
   app abierta, la app acompaña sin que haya que recargar. */
if (window.matchMedia){
  const consulta = window.matchMedia('(prefers-color-scheme: dark)');
  const alCambiar = () => { if (temaGuardado() === 'auto') aplicarTema('auto'); };
  if (consulta.addEventListener) consulta.addEventListener('change', alCambiar);
  else if (consulta.addListener) consulta.addListener(alCambiar);
}

/* La lupa del buscador estaba escrita como emoji en las tres pantallas
   que tienen buscador. Un emoji lo dibuja cada teléfono a su manera y
   quedaba de otro color y otro peso que el resto de los íconos. */
function ponerLupa(donde){
  const dibujo = icono('buscador');
  if (!dibujo) return;                       /* sin ícono, se queda el emoji */
  (donde || document).querySelectorAll('.lupa:not(.ya-cambiada)').forEach(l => {
    l.innerHTML = dibujo;
    l.classList.add('ya-cambiada');
  });
}

function marcarTitulos(donde){
  (donde || document).querySelectorAll('.titulo-seccion:not([role])')
    .forEach(t => { t.setAttribute('role', 'heading'); t.setAttribute('aria-level', '2'); });
}

/* Casi todo el contenido llega de Supabase y se dibuja después de que
   la pantalla ya existe. Por eso no alcanza con arreglar una vez al
   arrancar: hay que mirar también lo que aparece más tarde. */
function vigilarTitulos(){
  const repasar = () => { marcarTitulos(); ponerLupa(); };
  repasar();
  if (!window.MutationObserver) return;

  /* EL REPASO VA EN LOS RATOS LIBRES, NO EN EL ACTO.

     Este observador mira TODO el body y, cada vez que algo cambia,
     recorre el documento entero dos veces buscando títulos y lupas.
     Además escribe innerHTML, o sea que se vuelve a disparar a sí
     mismo. Sin freno, eso pasaba en cada pintada de lista, en cada
     mensaje del chat y en cada cuadro de las pantallas que se arman de
     a pedazos: justo mientras algo se está animando, que es cuando el
     hilo principal no tiene nada de sobra.

     Con requestIdleCallback el repaso espera a que el navegador haya
     terminado de dibujar. Nada de esto es urgente —son atributos de
     accesibilidad y un ícono— y esperar dos cuadros no se nota. Lo que
     sí se nota es el tirón cuando se hace en el medio.

     El agrupador es lo otro que importa: veinte mutaciones seguidas
     —que es lo que produce un innerHTML— ahora son UN repaso, no
     veinte. En navegadores sin requestIdleCallback, un setTimeout de
     cero cumple la misma función de agrupar. */
  let pedido = null;
  const enCuantoSePueda = window.requestIdleCallback
    ? (fn) => window.requestIdleCallback(fn, { timeout: 500 })
    : (fn) => setTimeout(fn, 0);

  const agendarRepaso = () => {
    if (pedido !== null) return;
    pedido = enCuantoSePueda(() => { pedido = null; repasar(); });
  };

  new MutationObserver(agendarRepaso)
    .observe(document.body, { childList: true, subtree: true });
}

/* ------------------------------------------------------------
   LAS SECCIONES, debajo de la cabecera, y el menu lateral

   Antes esto era una barra fija abajo de la pantalla. Ahora la
   navegacion vive arriba: se ve donde estas parado sin tapar
   contenido, y se recuperan los 64px que comia la barra.
   ------------------------------------------------------------ */
function htmlEnlacesNav(lista, actual){
  return lista.map(s => `<a href="${s.url}"${s.id===actual ? ' aria-current="page"' : ''}>
      <span class="icono">${icono(s.ico || s.id) || s.icono}</span>${esc(s.texto)}</a>`).join('');
}

function pintarNav(actual){
  const cabecera = document.querySelector('.cabecera');
  if (!cabecera) return;

  /* La sección actual, marcada también en el índice del pie. Se hace
     desde acá y no adentro de htmlPie() porque las doce pantallas la
     llaman sin argumentos, y pintarNav —que sí sabe dónde estamos— se
     ejecuta siempre justo después. */
  const enPie = document.querySelector('.cierre-indice [data-seccion="' + actual + '"]');
  if (enPie) enPie.setAttribute('aria-current', 'page');

  /* Va al final del cuerpo, no debajo de la cabecera: es una barra fija
     abajo. Se conserva la clase `secciones` a propósito, para que sigan
     valiendo el foco, el toque y el tamaño de los íconos que ya estaban
     escritos; lo que cambia de lugar lo agrega `abajo`. */
  document.body.insertAdjacentHTML('beforeend',
    `<nav class="secciones abajo" aria-label="Secciones"><div class="envoltura secciones-fila">` +
    htmlEnlacesNav(seccionesDeAbajo(), actual) + `</div></nav>`);

  /* El menu lateral repite las secciones y suma lo que no entra arriba */
  document.body.insertAdjacentHTML('beforeend', `
    <div class="menu-fondo" id="menu-fondo" hidden></div>
    <nav class="menu-lateral" id="menu-lateral" aria-label="Menú" hidden>
      <div class="menu-encabezado">
        <span class="marca">LA BOLÍVAR <em>CON VOS</em></span>
        <button class="boton-icono" id="cerrar-menu" aria-label="Cerrar el menú">✕</button>
      </div>
      <div class="menu-lista">${htmlEnlacesNav(seccionesDelMenu(), actual)}</div>
      ${modoIngresoVigente() ? `
      <div class="menu-ingreso">
        <button type="button" class="interruptor-ingreso" id="menu-ingreso" role="switch"
                aria-checked="${modoIngreso() ? 'true' : 'false'}" aria-describedby="menu-ingreso-bajada">
          <span class="interruptor-ingreso-texto">Modo ingreso 2027</span>
          <span class="perilla" aria-hidden="true"></span>
        </button>
        <p class="menu-ingreso-bajada" id="menu-ingreso-bajada">Si empezás la facu: el menú y el inicio con lo justo para arrancar.</p>
        <p class="solo-lectores" id="menu-ingreso-aviso" role="status"></p>
      </div>` : ''}
      <div class="menu-carrera">
        <span class="menu-tema-rotulo" id="menu-carrera-rotulo">Elegí tu carrera</span>
        <div class="carrera-opciones" role="group" aria-labelledby="menu-carrera-rotulo">
          ${CARRERAS_APP.map(c => `<button type="button" data-carrera-op="${esc(c.id)}"
              title="${esc(c.largo)}">${esc(c.menu)}</button>`).join('')}
        </div>
      </div>
      <div class="menu-tema">
        <span class="menu-tema-rotulo">Colores de la pantalla</span>
        <div class="tema-opciones" role="group" aria-label="Colores de la pantalla">
          <button type="button" data-tema-op="auto">Automático</button>
          <button type="button" data-tema-op="claro">Claro</button>
          <button type="button" data-tema-op="oscuro">Oscuro</button>
        </div>
      </div>
      <div class="menu-pie">
        Agrupación Simón Bolívar<br>Conducción del CEFTS · FTS UNLP
      </div>
    </nav>`);

  pintarTema();

  pintarAvisanos();
  /* No se espera: si la base tarda, la pantalla ya está entera y la
     alerta aparece cuando llega. Lo que no puede pasar es que una
     consulta demore el dibujo de la navegación. */
  pintarAlertaMesa();
  vigilarTitulos();
  ponerLupa();

  /* Con siete secciones la fila no entra en un celular y se desliza. Traemos
     al centro la sección donde estás parada, si no en «¿Quiénes somos?» la
     marca de "estás acá" queda fuera de la pantalla y no se ve dónde estás.
     Movemos la fila, nunca la página: por eso scrollLeft y no scrollIntoView. */
  const fila = document.querySelector('.secciones-fila');
  const activo = fila && fila.querySelector('a[aria-current="page"]');
  if (activo){
    fila.scrollLeft = activo.offsetLeft - (fila.clientWidth - activo.offsetWidth) / 2;
  }

  /* Los degradados de los bordes avisan que la fila sigue. Se prenden
     solo del lado donde de verdad queda algo escondido: si estás en
     Inicio no hay nada a la izquierda y un degradado ahí sería mentira.
     Como además centramos la sección activa, casi siempre hay algo de
     los dos lados. */
  if (fila){
    const marco = fila.parentElement;
    const marcarBordes = () => {
      marco.classList.add('medida');
      const sobra = fila.scrollWidth - fila.clientWidth;
      marco.classList.toggle('hay-izq', fila.scrollLeft > 2);
      marco.classList.toggle('hay-der', fila.scrollLeft < sobra - 2);
    };
    fila.addEventListener('scroll', marcarBordes, { passive:true });
    window.addEventListener('resize', marcarBordes);
    marcarBordes();
  }

  const fondo = document.getElementById('menu-fondo');
  const panel = document.getElementById('menu-lateral');
  const boton = document.getElementById('abrir-menu');

  /* El cajón se abre deslizándose desde el borde izquierdo y se cierra
     por donde vino. La entrada la resuelve el CSS solo con
     @starting-style: basta con sacarle el hidden.

     La salida no puede: si escondiéramos el panel en el acto, no habría
     nada que animar. Así que se le pone .cerrando, se espera a que el
     movimiento TERMINE —el evento, no un número de milisegundos
     copiado del CSS— y recién ahí se esconde. El respaldo por tiempo
     está por si la transición nunca se dispara: pestaña en segundo
     plano, animaciones apagadas por el sistema. Sin ese respaldo, una
     transición que no arranca deja el cajón trabado en pantalla. */
  let cerrando = null;
  function abrir(si){
    clearTimeout(cerrando);
    if (si){
      fondo.classList.remove('cerrando');
      panel.classList.remove('cerrando');
      fondo.hidden = false; panel.hidden = false;
      if (boton) boton.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      panel.querySelector('a').focus();
      return;
    }

    if (boton) boton.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (panel.hidden) return;

    const guardar = () => {
      clearTimeout(cerrando);
      fondo.hidden = true; panel.hidden = true;
      fondo.classList.remove('cerrando');
      panel.classList.remove('cerrando');
      /* El foco vuelve al botón que lo abrió: quien navega con teclado
         no puede quedar parado sobre algo que ya no está en pantalla. */
      if (boton) boton.focus();
    };
    panel.addEventListener('transitionend', guardar, { once:true });
    cerrando = setTimeout(guardar, 500);
    fondo.classList.add('cerrando');
    panel.classList.add('cerrando');
  }
  if (boton) boton.addEventListener('click', () => abrir(true));
  document.getElementById('cerrar-menu').addEventListener('click', () => abrir(false));
  fondo.addEventListener('click', () => abrir(false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) abrir(false);
  });

  /* La carrera se marca cada vez que se abre el menú, no solo al
     dibujarlo: «Mi año» y el inicio también la cambian, y el menú
     tiene que decir la que hay ahora. Al elegir, el menú se cierra
     para que se vea la pantalla cambiando. */
  const pintarCarreraMenu = () => {
    const actual = carreraActual().id;
    panel.querySelectorAll('[data-carrera-op]').forEach(b =>
      b.setAttribute('aria-pressed', b.dataset.carreraOp === actual ? 'true' : 'false'));
  };
  pintarCarreraMenu();
  if (boton) boton.addEventListener('click', pintarCarreraMenu);
  panel.querySelector('.carrera-opciones').addEventListener('click', e => {
    const b = e.target.closest('[data-carrera-op]');
    if (!b) return;
    anotarCarreraApp(b.dataset.carreraOp);
    pintarCarreraMenu();
    abrir(false);
  });

  /* EL INTERRUPTOR DEL MODO INGRESO. A diferencia de la carrera, el
     menú NO se cierra al tocarlo: lo que cambia es el menú mismo, y
     tiene que verse cambiar. Quien navega escuchando no lo ve, así que
     se le dice en voz alta qué pasó. */
  const interruptor = document.getElementById('menu-ingreso');
  if (interruptor) interruptor.addEventListener('click', () => {
    ponerModoIngreso(!modoIngreso());
    const aviso = document.getElementById('menu-ingreso-aviso');
    if (aviso) aviso.textContent = modoIngreso()
      ? 'Modo ingreso prendido: el menú muestra lo que necesitás para empezar.'
      : 'Modo ingreso apagado: ves la app completa.';
  });

  /* Se prenda donde se prenda —el ☰ o el inicio—, la barra de abajo y
     el menú se rehacen en el lugar, sin recargar. */
  document.addEventListener('bolivar:ingreso', () => {
    const filaAbajo = document.querySelector('.secciones.abajo .secciones-fila');
    if (filaAbajo) filaAbajo.innerHTML = htmlEnlacesNav(seccionesDeAbajo(), actual);
    const lista = panel.querySelector('.menu-lista');
    if (lista) lista.innerHTML = htmlEnlacesNav(seccionesDelMenu(), actual);
    if (interruptor) interruptor.setAttribute('aria-checked', modoIngreso() ? 'true' : 'false');
  });
}

/* ------------------------------------------------------------
   EL BOTON "AVISANOS"

   Fijo abajo a la derecha, en todas las pantallas. Es la puerta
   para contar un problema con una materia o con un docente: el tipo
   de cosa que un centro de estudiantes puede resolver y la facultad
   no se entera.

   A DONDE LLEVA: cambiá esta linea por el link que quieran usar.
   Puede ser un formulario, el Instagram o un correo. Mientras tanto
   va a "Quiénes somos", donde están los contactos.
   ------------------------------------------------------------ */
const AVISANOS_URL = RAIZ + 'quienes/';

/* ------------------------------------------------------------
   LA ALERTA DE LA MESA

   La ventana para anotarse a una mesa dura EXACTAMENTE cuatro días,
   nueve veces al año, y la mesa es cuatro a seis días después.
   Perdérsela es perder la mesa y esperar un mes. Es lo más útil que
   hace esta app y sale de un dato que ya estaba cargado.

   Vivía como una tarjeta amarilla arriba de la portada. El problema
   era el alcance: quien entraba directo a Info útil o a Estudiemos
   —que es la mitad de las visitas, porque los links de Instagram
   apuntan ahí— no la veía nunca. Ahora flota arriba del botón de
   Avisanos y aparece en todas las pantallas.

   POR QUÉ PREGUNTA EN VEZ DE AVISAR. Decía «Faltan 2 días para
   anotarte», que le habla a quien ya sabe que se tiene que anotar.
   «¿Vas a rendir un final?» le habla a quien todavía no decidió, que
   es a quien de verdad se le pasa la fecha. Por eso lleva al
   organizador de finales y no al SIU: si te preguntan si vas a rendir,
   esperás ayuda para rendir, no un formulario. El SIU queda a un toque
   de ahí.

   SE PUEDE CERRAR, y se acuerda. Un cartel fijo en todas las pantallas
   que no se puede sacar deja de leerse a la segunda pantalla. Se
   guarda cuál se cerró, así la próxima mesa vuelve a avisar.
   ------------------------------------------------------------ */

function alarmaDeMesa(publicaciones, hoy){
  const enDias = (desde, hasta) =>
    Math.round((new Date(hasta) - new Date(desde)) / 86400000);

  /* Igual que antes: manda la columna `alarma` del panel, y el título
     solo se mira cuando nadie decidió nada todavía. */
  const mesDelTitulo = t => (/ de ([a-záéíóúñ]+)\s*$/i.exec(t || '') || [])[1];
  const rolDe = p =>
      p.alarma                                          ? (p.alarma === 'ninguna' ? null : p.alarma)
    : /^inscripci[óo]n a la mesa/i.test(p.titulo || '') ? 'inscripcion'
    : /^mesa de examen/i.test(p.titulo || '')           ? 'mesa'
    : null;

  const inscripciones = (publicaciones || [])
    .filter(p => rolDe(p) === 'inscripcion' && p.fecha_desde)
    .map(p => ({
      id: p.id,
      periodo: (p.periodo || mesDelTitulo(p.titulo) || '').toLowerCase(),
      abre:   p.fecha_desde.slice(0,10),
      cierra: (p.fecha_hasta || p.fecha_desde).slice(0,10)
    }))
    .sort((a,b) => a.abre.localeCompare(b.abre));

  const abierta  = inscripciones.find(i => hoy >= i.abre && hoy <= i.cierra);
  const porAbrir = inscripciones.find(i => i.abre > hoy && enDias(hoy, i.abre) <= 5);
  const i = abierta || porAbrir;
  if (!i) return null;

  if (abierta){
    const quedan = enDias(hoy, i.cierra);
    return { id:i.id, urgente: quedan <= 1,
      detalle: quedan === 0 ? 'Hoy cierra la inscripción'
             : quedan === 1 ? 'Mañana cierra la inscripción'
             : 'Te quedan ' + quedan + ' días para anotarte' };
  }
  const faltan = enDias(hoy, i.abre);
  return { id:i.id, urgente:false,
    detalle: faltan === 1 ? 'La inscripción abre mañana'
                          : 'La inscripción abre en ' + faltan + ' días' };
}

/* Qué inscripción está ocupando la alerta flotante ahora mismo, o null.

   La usa la portada para no decir lo mismo dos veces: si la alerta ya
   dice «¿Vas a rendir un final?», el renglón de lo próximo tiene que
   mostrar lo que viene DESPUÉS de eso, no repetirlo tres centímetros
   más abajo.

   Mira también si la cerraron: si la alerta no está, el renglón vuelve
   a hacerse cargo de avisar. */
function idDeLaAlertaVisible(publicaciones){
  const a = alarmaDeMesa(publicaciones, hoyISO());
  if (!a) return null;
  try {
    if (localStorage.getItem('bolivar-alerta-mesa') === String(a.id)) return null;
  } catch(e){}
  return a.id;
}

async function pintarAlertaMesa(){
  if (document.getElementById('alerta-mesa')) return;
  /* La inscripción a una mesa de final no es de quien todavía no
     cursó ninguna materia. */
  if (modoIngreso()) return;
  if (typeof db === 'undefined' || !db) return;

  let filas = null;
  try {
    const { data, error } = await db.from('publicaciones')
      .select('id,titulo,alarma,periodo,fecha_desde,fecha_hasta')
      .eq('publicado', true);
    if (error) return;
    filas = data;
  } catch(e){ return; }        /* sin red no hay alerta, y está bien */

  const a = alarmaDeMesa(filas, hoyISO());
  if (!a) return;

  /* Si ya la cerró para esta mesa, no vuelve. Se guarda el id de la
     publicación y no un «sí»: la mesa de noviembre es otra alerta. */
  try {
    if (localStorage.getItem('bolivar-alerta-mesa') === String(a.id)) return;
  } catch(e){}

  document.body.insertAdjacentHTML('beforeend', `
    <div class="alerta-mesa${a.urgente ? ' urgente' : ''}" id="alerta-mesa" role="status">
      <a class="alerta-mesa-ir" href="${RAIZ}carrera/#finales">
        <strong>¿Vas a rendir un final?</strong>
        <span>${esc(a.detalle)}</span>
      </a>
      <button type="button" class="alerta-mesa-cerrar" id="cerrar-alerta-mesa"
              aria-label="Cerrar el aviso de la mesa">✕</button>
    </div>`);

  document.getElementById('cerrar-alerta-mesa').addEventListener('click', () => {
    try { localStorage.setItem('bolivar-alerta-mesa', String(a.id)); } catch(e){}
    const caja = document.getElementById('alerta-mesa');
    if (caja) caja.remove();
  });
}

function pintarAvisanos(){
  if (document.querySelector('.avisanos')) return;

  document.body.insertAdjacentHTML('beforeend', `
    <a class="avisanos" id="avisanos" href="${AVISANOS_URL}"
       aria-haspopup="dialog"
       aria-label="Avisanos: preguntá lo que necesites">
      <svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a20,20,0,0,0,25.24,25.24l34.05-11.35A104,104,0,1,0,128,24Zm0,184a83.68,83.68,0,0,1-40.79-10.54,4,4,0,0,0-3.21-.25L49.15,208.85l11.64-34.85a4,4,0,0,0-.25-3.21A84,84,0,1,1,128,208Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,120Zm-12-64a12,12,0,0,0-12,12v28a12,12,0,0,0,24,0V68A12,12,0,0,0,128,56Z"/></svg>
      <span>Avisanos</span>
      <span class="avisanos-globo">¿Problemas con una materia o docente?</span>
    </a>`);

  const boton = document.getElementById('avisanos');

  /* El chat se baja recién cuando alguien lo toca. Son unos 12 KB que
     la mayoría no usa nunca, y en un celular con datos contados eso
     importa más que el parpadeo de la primera apertura.

     Sigue siendo un <a> con href de verdad: si el archivo no baja
     -sin señal, o el servidor caído- el enlace lleva a «Quiénes
     somos», donde están los contactos escritos. La función vieja
     sigue estando abajo de la nueva. */
  boton.addEventListener('click', function(ev){
    if (window.Avisanos){ ev.preventDefault(); window.Avisanos.abrir(); return; }

    ev.preventDefault();
    boton.classList.add('cargando');
    const s = document.createElement('script');
    s.src = RAIZ + 'lib/avisanos.js';
    s.onload = () => {
      boton.classList.remove('cargando');
      if (window.Avisanos) window.Avisanos.abrir();
      else location.href = AVISANOS_URL;
    };
    s.onerror = () => { boton.classList.remove('cargando'); location.href = AVISANOS_URL; };
    document.head.appendChild(s);
  });

  let yaSalio = false;
  try { yaSalio = !!sessionStorage.getItem('bolivar-avisanos-visto'); } catch(e){}

  /* En el celular no existe el "pasar por encima", así que hay que
     mostrar de alguna forma para qué sirve el botón.

     TRES INTENTOS Y POR QUÉ ESTE.

     El primero fue un globo que salía solo a los pocos segundos de
     abrir. Tapaba el calendario justo cuando la persona lo estaba
     mirando, que era a lo que había venido.

     El segundo fue hacer que el botón naciera con la palabra adentro y
     se encogiera a círculo a los cuatro segundos. Sacaba el problema de
     tapar, pero traía uno peor: el botón cambiaba de forma solo, en el
     medio de la lectura, y el cambio era un salto seco. No se podía
     suavizar sin animar el ancho, que obliga a recalcular la página en
     cada cuadro. Una interfaz que se transforma sola mientras leés es
     de las pocas cosas que se sienten mal aunque estén bien hechas.

     Este es el tercero: el globo vuelve, pero espera al primer gesto de
     SUBIR. Subir significa «terminé de leer esto, busco otra cosa», y
     es exactamente el momento en que un cartel que dice para qué sirve
     este botón no molesta a nadie: no hay nada que tapar porque la
     persona ya no está leyendo, está buscando. Sale una vez por sesión
     y se va sola a los cuatro segundos, o antes si se vuelve a bajar.

     El botón, mientras tanto, no cambia nunca de forma. */
  const sinHover = !window.matchMedia ||
    window.matchMedia('(hover: none)').matches;
  let globoFuera = null;

  function mostrarGlobo(){
    /* La preferencia se consulta ACÁ y no al cargar la pantalla: si
       alguien la activó hace un minuto, el globo ya no sale. */
    if (yaSalio || !sinHover || menosMovimiento()) return;
    if (globoFuera !== null) return;
    /* Si la alerta de la mesa está arriba del botón, el globo saldría
       encima. Y en esa pelea gana la mesa: el globo explica para qué
       sirve un botón, la mesa vence en cuatro días. */
    if (document.getElementById('alerta-mesa')) return;
    boton.classList.add('dice');
    try { sessionStorage.setItem('bolivar-avisanos-visto', '1'); } catch(e){}
    globoFuera = setTimeout(esconderGlobo, 4000);
  }
  function esconderGlobo(){
    if (globoFuera === null) return;
    clearTimeout(globoFuera);
    boton.classList.remove('dice');
  }

  /* El botón está fijo, así que SIEMPRE hay algo tapado abajo a la
     derecha: el calendario al abrir, un cuadro de «A dónde ir» al bajar,
     el pie al final. Se aparta mientras se baja —que es cuando la
     persona está leyendo— y vuelve apenas se sube, que es el gesto de
     «quiero volver a algo». Así nunca queda encima de lo que se está
     mirando, y tampoco hay que ir a buscarlo. */
  let ultimo = window.scrollY, pendiente = false;
  window.addEventListener('scroll', () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      /* Los saltitos de menos de 6 px no cuentan: si no, el botón
         parpadea con el rebote del dedo. */
      if (Math.abs(y - ultimo) > 6){
        const bajando = y > ultimo && y > 240;
        boton.classList.toggle('apartado', bajando);
        /* Subiendo y con la página ya recorrida: es el momento del
           globo. Bajando, se va, aunque no hayan pasado los 4 segundos:
           la persona volvió a leer. */
        if (bajando) esconderGlobo();
        else if (y > 240) mostrarGlobo();
        ultimo = y;
      }
      pendiente = false;
    });
  }, { passive: true });
}

/* La banda de cierre. Antes era un párrafo chico y centrado: la pantalla
   no terminaba, se cortaba. Ahora cada pantalla cierra con la misma
   tinta y la misma trama con las que abre, y lo primero que se lee al
   final es lo único que le pedimos a alguien: que avise si algo falta. */
function htmlPie(){
  return htmlTeSirvio() + `<footer class="banda tinta cierre">
      <div class="envoltura">
        <p class="ceja-lectura">La Bolívar con vos</p>
        <p class="cierre-pedido">Esta app la hacemos entre nosotras y nosotros.
          Si algo falta, está mal o no se entiende, <strong>decinos</strong>.</p>
        <a class="cierre-puerta" href="${RAIZ}quienes/">
          <span>Quiénes hacemos esto</span>
          <span class="cierre-flecha" aria-hidden="true">→</span>
        </a>

        <nav class="cierre-indice" aria-label="Todas las secciones">
          <div class="indice-grupo">
            <h2 class="indice-titulo">Secciones</h2>
            <ul class="indice-lista">${INDICE_PIE.map(s =>
              `<li><a href="${s.url}" data-seccion="${esc(s.id)}">${esc(s.texto)}</a></li>`
            ).join('')}</ul>
          </div>
          <div class="indice-grupo">
            <h2 class="indice-titulo">Sistemas de la UNLP</h2>
            <ul class="indice-lista">${SISTEMAS_UNLP.map(s =>
              `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.texto)}<span
                 class="indice-fuera" aria-hidden="true">↗</span><span
                 class="solo-lectores"> (se abre fuera de la app)</span></a></li>`
            ).join('')}</ul>
          </div>
        </nav>

        <p class="cierre-firma">Agrupación Simón Bolívar · Conducción del CEFTS<br>
          Facultad de Trabajo Social · UNLP</p>
      </div>
    </footer>`;
}

/* ------------------------------------------------------------
   QUÉ LE DECIMOS CUANDO ALGO FALLA

   Supabase y el navegador contestan en inglés y en jerga: «Failed to
   fetch», «JWT expired», «Error 503». Quien entra desde Instagram con
   datos móviles lee eso y cree que la app está rota, cuando casi
   siempre es la señal. Acá se traduce a qué pasó y qué hacer.

   Devuelve { texto, conocido }. Si no lo reconoce, conocido es false y
   quien lo muestra puede sumar el detalle técnico en chiquito: dentro
   de Instagram no hay consola, y la captura de pantalla que nos
   manden es lo único que tenemos para saber qué fue.
   ------------------------------------------------------------ */
function explicarError(error){
  const m = String((error && (error.message || error.error_description)) || error || '');
  const c = String((error && (error.code || error.status)) || '');

  /* El de conPaciencia ya viene en castellano y dice qué hacer. */
  if (/tardando demasiado/.test(m)) return { texto: m, conocido: true };

  if (c === 'sin-red' || navigator.onLine === false ||
      /failed to fetch|networkerror|load failed|network request failed/i.test(m))
    return { conocido: true,
      texto: 'No hay señal, o está muy débil. Probá de nuevo cuando vuelva.' };

  if (c === '401' || c === 'PGRST301' || /jwt|token.*expired/i.test(m))
    return { conocido: true,
      texto: 'Se cerró tu sesión. Volvé a entrar desde Mi perfil.' };

  if (/^5\d\d$/.test(c) || /^Error 5\d\d$/.test(m))
    return { conocido: true,
      texto: 'El servidor está tardando en contestar. Puede estar despertando. Probá en un minuto.' };

  return { conocido: false,
    texto: 'Algo falló de nuestro lado. Probá de nuevo en un rato.' };
}

/* Lo mismo, en una línea, para los avisos cortos de un botón. */
function errorEnCastellano(error){ return explicarError(error).texto; }

/* Mensaje de error visible, en castellano, sin jerga */
function mostrarError(contenedor, error, queEstabaHaciendo){
  console.error(queEstabaHaciendo, error);
  const { texto, conocido } = explicarError(error);
  const sinRed = /señal/.test(texto);
  const detalle = error && (error.message || error.error_description);
  contenedor.innerHTML =
    `<div class="aviso error"><strong>No pudimos ${esc(queEstabaHaciendo)}.</strong><br>
     ${esc(texto)}${sinRed ? ' Las pantallas que ya abriste antes siguen andando.' : ''}<br>
     <small>Si sigue pasando, <a href="https://www.instagram.com/SimonBolivarfts"
       target="_blank" rel="noopener">contanos por Instagram</a>.${
       !conocido && detalle ? `<br>Detalle: ${esc(detalle)}` : ''}</small></div>`;
}

/* ------------------------------------------------------------
   NO ESPERAR PARA SIEMPRE

   Una consulta puede no fallar y tampoco contestar: se queda colgada.
   Sin esto, la pantalla se queda en "Cargando..." sin fin y la
   persona no sabe si esperar o irse.

   Envolviendo la consulta con esto, a los 12 segundos se corta y
   salta el aviso de error de siempre.
   ------------------------------------------------------------ */
function conPaciencia(promesa, segundos){
  const espera = new Promise((_, rechazar) =>
    setTimeout(() => rechazar(new Error(
      'La conexión está tardando demasiado. Puede ser tu red, o que el ' +
      'servidor esté despertando: probá de nuevo en un minuto.')),
      (segundos || 12) * 1000));
  return Promise.race([promesa, espera]);
}

/* ------------------------------------------------------------
   LO GUARDADO ENTRE VISITAS

   La segunda entrada a una pantalla no tiene por qué ser una pantalla
   en blanco esperando a la red. Acá se guarda lo que trajo la visita
   anterior, para pintarlo MIENTRAS se busca lo de ahora. Mientras, no
   en lugar de: el pedido a la base sale igual, siempre.

   POR QUÉ ACÁ Y NO EN EL SERVICE WORKER

   `sw.js` se niega a guardar respuestas de Supabase, y hace bien: él
   entrega la respuesta y la página no puede saber si vino de la red o
   de una caja guardada, así que pintaría una fecha de la semana pasada
   como si fuera de hoy. Esa regla no se toca.

   La página sí puede. Es el único lugar que tiene las dos cosas juntas
   —el dato y la pantalla—, así que es el único que puede decir «esto
   que estás viendo es de antes, aguantá que busco lo de ahora». La
   diferencia entre viejo y mentiroso es que lo viejo lo avisa.

   LO QUE NO ENTRA ACÁ

   · Nada que dependa de una sesión: trámites guardados, preparaciones,
     perfil. En una computadora de la facultad, eso se lo lleva quien
     entra después.
   · Nada con fecha que llame a actuar: la alarma de inscripción, el
     renglón de «lo próximo», el calendario y la pantalla Fechas se
     pintan solo con lo que vino de la red. Una alarma que dice «te
     quedan tres días» es un llamado a hacer algo ahora; ponerle al
     lado un cartel de «guardado» es contradecirse.
   ------------------------------------------------------------ */

const GUARDADO_PREFIJO = 'bolivar-guardado-';

/* Pasada una semana ya no es «viejo mientras carga», es viejo y
   punto: se tira y la pantalla espera a la red como el primer día. */
const GUARDADO_VIDA = 7 * 24 * 60 * 60 * 1000;

function memoriaDe(pantalla){
  try {
    const crudo = localStorage.getItem(GUARDADO_PREFIJO + pantalla);
    if (!crudo) return null;
    const g = JSON.parse(crudo);
    if (!g || !g.cuando || !g.datos) return null;
    /* Una edad negativa es un reloj adelantado que despues se
       corrigio: eso no es memoria fresca, es memoria rota. */
    const edad = Date.now() - g.cuando;
    if (edad < 0 || edad > GUARDADO_VIDA){
      localStorage.removeItem(GUARDADO_PREFIJO + pantalla);
      return null;
    }
    return { datos: g.datos, cuando: g.cuando };
  } catch(e){ return null; }
}

function guardarEnMemoria(pantalla, datos){
  try {
    localStorage.setItem(GUARDADO_PREFIJO + pantalla,
      JSON.stringify({ cuando: Date.now(), datos: datos }));
  } catch(e){ /* modo incognito, o memoria llena: se sigue sin guardar */ }
}

/* Para cuando la red contesta que ya NO HAY NADA: la materia se
   despublicó, se vació la lista de materiales. Eso no es «no pude
   actualizar», es una respuesta, y es la respuesta más nueva que
   tenemos. Si no se olvidara, la pantalla seguiría mostrando algo
   que la facultad dio de baja, cada vez, para siempre. */
function olvidarMemoria(pantalla){
  try { localStorage.removeItem(GUARDADO_PREFIJO + pantalla); } catch(e){}
}

/* «hace un rato», «ayer», «hace 3 dias». En palabras y no en fecha
   exacta porque lo que importa no es CUANDO se guardo sino CUANTO
   hace: nadie sabe si el 28 de agosto fue hace mucho. */
function desdeCuando(cuando){
  const minutos = Math.round((Date.now() - cuando) / 60000);
  if (minutos < 60) return 'hace un rato';
  const horas = Math.round(minutos / 60);
  if (horas < 24) return 'hace ' + horas + (horas === 1 ? ' hora' : ' horas');
  const dias = Math.round(horas / 24);
  if (dias <= 1) return 'ayer';
  return 'hace ' + dias + ' días';
}

/* El renglon del aviso vive debajo de la cabecera, que es donde empieza
   el contenido de todas las pantallas.

   Antes se colgaba de `.secciones`, que estaba justo ahi. Desde que la
   fila de secciones se fue abajo, colgarse de ella dejaria el aviso al
   pie: un cartel que dice «esto es de antes» tiene que estar arriba de
   lo que describe, no despues de todo. */
function cajaDelAviso(){
  let caja = document.getElementById('aviso-guardado');
  if (caja) return caja;
  const donde = document.querySelector('.cabecera') ||
                document.querySelector('.secciones');
  if (!donde) return null;
  caja = document.createElement('div');
  caja.id = 'aviso-guardado';
  caja.setAttribute('role', 'status');
  donde.insertAdjacentElement('afterend', caja);
  return caja;
}

/* La caja nace vacia y se llena un instante despues a proposito: un
   role="status" que aparece con el texto ya adentro no siempre lo
   anuncian los lectores de pantalla, porque nunca lo vieron cambiar. */
function ponerAviso(clase, texto){
  const caja = cajaDelAviso();
  if (!caja) return;
  caja.className = clase;
  setTimeout(function(){ caja.textContent = texto; }, 0);
}

/* Mientras se busca lo de ahora: un renglon fino, sin alarma, porque
   no esta pasando nada malo y ademas dura lo que tarde la red. */
function avisarMostrandoGuardado(cuando){
  ponerAviso('aviso-guardado buscando',
    'Esto es lo que guardamos ' + desdeCuando(cuando) + '. Buscando lo de ahora…');
}

/* Cuando la red no contesto: ahi si el aviso se agranda y se queda,
   porque lo que hay en pantalla es lo unico que va a haber. */
function avisarNoSePudoActualizar(cuando){
  ponerAviso('aviso-guardado sin-red',
    'Sin conexión. Esto es lo que guardamos ' + desdeCuando(cuando) +
    ', así que puede haber cambiado.');
}

function sacarAvisoGuardado(){
  const caja = document.getElementById('aviso-guardado');
  if (caja) caja.remove();
}

/* ------------------------------------------------------------
   TENER LA APP A MANO

   Dos cosas separadas que trabajan juntas:

   · El service worker guarda el armazón, así la app abre sin señal y
     sin volver a gastar datos. Se registra en toda pantalla.

   · La invitación a ponerla en la pantalla de inicio. NO aparece en la
     primera visita: aparece cuando la persona ya cargó algo suyo, o
     sea cuando ya tiene algo que perder. Ahí el motivo es cierto y se
     puede decir sin vender nada.

   Sobre iOS: Safari no deja instalar desde un botón. No existe la API.
   Lo único que se puede hacer es explicar dónde está Compartir. Por eso
   la invitación tiene dos formas, y no es un descuido.
   ------------------------------------------------------------ */

/* ------------------------------------------------------------
   EL SERVICE WORKER, Y LA CARGA ROTA DE CADA PUBLICACIÓN

   Registrarlo es un renglón. Lo de abajo es por un error que apareció
   en el registro el 4/9: «memoriaDe is not defined», en la portada, en
   dos teléfonos distintos.

   No fue un olvido: la función, su uso y la versión del sw entraron
   todos en el mismo commit. Es una carrera, y pasa en CADA publicación:

     1. Alguien que ya tiene la app abre la portada.
     2. Las pantallas van por red primero, así que le llega el HTML NUEVO.
     3. Pero app.js y los estilos los sigue sirviendo el service worker
        VIEJO, de su caja, porque el nuevo recién se está instalando.
     4. HTML nuevo llamando a una función que el app.js viejo no tiene.

   La carga siguiente ya sale bien, así que se ve como «se rompió una
   vez y no lo pude repetir». Son dos personas por publicación, y el 21
   publicamos con cuatro mil personas mirando.

   El arreglo es recargar UNA vez, cuando el service worker nuevo toma
   el control. Dos frenos, porque una recarga automática mal puesta es
   un bucle infinito y eso es peor que el error que arregla:

   · Si no había service worker antes, es la primera visita de esta
     persona: no hay nada viejo mezclado y no se recarga nada.
   · Si ya pasaron unos segundos, la persona está leyendo. Moverle la
     pantalla de golpe es peor que un estilo desactualizado; se deja
     así y la próxima pantalla que abra ya sale entera.

   Esto solo no alcanzaba (11/11/2026, «respuestaIngreso is not
   defined», 64 veces en una semana): la recarga llega DESPUÉS de que la
   pantalla corrió y el error ya se anotó. El error lo ataja antes
   `lib/desfase.js`, que carga antes que este archivo y es el que
   explica el porqué entero. Esto queda como segunda red.
   ------------------------------------------------------------ */

if ('serviceWorker' in navigator){
  const habiaUnoAntes = !!navigator.serviceWorker.controller;
  const arranco = Date.now();
  let yaRecargue = false;

  window.addEventListener('load', function(){
    navigator.serviceWorker.register(RAIZ + 'sw.js', { scope: RAIZ })
      .catch(function(){ /* sin service worker la app anda igual, solo sin guardar */ });
  });

  navigator.serviceWorker.addEventListener('controllerchange', function(){
    if (!habiaUnoAntes) return;              /* primera visita: nada que arreglar */
    if (yaRecargue) return;                  /* el freno del bucle */
    if (Date.now() - arranco > 5000) return; /* ya está leyendo: no se le mueve */
    yaRecargue = true;
    location.reload();
  });
}

/* Chrome avisa una sola vez que se puede instalar, y hay que atajarlo
   antes de que se vaya. Se guarda para usarlo en el momento elegido. */
let __invitacionDelNavegador = null;
window.addEventListener('beforeinstallprompt', function(e){
  e.preventDefault();
  __invitacionDelNavegador = e;
});

/* La instalación de verdad. Es distinta de «tocó el botón»: entre una
   cosa y la otra está el cartel del sistema, que mucha gente cancela.
   El número que sirve es este. En iOS no existe el evento, así que ahí
   la instalación se ve por el otro lado: la visita que llega en modo
   instalado anota «volvió instalada». */
window.addEventListener('appinstalled', function(){
  try { anotarHito('instaló'); } catch(e){}
});

const LLAVE_INSTALAR = 'bolivar-instalar-visto';

function yaEstaInstalada(){
  return window.matchMedia('(display-mode: standalone)').matches ||
         window.navigator.standalone === true;
}
function esiOS(){
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
         (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function seDijoQueNo(){
  try { return localStorage.getItem(LLAVE_INSTALAR) === 'no'; } catch(e){ return true; }
}
function anotarQueSeVio(valor){
  try { localStorage.setItem(LLAVE_INSTALAR, valor); } catch(e){}
}

/* ¿Tiene sentido invitar ahora? Si ya está instalada, si ya dijeron que
   no, o si el navegador no puede hacer nada, la respuesta es no. */
function sePuedeInvitarAInstalar(){
  if (yaEstaInstalada() || seDijoQueNo()) return false;
  return !!__invitacionDelNavegador || esiOS();
}

/* La invitación. «motivo» es la frase que explica por qué ahora: la
   escribe quien la llama, porque depende de lo que la persona acaba de
   hacer. */
function invitarAInstalar(motivo){
  if (!sePuedeInvitarAInstalar()) return false;

  const enIOS = !__invitacionDelNavegador && esiOS();
  const caja = document.createElement('div');
  caja.className = 'invitacion-instalar';
  caja.innerHTML =
    '<div class="invitacion-hoja">' +
      '<p class="invitacion-ceja">Para que no se te pierda</p>' +
      '<h2>Tenela en la<br>pantalla de inicio</h2>' +
      '<p class="invitacion-motivo">' + esc(motivo || '') + '</p>' +
      (enIOS
        ? '<ol class="invitacion-pasos">' +
            '<li>Tocá <b>Compartir</b> abajo de todo</li>' +
            '<li>Elegí <b>Agregar a inicio</b></li>' +
          '</ol>' +
          '<button class="boton ancho" data-cerrar>Listo</button>'
        : '<button class="boton ancho" data-instalar>Agregar a la pantalla de inicio</button>') +
      '<button class="boton texto ancho" data-no>Ahora no</button>' +
    '</div>';

  document.body.appendChild(caja);

  function cerrar(){
    caja.classList.add('cerrando');
    setTimeout(function(){ caja.remove(); }, 220);
  }
  caja.querySelector('[data-no]').onclick = function(){
    anotarQueSeVio('no'); cerrar();
  };
  const listo = caja.querySelector('[data-cerrar]');
  if (listo) listo.onclick = function(){ anotarQueSeVio('ios'); cerrar(); };

  const boton = caja.querySelector('[data-instalar]');
  if (boton) boton.onclick = async function(){
    const invitacion = __invitacionDelNavegador;
    __invitacionDelNavegador = null;
    anotarQueSeVio('pedida');
    cerrar();
    if (invitacion) { invitacion.prompt(); await invitacion.userChoice; }
  };

  /* Tocar afuera es lo mismo que «ahora no», pero sin darlo por
     rechazado para siempre: pudo ser sin querer. */
  caja.addEventListener('click', function(e){
    if (e.target === caja) cerrar();
  });
  return true;
}

/* ============================================================
   LOS AVISOS AL CELULAR

   La alarma de inscripción es lo más útil que hace la app y tenía un
   agujero: solo la ve quien ABRE la app. La ventana para anotarse
   dura cuatro días. Quien no entró en esos cuatro días se perdió la
   mesa, y la app lo sabía y no podía decírselo.

   Esto es el permiso para decírselo. Tres cosas separadas, porque no
   todo el mundo quiere lo mismo:

     mesas       «mañana cierra la inscripción». Sale sola.
     novedades   lo que el panel marca como para avisar. Casi nada.
                 En pantalla se llama «Comunicados» desde el 30/9/2026.
     mis fechas  la cuenta regresiva de tus mesas de final. Necesita
                 cuenta, porque sin cuenta no hay finales cargados.
     paros, grupos, actividades
                 desde el 30/9/2026: avisan solos al publicarse, a la
                 mañana del día y si cambian o se suspenden. Los grupos,
                 solo los de tus materias si elegiste alguna.

   QUIÉN HACE QUÉ. Acá solo se pide el permiso y se guarda el timbre
   en `avisos_suscripciones` (ver `sql/tabla-avisos.sql`). Quien decide
   qué se manda y cuándo es `supabase/functions/avisos/index.ts`, que
   corre en Supabase una vez por hora. Y quien DIBUJA el aviso cuando
   llega es el oyente `push` de `sw.js`. Los tres se necesitan: si
   falta uno, la persona prende el interruptor y no recibe nada.

   LO QUE NO SE HACE ACÁ. No se pide el permiso solo, al entrar. Un
   cartel del sistema que aparece sin que nadie lo pidiera se cierra
   por reflejo, y en Chrome el «no» es para siempre: no se puede
   volver a preguntar. Por eso el permiso se pide recién cuando la
   persona toca el interruptor, que es la única vez que sabemos que
   quiere.
   ============================================================ */

const LLAVE_AVISOS = 'bolivar-avisos';

/* Desde el 30/9/2026 hay un canal por categoría: paros, grupos de
   estudio y actividades avisan solos. `novedades` sigue llamándose así
   en la base, pero en la pantalla ahora dice «Comunicados». `materias`
   son las que eligió para los grupos; vacía quiere decir todas. */
const AVISOS_POR_DEFECTO = { mesas:true, novedades:true, misFechas:false,
                             paros:true, grupos:true, actividades:true, materias:[] };

function gustosDeAvisos(){
  try {
    const g = JSON.parse(localStorage.getItem(LLAVE_AVISOS) || '{}');
    return {
      mesas:       g.mesas       !== false,
      novedades:   g.novedades   !== false,
      misFechas:   g.misFechas   === true,
      paros:       g.paros       !== false,
      grupos:      g.grupos      !== false,
      actividades: g.actividades !== false,
      materias:    Array.isArray(g.materias) ? g.materias.slice(0, 30) : [],
      endpoint:    g.endpoint || null
    };
  } catch(e){ return Object.assign({}, AVISOS_POR_DEFECTO, { materias:[] }); }
}

function guardarGustosDeAvisos(g){
  try { localStorage.setItem(LLAVE_AVISOS, JSON.stringify(g)); } catch(e){}
}

/* ¿Este navegador puede, siquiera? En iPhone la respuesta es «solo si
   la app está en la pantalla de inicio»: Safari no tiene `Notification`
   en una pestaña común, y por eso la tarjeta de abajo, en vez de decir
   que no se puede, ofrece instalarla. */
function seBancanLosAvisos(){
  return 'serviceWorker' in navigator &&
         'PushManager' in window &&
         typeof Notification !== 'undefined' &&
         !!(window.BOLIVAR_CONFIG && window.BOLIVAR_CONFIG.avisosClavePublica);
}

/* La clave pública viaja en texto (base64url) y el navegador la pide
   en bytes. Es solo traducción: no hay nada que entender acá. */
function clavePublicaEnBytes(){
  const texto = window.BOLIVAR_CONFIG.avisosClavePublica;
  const relleno = '='.repeat((4 - texto.length % 4) % 4);
  const limpio = (texto + relleno).replace(/-/g, '+').replace(/_/g, '/');
  const crudo = atob(limpio);
  const bytes = new Uint8Array(crudo.length);
  for (let i = 0; i < crudo.length; i++) bytes[i] = crudo.charCodeAt(i);
  return bytes;
}

async function suscripcionDeEsteTelefono(){
  if (!seBancanLosAvisos()) return null;
  try {
    const reg = await navigator.serviceWorker.ready;
    return await reg.pushManager.getSubscription();
  } catch(e){ return null; }
}

/* Sube el timbre y los gustos. Pasa por `guardar_aviso`, que es una
   función de la base: la tabla en sí está cerrada con llave, porque
   con un timbre ajeno cualquiera le manda avisos al teléfono de otra
   persona. */
async function guardarElTimbre(sub, gustos){
  if (!db || !sub) return false;
  const j = sub.toJSON();
  if (!j || !j.keys) return false;

  /* `guardar_aviso_canales` sabe de los canales por categoría. Si la
     base todavía no la tiene (un proyecto rearmado sin correr la
     sección 7 de `sql/tabla-avisos.sql`), se cae a la de siempre: mejor
     un timbre con tres canales que ningún timbre. */
  const materias = Array.isArray(gustos.materias) ? gustos.materias.slice(0, 30) : [];
  let { error } = await db.rpc('guardar_aviso_canales', {
    p_endpoint:    j.endpoint,
    p_p256dh:      j.keys.p256dh,
    p_auth:        j.keys.auth,
    p_mesas:       !!gustos.mesas,
    p_novedades:   !!gustos.novedades,
    p_mis_fechas:  !!gustos.misFechas,
    p_paros:       gustos.paros !== false,
    p_grupos:      gustos.grupos !== false,
    p_actividades: gustos.actividades !== false,
    p_materias:    materias,
    p_agente:      navigator.userAgent
  });
  if (error){
    ({ error } = await db.rpc('guardar_aviso', {
      p_endpoint:   j.endpoint,
      p_p256dh:     j.keys.p256dh,
      p_auth:       j.keys.auth,
      p_mesas:      !!gustos.mesas,
      p_novedades:  !!gustos.novedades,
      p_mis_fechas: !!gustos.misFechas,
      p_agente:     navigator.userAgent
    }));
  }
  if (error) return false;

  guardarGustosDeAvisos({
    mesas: !!gustos.mesas, novedades: !!gustos.novedades,
    misFechas: !!gustos.misFechas,
    paros: gustos.paros !== false, grupos: gustos.grupos !== false,
    actividades: gustos.actividades !== false, materias,
    endpoint: j.endpoint
  });
  return true;
}

/* Prender. Devuelve por qué no se pudo, o null si salió bien, para
   que quien lo llama tenga algo que decirle a la persona.

   El orden importa: `requestPermission()` tiene que ser lo PRIMERO,
   antes de cualquier `await`. Safari solo lo deja pedir mientras dura
   el toque en el botón, y si antes esperamos al service worker el
   toque ya venció y el cartel nunca aparece. */
async function prenderAvisos(gustos){
  if (!seBancanLosAvisos()) return 'no-se-puede';

  let permiso;
  try { permiso = await Notification.requestPermission(); }
  catch(e){ return 'no-se-puede'; }
  if (permiso !== 'granted') return permiso === 'denied' ? 'bloqueado' : 'sin-respuesta';

  let sub;
  try {
    const reg = await navigator.serviceWorker.ready;
    sub = await reg.pushManager.getSubscription();
    if (!sub){
      sub = await reg.pushManager.subscribe({
        /* Obligatorio y honesto: cada mensaje que llegue va a mostrar
           un aviso. No se usa esto para despertar la app a escondidas. */
        userVisibleOnly: true,
        applicationServerKey: clavePublicaEnBytes()
      });
    }
  } catch(e){ return 'no-se-pudo-suscribir'; }

  if (!await guardarElTimbre(sub, gustos)) return 'no-se-pudo-guardar';

  /* Un aviso de prueba, ya. Es la única forma de que la persona vea
     con sus ojos que funciona: si no, prende el interruptor y se
     queda esperando algo que capaz llega dentro de tres semanas. */
  try {
    const reg = await navigator.serviceWorker.ready;
    await reg.showNotification('Listo, te vamos a avisar', {
      body: 'Así se van a ver los avisos de La Bolívar con vos.',
      icon: RAIZ + 'imagenes/icono-192.png',
      badge: RAIZ + 'imagenes/icono-96.png',
      tag: 'bolivar-prueba'
    });
  } catch(e){}

  try { anotarHito('prendió avisos'); } catch(e){}
  return null;
}

async function apagarAvisos(){
  const sub = await suscripcionDeEsteTelefono();
  if (sub){
    const endpoint = sub.endpoint;
    try { await sub.unsubscribe(); } catch(e){}
    /* Que se borre de la base también. Si esto falla —sin red, por
       ejemplo— el teléfono ya se dio de baja del navegador igual, y
       el primer aviso que rebote lo borra del otro lado. */
    if (db) { try { await db.rpc('borrar_aviso', { p_endpoint: endpoint }); } catch(e){} }
  }
  const g = gustosDeAvisos();
  guardarGustosDeAvisos(Object.assign({}, g, { endpoint:null }));
}


/* LA TARJETA de los avisos (`pintarAvisos`) vive en
   `lib/tarjeta-avisos.js`: la usa solo `mi/`. */