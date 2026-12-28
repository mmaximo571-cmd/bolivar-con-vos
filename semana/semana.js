/* BOCETO DE «MI SEMANA» (28/12/2026). Para probar la idea, no para publicar.
   Los horarios son los de 2026 (donde-curso/horarios.csv): en 2027 cambian.
   Todo queda en el teléfono, sin cuenta. */
(async function miSemana(){
  'use strict';
  const LLAVE = 'bolivar-boceto-semana';
  const DIAS = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const CARRERAS = {
    'Lic. en Trabajo Social':'Trabajo Social',
    'Profesorado en Trabajo Social':'Profesorado',
    'Tecn. en Gestión Com. del Riesgo':'Gestión del Riesgo',
    'Lic. en Fonoaudiología':'Fonoaudiología'
  };
  const caja = document.getElementById('s');
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => (
    {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dato = v => { v = (v || '').trim(); return v === '-' ? '' : v; };

  function leerCSV(texto){
    const filas = []; let fila = [], campo = '', entre = false;
    texto = texto.replace(/^\uFEFF/, '');
    for (let i = 0; i < texto.length; i++){
      const ch = texto[i];
      if (entre){
        if (ch === '"' && texto[i+1] === '"'){ campo += '"'; i++; }
        else if (ch === '"') entre = false;
        else campo += ch;
      } else if (ch === '"') entre = true;
      else if (ch === ',') { fila.push(campo); campo = ''; }
      else if (ch === '\n' || ch === '\r'){
        if (ch === '\r' && texto[i+1] === '\n') i++;
        fila.push(campo); filas.push(fila); fila = []; campo = '';
      } else campo += ch;
    }
    if (campo || fila.length){ fila.push(campo); filas.push(fila); }
    return filas.filter(f => f.some(x => x.trim()));
  }

  let clases;
  try {
    const r = await fetch('../donde-curso/horarios.csv');
    if (!r.ok) throw new Error(r.status);
    clases = leerCSV(await r.text()).slice(1).map(f => ({
      carrera:dato(f[0]), anio:dato(f[1]), materia:dato(f[3]), tipo:dato(f[5]),
      dia:dato(f[6]), ini:dato(f[7]), fin:dato(f[8]), aula:dato(f[9])
    })).filter(c => c.materia && c.dia);
  } catch(e){
    caja.innerHTML = '<p class="s-caja">No pudimos traer los horarios. Probá de nuevo.</p>';
    return;
  }
  clases.forEach(c => { c.id = [c.carrera,c.materia,c.tipo,c.dia,c.ini,c.aula].join('|'); });

  let yo = { carrera:'', anio:'', ids:[], faltas:{} };
  try { Object.assign(yo, JSON.parse(localStorage.getItem(LLAVE)) || {}); } catch(e){}
  const guardar = () => { try { localStorage.setItem(LLAVE, JSON.stringify(yo)); } catch(e){} };
  const mias = () => clases.filter(c => yo.ids.includes(c.id))
    .sort((a,b) => DIAS.indexOf(a.dia) - DIAS.indexOf(b.dia) || a.ini.localeCompare(b.ini));

  /* Lo que viene, de la base. Si no responde, la semana se ve igual. */
  const ahora = new Intl.DateTimeFormat('en-CA', { timeZone:'America/Argentina/Buenos_Aires' }).format(new Date());
  let vienen = [], sinFechas = true;
  try {
    const db = window.datosBolivar.crearCliente(window.BOLIVAR_CONFIG.url, window.BOLIVAR_CONFIG.anonKey);
    const { data, error } = await db.from('publicaciones')
      .select('titulo,fecha_desde,fecha_hasta,categoria,carreras,suspendido')
      .eq('publicado', true).order('fecha_desde', { ascending:true });
    sinFechas = !!error;
    vienen = (data || []).filter(p => !p.suspendido && p.fecha_desde && (p.fecha_hasta || p.fecha_desde) >= ahora);
  } catch(e){}

  const fechaCorta = f => new Date(f + 'T12:00:00').toLocaleDateString('es-AR', { day:'numeric', month:'long' });
  const faltanDias = f => Math.round((new Date(f) - new Date(ahora)) / 86400000);
  const diaDeHoy = () => DIAS[new Date(ahora + 'T12:00:00').getDay() - 1] || '';
  let verDia = '';   /* para probar en vacaciones: mirar la app como si fuera otro día */

  const tarjetaClase = c => `<div class="s-caja s-clase">
    <div class="s-hora">${esc(c.ini)}<small>${esc(c.fin)}</small></div>
    <div><strong>${esc(c.materia)}</strong><span class="s-suave">${esc(c.tipo)}</span>
    <span class="s-aula">${esc(c.aula || 'Aula a confirmar')}</span></div></div>`;

  function elegirCarrera(){
    const carreras = [...new Set(clases.map(c => c.carrera))];
    const anios = [...new Set(clases.filter(c => c.carrera === yo.carrera).map(c => c.anio))].sort();
    caja.innerHTML = `
      <div class="s-tapa"><h1>Armá tu semana</h1><p>Sin cuenta. Queda en este teléfono.</p></div>
      <h2>Tu carrera</h2>
      <div class="chips">${carreras.map(k => `<button class="chip" data-carrera="${esc(k)}" aria-pressed="${k === yo.carrera}">${esc(CARRERAS[k] || k)}</button>`).join('')}</div>
      ${yo.carrera ? `<h2>Tu año</h2><div class="chips">${anios.map(a => `<button class="chip" data-anio="${esc(a)}" aria-pressed="false">${esc(a)}</button>`).join('')}</div>` : ''}`;
  }

  function elegirMaterias(){
    const deAnio = clases.filter(c => c.carrera === yo.carrera && c.anio === yo.anio);
    const materias = [...new Set(deAnio.map(c => c.materia))];
    caja.innerHTML = `
      <div class="s-tapa"><h1>Tus comisiones</h1><p>Tocá las que cursás.</p></div>
      ${materias.map(m => `<h2>${esc(m)}</h2>${deAnio.filter(c => c.materia === m).map(c =>
        `<button class="s-caja s-opcion" data-id="${esc(c.id)}" aria-pressed="${yo.ids.includes(c.id)}">
          <strong>${esc(c.dia)} ${esc(c.ini)} a ${esc(c.fin)}</strong><br>
          <span class="s-suave">${esc(c.tipo)} · ${esc(c.aula || 'aula a confirmar')}</span></button>`).join('')}`).join('')}
      <div class="s-fija"><button class="boton oscuro ancho" id="listo">Ver mi semana</button>
      <button class="boton borde ancho s-boton" id="volver">Cambiar carrera o año</button></div>`;
  }

  function semana(){
    const lista = mias();
    const hoy = verDia || diaDeHoy();
    const deHoy = lista.filter(c => c.dia === hoy);
    const paro = !verDia && vienen.find(p => p.categoria === 'paro' && p.fecha_desde <= ahora);
    /* Lo de «todas las carreras» viene sin carrera; lo de otra no se muestra. */
    const sigla = { 'Lic. en Trabajo Social':'ts', 'Profesorado en Trabajo Social':'ts',
      'Tecn. en Gestión Com. del Riesgo':'tgcr', 'Lic. en Fonoaudiología':'fono' }[yo.carrera];
    const proximas = vienen.filter(p => !p.carreras || p.carreras.includes(sigla)).slice(0,3);
    const materias = [...new Set(lista.map(c => c.materia))];
    caja.innerHTML = `
      <div class="s-tapa"><h1>Mi semana</h1><p>${esc(CARRERAS[yo.carrera] || '')} · ${esc(yo.anio)}</p></div>
      <p class="s-suave">Probar otro día:</p>
      <div class="chips">${DIAS.slice(0,5).map(d => `<button class="chip" data-dia="${d}" aria-pressed="${d === hoy}">${d.slice(0,3)}</button>`).join('')}</div>
      <h2>${esc(hoy || 'Hoy')}</h2>
      ${paro ? `<div class="s-caja paro"><strong>Hay paro: ${esc(paro.titulo)}</strong><div class="s-suave">Fijate con tu cátedra si se da la clase.</div></div>` : ''}
      ${deHoy.length ? deHoy.map(tarjetaClase).join('') : '<div class="s-caja">Este día no cursás.</div>'}
      <h2>Lo que viene</h2>
      ${proximas.length ? proximas.map(p => { const n = faltanDias(p.fecha_desde); return `<div class="s-caja s-fila"><div><strong>${esc(p.titulo)}</strong><div class="s-suave">${esc(fechaCorta(p.fecha_desde))}</div></div><span class="s-suave">${n > 0 ? 'en ' + n + (n === 1 ? ' día' : ' días') : 'ahora'}</span></div>`; }).join('') : `<div class="s-caja">${sinFechas ? 'No pudimos traer las fechas.' : 'No hay fechas cargadas.'}</div>`}
      <h2>Tus faltas</h2>
      ${materias.map(m => { const n = yo.faltas[m] || 0; return `<div class="s-caja s-fila"><div><strong>${esc(m)}</strong><div class="s-suave">${n} ${n === 1 ? 'falta' : 'faltas'}</div></div>
        <div class="s-botones"><button class="boton borde s-mas" data-menos="${esc(m)}" aria-label="Quitar una falta de ${esc(m)}">−</button>
        <button class="boton borde s-mas" data-mas="${esc(m)}" aria-label="Sumar una falta de ${esc(m)}">+</button></div></div>`; }).join('')}
      <h2>Toda la semana</h2>
      ${DIAS.map(d => { const cs = lista.filter(c => c.dia === d); return cs.length ? `<p class="s-suave">${d}</p>${cs.map(tarjetaClase).join('')}` : ''; }).join('')}
      <button class="boton oscuro ancho s-boton" id="compartir">Compartir mi semana</button>
      <button class="boton borde ancho s-boton" id="cambiar">Cambiar mis materias</button>
      <p class="s-aviso">Boceto de prueba. Los horarios son los de 2026.</p>`;
  }

  /* La imagen para la historia o el grupo. Sin nombre ni datos de nadie. */
  function compartir(){
    const lista = mias();
    const lienzo = document.createElement('canvas');
    lienzo.width = 1080; lienzo.height = 1920;
    const x = lienzo.getContext('2d');
    x.fillStyle = '#F9E830'; x.fillRect(0,0,1080,1920);
    x.fillStyle = '#000'; x.font = '110px "Archivo Black", sans-serif';
    x.fillText('MI SEMANA', 70, 190);
    let y = 300;
    const alto = Math.min(150, Math.floor(1440 / Math.max(1, lista.length)));
    const recortar = (t, ancho) => { while (t.length > 3 && x.measureText(t).width > ancho) t = t.slice(0,-2) + '…'; return t; };
    lista.forEach(c => {
      x.font = 'bold ' + Math.round(alto * .27) + 'px Roboto, sans-serif';
      x.fillText(`${c.dia} ${c.ini} · ${c.aula || 'aula a confirmar'}`, 70, y);
      x.font = Math.round(alto * .27) + 'px Roboto, sans-serif';
      x.fillText(recortar(c.materia, 940), 70, y + alto * .34);
      y += alto;
    });
    x.font = '44px "Archivo Black", sans-serif';
    x.fillText('labolivarconvos.ar', 70, 1840);
    lienzo.toBlob(async b => {
      const archivo = new File([b], 'mi-semana.png', { type:'image/png' });
      if (navigator.canShare && navigator.canShare({ files:[archivo] })){
        try { await navigator.share({ files:[archivo] }); } catch(e){}
        return;
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = 'mi-semana.png'; a.click();
    });
  }

  const pintar = () => !yo.anio ? elegirCarrera() : yo.listo ? semana() : elegirMaterias();

  caja.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.carrera){ Object.assign(yo, { carrera:d.carrera, anio:'', ids:[], faltas:{}, listo:false }); }
    else if (d.anio){ yo.anio = d.anio; }
    else if (d.id){
      yo.ids = yo.ids.includes(d.id) ? yo.ids.filter(i => i !== d.id) : yo.ids.concat(d.id);
      b.setAttribute('aria-pressed', yo.ids.includes(d.id)); guardar(); return;
    }
    else if (d.dia){ verDia = d.dia === diaDeHoy() ? '' : d.dia; }
    else if (d.mas){ yo.faltas[d.mas] = (yo.faltas[d.mas] || 0) + 1; }
    else if (d.menos){ yo.faltas[d.menos] = Math.max(0, (yo.faltas[d.menos] || 0) - 1); }
    else if (b.id === 'listo'){ if (!yo.ids.length) return; yo.listo = true; }
    else if (b.id === 'volver'){ Object.assign(yo, { anio:'', listo:false }); }
    else if (b.id === 'cambiar'){ yo.listo = false; }
    else if (b.id === 'compartir'){ compartir(); return; }
    else return;
    guardar(); pintar(); if (!d.mas && !d.menos) scrollTo(0,0);
  });

  pintar();
})();
