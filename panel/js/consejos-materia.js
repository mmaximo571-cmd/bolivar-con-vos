/* El panel · los consejos de quien ya cursó (sql/tabla-consejos-materia.sql).
   Se aprueban tal como llegaron o no salen: no se editan. */
async function vistaConsejosMateria(){
  const pedir = estado => db.from('consejos_materia')
    .select('id,carrera,materia_cod,texto,cursada_anio,estado,creado_at')
    .eq('estado', estado).order('creado_at', { ascending: estado === 'pendiente' }).limit(100);
  const [pe, pu] = await Promise.all([pedir('pendiente'), pedir('aprobado')]);
  const error = pe.error || pu.error;
  if (error){
    zona.innerHTML = /consejos_materia/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr <b>sql/tabla-consejos-materia.sql</b> en el SQL
             Editor de Supabase. Es una sola vez.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  const materias = todasLasMaterias();
  const nombreDe = c => (materias.find(m => m.carrera === c.carrera && m.cod === c.materia_cod)
    || { nombre: c.materia_cod }).nombre;
  const fila = (c, botones) => `
    <div class="tarjeta" style="margin-bottom:8px">
      <h3>${esc(nombreDe(c))}</h3>
      <p style="white-space:pre-line">${esc(c.texto)}</p>
      <div class="meta">
        <span>Llegó el ${esc(fechaLinda(c.creado_at))}</span>
        ${c.cursada_anio ? `<span>La cursó en ${esc(String(c.cursada_anio))}</span>` : ''}
        <a href="${esc(urlMateria('../', c.carrera, c.materia_cod))}" target="_blank" rel="noopener">Ver la materia ↗</a>
      </div>
      <div class="fila-item" style="gap:8px;margin-top:10px">${botones}</div>
    </div>`;
  const boton = (c, estado, texto, clase) =>
    `<button class="boton ${clase}" data-consejo="${estado}" data-id="${esc(String(c.id))}">${texto}</button>`;

  zona.innerHTML = `
      <h3 class="titulo-pantalla" style="font-size:22px;margin-top:0">PARA REVISAR</h3>
      <p class="letra-chica">Los más viejos primero. No se publica si nombra a una persona,
        insulta o da un dato que no se puede comprobar sobre una cátedra.
        Rechazado no se borra: deja de verse.</p>
      ${pe.data.length ? pe.data.map(c => fila(c,
          boton(c, 'aprobado', 'Publicar', '') + boton(c, 'rechazado', 'Rechazar', 'borde'))).join('')
        : `<div class="vacio">No hay consejos esperando revisión.</div>`}

      <h3 class="titulo-pantalla" style="font-size:22px">PUBLICADOS</h3>
      ${pu.data.length ? pu.data.map(c => fila(c,
          boton(c, 'rechazado', 'Sacar de la página', 'borde'))).join('')
        : `<div class="vacio">Todavía no hay ninguno publicado.</div>`}`;

  zona.onclick = async ev => {
    const b = ev.target.closest('[data-consejo]');
    if (!b) return;
    b.disabled = true;
    const { error } = await db.from('consejos_materia')
      .update({ estado: b.dataset.consejo }).eq('id', b.dataset.id);
    if (error){ b.disabled = false; aviso('No se pudo guardar: ' + error.message, 'error'); return; }
    zona.onclick = null;
    vistaConsejosMateria();
  };
}
