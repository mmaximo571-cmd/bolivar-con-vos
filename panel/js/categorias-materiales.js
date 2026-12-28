/* El panel · categorías y materiales de Estudiemos. */

/* ============================================================
   CATEGORÍAS
   ============================================================ */
async function vistaCategorias(){
  await cargarCategorias();

  zona.innerHTML = `
      <p style="color:var(--texto-suave);font-size:var(--letra-densa);margin-top:0">
        Las categorías son los cuadraditos de la pantalla de inicio.</p>
      <div class="ficha">
        <div class="dos-columnas">
          <div class="campo"><label for="n-emoji">Emoji</label>
            <input id="n-emoji" value="📌" maxlength="4"></div>
          <div class="campo"><label for="n-orden">Orden</label>
            <input id="n-orden" type="number" value="${categorias.length + 1}"></div>
        </div>
        <div class="campo"><label for="n-nombre">Nombre de la categoría</label>
          <input id="n-nombre" placeholder="Becas y ayudas"></div>
        <div class="campo"><label for="n-seccion">¿En qué puerta va?</label>
          <select id="n-seccion">
            <option value="carrera">🎓 Mi carrera</option>
            <option value="derechos">⚖️ Mis derechos</option>
          </select></div>
        <button class="boton ancho" id="agregar">+ Agregar categoría</button>
      </div>
      <div class="lista" id="lista"></div>
      <div id="msj"></div>`;

  document.getElementById('agregar').onclick = async function(){
    const nombre = document.getElementById('n-nombre').value.trim();
    if (!nombre){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">Escribí un nombre.</div>';
      return;
    }
    this.disabled = true;
    const { error } = await db.from('categorias').insert({
      nombre,
      emoji:   document.getElementById('n-emoji').value.trim() || '📌',
      orden:   Number(document.getElementById('n-orden').value) || 0,
      seccion: document.getElementById('n-seccion').value
    });
    if (error){
      this.disabled = false;
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo agregar: ${esc(error.message)}</div>`;
      return;
    }
    vistaCategorias();
  };

  const lista = document.getElementById('lista');
  lista.innerHTML = Object.keys(NOMBRE_SECCION).map(s => {
    const suyas = categorias.filter(c => (c.seccion || 'carrera') === s);
    if (!suyas.length) return '';
    return `<div class="titulo-seccion" style="font-size:var(--letra-guia)">${esc(NOMBRE_SECCION[s].toUpperCase())}</div>` +
      suyas.map(c => `
          <div class="tarjeta">
            <div class="fila-item">
              <div class="crecer"><h3>${esc(c.emoji)} ${esc(c.nombre)}</h3>
                <p>Orden ${c.orden}</p></div>
              <button class="mini" data-mover="${c.id}">Mover</button>
              <button class="mini rojo" data-borrar="${c.id}">Eliminar</button>
            </div></div>`).join('');
  }).join('');

  lista.addEventListener('click', async ev => {
    /* Mover una categoría de una puerta a la otra */
    const m = ev.target.closest('[data-mover]');
    if (m){
      const c = categorias.find(x => x.id === Number(m.dataset.mover));
      const destino = (c.seccion || 'carrera') === 'carrera' ? 'derechos' : 'carrera';
      m.disabled = true;
      const { error } = await db.from('categorias').update({ seccion: destino }).eq('id', c.id);
      if (error){
        document.getElementById('msj').innerHTML =
          `<div class="aviso error">No se pudo mover: ${esc(error.message)}</div>`;
        m.disabled = false;
        return;
      }
      vistaCategorias();
      return;
    }

    const b = ev.target.closest('[data-borrar]');
    if (!b) return;
    const c = categorias.find(x => x.id === Number(b.dataset.borrar));
    if (!confirm('¿Eliminar «' + c.nombre + '»? Los trámites que la usaban quedan sin categoría.')) return;
    b.disabled = true;
    const { error } = await db.from('categorias').delete().eq('id', c.id);
    if (error){
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo eliminar: ${esc(error.message)}</div>`;
      b.disabled = false;
      return;
    }
    vistaCategorias();
  });
}


/* ============================================================
   ESTUDIEMOS · el material de los grupos de estudio
   ============================================================ */
const TIPOS_MATERIAL = {
  apunte:   'Apunte',
  resumen:  'Resumen',
  parcial:  'Parcial',
  programa: 'Programa',
  guia:     'Grupo de estudio',
  otro:     'Otro'
};

async function vistaMateriales(){
  const { data, error } = await db.from('materiales')
    .select('*').order('materia').order('orden').order('id');

  if (error){
    /* Si todavía no corrieron el SQL, lo decimos sin jerga */
    zona.innerHTML = /materiales/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr el archivo <b>sql/tabla-materiales.sql</b> en el
             SQL Editor de Supabase. Es una sola vez.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  zona.innerHTML =
    `<button class="boton ancho" id="nuevo">+ Subir material</button>
       <p class="letra-chica" style="margin-bottom:6px">
         Se agrupa por materia: escribí el nombre de la materia siempre igual
         para que quede todo junto.</p>` +
    (data.length ? data.map(m => `
        <button class="tarjeta" data-id="${m.id}">
          <h3>${esc(m.titulo)}</h3>
          <p>${esc(m.materia)}${m.catedra ? ' · ' + esc(m.catedra) : ''}</p>
          <div class="meta">
            <span>${esc(TIPOS_MATERIAL[m.tipo] || m.tipo)}</span>
            ${m.anio ? `<span>${m.anio}</span>` : ''}
            <span>${m.publicado ? 'Publicado' : 'Borrador'}</span>
            ${/^https?:\/\//i.test(m.link_url || '') ? '' : '<span>Sin enlace</span>'}
          </div>
        </button>`).join('')
      : `<div class="vacio">Todavía no hay material cargado.</div>`);

  document.getElementById('nuevo').onclick = () => formularioMaterial(null);
  zona.querySelectorAll('.tarjeta[data-id]').forEach(b => {
    b.onclick = () => formularioMaterial(data.find(x => x.id === Number(b.dataset.id)));
  });
}

function formularioMaterial(m){
  const esNuevo = !m;
  m = m || { publicado:true, orden:0, tipo:'apunte' };

  zona.innerHTML = `
      <button class="mini" id="volver">← Volver a la lista</button>
      <h3 class="titulo-pantalla" style="font-size:24px">${esNuevo ? 'SUBIR MATERIAL' : 'EDITAR MATERIAL'}</h3>

      <div class="campo"><label for="titulo">Título *</label>
        <input id="titulo" value="${esc(m.titulo || '')}"
          placeholder="Resumen de la unidad 3"></div>

      <div class="campo"><label for="materia">Materia *</label>
        <input id="materia" value="${esc(m.materia || '')}"
          placeholder="Trabajo Social I"
          list="materias-cargadas">
        <datalist id="materias-cargadas"></datalist></div>

      <div class="dos-columnas">
        <div class="campo"><label for="catedra">Cátedra</label>
          <input id="catedra" value="${esc(m.catedra || '')}" placeholder="Opcional"></div>
        <div class="campo"><label for="tipo">Tipo</label>
          <select id="tipo">${Object.keys(TIPOS_MATERIAL).map(k =>
          `<option value="${k}"${m.tipo === k ? ' selected' : ''}>${TIPOS_MATERIAL[k]}</option>`).join('')}
          </select></div>
      </div>

      <div class="campo"><label for="descripcion">De qué se trata</label>
        <textarea id="descripcion" style="min-height:90px"
          placeholder="Dos renglones: qué cubre, hasta dónde llega.">${esc(m.descripcion || '')}</textarea></div>

      <div class="campo"><label for="link_url">Enlace (Drive, PDF, lo que sea)</label>
        <input id="link_url" value="${esc(m.link_url || '')}" placeholder="https://..."></div>

      <div class="campo"><label for="link_titulo">Qué dice el botón</label>
        <input id="link_titulo" value="${esc(m.link_titulo || '')}"
          placeholder="Ver el resumen"></div>

      <div class="dos-columnas">
        <div class="campo"><label for="aporta">Quién lo compartió</label>
          <input id="aporta" value="${esc(m.aporta || '')}" placeholder="Opcional"></div>
        <div class="campo"><label for="anio">Año del material</label>
          <input id="anio" type="number" value="${m.anio || ''}" placeholder="2026"></div>
      </div>

      <div class="dos-columnas">
        <div class="campo"><label for="orden">Orden</label>
          <input id="orden" type="number" value="${Number(m.orden) || 0}"></div>
        <div class="campo"><label for="publicado">¿Se ve en la app?</label>
          <select id="publicado">
            <option value="si"${m.publicado ? ' selected' : ''}>Sí, publicado</option>
            <option value="no"${m.publicado ? '' : ' selected'}>No, borrador</option>
          </select></div>
      </div>

      <button class="boton ancho" id="guardar">Guardar</button>
      ${esNuevo ? '' : `<button class="boton ancho peligro" id="borrar" style="margin-top:10px">Eliminar</button>`}
      <div id="msj"></div>`;

  /* Las materias ya cargadas, para que se escriban siempre igual y
     no queden "Trabajo Social I" y "Trabajo social 1" separadas. */
  db.from('materiales').select('materia').then(({ data }) => {
    const lista = document.getElementById('materias-cargadas');
    if (!lista || !data) return;
    lista.innerHTML = [...new Set(data.map(x => x.materia))].sort()
      .map(x => `<option value="${esc(x)}">`).join('');
  });

  document.getElementById('volver').onclick = vistaMateriales;

  document.getElementById('guardar').onclick = async function(){
    if (!val('titulo') || !val('materia')){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">Falta el título o la materia.</div>';
      return;
    }
    this.disabled = true; this.textContent = 'Guardando…';
    const fila = {
      titulo:      val('titulo'),
      materia:     val('materia'),
      catedra:     nulo('catedra'),
      tipo:        val('tipo'),
      descripcion: nulo('descripcion'),
      link_url:    enlace('link_url'),
      link_titulo: nulo('link_titulo'),
      aporta:      nulo('aporta'),
      anio:        val('anio') ? Number(val('anio')) : null,
      orden:       Number(val('orden')) || 0,
      publicado:   val('publicado') === 'si'
    };
    const { error } = esNuevo
      ? await db.from('materiales').insert(fila)
      : await db.from('materiales').update(fila).eq('id', m.id);
    if (error){
      this.disabled = false; this.textContent = 'Guardar';
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo guardar: ${esc(error.message)}</div>`;
      return;
    }
    vistaMateriales();
  };

  const borrar = document.getElementById('borrar');
  if (borrar) borrar.onclick = async function(){
    if (!confirm('¿Eliminar este material? No se puede deshacer.')) return;
    const { error } = await db.from('materiales').delete().eq('id', m.id);
    if (error){
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo eliminar: ${esc(error.message)}</div>`;
      return;
    }
    vistaMateriales();
  };
}
