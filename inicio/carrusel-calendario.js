/* El inicio · el carrusel y el calendario del mes. */

/* ---------- La portada: el carrusel de ilustraciones ---------- */
function pintarCarrusel(){
  /* El "alt" describe el dibujo; el "pie" es lo que se lee en
     pantalla. No dicen lo mismo a propósito: si el alt repitiera el
     pie, quien usa lector de pantalla escucharía dos veces la misma
     frase y no se enteraría de qué se ve. */
  const laminas = [
    { img:'imagenes/facultad-fachada.webp',
      alt:'Dibujo de la fachada de la Facultad de Trabajo Social, con el ' +
          'cartel de Educación sobre la entrada.',
      pie:'Facultad de Trabajo Social · UNLP' },
    { img:'imagenes/facultad-patio.webp',
      alt:'Dibujo del patio de la facultad: estudiantes sentados en ronda ' +
          'en el piso, junto a la galería.',
      pie:'El patio, donde pasa todo lo demás' }
  ];
  const caja = document.getElementById('carrusel');

  caja.innerHTML =
    `<div class="carrusel-pista" id="carrusel-pista">` +
    /* La primera lámina se carga de entrada: es lo primero que se ve
       al abrir. Las demás esperan, que para eso está el lazy. */
    laminas.map((l,i) => `<div class="carrusel-lamina">
          <img src="${l.img}" alt="${esc(l.alt)}"
               loading="${i === 0 ? 'eager' : 'lazy'}"
               ${i === 0 ? 'fetchpriority="high"' : ''}>
          <div class="carrusel-pie">${esc(l.pie)}</div>
        </div>`).join('') +
    `</div>
       <div class="carrusel-puntos" id="carrusel-puntos">` +
    laminas.map((l,i) => `<button data-i="${i}" aria-label="Ver la imagen ${i+1}"
          aria-current="${i===0}"></button>`).join('') + `</div>`;

  const pista  = document.getElementById('carrusel-pista');
  const puntos = document.getElementById('carrusel-puntos');
  let actual = 0, solo = false;

  /* «a-dedo» le cambia la curva y la duración: 400 ms blandos cuando
     avanza solo, 220 ms secos cuando la persona lo pidió. Son dos
     cosas distintas y no pueden moverse igual —ver `css/base/12-movimiento.css`. */
  function ir(i, porPedido){
    actual = (i + laminas.length) % laminas.length;
    pista.classList.remove('arrastrando');
    pista.classList.toggle('a-dedo', !!porPedido);
    pista.style.transform = `translateX(-${actual * 100}%)`;
    puntos.querySelectorAll('button').forEach((b,n) =>
      b.setAttribute('aria-current', n === actual));
  }
  puntos.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b){ solo = true; parar(); ir(+b.dataset.i, true); }
  });

  /* ---- Deslizar con el dedo ----

     Una imagen a ancho completo con puntitos abajo es, para
     cualquiera que tenga un teléfono, algo que se desliza. Que no
     respondiera al dedo no se leía como «este carrusel no tiene esa
     función»: se leía como que la app no anda.

     Dos detalles que son los que separan un deslizamiento que se
     siente bien de uno que se siente pegajoso:

     · Mientras el dedo está apoyado la lámina lo sigue 1 a 1, sin
       transición (por eso la clase «arrastrando»). Cualquier retardo
       acá se percibe como que la imagen pesa.
     · Para pasar de lámina no hace falta cruzar media pantalla:
       alcanza con un envión. Se mide la VELOCIDAD, no la distancia.
       Un tirón corto y rápido es una intención tan clara como un
       arrastre largo, y pedir distancia obliga a repetir el gesto.

     Y en el borde el arrastre pesa el triple: la lámina se mueve
     menos cuanto más lejos la llevás. Es lo que hacen las cosas
     reales cuando llegan al final de su recorrido, y dice «no hay
     más» sin un tope invisible que frene en seco. */
  let x0 = 0, y0 = 0, dx = 0, t0 = 0, arrastrando = false, decidido = false;
  const ancho = () => pista.getBoundingClientRect().width || 1;

  pista.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    x0 = e.clientX; y0 = e.clientY; dx = 0;
    t0 = e.timeStamp; arrastrando = true; decidido = false;
    solo = true; parar();
  });

  pista.addEventListener('pointermove', e => {
    if (!arrastrando) return;
    const mx = e.clientX - x0, my = e.clientY - y0;

    /* Hasta no saber si el gesto es horizontal o vertical no se toca
       nada: si no, mover el dedo para bajar la página arrastraría la
       lámina de costado. Se decide una sola vez por gesto. */
    if (!decidido){
      if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
      if (Math.abs(my) > Math.abs(mx)){ arrastrando = false; return; }
      decidido = true;
      pista.classList.add('arrastrando');
      /* Desde acá el dedo es nuestro aunque se salga del carrusel */
      try { pista.setPointerCapture(e.pointerId); } catch(err){}
    }

    dx = mx;
    /* En los extremos, resistencia */
    const enBorde = (actual === 0 && dx > 0) ||
                    (actual === laminas.length - 1 && dx < 0);
    if (enBorde) dx = dx / 3;
    pista.style.transform =
      `translateX(calc(${-actual * 100}% + ${dx}px))`;
  });

  function soltar(e){
    if (!arrastrando) return;
    arrastrando = false;
    if (!decidido){ ir(actual); return; }

    const recorrido = Math.abs(dx);
    const tiempo    = Math.max(1, e.timeStamp - t0);
    const envion    = recorrido / tiempo;      /* px por milisegundo */

    /* 0,11 px/ms es el umbral con el que un tirón corto ya cuenta.
       Y si el dedo recorrió más de un tercio de la lámina, cuenta
       igual aunque haya ido despacio: ahí la intención es evidente. */
    const pasa = envion > 0.11 || recorrido > ancho() / 3;

    /* CON EL DEDO NO SE DA LA VUELTA.
       El avance solo sí vuelve a empezar cuando llega al final: es un
       bucle de ambiente y está bien que lo sea. Pero arrastrando no.
       Un momento antes el borde le puso resistencia al dedo, que es
       la app diciendo «de este lado no hay más»; si al soltar saltara
       a la última lámina, esa resistencia habría sido mentira. Se
       queda donde está, que es lo que la resistencia prometió. */
    const destino = pasa ? actual + (dx < 0 ? 1 : -1) : actual;
    ir(Math.max(0, Math.min(laminas.length - 1, destino)), true);
  }
  pista.addEventListener('pointerup', soltar);
  pista.addEventListener('pointercancel', soltar);

  /* ---- El avance solo ----

     Antes esto era un setInterval que se creaba y no se apagaba
     nunca: seguía corriendo con el carrusel fuera de pantalla —o sea
     casi todo el tiempo, porque está arriba de todo y la gente baja—
     y con la app en segundo plano. Cada vuelta movía una imagen a
     ancho completo que nadie estaba mirando: batería y trabajo del
     compositor tirados.

     Ahora late solo cuando se dan las tres condiciones: el carrusel
     está a la vista, la pestaña está adelante, y la persona todavía
     no tocó nada. Al primer toque se apaga para siempre: si alguien
     eligió una lámina, moverla sola es discutirle. */
  let reloj = null;
  const parar    = () => { clearInterval(reloj); reloj = null; };
  const arrancar = () => {
    if (reloj || solo) return;
    reloj = setInterval(() => {
      if (document.hidden) return;
      ir(actual + 1);
    }, 5000);
  };

  if (!quieto() && laminas.length > 1){
    if ('IntersectionObserver' in window){
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !quieto()) arrancar();
        else parar();
      }, { threshold: 0.35 }).observe(caja);
    } else {
      arrancar();
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) parar();
    });
  }

  /* Si alguien activa «menos movimiento» con la app abierta, el
     carrusel se frena en el acto. Es lo primero que hay que apagarle
     a quien acaba de marearse: no puede tener que recargar para que
     la app le haga caso. */
  alCambiarQuieto(pidioQuieto => { if (pidioQuieto) parar(); });
}

/* ---------- El calendario de lo que se viene ----------

   Hasta el 30/9/2026 este calendario tenía su propio código y marcaba
   solo mesas y asuetos, así que decía otra cosa que el de Fechas.
   Decisión del 30/9: LOS DOS MARCAN LO MISMO. Por eso ahora es el
   mismo calendario, `montarCalendario` de `lib/fecha-al-calendario.js`,
   con los mismos puntos, bandas y paros. Lo que Fechas tiene de más son
   las opciones: filtros, semana, la lista entera y el modo parciales.

   Tocar un día muestra abajo lo de ese día, como antes. */
function pintarCalendario(){
  /* Sin red no se dibuja. Un calendario del mes con los días
     vacíos no dice «no pude cargar»: dice «no hay nada», que es una
     mentira distinta y peor. */
  if (!huboRed) return;
  const caja = document.getElementById('calendario');
  /* Esta pantalla llega de la red y el guion del calendario puede
     venir del caché viejo o no llegar: sin él, queda el esqueleto
     antes que una pantalla rota. */
  if (typeof montarCalendario !== 'function') return;

  const catDe = typeof categoriaDePublicacion === 'function' ? categoriaDePublicacion
    : p => p.categoria || 'actividad';
  const nombreCat = c => (typeof NOMBRE_CATEGORIA === 'object' && NOMBRE_CATEGORIA[c]) || '';

  /* LAS MESAS DEL CONGRESO (10/10/2026). Se leen de `congreso_mesas`,
     la misma tabla que la pantalla del congreso y que edita el equipo
     desde el panel, y no se copian a `publicaciones`: un cambio de
     aula tiene que llegar a los dos lados sin cargarlo dos veces. Acá
     se disfrazan de actividad de un día y llevan a su hoja de
     preguntas en `congreso/`. Solo van al calendario. */
  const delCongreso = mesasCongreso.map(m => ({
    id: 'congreso-' + m.id,
    titulo: m.titulo,
    fecha_desde: m.fecha,
    fecha_hasta: null,
    hora: m.hora ? String(m.hora).slice(0, 5) : '',
    lugar: m.lugar || '',
    categoria: 'actividad',
    linea: '',
    etiqueta: 'Congreso',
    url: 'congreso/?mesa=' + encodeURIComponent(m.id)
  }));

  function tarjetas(lista){
    return lista.map(p => `<a class="tarjeta ${esc(p.linea)}${p.suspendido ? ' suspendida' : ''}"
          href="${p.url ? esc(p.url) : 'agenda/?id=' + encodeURIComponent(p.id)}">
          <span class="etiqueta cat-${esc(catDe(p))}">${esc(p.etiqueta || nombreCat(catDe(p)) || NOMBRE_LINEA[p.linea] || '')}</span>
          <h3>${esc(p.titulo)}</h3>
          <p>${esc(rangoLindo(p.fecha_desde, p.fecha_hasta))}${
           p.hora ? ' · ' + esc(p.hora) : ''}${p.lugar ? ' · ' + esc(p.lugar) : ''}</p>
        </a>`).join('');
  }

  let zona = null;
  function pintarElegido(iso, cosas){
    if (!zona) return;
    if (!iso){ zona.innerHTML = ''; return; }
    zona.innerHTML = cosas.length ? tarjetas(cosas)
      : `<div class="vacio" role="status">
            <span class="vacio-icono" aria-hidden="true">🗓️</span>
            <strong class="vacio-titulo">Sin fechas para este día</strong>
            <p>Elegí otro día del calendario para seguir explorando.</p>
          </div>`;
  }

  montarCalendario(caja, publicaciones.concat(delCongreso), pintarElegido,
    () => pintarElegido(null, []),
    { clase: 'cuadrado', enlace: id => 'agenda/?id=' + encodeURIComponent(id) });

  const cal = caja.querySelector('.calendario');
  if (cal){
    cal.insertAdjacentHTML('beforeend', '<div class="cal-elegido" id="cal-elegido"></div>');
    zona = cal.querySelector('#cal-elegido');
  }
}
