/* El panel · trámites y preguntas frecuentes. */

/* ============================================================
   TRÁMITES
   ============================================================ */
async function vistaTramites(){
  await cargarCategorias();
  const { data, error } = await db.from('tramites')
    .select('*').order('orden').order('id');
  if (error){ mostrarError(zona, error, 'cargar los trámites'); return; }

  zona.innerHTML = `
      <button class="boton ancho" id="nuevo">+ Nuevo trámite</button>
      <div class="lista" style="margin-top:14px" id="lista"></div>`;

  document.getElementById('nuevo').onclick = () => formularioTramite(null);

  const lista = document.getElementById('lista');
  if (!data.length){
    lista.innerHTML = '<div class="vacio">Todavía no hay trámites. Creá el primero.</div>';
    return;
  }
  lista.innerHTML = data.map(t => {
    const c = categorias.find(c => c.id === t.categoria_id);
    return `<div class="tarjeta ${t.publicado ? '' : 'borrador'}">
        <div class="fila-item">
          <div class="crecer">
            <h3>${esc(t.titulo)}</h3>
            <p>${c ? esc(c.emoji + ' ' + c.nombre) : 'Sin categoría'}${t.publicado ? '' : ' · BORRADOR'}</p>
          </div>
          <button class="mini" data-editar="${t.id}"
                  aria-label="Editar el trámite ${esc(t.titulo)}">Editar</button>
        </div></div>`;
  }).join('');

  lista.addEventListener('click', ev => {
    const b = ev.target.closest('[data-editar]');
    if (b) formularioTramite(data.find(t => t.id === Number(b.dataset.editar)));
  });
}

function formularioTramite(t){
  const esNuevo = !t;
  t = t || { pasos:[], publicado:true, orden:0 };

  zona.innerHTML = `
      <button class="mini" id="volver">← Volver a la lista</button>
      <h3 class="titulo-pantalla" style="font-size:24px">${esNuevo ? 'NUEVO TRÁMITE' : 'EDITAR TRÁMITE'}</h3>

      <div class="campo"><label for="titulo">Título *</label>
        <input id="titulo" value="${esc(t.titulo || '')}" placeholder="Inscripción a finales"></div>

      <div class="campo"><label for="resumen">Resumen corto</label>
        <textarea id="resumen" style="min-height:60px"
          placeholder="Una línea que se ve en la lista">${esc(t.resumen || '')}</textarea></div>

      <div class="campo"><label for="categoria">Categoría</label>
        <select id="categoria">${opcionesCategoria(t.categoria_id)}</select></div>

      <div class="campo"><label for="requisitos">Qué necesita el estudiante</label>
        <textarea id="requisitos" style="min-height:60px"
          placeholder="DNI, libreta, número de legajo…">${esc(t.requisitos || '')}</textarea></div>

      <div class="dos-columnas">
        <div class="campo"><label for="plazo">Cuándo</label>
          <input id="plazo" value="${esc(t.plazo || '')}" placeholder="Del 1 al 10 de cada mes"></div>
        <div class="campo"><label for="donde">Dónde</label>
          <input id="donde" value="${esc(t.donde || '')}" placeholder="Alumnos, planta baja"></div>
      </div>

      <div class="titulo-seccion" style="font-size:var(--letra-guia)">PASO A PASO</div>
      <div id="pasos"></div>
      <button class="mini" id="agregar-paso">+ Agregar paso</button>

      <div class="dos-columnas" style="margin-top:20px">
        <div class="campo"><label for="link_titulo">Texto del botón</label>
          <input id="link_titulo" value="${esc(t.link_titulo || '')}" placeholder="Ir al SIU Guaraní"></div>
        <!-- «text» y no «url»: desde el 6/9/2026 el enlace también puede
             ser una pantalla de esta app («/catedras/»), y type="url"
             marca eso como inválido. Con http:// adelante sale en
             pestaña nueva y con «↗»; sin eso, adentro de la app. -->
        <div class="campo"><label for="link_url">Enlace</label>
          <input id="link_url" type="text" value="${esc(t.link_url || '')}"
            placeholder="https://…  o  /catedras/"></div>
      </div>
      <p class="letra-chica" style="margin-top:-6px">
        Si el enlace lleva <b>afuera</b> va entero, con <code>https://</code>.
        Si lleva a <b>una pantalla de la app</b>, va la ruta sola
        (<code>/catedras/</code>): se abre adentro y no en una pestaña nueva.</p>

      <div class="campo"><label for="palabras_clave">Palabras clave para el buscador</label>
        <input id="palabras_clave" value="${esc(t.palabras_clave || '')}"
          placeholder="mesa, examen, anotarse, guarani"></div>

      <div class="dos-columnas">
        <div class="campo"><label for="orden">Orden en la lista</label>
          <input id="orden" type="number" value="${Number(t.orden) || 0}"></div>
        <div class="campo"><label for="publicado">¿Se ve en la app?</label>
          <select id="publicado">
            <option value="si"${t.publicado ? ' selected' : ''}>Sí, publicado</option>
            <option value="no"${t.publicado ? '' : ' selected'}>No, borrador</option>
          </select></div>
      </div>

      <button class="boton ancho" id="guardar" style="margin-top:8px">Guardar</button>
      ${esNuevo ? '' : `<button class="boton ancho peligro" id="borrar" style="margin-top:10px">Eliminar trámite</button>`}
      <div id="msj"></div>`;

  document.getElementById('volver').onclick = vistaTramites;

  /* --- editor de pasos --- */
  const cajaPasos = document.getElementById('pasos');
  function pintarPasos(pasos){
    cajaPasos.innerHTML = pasos.length ? '' :
      '<p style="color:var(--texto-suave);font-size:var(--letra-densa)">Sin pasos todavía.</p>';
    pasos.forEach((p, i) => {
      cajaPasos.insertAdjacentHTML('beforeend', `
          <div class="paso-editor" data-i="${i}">
            <div class="encabezado"><span>Paso ${i + 1}</span>
              <span>
                ${i > 0 ? '<button class="mini" data-sube="' + i +
                  '" aria-label="Subir el paso ' + (i + 1) + '">↑</button>' : ''}
                <button class="mini rojo" data-quita="${i}"
                  aria-label="Quitar el paso ${i + 1}">Quitar</button>
              </span></div>
            <div class="campo"><input class="p-titulo" value="${esc(p.titulo || '')}"
              placeholder="Qué hay que hacer"></div>
            <div class="campo"><textarea class="p-detalle" style="min-height:52px"
              placeholder="Aclaraciones (opcional)">${esc(p.detalle || '')}</textarea></div>
          </div>`);
    });
  }

  function leerPasos(){
    return [...cajaPasos.querySelectorAll('.paso-editor')].map(d => ({
      titulo:  d.querySelector('.p-titulo').value.trim(),
      detalle: d.querySelector('.p-detalle').value.trim()
    })).filter(p => p.titulo || p.detalle);
  }

  pintarPasos(Array.isArray(t.pasos) ? t.pasos : []);

  document.getElementById('agregar-paso').onclick = () =>
    pintarPasos([...leerPasos(), { titulo:'', detalle:'' }]);

  cajaPasos.addEventListener('click', ev => {
    const quita = ev.target.closest('[data-quita]');
    const sube  = ev.target.closest('[data-sube]');
    if (quita){
      const pasos = leerPasos();
      pasos.splice(Number(quita.dataset.quita), 1);
      pintarPasos(pasos);
    } else if (sube){
      const pasos = leerPasos();
      const i = Number(sube.dataset.sube);
      [pasos[i-1], pasos[i]] = [pasos[i], pasos[i-1]];
      pintarPasos(pasos);
    }
  });

  /* --- guardar --- */
  document.getElementById('guardar').onclick = async function(){
    if (!val('titulo')){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">Falta el título.</div>';
      return;
    }
    this.disabled = true; this.textContent = 'Guardando…';

    const fila = {
      titulo:         val('titulo'),
      resumen:        nulo('resumen'),
      categoria_id:   val('categoria') ? Number(val('categoria')) : null,
      requisitos:     nulo('requisitos'),
      plazo:          nulo('plazo'),
      donde:          nulo('donde'),
      link_titulo:    nulo('link_titulo'),
      link_url:       enlace('link_url'),
      palabras_clave: nulo('palabras_clave'),
      orden:          Number(val('orden')) || 0,
      publicado:      val('publicado') === 'si',
      pasos:          leerPasos()
    };

    const { error } = esNuevo
      ? await db.from('tramites').insert(fila)
      : await db.from('tramites').update(fila).eq('id', t.id);

    if (error){
      this.disabled = false; this.textContent = 'Guardar';
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo guardar: ${esc(error.message)}</div>`;
      return;
    }
    await vistaTramites();
    aviso('Trámite guardado.', 'ok');
  };

  const btnBorrar = document.getElementById('borrar');
  if (btnBorrar) btnBorrar.onclick = async function(){
    if (!confirm('¿Eliminar «' + t.titulo + '»? No se puede deshacer.')) return;
    this.disabled = true;
    const { error } = await db.from('tramites').delete().eq('id', t.id);
    if (error){
      this.disabled = false;
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo eliminar: ${esc(error.message)}</div>`;
      return;
    }
    await vistaTramites();
    aviso('Trámite eliminado.', 'ok');
  };
}

/* ============================================================
   PREGUNTAS FRECUENTES
   ============================================================ */
async function vistaFaq(){
  await cargarCategorias();
  const { data, error } = await db.from('faq').select('*').order('orden').order('id');
  if (error){ mostrarError(zona, error, 'cargar las preguntas'); return; }

  zona.innerHTML = `
      <button class="boton ancho" id="nuevo">+ Nueva pregunta</button>
      <div class="lista" style="margin-top:14px" id="lista"></div>`;
  document.getElementById('nuevo').onclick = () => formularioFaq(null);

  const lista = document.getElementById('lista');
  if (!data.length){
    lista.innerHTML = '<div class="vacio">Todavía no hay preguntas cargadas.</div>';
    return;
  }
  lista.innerHTML = data.map(f => `
      <div class="tarjeta ${f.publicado ? '' : 'borrador'}">
        <div class="fila-item">
          <div class="crecer"><h3>${esc(f.pregunta)}</h3>
            <p>${esc(f.respuesta.slice(0,90))}${f.respuesta.length > 90 ? '…' : ''}</p></div>
          <button class="mini" data-editar="${f.id}"
                  aria-label="Editar la pregunta ${esc(f.pregunta)}">Editar</button>
        </div></div>`).join('');

  lista.addEventListener('click', ev => {
    const b = ev.target.closest('[data-editar]');
    if (b) formularioFaq(data.find(f => f.id === Number(b.dataset.editar)));
  });
}

function formularioFaq(f){
  const esNuevo = !f;
  f = f || { publicado:true, orden:0 };

  zona.innerHTML = `
      <button class="mini" id="volver">← Volver a la lista</button>
      <h3 class="titulo-pantalla" style="font-size:24px">${esNuevo ? 'NUEVA PREGUNTA' : 'EDITAR PREGUNTA'}</h3>

      <div class="campo"><label for="pregunta">Pregunta *</label>
        <input id="pregunta" value="${esc(f.pregunta || '')}"
          placeholder="¿Cuántas veces puedo rendir un final?"></div>

      <div class="campo"><label for="respuesta">Respuesta *</label>
        <textarea id="respuesta" style="min-height:120px">${esc(f.respuesta || '')}</textarea></div>

      <div class="campo"><label for="categoria">Categoría</label>
        <select id="categoria">${opcionesCategoria(f.categoria_id)}</select></div>

      <div class="dos-columnas">
        <div class="campo"><label for="orden">Orden</label>
          <input id="orden" type="number" value="${Number(f.orden) || 0}"></div>
        <div class="campo"><label for="publicado">¿Se ve en la app?</label>
          <select id="publicado">
            <option value="si"${f.publicado ? ' selected' : ''}>Sí, publicada</option>
            <option value="no"${f.publicado ? '' : ' selected'}>No, borrador</option>
          </select></div>
      </div>

      <button class="boton ancho" id="guardar">Guardar</button>
      ${esNuevo ? '' : `<button class="boton ancho peligro" id="borrar" style="margin-top:10px">Eliminar</button>`}
      <div id="msj"></div>`;

  document.getElementById('volver').onclick = vistaFaq;

  document.getElementById('guardar').onclick = async function(){
    if (!val('pregunta') || !val('respuesta')){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">Falta la pregunta o la respuesta.</div>';
      return;
    }
    this.disabled = true; this.textContent = 'Guardando…';
    const fila = {
      pregunta:     val('pregunta'),
      respuesta:    val('respuesta'),
      categoria_id: val('categoria') ? Number(val('categoria')) : null,
      orden:        Number(val('orden')) || 0,
      publicado:    val('publicado') === 'si'
    };
    const { error } = esNuevo
      ? await db.from('faq').insert(fila)
      : await db.from('faq').update(fila).eq('id', f.id);
    if (error){
      this.disabled = false; this.textContent = 'Guardar';
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo guardar: ${esc(error.message)}</div>`;
      return;
    }
    await vistaFaq();
    aviso('Pregunta guardada.', 'ok');
  };

  const btnBorrar = document.getElementById('borrar');
  if (btnBorrar) btnBorrar.onclick = async function(){
    if (!confirm('¿Eliminar esta pregunta?')) return;
    this.disabled = true;
    const { error } = await db.from('faq').delete().eq('id', f.id);
    if (error){
      this.disabled = false;
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo eliminar: ${esc(error.message)}</div>`;
      return;
    }
    await vistaFaq();
    aviso('Pregunta eliminada.', 'ok');
  };
}
