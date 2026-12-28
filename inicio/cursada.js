/* El inicio · «mi cursada» y el kit. */

function pintarMiCursada(){
  const caja = document.getElementById('mi-cursada');
  let r = null;
  try { r = JSON.parse(localStorage.getItem('bolivar-carrera-resumen')); } catch(e){}

  /* EL RESUMEN ES DE UNA CARRERA. «Mi año» lo deja de la última que
     se miró; si la persona ahora eligió otra, mostrarle la barra de
     aquella sería mostrarle el progreso equivocado. Los resúmenes
     viejos no traen `id`, pero traen el nombre corto, que es el
     mismo que CARRERAS_APP. */
  const elegida = carreraElegida();
  const idResumen = r && (r.id ||
    (CARRERAS_PORTADA.filter(c => c.corto === r.carrera)[0] || {}).id);
  const deOtra = elegida && idResumen && idResumen !== elegida.id;

  if (!r || !r.total || deOtra){
    dibujarPregunta(caja);
    return;
  }
  /* La barra de progreso. Probamos reemplazarla por una casilla por
     materia y volvimos atrás: la barra se lee de un vistazo y no
     necesita leyenda. Si alguna vez se quiere ver la otra versión,
     está en el commit bb3b6ba. */
  const aprobadas = Number(r.aprobadas) || 0;
  const total     = Number(r.total)     || 0;
  const cursando  = Number(r.cursando)  || 0;
  const pct = total ? Math.round(aprobadas / total * 100) : 0;

  caja.innerHTML = `
      <a class="mi-cursada" href="carrera/">
        <span class="mi-cursada-rotulo">Mi cursada</span>
        <strong>${esc(r.carrera)}</strong>
        <div class="barra"><div class="barra-llena" style="--llena:${pct}"></div></div>
        <div class="mi-cursada-datos">
          <span><b>${aprobadas}</b> de ${total} materias${
          cursando ? ' · ' + cursando + ' cursando' : ''}</span>
          <span>${pct}%</span>
        </div>
      </a>`;
}

function engancharMiCursada(){
  /* ---------- Cómo venís con tu carrera ----------
     El organizador deja un resumen en el teléfono. Acá lo usamos para
     que el inicio sepa quién es cada quien, en vez de mostrarle lo
     mismo a un ingresante y a alguien de quinto. */
  /* Un solo oyente para los dos pasos y para siempre: lo que se
     reemplaza es el contenido de la caja, no la caja. Anotar ya
     repinta (por el aviso `bolivar:carrera`), así que acá solo queda
     llevar el foco. El hito «eligió carrera» lo anota app.js. */
  document.getElementById('mi-cursada').addEventListener('click', e => {
    const caja = e.currentTarget;
    const opcion = e.target.closest('[data-carrera]');
    if (opcion){
      anotarCarrera(opcion.dataset.carrera);
      seguirElFoco(caja);
      return;
    }
    /* Prender el modo ya repinta todo (aviso `bolivar:ingreso`). El
       foco va al título del recorrido, que es lo que apareció. */
    if (e.target.closest('[data-ingresante]')){
      ponerModoIngreso(true);
      const t = document.getElementById('modo-ingreso-titulo');
      if (t) t.focus();
    }
  });
}

/* ---------- Kit de ingreso ----------
   Las primeras cosas que necesita quien recién llega. Los enlaces
   apuntan a categorías que ya existen; si alguna no tiene contenido
   todavía, la tarjeta igual sirve como puerta. */
/* Se llama dos veces: una con lo guardado, apenas abre, y otra
   cuando llega lo de la red. Es innerHTML puro, así que la segunda
   pasada reemplaza limpio lo de la primera. */
function pintarKit(){
  const buscarCat = (texto) => {
    const c = categorias.find(x => normalizar(x.nombre).includes(normalizar(texto)));
    return c ? 'tramites/?categoria=' + c.id : 'tramites/';
  };
  const kit = [
    /* Va primera porque es el paso cero: antes de los trámites de
       adentro, hay que entrar (11/10/2026). Le sirve hasta marzo de
       2028, que es la última fecha de la pantalla; para el ingreso
       2028 se cambia el texto, no se saca. */
    { titulo:'Anotarte para 2027',
      texto:'Las fechas y los papeles que tenés que juntar.',
      url:'ingreso/' },
    { titulo:'Trámites básicos',
      texto:'Inscribirte, constancias y finales.',
      url: buscarCat('Inscripciones') },
    /* Esta tarjeta prometió durante meses un glosario y llevaba a la
       página de la agrupación: la palabra «glosario» aparecía una
       sola vez en todo el código, justo en la promesa. Ahora existe
       la pantalla. Va con enlace fijo y no con `buscarCat`, porque
       no es una categoría de Info útil sino una pantalla propia. */
    { titulo:'Glosario universitario',
      texto:'Las palabras de la facu, explicadas.',
      url:'glosario/' },
    /* Llevaba a «Dónde curso» y prometía aulas y sala de informática.
       Desde el 13/9 lleva a Espacios autogestivos, así que el texto
       dice lo que hay ahí: las aulas siguen en Info útil. */
    { titulo:'Buffet y fotocopiadora',
      texto:'Horarios y cómo pedir tus apuntes.',
      url:'espacios/' },
    /* Para quien no es de La Plata (11/10/2026): llegar el primer día
       es lo primero de todo, pero va último porque las otras tres le
       sirven a cualquiera. */
    { titulo:'Cómo llegar a la facu',
      texto:'Qué micro tomar y dónde bajarte.',
      url:'llegar/' }
  ];
  document.getElementById('kit').innerHTML = kit.map((k, n) => `
      <a class="tarjeta-kit" href="${k.url}">
        <span class="kit-numero">${n + 1}</span>
        <span class="kit-texto">
          <h3>${esc(k.titulo)}</h3>
          <p>${esc(k.texto)}</p>
        </span>
      </a>`).join('');
}
