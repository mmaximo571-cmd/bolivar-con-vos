/* El panel · la puerta, el armado y el cambio de sección. Va último. */

(async function panel(){

  document.getElementById('cabecera').innerHTML = htmlCabecera(
    '<a class="boton-cabecera" href="../">Ver la app</a>'
  );
  contenido = document.getElementById('contenido');

  /* ============================================================
     PUERTA · solo el equipo entra
     ============================================================ */
  ({ usuario, perfil } = await sesionActual());

  if (!usuario){
    contenido.innerHTML = `
      <h1 class="titulo-pantalla">PANEL</h1>
      <p class="bajada">Entrá con la cuenta del equipo de la agrupación.</p>
      <div class="ficha">
        <form id="login">
          <div class="campo"><label for="correo">Correo</label>
            <input id="correo" type="email" autocomplete="email" required></div>
          <div class="campo"><label for="clave">Contraseña</label>
            <input id="clave" type="password" autocomplete="current-password" required></div>
          <button class="boton ancho" type="submit" id="btn">Entrar</button>
        </form>
        <div id="msj"></div>
      </div>`;
    document.getElementById('login').addEventListener('submit', async ev => {
      ev.preventDefault();
      const btn = document.getElementById('btn');
      btn.disabled = true; btn.textContent = 'Un segundo…';
      const { error } = await db.auth.signInWithPassword({
        email: document.getElementById('correo').value.trim(),
        password: document.getElementById('clave').value
      });
      if (error){
        btn.disabled = false; btn.textContent = 'Entrar';
        document.getElementById('msj').innerHTML =
          `<div class="aviso error">${esc(
             error.message === 'Invalid login credentials'
               ? 'El correo o la contraseña no coinciden.' : error.message)}</div>`;
        return;
      }
      location.reload();
    });
    return;
  }

  if (!esDelEquipo(perfil)){
    contenido.innerHTML = `
      <h1 class="titulo-pantalla">ACCESO<br>RESERVADO</h1>
      <p class="bajada">
        Tu cuenta (${esc(usuario.email)}) existe, pero no forma parte del equipo
        de la agrupación, así que no puede administrar contenido.
      </p>
      <a class="boton ancho" href="../">Volver a la app</a>
      <button class="boton ancho borde" id="salir" style="margin-top:10px">Cerrar sesión</button>`;
    document.getElementById('salir').onclick = async () => {
      await db.auth.signOut(); location.reload();
    };
    return;
  }

  /* ============================================================
     ARMADO DEL PANEL
     ============================================================ */
  contenido.innerHTML = `
    <h1 class="titulo-pantalla">PANEL</h1>
    <p class="bajada">${esc(usuario.email)} · equipo · <a href="../">ver la app</a></p>

    <div class="panel-marco">
      <nav class="panel-indice" aria-label="Secciones del panel">
        <!-- Con el índice abierto en la computadora son quince
             paradas de tabulador antes del contenido. Este enlace las
             saltea; no se ve hasta que se lo enfoca. -->
        <a class="saltar" href="#obra-titulo">Saltar al contenido de la sección</a>

        <button type="button" class="indice-abrir" id="abrir-indice"
                aria-expanded="false" aria-controls="indice-cuerpo">
          <span class="rotulo">Sección</span>
          <span class="actual" id="indice-actual"></span>
          <span class="flecha" aria-hidden="true">▾</span>
        </button>

        <div class="indice-cuerpo" id="indice-cuerpo" hidden>${htmlIndice()}</div>
      </nav>

      <div class="panel-obra">
        <header class="obra-cabeza" id="obra-cabeza"></header>
        <!-- «Trámite guardado» se escribía adentro de la lista y el
             lector de pantalla no lo nombraba nunca: quien no ve la
             pantalla no se enteraba de si había guardado. -->
        <div class="avisos-panel" id="avisos" role="status" aria-live="polite"></div>
        <div id="zona"></div>
      </div>
    </div>

    <button class="boton ancho borde" id="salir"
            style="margin-top:34px;max-width:280px">Cerrar sesión</button>`;

  document.getElementById('salir').onclick = async () => {
    await db.auth.signOut(); location.href = '../';
  };

  zona        = document.getElementById('zona');
  cabeza      = document.getElementById('obra-cabeza');
  cajaAvisos  = document.getElementById('avisos');
  btnIndice   = document.getElementById('abrir-indice');
  cuerpoIndice= document.getElementById('indice-cuerpo');

  /* En la computadora el índice está siempre abierto y el botón que lo
     abre no existe. De 1000 para abajo, se pliega. Es el mismo corte
     que el @media de la hoja de arriba: si uno cambia, cambia el otro.
     Quien abre y cierra es esto y no el CSS, porque el `hidden` del
     navegador es `display:none !important` y una regla no lo gana. */
  const anchoPc = window.matchMedia('(min-width:1000px)');
  const enComputadora = () => anchoPc.matches;

  function abrirIndice(abierto){
    btnIndice.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    cuerpoIndice.hidden = !abierto;
  }

  /* Al cargar, y cada vez que la ventana cruza los 1000: agrandar la
     ventana con el índice plegado dejaba la columna izquierda vacía. */
  function acomodarIndice(){ abrirIndice(enComputadora()); }
  anchoPc.addEventListener('change', acomodarIndice);
  acomodarIndice();

  btnIndice.addEventListener('click', () =>
    abrirIndice(btnIndice.getAttribute('aria-expanded') !== 'true'));

  /* Escape cierra y devuelve el foco al botón: si no, el foco se queda
     adentro de algo que ya no está en pantalla. */
  cuerpoIndice.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && !enComputadora()){
      abrirIndice(false); btnIndice.focus();
    }
  });

  cuerpoIndice.addEventListener('click', ev => {
    const b = ev.target.closest('.indice-item');
    if (!b) return;
    actual = b.dataset.p;
    if (!enComputadora()) abrirIndice(false);
    dibujar();
    /* El foco se va al título de la sección recién dibujada. Con el
       teclado y con lector de pantalla, elegir en el índice te deja
       parado en lo que elegiste y no de vuelta arriba de todo. */
    const h = document.getElementById('obra-titulo');
    if (h) h.focus();
  });

  /* ============================================================
     LA CABECERA DE CADA SECCIÓN

     Tres renglones fijos, siempre en el mismo orden: de qué grupo es,
     cómo se llama, qué se edita acá y dónde se ve en la app.
     ============================================================ */
  function pintarCabeza(){
    const x = seccion(actual);
    const g = grupoDe(actual);

    cabeza.innerHTML = `
      <p class="obra-ruta">${esc(g.nombre)}</p>
      <h2 id="obra-titulo" tabindex="-1">
        <span aria-hidden="true">${x.emoji}</span> ${esc(x.nombre)}</h2>
      <p class="obra-que">${esc(x.que)}</p>
      <p class="obra-donde">${x.enlace
        ? `Se ve en la app · <a href="${x.enlace}">${esc(x.donde)}</a>`
        : 'No se ve en la app: es una pantalla del equipo.'}</p>`;

    /* El índice y el desplegable dicen lo mismo que la cabecera */
    [...cuerpoIndice.querySelectorAll('.indice-item')].forEach(b => {
      if (b.dataset.p === actual) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    document.getElementById('indice-actual').textContent = x.nombre;
  }

  function dibujar(){
    pintarCabeza();
    cajaAvisos.innerHTML = '';
    /* Mientras carga, el lector de pantalla no lee los esqueletos
       como si fueran contenido. */
    zona.setAttribute('aria-busy', 'true');
    zona.innerHTML = '<div class="esq-tarjeta"><div class="esqueleto esq-linea titulo"></div><div class="esqueleto esq-linea"></div><div class="esqueleto esq-linea media"></div></div><div class="esq-tarjeta"><div class="esqueleto esq-linea titulo"></div><div class="esqueleto esq-linea"></div><div class="esqueleto esq-linea corta"></div></div>';
    Promise.resolve(({ tramites:vistaTramites, faq:vistaFaq, agenda:vistaAgenda, programas:vistaProgramas,
       materiales:vistaMateriales, materias:vistaMaterias, guia:vistaGuia, avisanos:vistaAvisanos,
       quienes:vistaQuienes, consejo:vistaConsejo, registro:vistaRegistro,
       categorias:vistaCategorias, catedras:vistaCatedras, riesgo:vistaRiesgo,
       cartografias:vistaCartografias, consejosmateria:vistaConsejosMateria,
       instagram:vistaInstagram, buzon:vistaBuzon, congreso:vistaCongreso,
       ingresantes:vistaIngresantes, previa:vistaPrevia }[actual])())
      /* SI LA VISTA SE CAE, QUE LO DIGA.
         Cuando una vista se rompe a mitad de camino —un archivo que no
         cargó, una tabla que no está— la promesa quedaba rechazada en
         silencio y la pantalla se quedaba en los esqueletos PARA
         SIEMPRE. Quien está del otro lado no ve un error: ve algo que
         carga y carga. Y no va a abrir la consola del navegador.
         Se descubrió el 20/9/2026 probando la vista del mapa de riesgo
         sin `mapa/capas.js`: «capaRiesgo is not defined», cero avisos,
         esqueletos eternos. */
      .catch(e => {
        zona.innerHTML = `<div class="aviso error">
            <strong>Esta sección no se pudo abrir.</strong><br>
            Probá recargar la página. Si sigue igual, contale a quien
            mantiene la app que dice: ${esc(e && e.message || e)}
          </div>`;
      })
      .finally(() => zona.removeAttribute('aria-busy'));
  }

  dibujar();

})();
