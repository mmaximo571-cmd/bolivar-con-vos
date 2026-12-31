/* El panel · las guías de las materias. */

/* ============================================================
   LAS GUÍAS DE LAS MATERIAS

   Cualquier materia puede tener la suya (desde el 28/12/2026; antes el
   editor solo abría la de Anatomofisiología). Se crea acá o desde
   «Materias».

   Un módulo por bloque, y adentro de cada módulo las listas van una
   por línea. Las líneas que empiezan con «>» son bibliografía
   obligatoria y las que empiezan con «+» son complementaria.
   ============================================================ */
function leerModulos(texto){
  return texto.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map((b, i) => {
    const lineas = b.split('\n').map(l => l.trim()).filter(Boolean);
    const cabeza = (lineas.shift() || '').split(/\s*[·;]\s*/);
    const mod = {
      numero: Number(cabeza[0]) || (i + 1),
      titulo: cabeza[1] || '',
      fechas: cabeza[2] || '',
      contenidos: [], obligatoria: [], complementaria: [], modelo: null
    };
    lineas.forEach(l => {
      if (l.charAt(0) === '>')      mod.obligatoria.push(l.slice(1).trim());
      else if (l.charAt(0) === '+') mod.complementaria.push(l.slice(1).trim());
      else                          mod.contenidos.push(l);
    });
    return mod;
  });
}

function escribirModulos(modulos){
  return (modulos || []).map(m =>
    [m.numero, m.titulo, m.fechas].filter(x => x !== '' && x != null).join(' · ') + '\n' +
    (m.contenidos    || []).join('\n') +
    ((m.obligatoria    || []).length ? '\n' + m.obligatoria.map(x => '> ' + x).join('\n') : '') +
    ((m.complementaria || []).length ? '\n' + m.complementaria.map(x => '+ ' + x).join('\n') : '')
  ).join('\n\n');
}

function leerParejas(texto, a, b){
  return texto.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const p = l.split(/\s*[·;]\s*/);
    const o = {}; o[a] = p[0] || ''; o[b] = p.slice(1).join(' · ');
    return o;
  });
}
function escribirParejas(filas, a, b){
  return (filas || []).map(f => [f[a], f[b]].filter(Boolean).join(' · ')).join('\n');
}

/* Cómo se aprueba: un bloque por forma de aprobar, con su nombre en el
   primer renglón y un requisito por línea. */
function leerAprobacion(texto){
  return texto.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => {
    const lineas = b.split('\n').map(l => l.trim()).filter(Boolean);
    return { titulo: lineas.shift(), requisitos: lineas };
  });
}
const escribirAprobacion = bloques => (bloques || []).map(b =>
  [b.titulo].concat(b.requisitos || []).join('\n')).join('\n\n');

/* La lista: las guías que hay, y elegir materia para empezar otra. */
async function vistaGuia(){
  const { data, error } = await db.from('guia_materia')
    .select('id,carrera,materia_cod,materia,publicado').order('carrera').order('materia');

  if (error){
    zona.innerHTML = /guia_materia/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr <b>sql/tabla-guia.sql</b> en el SQL Editor de Supabase.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  zona.innerHTML = `
    <div class="ficha">
      <div class="campo"><label for="g-materia">Empezar o editar la guía de…</label>
        <select id="g-materia"><option value="">Elegir materia…</option>
          ${PLANES_PANEL.map(p => `<optgroup label="${esc(p.nombre)}">
            ${materiasDePlan(p.id).map(m =>
              `<option value="${p.id}|${esc(m.cod)}">${esc(m.nombre)}</option>`).join('')}
          </optgroup>`).join('')}
        </select></div>
    </div>` +
    (data.length ? data.map((g, i) => `
      <button class="tarjeta" data-guia="${i}">
        <h3>${esc(g.materia)}</h3>
        <div class="meta"><span>${g.publicado ? 'Publicada' : 'Borrador'}</span></div>
      </button>`).join('')
    : '<div class="vacio">Todavía no hay ninguna guía.</div>');

  document.getElementById('g-materia').onchange = function(){
    if (!this.value) return;
    const [carrera, cod] = this.value.split('|');
    editarGuia(carreraBase(carrera), materiasDePlan(carrera).find(m => m.cod === cod), vistaGuia);
  };
  zona.querySelectorAll('[data-guia]').forEach(b => b.onclick = () => {
    const g = data[+b.dataset.guia];
    editarGuia(g.carrera, { cod: codigoDeGuia(g), nombre: g.materia }, vistaGuia);
  });
}

async function editarGuia(carrera, materia, volver){
  const { data, error } = await db.from('guia_materia').select('*').eq('carrera', carrera);
  if (error) return aviso('No se pudo abrir la guía: ' + error.message, 'error');
  const fila = data.find(x => codigoDeGuia(x) === materia.cod) || null;
  const g = fila || { bajada:'', equipo:[], modulos:[], fechas_clave:[], practicos:[],
                      aprobacion:[], publicado:false };
  const esAnatomo = carrera === 'fono' && materia.cod === '814';
  const area = (id, rotulo, ayuda, valor, alto = 90) => `
    <div class="campo"><label for="${id}">${rotulo}</label>
      ${ayuda ? `<p class="letra-chica" style="margin:0 0 6px">${ayuda}</p>` : ''}
      <textarea id="${id}" style="min-height:${alto}px">${esc(valor)}</textarea></div>`;

  zona.innerHTML = `
    <button class="mini" id="volver-guia">← Volver</button>
    <h3 class="titulo-pantalla" style="font-size:24px">GUÍA · ${esc(materia.nombre.toUpperCase())}</h3>
    ${esAnatomo ? `<div class="aviso error">
      <strong>Revisar el cronograma.</strong> El documento de la cátedra vino con la tabla de
      fechas desordenada. <b>Verificar las fechas con la cátedra.</b></div>` : ''}

    ${area('bajada', 'La frase de arriba', '', g.bajada || '', 80)}
    ${area('equipo', 'La cátedra', 'Una persona por línea: <code>Prof. Titular: Nombre</code>',
      (g.equipo || []).join('\n'))}
    <div class="campo"><label for="contacto">Contacto</label>
      <input id="contacto" value="${esc(g.contacto || '')}"></div>
    ${area('modulos', 'El programa',
      `Un módulo por bloque, separados con un renglón en blanco. El primer renglón es
       <code>número · título · fechas</code>; después, un tema por línea. Las que empiezan con
       <b>&gt;</b> son bibliografía obligatoria y con <b>+</b>, complementaria.`,
      escribirModulos(g.modulos), 340)}
    <div id="cuenta-modulos"></div>
    ${area('fechas', 'Fechas clave', 'Una por línea: <code>11/06 · Parcial integrador</code>',
      escribirParejas(g.fechas_clave, 'fecha', 'que'), 110)}
    ${area('practicos', 'Los prácticos obligatorios', 'Uno por línea: <code>Título · detalle</code>',
      escribirParejas(g.practicos, 'titulo', 'detalle'))}
    ${area('aprobacion', 'Cómo se aprueba',
      'Un bloque por forma de aprobar (Promoción, Final), separados con un renglón en blanco. El primer renglón es el nombre.',
      escribirAprobacion(g.aprobacion))}
    <div class="campo"><label for="publicado">¿Se ve en la app?</label>
      <select id="publicado">
        <option value="si"${g.publicado ? ' selected' : ''}>Sí, publicada</option>
        <option value="no"${g.publicado ? '' : ' selected'}>No, borrador</option>
      </select></div>

    <button class="boton ancho" id="guardar-guia">Guardar la guía</button>
    ${esAnatomo ? `<a class="boton borde ancho" href="../anatomo/" target="_blank" rel="noopener"
       style="margin-top:10px">Ver cómo quedó ↗</a>
    <p class="letra-chica" style="margin-top:12px">Los <b>modelos 3D</b> no se tocan desde acá:
       están atados a su licencia. Si se cambia el número de un módulo, su modelo se va con
       el número.</p>` : ''}`;

  const campo = document.getElementById('modulos');
  const cuenta = document.getElementById('cuenta-modulos');
  function verCuenta(){
    const m = leerModulos(campo.value);
    const sinTitulo = m.filter(x => !x.titulo).length;
    cuenta.innerHTML = !m.length ? '' :
      `<div class="aviso ${sinTitulo ? 'error' : 'ok'}">
           Van a quedar <b>${m.length}</b> módulo${m.length === 1 ? '' : 's'},
           con <b>${m.reduce((s, x) => s + x.contenidos.length, 0)}</b> temas y
           <b>${m.reduce((s, x) => s + x.obligatoria.length + x.complementaria.length, 0)}</b>
           textos de bibliografía.
           ${sinTitulo ? `<b>${sinTitulo}</b> sin título: el primer renglón va
             <b>número · título · fechas</b>.` : ''}
         </div>`;
  }
  campo.addEventListener('input', verCuenta);
  verCuenta();
  document.getElementById('volver-guia').onclick = volver;

  document.getElementById('guardar-guia').onclick = async function(){
    this.disabled = true; this.textContent = 'Guardando…';

    /* Los modelos 3D (`modelo` y los que siguen en `modelos`) y el
       enlace al visor de la app (`visor`, desde el 17/11/2026) se conservan: no se editan desde acá, así que se
       vuelven a pegar sobre los módulos por número. */
    const viejos = {}, visores = {}, otros = {};
    (g.modulos || []).forEach(m => {
      if (m.modelo) viejos[m.numero] = m.modelo;
      if (m.visor) visores[m.numero] = m.visor;
      if (Array.isArray(m.modelos) && m.modelos.length) otros[m.numero] = m.modelos;
    });
    const modulos = leerModulos(campo.value).map(m =>
      Object.assign(m, { modelo: viejos[m.numero] || null },
                       visores[m.numero] ? { visor: visores[m.numero] } : {},
                       otros[m.numero] ? { modelos: otros[m.numero] } : {}));

    const cambios = {
      bajada:       val('bajada'),
      equipo:       val('equipo').split('\n').map(l => l.trim()).filter(Boolean),
      contacto:     nulo('contacto'),
      modulos:      modulos,
      fechas_clave: leerParejas(val('fechas'), 'fecha', 'que'),
      practicos:    leerParejas(val('practicos'), 'titulo', 'detalle'),
      aprobacion:   leerAprobacion(val('aprobacion')),
      publicado:    val('publicado') === 'si'
    };
    const { data: guardada, error } = fila
      ? await db.from('guia_materia').update(cambios).eq('id', fila.id).select('id')
      : await db.from('guia_materia').insert(Object.assign({ carrera, materia_cod: materia.cod,
          materia: materia.nombre, anio_programa: new Date().getFullYear() }, cambios)).select('id');

    this.disabled = false; this.textContent = 'Guardar la guía';
    if (error || !guardada.length)
      return aviso('No se pudo guardar: ' + (error ? error.message : 'la base no cambió nada.'), 'error');
    /* La segunda vez tiene que editar esta, no crear otra. */
    await editarGuia(carrera, materia, volver);
    aviso(cambios.publicado ? 'Guía guardada y publicada.' : 'Guía guardada como borrador.', 'ok');
  };
}
