/* El panel · el mapa de riesgo y las cartografías. */

/* ============================================================
   MAPA DE RIESGO · lo que cargaron les estudiantes, antes de publicarse

   Nada aparece en el mapa público sin pasar por acá. Un punto dice
   «acá se inunda» o «acá hay un comedor» sobre una casa concreta: se
   mira que la descripción no tenga nombres de vecines y que el punto
   tenga sentido. Quién lo cargó no se ve ni acá (sql/tabla-riesgo.sql).
   ============================================================ */
async function vistaRiesgo(){
  const { data, error } = await db.from('reportes_riesgo')
    .select('id,capa,categoria,lat,lng,precision_m,origen_ubicacion,descripcion,estado,creado_en_dispositivo')
    .eq('estado', 'pendiente')
    .order('creado_en_dispositivo', { ascending:true })
    .limit(100);

  if (error){
    zona.innerHTML = /reportes_riesgo/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr <b>sql/tabla-riesgo.sql</b> en el SQL Editor de
             Supabase. Es una sola vez.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  zona.innerHTML = `
      <h3 class="titulo-pantalla" style="font-size:22px;margin-top:0">PARA REVISAR</h3>
      <p class="letra-chica">Los más viejos primero. «Ver dónde» abre el punto
        en OpenStreetMap. Rechazado no se borra: deja de verse y queda anotado.</p>
      ${data.length ? data.map(r => `
        <div class="tarjeta" style="margin-bottom:8px">
          <h3>${esc((capaRiesgo(r.capa) || {}).glifo || '')} ${esc(nombreCategoriaRiesgo(r.capa, r.categoria))}</h3>
          <p>${r.descripcion ? esc(r.descripcion) : '<i>Sin descripción</i>'}</p>
          <div class="meta">
            <span>${esc(fechaLinda(r.creado_en_dispositivo))}</span>
            <span>${r.origen_ubicacion === 'gps'
            ? 'GPS' + (r.precision_m ? ' ±' + Math.round(r.precision_m) + ' m' : '')
            : 'Marcado a mano'}</span>
            <a href="https://www.openstreetmap.org/?mlat=${r.lat}&mlon=${r.lng}#map=18/${r.lat}/${r.lng}"
               target="_blank" rel="noopener">Ver dónde ↗</a>
          </div>
          <div class="fila-item" style="gap:8px;margin-top:10px">
            <button class="boton" data-moderar="aprobado" data-id="${esc(r.id)}">Aprobar</button>
            <button class="boton borde" data-moderar="rechazado" data-id="${esc(r.id)}">Rechazar</button>
          </div>
        </div>`).join('')
    : `<div class="vacio">No hay reportes esperando revisión.</div>`}`;

  zona.onclick = async ev => {
    const b = ev.target.closest('[data-moderar]');
    if (!b) return;
    b.disabled = true;
    const { error } = await db.from('reportes_riesgo').update({
      estado: b.dataset.moderar, revisado_por: usuario.id, revisado_at: new Date().toISOString()
    }).eq('id', b.dataset.id);
    if (error){ b.disabled = false; aviso('No se pudo guardar: ' + error.message, 'error'); return; }
    zona.onclick = null;
    vistaRiesgo();
  };
}

/* ============================================================
   CARTOGRAFÍAS SOCIALES · los pedidos para publicar

   Un grupo arma su cartografía y quien coordina pide publicarla. Lo
   que llega acá es una FOTO del momento del pedido, sin quién dibujó
   qué (sql/tabla-cartografias.sql, tanda 3). Se lee como el mapa de
   riesgo: que los relatos no tengan nombres de vecines ni datos que
   identifiquen a alguien. «Ver en el mapa» la abre como se vería
   publicada. El motivo de un rechazo lo lee el grupo en su pantalla.
   ============================================================ */
async function vistaCartografias(){
  const [pe, pu] = await Promise.all([
    db.from('cartografia_pedidos')
      .select('cartografia, nombre, descripcion, foto, estado, motivo, pedida_at')
      .order('pedida_at', { ascending:true }).limit(50),
    db.from('cartografias_publicadas')
      .select('cartografia, nombre, publicada_at')
      .order('publicada_at', { ascending:false }).limit(100)
  ]);
  const error = pe.error || pu.error;
  if (error){
    zona.innerHTML = /cartografia/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr la tanda 3 de <b>sql/tabla-cartografias.sql</b> en
             el SQL Editor de Supabase.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  const nombreRef = (foto, id) => {
    const propia = ((foto && foto.referencias) || []).find(r => r.id === id);
    if (propia) return propia.nombre;
    const fija = (typeof REFERENCIAS_FIJAS !== 'undefined' ? REFERENCIAS_FIJAS : []).find(r => r.id === id);
    return fija ? fija.glifo + ' ' + fija.nombre : id;
  };
  const TIPO = { punto:'Lugar', linea:'Recorrido', zona:'Zona' };
  const esperando = (pe.data || []).filter(x => x.estado === 'esperando');

  zona.innerHTML = `
      <h3 class="titulo-pantalla" style="font-size:22px;margin-top:0">PARA REVISAR</h3>
      <p class="letra-chica">Los más viejos primero. Se publica exactamente esto: una foto
        del momento del pedido, sin quién dibujó qué. Lo que el grupo dibuje después no
        sale hasta otro pedido.</p>
      ${esperando.length ? esperando.map(x => {
      const rasgos = (x.foto && x.foto.features) || [];
      return `
        <div class="tarjeta" style="margin-bottom:10px">
          <h3>${esc(x.nombre)}</h3>
          ${x.descripcion ? `<p>${esc(x.descripcion)}</p>` : ''}
          <div class="meta">
            <span>Pedida el ${esc(fechaLinda(x.pedida_at))}</span>
            <span>${rasgos.length === 1 ? '1 cosa dibujada' : rasgos.length + ' cosas dibujadas'}</span>
            <a href="../cartografias/?revisar=${encodeURIComponent(x.cartografia)}" target="_blank" rel="noopener">Ver en el mapa ↗</a>
          </div>
          <details style="margin-top:8px">
            <summary>Leer lo que dice cada cosa</summary>
            <ul style="margin:8px 0 0;padding-left:18px">
              ${rasgos.map(f => { const p = f.properties || {}; return `
                <li style="margin-bottom:6px"><b>${esc(p.titulo || '')}</b>
                  <span class="letra-chica">· ${esc(nombreRef(x.foto, p.referencia))} · ${esc(TIPO[p.tipo] || '')}</span>
                  ${p.relato ? `<br>${esc(p.relato)}` : ''}</li>`; }).join('')}
            </ul>
          </details>
          <div class="fila-item" style="gap:8px;margin-top:10px">
            <button class="boton" data-carto="aprobar" data-id="${esc(x.cartografia)}">Publicar</button>
            <button class="boton borde" data-carto="rechazar" data-id="${esc(x.cartografia)}">Rechazar</button>
          </div>
        </div>`; }).join('')
    : `<div class="vacio">No hay cartografías esperando revisión.</div>`}

      <h3 class="titulo-pantalla" style="font-size:22px">PUBLICADAS</h3>
      ${(pu.data || []).length ? (pu.data || []).map(x => `
        <div class="tarjeta" style="margin-bottom:8px">
          <h3>${esc(x.nombre)}</h3>
          <div class="meta">
            <span>Desde el ${esc(fechaLinda(x.publicada_at))}</span>
            <a href="../cartografias/?ver=${encodeURIComponent(x.cartografia)}" target="_blank" rel="noopener">Ver ↗</a>
          </div>
          <div class="fila-item" style="gap:8px;margin-top:10px">
            <button class="boton borde" data-carto="despublicar" data-id="${esc(x.cartografia)}">Despublicar</button>
          </div>
        </div>`).join('')
    : `<div class="vacio">Todavía no hay ninguna publicada.</div>`}`;

  zona.onclick = async ev => {
    const b = ev.target.closest('[data-carto]');
    if (!b) return;
    const id = b.dataset.id, accion = b.dataset.carto;
    let r;
    if (accion === 'aprobar'){
      if (!confirm('¿Publicarla? Va a verse sin cuenta, tal como está en este pedido.')) return;
      b.disabled = true;
      r = await db.rpc('cartografia_aprobar', { p_cartografia: id });
    } else if (accion === 'rechazar'){
      const motivo = prompt('¿Por qué no se publica? El grupo lo lee en su pantalla (hasta 300 letras).', '');
      if (motivo === null) return;
      b.disabled = true;
      r = await db.rpc('cartografia_rechazar', { p_cartografia: id, p_motivo: motivo });
    } else {
      if (!confirm('¿Despublicarla? Deja de verse para todo el mundo. El grupo la conserva.')) return;
      b.disabled = true;
      r = await db.from('cartografias_publicadas').delete().eq('cartografia', id);
    }
    if (r.error){ b.disabled = false; aviso('No se pudo: ' + r.error.message, 'error'); return; }
    zona.onclick = null;
    vistaCartografias();
  };
}
