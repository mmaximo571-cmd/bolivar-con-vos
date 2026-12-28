/* El inicio · los posteos de Instagram. */

/* ---------- EN INSTAGRAM: la fila y el visor ----------

   La fila se desliza y DA LA VUELTA: pasado el último vuelve el
   primero. No se mueve sola nunca —lo que se mueve solo no se puede
   leer, y una placa es para leer—: la vuelta existe para que no haya
   un final seco, no para llevar a nadie de paseo.

   Cómo se da la vuelta: la fila se dibuja TRES VECES y se arranca
   parado en la copia del medio. Cuando el dedo se acerca al borde
   de una copia, se salta un ancho entero de golpe, sin animación, y
   como las tres copias son idénticas no se ve nada. Es la forma que
   deja el deslizamiento del sistema operativo intacto: con el dedo,
   con rueda, con teclado y con la barra, sin reimplementar ninguno.

   Con menos de tres posteos no se dan vueltas: sería marear con dos
   tarjetas iguales. */
function rielQueDaLaVuelta(riel){
  let pedido = false;
  riel.addEventListener('scroll', function(){
    if (pedido) return;
    pedido = true;
    requestAnimationFrame(function(){
      pedido = false;
      const bloque = riel.scrollWidth / 3;
      if (!bloque) return;
      if      (riel.scrollLeft < bloque * 0.5) riel.scrollLeft += bloque;
      else if (riel.scrollLeft > bloque * 1.5) riel.scrollLeft -= bloque;
    });
  }, { passive:true });
}

function pintarInstagram(){
  const seccion = document.getElementById('instagram');
  if (!seccion || !placas.length) return;

  const riel   = document.getElementById('ig-riel');
  const fondo  = document.getElementById('ig-fondo');
  const cuerpo = document.getElementById('ig-cuerpo');

  const placasDe = p => (p.imagenes && p.imagenes.length) ? p.imagenes : [p.imagen];

  function tarjeta(p, i){
    const f = partesFecha(p.publicado_at);
    const cuantas = placasDe(p).length;
    /* El botón no lleva texto visible aparte de la fecha: la portada
       ya dice de qué se trata. Para quien no la ve, la primera
       oración del epígrafe va en `.solo-lectores`, que es lo que la
       convierte en un botón con nombre y no en «botón». */
    return `
        <button class="ig-tarjeta" type="button" data-i="${i}">
          <img class="ig-portada" src="${esc(DEPOSITO_FOTOS + p.imagen)}" alt=""
               loading="lazy" decoding="async" width="150" height="187">
          <span class="ig-pie">${f ? esc(f.dia + ' ' + f.mesCorto) : ''}${
          cuantas > 1 ? ' · ' + cuantas + ' placas' : ''}</span>
          <span class="solo-lectores">${esc(primeraFrase(p.epigrafe) ||
          'Publicación de la agrupación')}</span>
        </button>`;
  }

  const daLaVuelta = placas.length >= 3;
  riel.innerHTML = Array.from({ length: daLaVuelta ? 3 : 1 },
    () => placas.map(tarjeta).join('')).join('');
  seccion.hidden = false;

  if (daLaVuelta){
    /* Hay que arrancar parado en la copia del MEDIO, y para eso la
       fila tiene que estar medida. Un solo `requestAnimationFrame`
       no alcanza: medido acá, en el primer cuadro la fila daba un
       ancho que no era el suyo y el salto quedaba en la nada, con lo
       cual la vuelta hacia atrás no existía. Se reintenta hasta que
       el ancho sea real y la posición quede puesta; si en medio
       segundo no se logra, se deja la fila quieta y derecha, que es
       un final seco pero no una fila rota. */
    let intentos = 0;
    (function ponerEnElMedio(){
      const bloque = riel.scrollWidth / 3;
      /* La única condición es que la fila ya tenga un ancho real. NO
         se comprueba que la posición quede exacta: el `scroll-snap`
         la corre unos píxeles hasta el borde de la tarjeta más
         cercana, y exigir exactitud dejaba la vuelta sin enganchar
         —pasó, y la fila terminaba en seco—. Unos píxeles no
         importan: el salto se mide contra medio bloque. */
      if (bloque > 10){
        riel.scrollLeft = bloque;
        rielQueDaLaVuelta(riel);
        return;
      }
      if (++intentos < 30) requestAnimationFrame(ponerEnElMedio);
    })();
  }

  /* ---- El visor ---- */
  let volverEl = null;

  function abrirPosteo(i){
    const p = placas[i];
    if (!p) return;
    const lista = placasDe(p);
    const f = partesFecha(p.publicado_at);

    cuerpo.innerHTML = `
        <h2 id="ig-titulo">${esc(primeraFrase(p.epigrafe) ||
        'Publicación de la agrupación')}</h2>
        <div class="ig-visor" id="ig-visor" tabindex="0" role="group"
             aria-label="Las placas del posteo. Se deslizan de costado.">
          ${lista.map(n => `<img src="${esc(DEPOSITO_FOTOS + n)}" alt=""
               loading="lazy" decoding="async">`).join('')}
        </div>
        ${lista.length > 1 ? `<p class="ig-paso" id="ig-paso" aria-live="polite">
          Placa 1 de ${lista.length}</p>` : ''}
        <p class="ig-epigrafe">${escMulti(p.epigrafe || '')}</p>
        ${f ? `<p class="ig-cuando">${esc(f.dia + ' de ' + f.mesLargo)}</p>` : ''}
        <a class="boton ancho borde" href="${esc(urlSegura(p.permalink))}"
           target="_blank" rel="noopener">Ver en Instagram ↗</a>`;

    /* El contador se actualiza al deslizar. Va con `aria-live` porque
       para quien no ve las placas es lo ÚNICO que dice que se movió
       algo: hay un epígrafe por posteo y no uno por placa. */
    const visor = document.getElementById('ig-visor');
    const paso  = document.getElementById('ig-paso');
    if (visor && paso){
      let pedido = false;
      visor.addEventListener('scroll', function(){
        if (pedido) return;
        pedido = true;
        requestAnimationFrame(function(){
          pedido = false;
          const cual = Math.min(lista.length,
            Math.round(visor.scrollLeft / Math.max(1, visor.clientWidth)) + 1);
          const dice = 'Placa ' + cual + ' de ' + lista.length;
          if (paso.textContent.trim() !== dice) paso.textContent = dice;
        });
      }, { passive:true });
    }

    fondo.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('ig-cerrar').focus();
  }

  function cerrarPosteo(){
    fondo.hidden = true;
    document.body.style.overflow = '';
    /* El foco vuelve a la tarjeta desde la que se abrió: si no,
       quien navega con teclado aterriza al principio de la página. */
    if (volverEl && document.contains(volverEl)) volverEl.focus();
    volverEl = null;
  }

  riel.addEventListener('click', function(e){
    const b = e.target.closest('.ig-tarjeta');
    if (!b) return;
    volverEl = b;
    abrirPosteo(Number(b.dataset.i));
  });

  document.getElementById('ig-cerrar').addEventListener('click', cerrarPosteo);
  fondo.addEventListener('click', function(e){ if (e.target === fondo) cerrarPosteo(); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && !fondo.hidden) cerrarPosteo();
  });
}
