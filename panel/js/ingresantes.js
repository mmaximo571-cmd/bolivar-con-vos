/* El panel · ingresantes. */

/* ============================================================
   INGRESANTES 2027  ·  quién quiere entrar al grupo de WhatsApp

   Desde el 31/12/2026 `ingreso/#grupo` no pide datos: muestra el link
   del grupo, que se carga acá (sql/tabla-grupos.sql). La lista es la de
   quienes completaron el formulario de antes
   (sql/tabla-ingresantes.sql). Lo que hace falta para sumar a alguien: abrir el chat con un toque,
   copiar los números de una carrera de una vez (WhatsApp deja pegar
   varios al crear el grupo) y marcar a quién ya se sumó, así dos
   compañeras no le escriben dos veces a la misma persona.

   Se borra a mano, de a uno o todo junto (Máximo, 24/10/2026: sin
   fecha de borrado). Quien se anotó también se puede borrar sola
   desde su teléfono.
   ============================================================ */
const CARRERAS_INGRESO = { ts:'Trabajo Social', fono:'Fonoaudiología',
                           tgcr:'Gestión del Riesgo', nose:'Todavía no sabe' };
let filtroIngreso = { carrera:'todas', pendientes:false };

async function vistaIngresantes(){
  const { data, error } = await db.from('ingresantes').select('*').order('creado_at', { ascending:false });
  if (error){
    zona.innerHTML = /ingresantes/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr <b>sql/tabla-ingresantes.sql</b> en el SQL Editor de
             Supabase. Es una sola vez.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }
  const todos = data || [];
  const grupos = await db.from('grupos_whatsapp').select('*');
  const links = {};
  (grupos.data || []).forEach(g => { links[g.carrera] = g.link; });
  const deCarrera = k => todos.filter(x => x.carrera === k);
  const lista = todos.filter(x =>
    (filtroIngreso.carrera === 'todas' || x.carrera === filtroIngreso.carrera)
    && (!filtroIngreso.pendientes || !x.en_el_grupo));
  const sinSumar = lista.filter(x => !x.en_el_grupo);

  /* De dónde vienen: lo que no dice La Plata. Para saber si conviene
     armar un grupo de viaje o mandarles Cómo llegar. */
  const lejos = todos.filter(x => x.localidad && !/la plata|^lp$/i.test(x.localidad.trim()));
  const porLugar = {};
  lejos.forEach(x => {
    const l = x.localidad.trim().replace(/\s+/g, ' ');
    const k = l.toLowerCase();
    porLugar[k] = porLugar[k] || { nombre:l, n:0 };
    porLugar[k].n++;
  });
  const lugares = Object.values(porLugar).sort((a, b) => b.n - a.n).slice(0, 8)
    .map(l => `${esc(l.nombre)} (${l.n})`).join(' · ');

  const saludo = x => encodeURIComponent('¡Hola ' + x.nombre + '! Te escribo de La Bolívar: '
    + 'te anotaste en la app para el grupo de ingresantes 2027. Te paso el link: ' + (links[x.carrera] || ''));

  const cajaLinks = grupos.error
    ? `<div class="aviso">Para que entren al grupo apenas se anotan, hay que correr
         <b>sql/tabla-grupos.sql</b> en el SQL Editor de Supabase. Es una sola vez.</div>`
    : `<form id="links-grupos" style="margin:10px 0 18px">
         <p class="letra-chica">El link de invitación de cada grupo. Es el botón que abre
           Ingreso 2027. Vacío: se pide que escriban por Instagram.</p>
         ${Object.keys(CARRERAS_INGRESO).map(k => `
           <div class="campo"><label for="link-${k}">${esc(CARRERAS_INGRESO[k])}</label>
             <input id="link-${k}" name="${k}" type="url" inputmode="url" autocomplete="off"
               placeholder="https://chat.whatsapp.com/…" value="${esc(links[k] || '')}"></div>`).join('')}
         <button class="mini" type="submit">Guardar los links</button>
       </form>`;

  zona.innerHTML = `
      <h3 class="titulo-pantalla" style="font-size:22px;margin-top:0">INGRESANTES 2027</h3>
      <p class="letra-chica">Se anotaron <b>${todos.length}</b>
        (${todos.filter(x => x.en_el_grupo).length} ya en el grupo).
        ${Object.keys(CARRERAS_INGRESO).map(k => `${CARRERAS_INGRESO[k]}: <b>${deCarrera(k).length}</b>`).join(' · ')}</p>
      ${lejos.length ? `<p class="letra-chica">No son de La Plata: <b>${lejos.length}</b>. ${lugares}</p>` : ''}
      ${cajaLinks}

      <div class="chips" role="group" aria-label="Filtrar por carrera" style="margin-top:6px">
        ${['todas'].concat(Object.keys(CARRERAS_INGRESO)).map(k => `
          <button type="button" class="chip" data-carrera-ing="${k}"
            aria-pressed="${filtroIngreso.carrera === k}">${k === 'todas' ? 'Todas' : esc(CARRERAS_INGRESO[k])}</button>`).join('')}
        <button type="button" class="chip" data-pendientes aria-pressed="${filtroIngreso.pendientes}">Sin sumar</button>
      </div>

      <div style="margin:8px 0 14px">
        <button class="mini" id="copiar-numeros" ${sinSumar.length ? '' : 'disabled'}>
          Copiar los ${sinSumar.length} números sin sumar</button>
      </div>
      <div id="msj-ingresantes"></div>

      ${lista.length ? lista.map(x => `
        <div class="fila-item" style="border:1px solid var(--linea);border-radius:var(--radio-chico);padding:10px;margin-bottom:6px;gap:10px;align-items:flex-start;${x.en_el_grupo ? 'opacity:.6' : ''}">
          <div class="crecer">
            <div><b>${esc(x.nombre)}</b> · ${esc(CARRERAS_INGRESO[x.carrera] || x.carrera)}</div>
            <div class="letra-chica">+${esc(x.telefono)}${x.localidad ? ' · ' + esc(x.localidad) : ''} · ${esc(fechaLinda(x.creado_at))}</div>
            <label class="letra-chica" style="display:inline-flex;gap:6px;align-items:center;margin-top:6px;cursor:pointer">
              <input type="checkbox" data-en-grupo="${x.id}" ${x.en_el_grupo ? 'checked' : ''}> Ya está en el grupo</label>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px">
            <a class="mini" href="https://wa.me/${esc(x.telefono)}?text=${saludo(x)}" target="_blank" rel="noopener">Escribirle ↗</a>
            <button class="mini" data-borrar-ing="${x.id}">Borrar</button>
          </div>
        </div>`).join('')
    : `<div class="vacio">${todos.length ? 'Nadie con ese filtro.' : 'Todavía no se anotó nadie. El formulario de antes ya no está: ahora entran directo desde Ingreso 2027.'}</div>`}

      ${todos.length ? `
        <h3 class="titulo-pantalla" style="font-size:18px;margin-top:26px">BORRAR TODA LA LISTA</h3>
        <p class="letra-chica">Cuando los grupos ya estén armados. No se puede deshacer.</p>
        <button class="mini" id="borrar-todos">Borrar a les ${todos.length}</button>` : ''}`;

  const msj = t => { document.getElementById('msj-ingresantes').innerHTML = t; };

  const formLinks = document.getElementById('links-grupos');
  if (formLinks) formLinks.onsubmit = async ev => {
    ev.preventDefault();
    const boton = formLinks.querySelector('button');
    boton.disabled = true;
    const poner = [], sacar = [];
    Object.keys(CARRERAS_INGRESO).forEach(k => {
      const link = formLinks.elements[k].value.trim();
      if (link) poner.push({ carrera:k, link, actualizado_at:new Date().toISOString() });
      else sacar.push(k);
    });
    let err = null;
    if (poner.length) err = (await db.from('grupos_whatsapp').upsert(poner)).error;
    if (!err && sacar.length) err = (await db.from('grupos_whatsapp').delete().in('carrera', sacar)).error;
    if (err){
      boton.disabled = false;
      msj(`<div class="aviso error">No se pudo guardar. Cada link tiene que empezar con https://chat.whatsapp.com/ (${esc(err.message)})</div>`);
      return;
    }
    await vistaIngresantes();       // los saludos de la lista llevan el link
    msj('<div class="aviso ok">Links guardados.</div>');
  };

  zona.querySelectorAll('[data-carrera-ing]').forEach(b => {
    b.onclick = () => { filtroIngreso.carrera = b.dataset.carreraIng; vistaIngresantes(); };
  });
  zona.querySelector('[data-pendientes]').onclick = () => {
    filtroIngreso.pendientes = !filtroIngreso.pendientes; vistaIngresantes();
  };

  /* Un número por renglón, con el +: así lo pega WhatsApp Web al
     agregar participantes, y así también una agenda. */
  document.getElementById('copiar-numeros').onclick = async () => {
    const texto = sinSumar.map(x => '+' + x.telefono).join('\n');
    try {
      await navigator.clipboard.writeText(texto);
      msj(`<div class="aviso ok">Copiados ${sinSumar.length} números.</div>`);
    } catch(e){
      msj(`<div class="aviso">No se pudo copiar solo. Acá están para copiar a mano:<br><textarea readonly style="width:100%;min-height:120px">${esc(texto)}</textarea></div>`);
    }
  };

  zona.querySelectorAll('[data-en-grupo]').forEach(c => {
    c.onchange = async () => {
      c.disabled = true;
      const { error: err } = await db.from('ingresantes').update({ en_el_grupo: c.checked }).eq('id', Number(c.dataset.enGrupo));
      if (err){ c.checked = !c.checked; c.disabled = false; msj(`<div class="aviso error">No se pudo marcar: ${esc(err.message)}</div>`); return; }
      vistaIngresantes();
    };
  });

  zona.querySelectorAll('[data-borrar-ing]').forEach(b => {
    b.onclick = async () => {
      const x = todos.find(y => y.id === Number(b.dataset.borrarIng));
      if (!confirm('¿Borrar a ' + (x ? x.nombre : 'esta persona') + ' de la lista?')) return;
      b.disabled = true;
      const { error: err } = await db.from('ingresantes').delete().eq('id', Number(b.dataset.borrarIng));
      if (err){ b.disabled = false; msj(`<div class="aviso error">No se pudo borrar: ${esc(err.message)}</div>`); return; }
      vistaIngresantes();
    };
  });

  const todosBtn = document.getElementById('borrar-todos');
  if (todosBtn) todosBtn.onclick = async () => {
    const ok = prompt('Se borran les ' + todos.length + ' ingresantes y no se puede deshacer. Escribí BORRAR para confirmar.');
    if (ok !== 'BORRAR') return;
    todosBtn.disabled = true;
    const { error: err } = await db.from('ingresantes').delete().in('id', todos.map(x => x.id));
    if (err){ todosBtn.disabled = false; msj(`<div class="aviso error">No se pudo borrar: ${esc(err.message)}</div>`); return; }
    vistaIngresantes();
  };
}
