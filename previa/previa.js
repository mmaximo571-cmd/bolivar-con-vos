/* La Previa: el juego para ingresantes 2027. Las preguntas están en
   `preguntas.js`; las tablas y el premio, en `sql/tabla-previa.sql`.
   Carga después de `app.js` (usa `db`, `esc`, `hoyISO`, `fechaLinda`). */
(function previa(){
  'use strict';

  const LLAVE = 'bolivar-previa';          // la marca del teléfono y su cupón
  const POR_TIPO = { palabra:5, verdad_o_verso:3, situacion:2 };
  const LARGO = 10;
  const PRENDAS = [
    'Contá por qué elegiste tu carrera en 10 segundos.',
    'Decí el nombre de todas las personas de la ronda.',
    'Imitá a alguien que llega tarde a su primera clase.',
    'Explicá qué es una correlativa como si fuera un chisme.',
    'Cebá la próxima ronda de mates.',
    'Mostrá la última canción que escuchaste.',
    'Inventá una excusa creíble para no haber leído el texto.',
    'Proponé un nombre para el grupo de estudio.'
  ];

  const zona = document.getElementById('pv-zona');
  let premio = { activo:false };
  let reloj = null;

  /* ---- Lo guardado en el teléfono ---- */
  const leer = () => {
    try { return JSON.parse(localStorage.getItem(LLAVE) || '{}') || {}; }
    catch(e){ return {}; }
  };
  const guardar = g => { try { localStorage.setItem(LLAVE, JSON.stringify(g)); } catch(e){} };
  /* Mismo criterio que la marca del grupo de ingresantes, con llave
     propia: «borrarme de la lista» no tiene que dar un cupón nuevo. */
  function marca(){
    const g = leer();
    if (/^[0-9a-f]{32}$/.test(g.marca || '')) return g.marca;
    const b = new Uint8Array(16);
    crypto.getRandomValues(b);
    g.marca = Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
    guardar(g);
    return g.marca;
  }

  /* ---- Las preguntas ---- */
  function mezclar(lista){
    const l = lista.slice();
    for (let i = l.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [l[i], l[j]] = [l[j], l[i]];
    }
    return l;
  }
  /* Una pregunta con `vence` sale hasta ese día inclusive. Si de un
     tipo no alcanzan, se completa con las otras. */
  function armarRonda(){
    const hoy = hoyISO();
    const vivas = mezclar((window.PREGUNTAS_PREVIA || []).filter(p => !p.vence || hoy <= p.vence));
    const elegidas = Object.keys(POR_TIPO).flatMap(t =>
      vivas.filter(p => p.tipo === t).slice(0, POR_TIPO[t]));
    const resto = vivas.filter(p => !elegidas.includes(p));
    return mezclar(elegidas.concat(resto.slice(0, LARGO - elegidas.length)))
      .map(p => Object.assign({}, p, { opciones: mezclar([p.correcta].concat(p.incorrectas)) }));
  }

  /* Los contadores no pueden trabar el juego: se mandan y se olvida. */
  function contar(que){
    try { Promise.resolve(db.rpc('previa_anotar', { p_que: que })).catch(() => {}); } catch(e){}
  }
  async function pedir(funcion, argumentos){
    try {
      const { data, error } = await db.rpc(funcion, argumentos || {});
      return { data, error };
    } catch(e){ return { data:null, error:e }; }
  }

  /* Cada pantalla reemplaza a la anterior y el foco va al título, para
     que el lector de pantalla y el teclado sigan desde ahí. */
  function pintar(html, { foco = true } = {}){
    clearInterval(reloj);
    zona.innerHTML = html;
    if (!foco) return;
    const t = zona.querySelector('[data-foco]');
    if (t) t.focus({ preventScroll:true });
    zona.scrollIntoView({ block:'start' });
  }
  const tocar = (sel, fn) => zona.querySelectorAll(sel).forEach(b => { b.addEventListener('click', () => fn(b)); });

  /* ============================================================
     PORTADA
     ============================================================ */
  function portada(foco){
    const tiene = leer().cupon;
    pintar(`
      <div class="pv-portada">
        <h1 class="grito pv-titulo" data-foco tabindex="-1">La Previa</h1>
        <p class="bajada-lectura">Diez preguntas para llegar a la facu sabiendo de qué te hablan</p>
        ${premio.activo && !premio.agotado && !tiene
          ? '<p class="pv-oferta">Con 10 de 10 ganás un <strong>10 % de descuento en Casa Trama</strong>.</p>' : ''}
        <div class="pv-botones">
          <button class="boton ancho" type="button" data-jugar>Jugar</button>
          <button class="boton borde ancho" type="button" data-ronda>Jugar en ronda, con un solo celu</button>
          ${tiene ? '<button class="boton oscuro ancho" type="button" data-cupon>Ver mi cupón</button>' : ''}
        </div>
      </div>`, { foco: !!foco });
    tocar('[data-jugar]', empezarSolo);
    tocar('[data-ronda]', armarEquipo);
    tocar('[data-cupon]', verCupon);
  }

  /* ============================================================
     UNA PREGUNTA (la usan los dos modos)
     ============================================================ */
  function mostrarPregunta(p, { n, total, rotulo, alResponder }){
    pintar(`
      <div class="pv-paso">
        <label class="pv-avance"><span>Pregunta ${n} de ${total}</span>
          <progress max="${total}" value="${n}"></progress></label>
        ${rotulo ? `<p class="pv-turno">${rotulo}</p>` : ''}
        ${p.tipo === 'verdad_o_verso' ? '<p class="pv-rotulo">¿Verdad o verso?</p>' : ''}
        <h2 class="pv-pregunta" data-foco tabindex="-1">${esc(p.pregunta)}</h2>
        <div class="pv-opciones">
          ${p.opciones.map((o, i) => `<button type="button" class="pv-opcion" data-opcion="${i}">
            <span class="pv-texto">${esc(o)}</span><span class="pv-marca"></span></button>`).join('')}
        </div>
        <div class="pv-devolucion" aria-live="polite"></div>
      </div>`);
    let respondida = false;
    tocar('[data-opcion]', boton => {
      if (respondida) return;
      respondida = true;
      const elegida = p.opciones[Number(boton.dataset.opcion)];
      const bien = elegida === p.correcta;
      zona.querySelectorAll('.pv-opcion').forEach(b => {
        const o = p.opciones[Number(b.dataset.opcion)];
        b.setAttribute('aria-disabled', 'true');
        /* Ícono y texto, no solo color. */
        if (o === p.correcta){ b.classList.add('bien'); b.querySelector('.pv-marca').textContent = '✓ Correcta'; }
        else if (b === boton){ b.classList.add('mal'); b.querySelector('.pv-marca').textContent = '✗ Tu respuesta'; }
      });
      zona.querySelector('.pv-devolucion').innerHTML = `
        <div class="pv-explica ${bien ? 'bien' : 'mal'}">
          <p class="pv-veredicto">${bien ? '✓ ¡Bien!' : '✗ No era esa'}</p>
          ${bien ? '' : `<p>La correcta: <strong>${esc(p.correcta)}</strong></p>`}
          <p>${esc(p.explicacion)}</p>
        </div>`;
      alResponder(bien, zona.querySelector('.pv-devolucion'));
    });
  }

  function botonSeguir(donde, texto, fn){
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'boton ancho'; b.textContent = texto;
    b.addEventListener('click', fn);
    donde.appendChild(b);
    b.scrollIntoView({ block:'nearest' });
  }

  /* ============================================================
     MODO DE UNA PERSONA
     ============================================================ */
  function empezarSolo(){
    const preguntas = armarRonda();
    const falladas = [];
    let i = 0;
    contar(['empezada']);
    const siguiente = () => mostrarPregunta(preguntas[i], {
      n: i + 1, total: preguntas.length,
      alResponder(bien, donde){
        if (!bien) falladas.push(preguntas[i]);
        i++;
        botonSeguir(donde, i < preguntas.length ? 'Siguiente' : 'Ver cómo me fue', () => {
          if (i < preguntas.length) return siguiente();
          contar(['terminada']
            .concat(preguntas.map(p => 'salio:' + p.id), falladas.map(p => 'fallo:' + p.id)));
          terminar(preguntas.length, falladas);
        });
      }
    });
    siguiente();
  }

  const salidas = () => `
    <div class="pv-botones">
      <button class="boton ancho" type="button" data-otra>Jugar de nuevo</button>
      <a class="boton borde ancho" href="../glosario/">Ir al Glosario</a>
      <a class="boton borde ancho" href="../ingreso/#grupo">Sumarme al grupo de mi carrera</a>
    </div>`;

  function terminar(total, falladas){
    const gano = total === LARGO && !falladas.length;
    pintar(`
      <div class="pv-fin">
        <h2 class="pv-grande" data-foco tabindex="-1">${gano
          ? '¡10 de 10! Ya hablás el idioma de la facu'
          : 'Te faltó poco. Repasá estas y volvé a intentar'}</h2>
        ${gano ? '' : `<p class="pv-puntaje">Acertaste ${total - falladas.length} de ${total}.</p>
          <ul class="pv-repaso">${falladas.map(p => `<li>
            <p class="pv-repaso-pregunta">${esc(p.pregunta)}</p>
            <p><strong>✓ ${esc(p.correcta)}</strong></p>
            <p>${esc(p.explicacion)}</p></li>`).join('')}</ul>`}
        <div id="pv-premio" aria-live="polite"></div>
        ${salidas()}
      </div>`);
    tocar('[data-otra]', empezarSolo);
    if (gano) ganar();
  }

  async function ganar(){
    const caja = document.getElementById('pv-premio');
    if (!premio.activo && !leer().cupon) return;
    caja.innerHTML = '<p>Buscando tu cupón…</p>';
    const { data, error } = await pedir('previa_ganar', { p_marca: marca() });
    if (!caja.isConnected) return;
    if (data && data.codigo){
      guardar(Object.assign(leer(), { cupon:data }));
      caja.innerHTML = '<button class="boton oscuro ancho" type="button" data-cupon>Ver mi cupón del 10 %</button>';
      tocar('[data-cupon]', verCupon);
      return;
    }
    const m = String((error && error.message) || '');
    if (/no quedan/i.test(m)) caja.innerHTML = '<p class="aviso">Ya se entregaron todos los cupones. El 10 de 10 es tuyo igual.</p>';
    else if (/no está activo/i.test(m)) caja.innerHTML = '';
    else {
      caja.innerHTML = `<p class="aviso error">No pudimos pedir tu cupón. Fijate que tengas señal.</p>
        <button class="boton oscuro ancho" type="button" data-reintentar>Probar de nuevo</button>`;
      tocar('[data-reintentar]', ganar);
    }
  }

  /* ============================================================
     EL CUPÓN
     ============================================================ */
  const fechaHora = iso => new Date(iso).toLocaleString('es-AR',
    { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
  const diaMesAnio = iso => String(iso).slice(0, 10).split('-').reverse().join('/');

  async function verCupon(){
    dibujarCupon(leer().cupon, false);
    const { data, error } = await pedir('previa_mi_cupon', { p_marca: marca() });
    if (!zona.querySelector('.pv-cupon')) return;
    if (data && data.codigo){
      guardar(Object.assign(leer(), { cupon:data }));
      dibujarCupon(data, true);
    } else if (!error){
      /* La base dice que no hay: se borró. No mostrar uno que no vale. */
      const g = leer(); delete g.cupon; guardar(g);
      portada(true);
    }
  }

  function dibujarCupon(c, alDia){
    if (!c) return portada(true);
    const usado = !!c.usado_at;
    const sirve = !usado && !c.vencido && c.vence >= hoyISO();
    const dato = (rotulo, valor) => valor ? `<dt>${rotulo}</dt><dd>${esc(valor)}</dd>` : '';
    pintar(`
      <div class="pv-cupon ${sirve ? '' : 'apagado'}">
        ${sirve ? '<div class="pv-cinta" aria-hidden="true"></div>' : ''}
        <h2 class="pv-grande" data-foco tabindex="-1">10 % en Casa Trama</h2>
        <p class="pv-codigo">${esc(c.codigo)}</p>
        <p class="pv-estado">${usado ? '✗ Usado el ' + esc(fechaHora(c.usado_at))
          : sirve ? '✓ Sin usar' : '✗ Venció'}</p>
        ${sirve ? '<p class="pv-hora">Hora: <span id="pv-reloj"></span></p>' : ''}
        <dl>${dato('Vence', diaMesAnio(c.vence))}${dato('Incluye', c.incluye)}
          ${dato('Compra mínima', c.minimo)}${dato('Cuándo', c.dias_horarios)}</dl>
        ${sirve ? `<p>Mostralo en la caja. «Usar ahora» se toca ahí: después no se puede volver a usar.</p>
          <div id="pv-usar" aria-live="polite">
            <button class="boton ancho" type="button" data-usar ${alDia ? '' : 'disabled'}>Usar ahora</button>
          </div>` : ''}
        ${!alDia && sirve ? '<p class="letra-chica">Para usarlo hace falta señal.</p>' : ''}
      </div>
      <button class="boton texto ancho" type="button" data-volver>Volver al juego</button>`, { foco: true });
    tocar('[data-volver]', () => portada(true));
    tocar('[data-usar]', confirmarUso);
    const r = document.getElementById('pv-reloj');
    if (r){
      const andar = () => { r.textContent = new Date().toLocaleTimeString('es-AR'); };
      andar();
      reloj = setInterval(andar, 1000);
    }
  }

  function confirmarUso(){
    const caja = document.getElementById('pv-usar');
    caja.innerHTML = `
      <p class="pv-confirmar"><strong>¿Lo usás ahora?</strong> Tocá que sí solo si estás en la caja. No se puede deshacer.</p>
      <button class="boton ancho" type="button" data-si>Sí, usarlo</button>
      <button class="boton borde ancho" type="button" data-no>Todavía no</button>`;
    caja.querySelector('[data-no]').addEventListener('click', () => dibujarCupon(leer().cupon, true));
    caja.querySelector('[data-si]').addEventListener('click', async function(){
      this.disabled = true;
      const { data, error } = await pedir('previa_usar', { p_marca: marca() });
      if (data && data.codigo){
        guardar(Object.assign(leer(), { cupon:data }));
        return dibujarCupon(data, true);
      }
      if (/ya se usó|venció|no hay cup/i.test(String((error && error.message) || ''))) return verCupon();
      this.disabled = false;
      if (!caja.querySelector('.aviso'))
        caja.insertAdjacentHTML('beforeend', '<p class="aviso error">No se pudo marcar. Fijate que tengas señal y probá de nuevo.</p>');
    });
    caja.querySelector('[data-si]').focus();
  }

  /* ============================================================
     EN RONDA: varias personas, un celular
     Los nombres viven en la memoria de la pantalla y en ningún otro
     lado: al salir se van solos.
     ============================================================ */
  function armarEquipo(){
    const nombres = ['', ''];
    const dibujar = enfocar => {
      pintar(`
        <form class="pv-equipo" novalidate>
          <h2 class="pv-grande" data-foco tabindex="-1">¿Quiénes juegan?</h2>
          <p>De 2 a 8. Los nombres quedan en este celu y se borran al salir.</p>
          ${nombres.map((n, i) => `<div class="campo"><label for="pv-j${i}">Nombre o apodo ${i + 1}</label>
            <input id="pv-j${i}" maxlength="20" autocomplete="off" value="${esc(n)}"></div>`).join('')}
          ${nombres.length < 8 ? '<button class="boton borde ancho" type="button" data-mas>Sumar a alguien</button>' : ''}
          <p class="aviso error" id="pv-error" role="alert" hidden></p>
          <button class="boton ancho" type="submit">Arrancar</button>
          <button class="boton texto ancho" type="button" data-volver>Volver</button>
        </form>`, { foco: !enfocar });
      zona.querySelectorAll('input').forEach((c, i) => c.addEventListener('input', () => { nombres[i] = c.value; }));
      if (enfocar) document.getElementById('pv-j' + (nombres.length - 1)).focus();
      tocar('[data-mas]', () => { nombres.push(''); dibujar(true); });
      tocar('[data-volver]', () => portada(true));
      zona.querySelector('form').addEventListener('submit', ev => {
        ev.preventDefault();
        const listos = nombres.map(n => n.trim()).filter(Boolean);
        if (listos.length >= 2) return jugarEnRonda(listos);
        const e = document.getElementById('pv-error');
        e.textContent = 'Hacen falta al menos dos nombres.';
        e.hidden = false;
      });
    };
    dibujar();
  }

  function jugarEnRonda(jugadores){
    const preguntas = armarRonda();
    const puntos = jugadores.map(() => 0);
    const prendas = mezclar(PRENDAS);
    const salieron = [], falladas = [];
    let i = 0, usadas = 0;
    contar(['empezada']);

    const fin = () => {
      contar(['terminada'].concat(salieron, falladas));
      const tabla = jugadores.map((n, j) => ({ n, p:puntos[j] })).sort((a, b) => b.p - a.p);
      pintar(`
        <div class="pv-fin">
          <h2 class="pv-grande" data-foco tabindex="-1">Así quedó la ronda</h2>
          <ol class="pv-tabla">${tabla.map(x =>
            `<li><span>${esc(x.n)}</span><strong>${x.p} ${x.p === 1 ? 'punto' : 'puntos'}</strong></li>`).join('')}</ol>
          ${salidas()}
        </div>`);
      tocar('[data-otra]', () => jugarEnRonda(jugadores));
    };

    const pasar = () => {
      const quien = i % jugadores.length;
      pintar(`
        <div class="pv-pase">
          <p class="pv-rotulo">Turno ${i + 1} de ${preguntas.length}</p>
          <h2 class="pv-grande" data-foco tabindex="-1">Pasale el celu a ${esc(jugadores[quien])}</h2>
          <button class="boton ancho" type="button" data-listo>Estoy, preguntame</button>
          <button class="boton texto ancho" type="button" data-cortar>Terminar la partida</button>
        </div>`);
      tocar('[data-cortar]', fin);
      tocar('[data-listo]', () => mostrarPregunta(preguntas[i], {
        n: i + 1, total: preguntas.length, rotulo: 'Responde ' + esc(jugadores[quien]),
        alResponder(bien, donde){
          salieron.push('salio:' + preguntas[i].id);
          if (bien) puntos[quien]++; else falladas.push('fallo:' + preguntas[i].id);
          i++;
          const seguir = () => i < preguntas.length ? pasar() : fin();
          const boton = i < preguntas.length ? 'Siguiente turno' : 'Ver los puntos';
          if (bien) return botonSeguir(donde, boton, seguir);
          const prenda = prendas[usadas++ % prendas.length];
          donde.insertAdjacentHTML('beforeend', `
            <div class="pv-prenda"><p class="pv-rotulo">Prenda</p><p>${esc(prenda)}</p></div>`);
          botonSeguir(donde, 'Hecho', seguir);
          botonSeguir(donde, 'Paso', seguir);
          donde.lastElementChild.className = 'boton borde ancho';
        }
      }));
    };
    pasar();
  }

  /* ============================================================ */
  document.getElementById('cabecera').innerHTML = htmlCabecera();
  document.getElementById('pie').innerHTML = htmlPie();
  portada(false);
  /* La portada sale al toque, sin esperar la red; cuando la base dice
     cómo está el premio, se redibuja si hace falta. */
  pedir('previa_premio').then(({ data }) => {
    if (!data || data.activo !== true) return;
    premio = data;
    if (zona.querySelector('.pv-portada')) portada(false);
  });
})();
