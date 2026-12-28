/* El inicio · la apertura y la portada: cuándo se ven y cómo se pasa a la app. */

const LLAVE_BIENVENIDA = 'bolivar-bienvenida-vista';
const LLAVE_APERTURA   = 'bolivar-apertura-vista';

const capaApertura   = document.getElementById('apertura');
const capaBienvenida = document.getElementById('bienvenida');
const capaApp        = document.getElementById('app');

/* ============================================================
   «MENOS MOVIMIENTO», CON PLAN B

   La respuesta buena la da menosMovimiento(), que vive en app.js.
   Pero esta pantalla y app.js llegan al teléfono por caminos
   distintos: la pantalla se pide siempre a la red, y app.js sale
   primero de lo guardado. La primera vez que se abre la app después
   de subir una versión, el service worker viejo todavía está al
   mando y puede entregar un app.js de ayer junto con un index.html
   de hoy. Si esta pantalla llama a una función que ese app.js viejo
   no tiene, la excepción NO rompe solo esa línea: mata el resto del
   guion, y el home queda con los esqueletos puestos para siempre.

   Pasó de verdad el 01/09/2026, y no se arregla del todo en el
   service worker: el que sirve el armazón viejo es el service worker
   viejo, que ya está instalado y no se puede cambiar desde acá.

   La regla que queda: si una pantalla necesita algo de app.js antes
   de dibujar, tiene que poder seguir sin eso. Acá el plan B es la
   misma pregunta hecha a mano, que es una línea.
   ============================================================ */
const quieto = () => {
  try {
    if (typeof menosMovimiento === 'function') return menosMovimiento();
    return !!(window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch(e){ return false; }
};
const alCambiarQuieto = (hacer) => {
  try {
    if (typeof alCambiarMovimiento === 'function') alCambiarMovimiento(hacer);
  } catch(e){}
};

function guardado(almacen, llave){
  try { return almacen.getItem(llave); } catch(e){ return null; }
}
function guardar(almacen, llave, valor){
  try { almacen.setItem(llave, valor || '1'); } catch(e){ /* modo incógnito */ }
}

/* QUÉ DÍA ES, PARA UNA ESTUDIANTE.

   El día no se corta a las doce de la noche: quien está estudiando a
   la una de la mañana sigue en el día de ayer, y hacerle ver la
   portada dos veces en la misma noche de estudio es justo lo que esto
   viene a evitar. Se corta a las cinco. */
function diaDeEstudio(){
  const d = new Date(Date.now() - 5 * 3600000);
  return d.getFullYear() + '-' +
         String(d.getMonth() + 1).padStart(2, '0') + '-' +
         String(d.getDate()).padStart(2, '0');
}

function mostrarApp(){
  capaBienvenida.hidden = true;
  capaApp.hidden = false;
  /* Recién acá aparece la navegación, así que recién acá le
     devolvemos al body su espaciado normal. */
  document.body.classList.remove('antes-de-entrar');
  if (!document.querySelector('.secciones')) pintarNav('inicio');
}

/* DEL LOGO DE LA APERTURA AL DE LA PORTADA, SIN CORTE.

   Los dos son el mismo dibujo. Se mide dónde quedó el de la portada y
   se lo hace arrancar exactamente donde estaba el otro: centrado en la
   pantalla y con su tamaño. El recorrido lo hace el CSS
   (`.viene-de-apertura`), solo con transform.
   805 es lo que mide la tinta en el lienzo de la apertura; 812, lo que
   mide el recorte de marca-roja-grande.webp, que tiene unos píxeles de
   aire. */
function acomodarLogo(){
  const logo = document.getElementById('bienvenida-logo');
  const r = logo.getBoundingClientRect();
  if (!r.width) return;
  const alto = innerHeight || document.documentElement.clientHeight;
  logo.style.setProperty('--desde-y', (alto / 2 - (r.top + r.height / 2)) + 'px');
  logo.style.setProperty('--desde-escala', 812 * escala() / r.width);
  capaBienvenida.classList.add('viene-de-apertura');
}

function mostrarBienvenida(vieneDeApertura){
  capaBienvenida.hidden = false;
  if (vieneDeApertura && !quieto()) acomodarLogo();

  /* El día se marca al ENTRAR, no al mostrarse. Quien abre y se va sin
     tocar nada no la vio: la próxima le tiene que aparecer igual. */
  const marcarElDia = () =>
    guardar(localStorage, LLAVE_BIENVENIDA, diaDeEstudio());

  /* Son dos: el de arriba y el del final de la explicación. Quien
     entra desde abajo venía deslizando, y sin volver al principio la
     app se le abriría por la mitad. */
  ['btn-entrar', 'btn-entrar-abajo'].forEach(id =>
    document.getElementById(id).addEventListener('click', function(){
      marcarElDia();
      mostrarApp();
      scrollTo(0, 0);
    }));

  /* El enlace anda solo; esto le saca el salto en seco y evita que
     quede un «#que-es» en la dirección, que haría que el primer
     «atrás» no haga nada. */
  document.getElementById('btn-que-es').addEventListener('click', function(ev){
    ev.preventDefault();
    const que = document.getElementById('que-es');
    que.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth' });
    que.focus({ preventScroll:true });
  });

  /* Los dos caminos a la cuenta se van de la portada solos, pero
     también cuentan como haber entrado: sin esto, quien se crea la
     cuenta y vuelve al inicio se come la portada de nuevo en el mismo
     minuto. */
  ['btn-crear', 'btn-cuenta'].forEach(id => {
    const a = document.getElementById(id);
    if (a) a.addEventListener('click', marcarElDia);
  });
}

/* LA PORTADA SE VE UNA VEZ POR DÍA.

   Tuvo las dos formas extremas y ninguna estaba bien.

   Primero se veía UNA vez en la vida: cómodo para quien la usa todos
   los días, y el mensaje —«la salida siempre es colectiva»— dicho una
   sola vez y nunca más.

   Después pasó a verse SIEMPRE, a sabiendas de lo que costaba: quien
   abría la app para mirar una fecha pagaba un toque de más, todas las
   veces. Con la app instalada eso son varias veces por día.

   Desde el 5/9 se ve una vez por día. La primera vez que alguien la
   abre en el día ve la portada entera; si vuelve esa misma tarde,
   entra derecho. El mensaje se sigue diciendo todos los días —que era
   el punto— pero deja de cobrarse en cada apertura.

   La llave guarda el DÍA, no un «sí»: por eso `guardar` acepta valor.

   Para volver a cualquiera de las dos formas anteriores:
     siempre         -> borrar la comparación de abajo y no guardar nada
     una en la vida  -> guardar '1' y comparar con `guardado(...)` a secas

   Con ?directo en la dirección se saltea, para poder probar el resto
   de la portada sin pasar por acá en cada recarga. */
const tocaPortada = !/[?&]directo\b/.test(location.search) &&
  guardado(localStorage, LLAVE_BIENVENIDA) !== diaDeEstudio();

function seguirDespuesDeLaApertura(vieneDeApertura){
  if (tocaPortada) mostrarBienvenida(vieneDeApertura);
  else mostrarApp();
}
