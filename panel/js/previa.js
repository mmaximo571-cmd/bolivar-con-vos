/* El panel · La Previa. */

/* Los números del juego y el premio (sql/tabla-previa.sql). Las
   preguntas se leen de `previa/preguntas.js` para mostrar el texto de
   las que más se fallan, no solo su id. */
async function vistaPrevia(){
  const [config, numeros, cupones] = await Promise.all([
    db.from('previa_config').select('*').eq('id', 1).maybeSingle(),
    db.from('previa_numeros').select('que, cuantos'),
    db.from('previa_cupones').select('codigo, creado_at, vence, usado_at').order('creado_at', { ascending:false })
  ]);
  const error = config.error || numeros.error || cupones.error;
  if (error){
    zona.innerHTML = /previa_/.test(error.message || '')
      ? `<div class="aviso error"><strong>Falta activar esta sección.</strong><br>
           Hay que correr <b>sql/tabla-previa.sql</b> en el SQL Editor de Supabase. Es una sola vez.</div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }
  const c = config.data || {};
  const lista = cupones.data || [];
  const total = {};
  (numeros.data || []).forEach(f => { total[f.que] = (total[f.que] || 0) + f.cuantos; });

  const falladas = (window.PREGUNTAS_PREVIA || [])
    .map(p => ({ p, salio: total['salio:' + p.id] || 0, fallo: total['fallo:' + p.id] || 0 }))
    .filter(x => x.fallo)
    .sort((a, b) => b.fallo / b.salio - a.fallo / a.salio || b.fallo - a.fallo)
    .slice(0, 10);

  const campo = (id, rotulo, valor, tipo) => `
    <div class="campo"><label for="pv-${id}">${rotulo}</label>
      <input id="pv-${id}" type="${tipo || 'text'}" value="${esc(valor ?? '')}"></div>`;

  zona.innerHTML = `
    <h3 class="titulo-pantalla" style="font-size:22px;margin-top:0">LA PREVIA</h3>
    <p class="letra-chica">Partidas empezadas: <b>${total.empezada || 0}</b> ·
      terminadas: <b>${total.terminada || 0}</b> ·
      cupones ganados: <b>${lista.length}</b> ·
      usados: <b>${lista.filter(x => x.usado_at).length}</b></p>

    <h3 class="titulo-pantalla" style="font-size:18px">LO QUE MÁS SE FALLA</h3>
    ${falladas.length ? `<ol class="letra-chica">${falladas.map(x =>
        `<li>${esc(x.p.pregunta)} <b>${x.fallo} de ${x.salio}</b></li>`).join('')}</ol>`
      : '<div class="vacio">Todavía no hay partidas con errores.</div>'}

    <h3 class="titulo-pantalla" style="font-size:18px;margin-top:24px">EL PREMIO</h3>
    <p class="letra-chica">Apagado, el juego anda igual y no menciona el descuento.
      Los campos vacíos no se muestran en el cupón.</p>
    <label class="letra-chica" style="display:flex;gap:8px;align-items:center;margin-bottom:12px">
      <input type="checkbox" id="pv-activo" ${c.premio_activo ? 'checked' : ''}> Premio activo</label>
    ${campo('vence', 'Vencimiento (obligatorio para prenderlo)', c.vence, 'date')}
    ${campo('incluye', 'Qué incluye el descuento', c.incluye)}
    ${campo('minimo', 'Mínimo de compra', c.minimo)}
    ${campo('dias', 'Días y horarios', c.dias_horarios)}
    ${campo('maximo', 'Cantidad máxima de cupones (vacío: sin tope)', c.maximo, 'number')}
    <button class="boton" type="button" id="pv-guardar">Guardar</button>
    <div id="pv-msj" role="status"></div>

    ${lista.length ? `<h3 class="titulo-pantalla" style="font-size:18px;margin-top:24px">CUPONES</h3>
      <ul class="letra-chica">${lista.slice(0, 100).map(x =>
        `<li><b>${esc(x.codigo)}</b> · ${esc(fechaLinda(x.creado_at))} · ${x.usado_at
          ? 'usado el ' + esc(new Date(x.usado_at).toLocaleString('es-AR')) : 'sin usar'}</li>`).join('')}</ul>` : ''}`;

  document.getElementById('pv-guardar').onclick = async function(){
    const msj = document.getElementById('pv-msj');
    const v = id => document.getElementById('pv-' + id).value.trim() || null;
    const activo = document.getElementById('pv-activo').checked;
    if (activo && !v('vence')){
      msj.innerHTML = '<div class="aviso error">Para prender el premio falta el vencimiento.</div>';
      return;
    }
    this.disabled = true;
    const { error: err } = await db.from('previa_config').update({
      premio_activo: activo, vence: v('vence'), incluye: v('incluye'), minimo: v('minimo'),
      dias_horarios: v('dias'), maximo: v('maximo') === null ? null : Number(v('maximo'))
    }).eq('id', 1);
    this.disabled = false;
    msj.innerHTML = err
      ? `<div class="aviso error">No se pudo guardar: ${esc(err.message)}</div>`
      : '<div class="aviso ok">Guardado.</div>';
  };
}
