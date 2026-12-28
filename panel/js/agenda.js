/* El panel · la agenda. */

/* ============================================================
   AGENDA Y NOVEDADES
   ============================================================ */
async function vistaAgenda(){
  const { data, error } = await db.from('publicaciones')
    .select('*').order('creado_at', { ascending:false });
  if (error){ mostrarError(zona, error, 'cargar la agenda'); return; }

  /* LO QUE ESPERA VISTO BUENO, ARRIBA DE TODO.

     Los paros que llegan desde `cargar/` entran sin publicar, y un
     paro aprobado dos días tarde es un paro que no se avisó. Si la
     única forma de encontrarlos fuera buscarlos en la lista de abajo,
     la revisión sería un cajón donde las cosas se pierden. Por eso
     cuando hay algo esperando, esto es lo primero que se ve.

     Aprobar es UN botón: si costara lo mismo que cargar —el
     formulario de trece campos— nadie aprobaría. Para cambiarle algo
     está «Editar», que es el camino largo y a propósito. */
  const esperando = data.filter(p => !p.publicado && p.tipo === 'evento');

  zona.innerHTML = `
      ${esperando.length ? `
        <div class="ficha" id="bandeja">
          <h3>${esperando.length === 1
              ? 'Hay 1 cosa esperando que la aprueben'
              : `Hay ${esperando.length} cosas esperando que las aprueben`}</h3>
          <p class="bajada">Las cargó alguien de la agrupación. Hasta que no las
             publiques, en la app no se ven.</p>
          <div class="lista" style="margin-top:12px">
            ${esperando.map(p => `
              <div class="tarjeta ${esc(p.linea)} borrador">
                <h3>${esc(p.titulo)}</h3>
                <p>${esc(rangoLindo(p.fecha_desde, p.fecha_hasta) || 'Sin fecha')}${
                   p.hora ? ' · ' + esc(p.hora) : ''}${
                   p.lugar ? ' · ' + esc(p.lugar) : ''}</p>
                ${p.cuerpo ? `<p>${esc(p.cuerpo)}</p>` : ''}
                <div class="fila-item" style="margin-top:10px">
                  <button class="boton" data-publicar="${p.id}">Publicar</button>
                  <button class="mini" data-editar="${p.id}">Editar antes</button>
                  <button class="boton peligro" data-descartar="${p.id}">Descartar</button>
                </div>
              </div>`).join('')}
          </div>
        </div>` : ''}
      <button class="boton ancho" id="nuevo">+ Nueva publicación</button>
      <p class="bajada" style="margin-top:10px">
        Para un paro, un grupo de estudio o una actividad hay una pantalla corta
        que puede usar cualquiera de la agrupación: <a href="../cargar/">cargar</a>.
        Pide tres cosas y arma el resto sola. Desde el 30/9 lo que se carga ahí
        sale publicado y avisa solo al celular.
      </p>
      <div class="lista" style="margin-top:14px" id="lista"></div>`;
  document.getElementById('nuevo').onclick = () => formularioPublicacion(null);

  const bandeja = document.getElementById('bandeja');
  if (bandeja) bandeja.addEventListener('click', async ev => {
    const publicar  = ev.target.closest('[data-publicar]');
    const descartar = ev.target.closest('[data-descartar]');
    const editar    = ev.target.closest('[data-editar]');

    if (editar){
      formularioPublicacion(data.find(p => p.id === Number(editar.dataset.editar)));
      return;
    }
    if (publicar){
      publicar.disabled = true; publicar.textContent = 'Publicando…';
      const { error } = await db.from('publicaciones')
        .update({ publicado:true }).eq('id', Number(publicar.dataset.publicar));
      if (error){ mostrarError(zona, error, 'publicarlo'); return; }
      await vistaAgenda();
      aviso('Publicado. Ya se ve en la app.', 'ok');
      return;
    }
    if (descartar){
      /* Se pregunta porque no hay papelera: lo cargó otra persona y
         borrarlo por error es borrar su trabajo sin que se entere. */
      const fila = data.find(p => p.id === Number(descartar.dataset.descartar));
      if (!confirm(`¿Descartar «${fila.titulo}»? No se puede deshacer.`)) return;
      const { error } = await db.from('publicaciones')
        .delete().eq('id', Number(descartar.dataset.descartar));
      if (error){ mostrarError(zona, error, 'descartarlo'); return; }
      await vistaAgenda();
      aviso('Descartado.', 'ok');
    }
  });

  const lista = document.getElementById('lista');
  if (!data.length){
    lista.innerHTML = '<div class="vacio">Todavía no publicaste nada.</div>';
    return;
  }
  lista.innerHTML = data.map(p => `
      <div class="tarjeta ${esc(p.linea)} ${p.publicado ? '' : 'borrador'}">
        <div class="fila-item">
          <div class="crecer">
            <span class="etiqueta ${esc(p.linea)}">${esc(NOMBRE_LINEA[p.linea] || p.linea)}</span>
            ${p.categoria ? `<span class="etiqueta cat-${esc(p.categoria)}">${esc(p.categoria)}</span>` : ''}
            ${Array.isArray(p.carreras) && p.carreras.length ? `<span class="etiqueta">Solo ${esc(
            CARRERAS_APP.filter(c => p.carreras.indexOf(c.id) >= 0).map(c => c.corto).join(' y '))}</span>` : ''}
            <h3>${esc(p.titulo)}</h3>
            <p>${esc(rangoLindo(p.fecha_desde, p.fecha_hasta) || 'Sin fecha')}${p.publicado ? '' : ' · BORRADOR'}${
            p.suspendido ? ' · SUSPENDIDO' : ''}${
            p.alarma === 'inscripcion' ? ' · ALARMA: inscripción de ' + esc(p.periodo || '')
          : p.alarma === 'mesa'        ? ' · mesa de ' + esc(p.periodo || '')
          : ''}</p>
          </div>
          <button class="mini" data-editar="${p.id}"
                  aria-label="Editar la publicación ${esc(p.titulo)}">Editar</button>
        </div></div>`).join('');

  lista.addEventListener('click', ev => {
    const b = ev.target.closest('[data-editar]');
    if (b) formularioPublicacion(data.find(p => p.id === Number(b.dataset.editar)));
  });
}

/* `copia` (7/10/2026): se abre lleno con lo de otra publicación pero
   se guarda como una nueva. Las fechas llegan vacías a propósito: una
   copia con la fecha vieja se publicaría en el pasado sin que se note. */
function formularioPublicacion(p, copia){
  const esNuevo = !p || !!copia;
  p = p || { tipo:'novedad', categoria:'comunicado', linea:'info', publicado:true };

  /* Una fila vieja sin categoría se deduce igual que en la base. */
  const categoriaActual = p.categoria
    || (p.tipo === 'fecha' ? 'fecha' : p.tipo === 'novedad' ? 'comunicado'
        : p.linea === 'gremial' ? 'paro' : p.linea === 'saberes' ? 'grupo' : 'actividad');

  const opcion =(v, txt, actual) =>
    `<option value="${v}"${v === actual ? ' selected' : ''}>${esc(txt)}</option>`;

  zona.innerHTML = `
      <button class="mini" id="volver">← Volver a la lista</button>
      <h3 class="titulo-pantalla" style="font-size:24px">${copia ? 'COPIA' : esNuevo ? 'NUEVA PUBLICACIÓN' : 'EDITAR PUBLICACIÓN'}</h3>
      ${copia ? `<div class="aviso ok">Es una copia de «${esc(copia)}». Poné la fecha nueva y
        revisá el resto antes de guardar: se guarda como otra publicación.</div>` : ''}

      <div class="campo"><label for="titulo">Título *</label>
        <input id="titulo" value="${esc(p.titulo || '')}" placeholder="Mesa de finales de septiembre"></div>

      <!-- LA CATEGORÍA (30/9/2026) reemplaza al «Tipo»: es lo que ve la
           estudiante en el calendario y lo que decide qué canal de avisos
           suena. El tipo se deduce de acá al guardar (TIPO_DE_CATEGORIA). -->
      <div class="dos-columnas">
        <div class="campo"><label for="categoria">Categoría</label>
          <select id="categoria">
            ${opcion('comunicado','Comunicado (sin fecha propia)', categoriaActual)}
            ${opcion('fecha','Fecha académica', categoriaActual)}
            ${opcion('paro','Paro (avisa solo)', categoriaActual)}
            ${opcion('grupo','Grupo de estudio (avisa solo)', categoriaActual)}
            ${opcion('actividad','Actividad: charla, asamblea… (avisa sola)', categoriaActual)}
          </select></div>
        <div class="campo"><label for="linea">Línea editorial</label>
          <select id="linea">
            ${opcion('info','Info importante (rojo)', p.linea)}
            ${opcion('gremial','Gremial (turquesa)', p.linea)}
            ${opcion('saberes','Saberes colectivos (celeste)', p.linea)}
            ${opcion('frente','Frente político (negro)', p.linea)}
          </select></div>
      </div>

      <div class="dos-columnas">
        <div class="campo"><label for="materia">Materia (solo grupos de estudio)</label>
          <input id="materia" value="${esc(p.materia || '')}" maxlength="120"
                 placeholder="Trabajo Social I">
          <p class="letra-chica" style="margin:4px 0 0">Escrita como en el plan: con eso
            le suena el aviso a quien la cursa.</p></div>
        <div class="campo"><label for="suspendido">¿Se suspendió?</label>
          <select id="suspendido">
            <option value="no"${p.suspendido ? '' : ' selected'}>No, sigue en pie</option>
            <option value="si"${p.suspendido ? ' selected' : ''}>Sí: queda tachado y avisa</option>
          </select></div>
      </div>

      <!-- LA ALARMA DE LA PORTADA
           Esto es lo que hace que el inicio avise «faltan 4 días para
           anotarte». Hasta el 3/9/2026 se adivinaba del título, así que
           un título escrito distinto la apagaba sin avisarle a nadie.
           Ahora se elige acá. -->
      <div class="dos-columnas">
        <div class="campo"><label for="alarma">¿Alimenta la alarma de la portada?</label>
          <select id="alarma">
            <option value=""${p.alarma ? '' : ' selected'}>— Elegí —</option>
            ${opcion('inscripcion','Sí: es la INSCRIPCIÓN a una mesa', p.alarma)}
            ${opcion('mesa','Sí: es la MESA de examen', p.alarma)}
            ${opcion('ninguna','No tiene que ver con las mesas', p.alarma)}
          </select></div>
        <div class="campo"><label for="periodo">¿De qué mesa?</label>
          <input id="periodo" value="${esc(p.periodo || '')}" placeholder="septiembre"></div>
      </div>

      <div class="campo"><label for="cuerpo">Texto</label>
        <textarea id="cuerpo" style="min-height:120px">${esc(p.cuerpo || '')}</textarea></div>

      <div class="dos-columnas">
        <div class="campo"><label for="fecha_desde">Fecha (desde)</label>
          <input id="fecha_desde" type="date" value="${esc((p.fecha_desde || '').slice(0,10))}"></div>
        <div class="campo"><label for="fecha_hasta">Fecha (hasta)</label>
          <input id="fecha_hasta" type="date" value="${esc((p.fecha_hasta || '').slice(0,10))}"></div>
      </div>

      <div class="dos-columnas">
        <div class="campo"><label for="hora">Hora</label>
          <input id="hora" value="${esc(p.hora || '')}" placeholder="18:00"></div>
        <div class="campo"><label for="lugar">Lugar</label>
          <input id="lugar" value="${esc(p.lugar || '')}" placeholder="Aula 3"></div>
      </div>

      <div class="campo"><label for="imagen_url">Dirección de una imagen (opcional)</label>
        <input id="imagen_url" type="url" value="${esc(p.imagen_url || '')}" placeholder="https://…"></div>

      <div class="campo"><label for="link_url">Enlace (opcional)</label>
        <input id="link_url" type="url" value="${esc(p.link_url || '')}" placeholder="https://…"></div>

      <!-- PARA QUIÉN (17/11/2026). Ninguna marcada es para todas, que es
           lo de siempre. Con alguna, la campana, el inicio y Fechas se la
           esconden a quien eligió otra carrera en el teléfono. Las
           casillas pisan el estilo de .campo label, que es para rótulos. -->
      <div class="campo" role="group" aria-labelledby="carreras-rotulo">
        <label id="carreras-rotulo">¿Para qué carrera?</label>
        ${CARRERAS_APP.map(c => `
          <label class="fila-item" style="display:flex;gap:8px;margin:6px 0;text-transform:none;
                 letter-spacing:0;font-size:var(--letra-base);color:var(--texto)">
            <input type="checkbox" class="pub-carrera" value="${c.id}"
                   ${Array.isArray(p.carreras) && p.carreras.indexOf(c.id) >= 0 ? 'checked' : ''}>
            ${esc(c.corto)}</label>`).join('')}
        <small style="display:block;margin-top:6px;color:var(--texto-suave);
                      font-size:var(--letra-nota);line-height:1.45">
          Sin marcar ninguna, es para todas. Marcando alguna, la ve solo quien eligió
          esa carrera en el teléfono, y quien todavía no eligió ninguna. El aviso al
          celular todavía no sabe de carreras: con una carrera marcada no puede sonar.</small></div>

      <div class="campo"><label for="publicado">¿Se ve en la app?</label>
        <select id="publicado">
          <option value="si"${p.publicado ? ' selected' : ''}>Sí, publicada</option>
          <option value="no"${p.publicado ? '' : ' selected'}>No, borrador</option>
        </select></div>

      <!-- El timbre. Va último y viene en NO a propósito: es la única
           cosa del panel que le suena el teléfono a cuatro mil personas,
           y tiene que ser una decisión, no un descuido.
           Las mesas no se marcan acá: esas las avisa sola la alarma. -->
      <div class="campo"><label for="avisar">¿Le suena el teléfono a la gente?</label>
        <select id="avisar">
          <option value="no"${p.avisar ? '' : ' selected'}>No (lo normal)</option>
          <option value="si"${p.avisar ? ' selected' : ''}>Sí, avisar a quienes lo pidieron</option>
        </select>
        <small style="display:block;margin-top:6px;color:var(--texto-suave);
                      font-size:var(--letra-nota);line-height:1.45">
          Solo para lo que de verdad no se puede perder. El aviso sale una vez
          y vale 48 horas: pasadas esas, esta publicación ya no le suena a
          nadie, aunque quede marcada. Es para los comunicados: los paros, los
          grupos y las actividades avisan solos por su canal, y esta marca en
          ellos no hace nada.</small></div>

      <button class="boton ancho" id="guardar">Guardar</button>
      ${esNuevo ? '' : `<button class="boton ancho borde" id="duplicar" style="margin-top:10px">Duplicar con otra fecha</button>`}
      ${esNuevo ? '' : `<button class="boton ancho peligro" id="borrar" style="margin-top:10px">Eliminar</button>`}
      <div id="msj"></div>`;

  document.getElementById('volver').onclick = vistaAgenda;

  const btnDuplicar = document.getElementById('duplicar');
  if (btnDuplicar) btnDuplicar.onclick = () => {
    /* Sin el aviso ni la suspensión: la copia es otra cosa, y que le
       suene el teléfono a la gente tiene que volver a decidirse. */
    formularioPublicacion(Object.assign({}, p, {
      fecha_desde: null, fecha_hasta: null, suspendido: false, avisar: false
    }), p.titulo);
    window.scrollTo(0, 0);
  };

  document.getElementById('guardar').onclick = async function(){
    if (!val('titulo')){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">Falta el título.</div>';
      return;
    }
    const desde = nulo('fecha_desde'), hasta = nulo('fecha_hasta');
    if (desde && hasta && hasta < desde){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">La fecha «hasta» es anterior a la de «desde».</div>';
      return;
    }
    /* La alarma es lo más útil que hace la app, y lo que no se marca
       no avisa. Si el título habla de una mesa y nadie dijo qué es,
       se pregunta UNA vez: eligiendo «No tiene que ver con las
       mesas» queda decidido y no vuelve a molestar. */
    const alarma  = val('alarma');
    const periodo = nulo('periodo');
    if (!alarma && /^(inscripci[óo]n a la mesa|mesa de examen)/i.test(val('titulo'))){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">El título habla de una mesa, así que hace falta ' +
        'decir qué es en «¿Alimenta la alarma de la portada?». Si de verdad no tiene ' +
        'nada que ver, elegí esa opción y no se pregunta más.</div>';
      return;
    }
    if ((alarma === 'inscripcion' || alarma === 'mesa') && !periodo){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">Falta «¿De qué mesa?». Va el mes solo: septiembre.</div>';
      return;
    }

    /* Todas marcadas es lo mismo que ninguna: se guarda vacío, así una
       carrera nueva no queda afuera de algo que era para todas. */
    let carreras = [...document.querySelectorAll('.pub-carrera:checked')].map(x => x.value);
    if (carreras.length === CARRERAS_APP.length) carreras = [];
    if (carreras.length && val('avisar') === 'si'){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">El aviso al celular todavía no sabe de carreras: ' +
        'le sonaría a todas. O sacás la carrera, o elegís «No» en ' +
        '«¿Le suena el teléfono a la gente?».</div>';
      return;
    }

    this.disabled = true; this.textContent = 'Guardando…';

    const categoria = val('categoria');
    const TIPO_DE_CATEGORIA = { paro:'evento', grupo:'evento', actividad:'evento',
                                fecha:'fecha', comunicado:'novedad' };
    const fila = {
      titulo:      val('titulo'),
      categoria,
      tipo:        TIPO_DE_CATEGORIA[categoria] || 'novedad',
      linea:       val('linea'),
      materia:     categoria === 'grupo' ? nulo('materia') : null,
      suspendido:  val('suspendido') === 'si',
      alarma:      alarma || null,
      periodo:     (alarma === 'inscripcion' || alarma === 'mesa') ? periodo : null,
      cuerpo:      nulo('cuerpo'),
      fecha_desde: desde,
      fecha_hasta: hasta,
      hora:        nulo('hora'),
      lugar:       nulo('lugar'),
      imagen_url:  nulo('imagen_url'),
      link_url:    enlace('link_url'),
      publicado:   val('publicado') === 'si',
      avisar:      val('avisar') === 'si',
      carreras:    carreras.length ? carreras : null
    };

    const { error } = esNuevo
      ? await db.from('publicaciones').insert(fila)
      : await db.from('publicaciones').update(fila).eq('id', p.id);

    if (error){
      this.disabled = false; this.textContent = 'Guardar';
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo guardar: ${esc(error.message)}</div>`;
      return;
    }
    await vistaAgenda();
    aviso('Publicación guardada.', 'ok');
  };

  const btnBorrar = document.getElementById('borrar');
  if (btnBorrar) btnBorrar.onclick = async function(){
    if (!confirm('¿Eliminar «' + p.titulo + '»?')) return;
    this.disabled = true;
    const { error } = await db.from('publicaciones').delete().eq('id', p.id);
    if (error){
      this.disabled = false;
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo eliminar: ${esc(error.message)}</div>`;
      return;
    }
    await vistaAgenda();
    aviso('Publicación eliminada.', 'ok');
  };
}
