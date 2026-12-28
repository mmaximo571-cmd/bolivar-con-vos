/* El inicio · el logo animado de la apertura. */

/* ============================================================
   LA APERTURA: el logo animado de la Agrupación

   Viene del proyecto de Claude Design «Animación logo Simón Bolívar».
   Allá la animación dura 8,8 segundos y va en loop, porque está
   pensada como pieza de video. Acá es la puerta de entrada a la app,
   así que se reproduce UNA vez y comprimida.

   La coreografía es exactamente la del diseño. Para que quede fiel,
   el reloj interno sigue contando en los 8,8 segundos originales y lo
   único que cambia es a qué velocidad avanza. Así que si querés que
   dure más o menos, tocá SOLO esta línea:
   ============================================================ */
/* POR QUÉ BAJÓ DE 2,6 A 1,2 SEGUNDOS.

   Hay que sumar todo lo que había entre tocar el ícono y ver una
   fecha: hasta 1,8 s esperando que bajaran las tres imágenes, 2,6 s
   de animación, 0,38 s de fundido, y recién ahí la portada, que pide
   OTRO toque para entrar. Casi cinco segundos.

   Eso es aceptable la primera vez que alguien abre la app. No lo es
   la décima, y menos cuando la razón para abrirla es mirar si la
   mesa de examen es el jueves. La animación se guardaba por sesión,
   así que en la práctica se pagaba varias veces por semana.

   1,2 segundos siguen alcanzando para que la marca se lea —el logo
   se dibuja, las dos palabras entran, el destello cruza— y ya no
   alcanzan para que la espera se note como espera. Es la diferencia
   entre una presentación y una puerta.

   Y no se paga sola: la espera por las imágenes bajó a 0,6 s, y las
   tres imágenes ahora las guarda el service worker, así que a partir
   de la segunda visita están en el teléfono y no se espera nada. */
const DURACION_APERTURA = 1.2;   // segundos que dura en la app

const TOTAL_ORIGINAL = 8.8;
/* Cada escena empieza donde termina la anterior (3 + 2,2 + 2,6 + 1) */
const CUE = { tinta:0, palabras:3, respiro:5.2, salida:7.8 };

/* Las curvas de movimiento del diseño original */
const suaveFinal  = t => 1 - Math.pow(1 - t, 3);          // easeOutCubic
const suaveAmbos  = t => -(Math.cos(Math.PI * t) - 1) / 2; // easeInOutSine
const suaveCuad   = t => t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2) / 2;

const topar = (v, a, b) => Math.min(b, Math.max(a, v));

/* Interpola de "desde" a "hasta" entre dos momentos del guión */
function tramo(desde, hasta, arranca, termina, curva){
  return t => {
    if (t <= arranca) return desde;
    if (t >= termina) return hasta;
    return desde + (hasta - desde) * curva((t - arranca) / (termina - arranca));
  };
}

/* TODO LO QUE SE MUEVE ACÁ SE MUEVE CON transform. NADA MÁS.

   Esta función corre sesenta veces por segundo durante el arranque de
   la app, que es el peor momento del teléfono: está bajando las
   imágenes, las cuatro consultas, y armando la página. Cualquier cosa
   que se toque acá y que obligue al navegador a recalcular la página
   o a repintar una capa se paga sesenta veces.

   Antes se tocaban tres cosas caras:
     · la máscara de las tres capas, reescrita entera cada cuadro
       (repinta 1080x1350 px por capa),
     · la propiedad `left` del destello (recalcula la página),
     · y se leía innerWidth DESPUÉS de haber escrito estilos, que
       obliga al navegador a frenar y rehacer las cuentas de layout
       antes de contestar.

   Ahora las tres capas se destapan corriendo una cortina, el destello
   se mueve con translateX, y la escala se mide una sola vez y se
   guarda. Lo único que se escribe por cuadro son transform y opacity,
   que es exactamente lo que la placa de video sabe hacer sin ayuda. */

/* La escala depende del tamaño de la ventana, que durante la apertura
   no cambia. Medirla una vez y guardarla saca del bucle la única
   lectura de geometría que quedaba. Si alguien gira el teléfono en el
   segundo que dura, se vuelve a medir. */
let escalaGuardada = 0;
function escalaActual(){
  if (!escalaGuardada) escalaGuardada = escala();
  return escalaGuardada;
}
addEventListener('resize', () => { escalaGuardada = 0; }, { passive:true });
addEventListener('orientationchange', () => { escalaGuardada = 0; }, { passive:true });

function pintarCuadro(T, escena, capas){
  /* El contorno de Sudamérica: la cortina baja y lo va dejando ver.
     Es el mismo recorrido que hacía la máscara, de norte a sur. */
  const dibujo = tramo(0, 1, CUE.tinta + 0.3, CUE.tinta + 2.5, suaveAmbos)(T);
  capas.cortinaMapa.style.transform = `translateY(${dibujo * 100}%)`;

  /* SIMÓN entra primero, BOLÍVAR un poco después */
  const p1 = tramo(0, 1, CUE.palabras - 0.2,  CUE.palabras + 1.0,  suaveFinal)(T);
  const p2 = tramo(0, 1, CUE.palabras + 0.35, CUE.palabras + 1.55, suaveFinal)(T);
  [[capas.simon, capas.cortinaSimon, p1],
   [capas.bolivar, capas.cortinaBolivar, p2]].forEach(([capa, cortina, p]) => {
    cortina.style.transform = `translateX(${p * 100}%)`;
    capa.style.transform = `translateX(${-(1 - p) * 26}px)`;
  });

  /* El logo se asienta y después respira */
  const asiento  = tramo(1.035, 1, CUE.tinta, CUE.palabras + 1.2, suaveFinal)(T);
  const respiro  = 1 + 0.005 * Math.sin((T - CUE.respiro) * 1.15);
  /* Si después viene la portada el logo no se desvanece: es el mismo
     que ella hace correr hasta su lugar (ver acomodarLogo). */
  const salida   = tocaPortada ? 0 :
    tramo(0, 1, CUE.salida + 0.1, CUE.salida + 0.85, suaveCuad)(T);

  escena.style.transform = `scale(${escalaActual() * asiento * respiro * (1 + 0.05 * salida)})`;
  escena.style.opacity   = 1 - salida;

  /* El destello de luz que cruza la marca. Se mueve con translateX y
     no con `left`: el resultado en pantalla es el mismo y el costo
     no. La franja mide 26% del ancho de la escena, así que el
     recorrido se expresa en múltiplos de su propio ancho. */
  const destelloX = tramo(-60, 160, CUE.respiro + 0.2, CUE.respiro + 1.9, suaveCuad)(T);
  capas.destello.style.transform =
    `translateX(${destelloX / 26 * 100}%) rotate(14deg)`;
  capas.destello.style.opacity =
    topar(Math.sin(Math.PI * topar((T - CUE.respiro - 0.2) / 1.7, 0, 1)), 0, 1) * 0.55;
}

/* La tinta del dibujo ocupa 805x664 dentro del lienzo de 1080x1350.
   Si el navegador todavía no sabe cuánto mide la ventana devuelve 0, y
   entonces el logo quedaría en tamaño cero: por eso el piso. */
function escala(){
  const an = innerWidth  || document.documentElement.clientWidth  || 360;
  const al = innerHeight || document.documentElement.clientHeight || 640;
  return Math.max(0.05, Math.min((an * 0.78) / 805, (al * 0.66) / 664));
}

function apertura(){
  /* Si ya la vio en esta visita, no la repetimos */
  if (guardado(sessionStorage, LLAVE_APERTURA)){
    capaApertura.remove();
    seguirDespuesDeLaApertura();
    return;
  }
  guardar(sessionStorage, LLAVE_APERTURA);

  const escena = document.getElementById('marca-escena');
  const mapa    = document.getElementById('capa-mapa');
  const simon   = document.getElementById('capa-simon');
  const bolivar = document.getElementById('capa-bolivar');
  /* Con el HTML a medias (se vio en `sucesos`) se entra sin animar. */
  if (!mapa || !simon || !bolivar){
    capaApertura.remove();
    seguirDespuesDeLaApertura();
    return;
  }
  const capas = {
    mapa, simon, bolivar,
    cortinaMapa:    mapa.querySelector('.cortina'),
    cortinaSimon:   simon.querySelector('.cortina'),
    cortinaBolivar: bolivar.querySelector('.cortina'),
    destello: document.getElementById('destello')
  };

  let terminada = false;
  function cerrar(){
    if (terminada) return;
    terminada = true;
    /* A la portada se pasa en seco: mismo fondo y mismo logo en el
       mismo lugar. Un fundido mostraría los dos logos encimados. */
    if (tocaPortada){
      capaApertura.remove();
      seguirDespuesDeLaApertura(true);
      return;
    }
    capaApertura.classList.add('yendose');
    /* Se espera el fin del fundido en vez de contar 380 ms a mano: la
       duración vive en el CSS y acá no hay que repetirla. El respaldo
       por tiempo queda por si la transición no llega a dispararse
       —pestaña de fondo, animaciones frenadas por el sistema—, para
       que la capa no se quede tapando la app para siempre. */
    let sacada = false;
    const sacar = () => { if (!sacada){ sacada = true; capaApertura.remove(); } };
    capaApertura.addEventListener('transitionend', sacar, { once:true });
    setTimeout(sacar, 600);
    seguirDespuesDeLaApertura();
  }

  /* Se puede saltear tocando la pantalla: nadie tiene que esperar */
  capaApertura.addEventListener('click', cerrar);

  /* Red de seguridad. El navegador congela requestAnimationFrame cuando
     la pestaña no está a la vista, así que si alguien abre la app en una
     pestaña de fondo la animación se pausa a mitad de camino. Sin esto,
     al volver se encontraría la apertura colgada y la app inalcanzable. */
  setTimeout(cerrar, DURACION_APERTURA * 1000 + 1400);

  if (quieto()){
    /* Sin animación: se muestra el logo ya armado y se sigue en el
       acto. Antes había un setTimeout de 700 ms acá: setecientos
       milisegundos de amarillo quieto a alguien que justamente pidió
       no esperar movimiento. Esperar sin que pase nada es lo peor de
       las dos opciones. */
    pintarCuadro(CUE.respiro + 0.9, escena, capas);
    cerrar();
    return;
  }

  /* Las tres capas tienen que estar cargadas antes de empezar, si no
     la animación arranca con la pantalla vacía. Pero nadie espera para
     siempre: si tardan, se entra igual a la app.

     Eran 1,8 segundos de espera; ahora son 0,6. El número alto tenía
     sentido cuando las imágenes se bajaban de la red en cada visita.
     Ahora las guarda el service worker: de la segunda vez en adelante
     están en el teléfono y esto resuelve en el primer cuadro. Y la
     primera vez, en una red lenta, es mejor entrar a la app sin
     animación que mirar un rectángulo amarillo casi dos segundos. */
  const imagenes = [capas.mapa, capas.simon, capas.bolivar]
    .map(c => c.querySelector('img'));

  const listas = Promise.all(imagenes.map(img => img.complete
    ? Promise.resolve()
    : new Promise(res => { img.onload = res; img.onerror = res; })));

  const seCansoDeEsperar = new Promise(res => setTimeout(res, 600));

  /* Antes de que carguen no se ve nada más que el amarillo */
  escena.style.opacity = 0;

  Promise.race([listas, seCansoDeEsperar]).then(() => {
    if (terminada) return;
    if (!imagenes.every(i => i.complete && i.naturalWidth)){ cerrar(); return; }

    escena.style.opacity = 1;
    const arranque = performance.now();

    (function cuadro(ahora){
      if (terminada) return;
      const transcurrido = (ahora - arranque) / 1000;
      const T = (transcurrido / DURACION_APERTURA) * TOTAL_ORIGINAL;
      pintarCuadro(Math.min(T, TOTAL_ORIGINAL), escena, capas);
      if (transcurrido >= DURACION_APERTURA) cerrar();
      else requestAnimationFrame(cuadro);
    })(arranque);
  });
}
