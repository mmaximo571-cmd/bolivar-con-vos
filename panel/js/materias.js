/* El panel · el tablero de materias: qué tiene cargado cada una y qué le
   falta. Desde acá se cargan sus horarios y su guía. */

const PLANES_PANEL = [
  { id:'ts',   nombre:'Trabajo Social', plan:'PLAN_TS' },
  { id:'prof', nombre:'Profesorado',    plan:'PLAN_PROF' },
  { id:'tgcr', nombre:'Riesgo',         plan:'PLAN_TGCR' },
  { id:'fono', nombre:'Fonoaudiología', plan:'PLAN_FONO' }
];
let carreraTablero = 'ts';
let datosTablero = null;

const nombreSuelto = t => normalizar(t).replace(/[^a-z0-9]+/g, ' ').trim();
/* El Profesorado es un plan aparte, pero cátedras, programas y guías lo
   guardan como Trabajo Social (ver carrera/plan-prof.js). */
const carreraBase = id => id === 'prof' ? 'ts' : id;

function materiasDePlan(id){
  const p = PLANES_PANEL.find(x => x.id === id);
  return p && window[p.plan] ? window[p.plan].materias : [];
}

/* Por código, y si no hay o no existe, por nombre. */
function buscarMateriaPlan(carrera, cod, nombre){
  const lista = materiasDePlan(carrera);
  return lista.find(m => m.cod === cod) ||
    lista.find(m => nombreSuelto(m.nombre) === nombreSuelto(nombre)) || null;
}

/* La guía de Anatomo nació con el 812; el suyo es el 814 (el SQL de
   horarios lo corrige, y hasta entonces se lee igual). */
const codigoDeGuia = g => g.carrera === 'fono' && g.materia_cod === '812' &&
  /^anatomo/i.test(g.materia) ? '814' : g.materia_cod;

async function traerTablero(){
  const pedir = (tabla, columnas) => db.from(tabla).select(columnas).limit(1000)
    .then(r => ({ filas: r.data || [], error: r.error }));
  const [horarios, guias, programas, catedras, materiales] = await Promise.all([
    pedir('horarios', '*'),
    pedir('guia_materia', 'id,carrera,materia_cod,materia,publicado'),
    pedir('programas', 'carrera,materia_cod,publicado'),
    pedir('catedras', 'carrera,materia_cod,mails'),
    pedir('materiales', 'materia,publicado')
  ]);
  datosTablero = { horarios, guias, programas, catedras, materiales };
}

/* Qué tiene una materia. `falta` es null cuando no se pudo preguntar. */
function estadoMateria(carrera, m){
  const d = datosTablero, base = carreraBase(carrera);
  const es = f => f.carrera === base && f.materia_cod === m.cod;
  const horarios = d.horarios.filas.filter(f => f.carrera === carrera && f.materia_cod === m.cod);
  const guia = d.guias.filas.find(g => g.carrera === base && codigoDeGuia(g) === m.cod) || null;
  return {
    horarios, guia,
    programa: d.programas.filas.some(es),
    catedra: d.catedras.filas.some(f => es(f) && f.mails && f.mails.length),
    material: d.materiales.filas.filter(f => nombreSuelto(f.materia) === nombreSuelto(m.nombre)).length
  };
}

const marca = (hay, texto) =>
  `<span class="tiene ${hay ? 'si' : 'no'}">${hay ? '✓' : '✗'} ${texto}</span>`;

async function vistaMaterias(){
  await traerTablero();
  pintarTablero();
}

function pintarTablero(){
  const d = datosTablero;
  const lista = materiasDePlan(carreraTablero);
  const estados = lista.map(m => ({ m, e: estadoMateria(carreraTablero, m) }));
  const cuantas = f => estados.filter(x => f(x.e)).length;
  /* Horarios cuya materia no está en el plan de esa carrera. */
  const sueltos = d.horarios.filas.filter(f =>
    !materiasDePlan(f.carrera).some(m => m.cod === f.materia_cod));
  const nombresSueltos = [...new Map(sueltos.map(f => [f.carrera + '|' + f.materia, f])).values()];

  zona.innerHTML = `
    ${d.horarios.error ? `<div class="aviso error"><strong>Falta activar los horarios.</strong><br>
        Hay que correr <b>sql/tabla-horarios.sql</b> en el SQL Editor de Supabase. Es una sola vez.</div>`
    : `<div class="ficha">
        <p class="letra-chica" style="margin-top:0">${d.horarios.filas.length
          ? `Hay <b>${d.horarios.filas.length}</b> clases cargadas.`
          : 'Todavía no hay horarios cargados acá: la app muestra los de 2026 del archivo.'}
          La planilla tiene una fila por clase, con las mismas columnas de siempre.</p>
        <div class="dos-columnas">
          <div class="campo"><label for="h-archivo">Cargar una planilla (.csv)</label>
            <input id="h-archivo" type="file" accept=".csv,text/csv"></div>
          <div class="campo"><label for="h-anio">Año lectivo de la planilla</label>
            <input id="h-anio" type="number" value="2027"></div>
        </div>
        <button class="mini" id="traer-2026">${d.horarios.filas.length ? 'Bajar la planilla cargada' : 'Traer los de 2026 del archivo'}</button>
      </div>`}

    <div class="chips" role="group" aria-label="Carrera" style="margin:14px 0 8px">
      ${PLANES_PANEL.map(p => `<button type="button" class="chip" data-carrera="${p.id}"
        aria-pressed="${p.id === carreraTablero}">${esc(p.nombre)}</button>`).join('')}
    </div>
    <p class="letra-chica">De ${lista.length} materias:
      <b>${cuantas(e => e.horarios.length)}</b> con horarios,
      <b>${cuantas(e => e.guia && e.guia.publicado)}</b> con guía,
      <b>${cuantas(e => e.programa)}</b> con programa,
      <b>${cuantas(e => e.catedra)}</b> con correo de cátedra y
      <b>${cuantas(e => e.material)}</b> con material.</p>

    ${nombresSueltos.length ? `<div class="aviso error">
        <strong>Horarios sin materia del plan</strong> (se ven en Dónde curso, pero no en la
        página de la materia). Elegí a cuál corresponde cada uno:
        ${nombresSueltos.map((f, i) => `<div class="campo"><label for="suelto-${i}">${esc(f.materia)}
            · ${esc(PLANES_PANEL.find(p => p.id === f.carrera).nombre)}</label>
          <select id="suelto-${i}" data-suelto="${i}"><option value="">Elegir…</option>
            ${materiasDePlan(f.carrera).map(m =>
              `<option value="${esc(m.cod)}">${esc(m.nombre)}</option>`).join('')}
          </select></div>`).join('')}
      </div>` : ''}

    <div id="tabla-materias">${[...new Set(lista.map(m => m.anio))].map(anio => `
      <div class="titulo-seccion" style="font-size:var(--letra-guia)">
        ${esc(typeof anio === 'number' ? anio + '° AÑO' : String(anio).toUpperCase())}</div>
      ${estados.filter(x => x.m.anio === anio).map(({ m, e }) => `
        <button class="tarjeta" data-cod="${esc(m.cod)}">
          <h3>${esc(m.nombre)}</h3>
          <div class="meta">
            ${marca(e.horarios.length, 'Horarios')}
            ${marca(e.guia && e.guia.publicado, e.guia && !e.guia.publicado ? 'Guía en borrador' : 'Guía')}
            ${marca(e.programa, 'Programa')}
            ${marca(e.catedra, 'Cátedra')}
            ${marca(e.material, 'Material')}
          </div>
        </button>`).join('')}`).join('')}
    </div>`;

  zona.querySelectorAll('[data-carrera]').forEach(b => b.onclick = () => {
    carreraTablero = b.dataset.carrera; pintarTablero();
  });
  zona.querySelectorAll('[data-cod]').forEach(b => b.onclick = () => fichaMateria(b.dataset.cod));

  zona.querySelectorAll('[data-suelto]').forEach(s => s.onchange = async () => {
    if (!s.value) return;
    const f = nombresSueltos[+s.dataset.suelto];
    const { error } = await db.from('horarios').update({ materia_cod: s.value })
      .eq('carrera', f.carrera).eq('materia', f.materia);
    if (error) return aviso('No se pudo asignar: ' + error.message, 'error');
    await vistaMaterias();
    aviso('Listo, quedó asignada.', 'ok');
  });

  const boton = document.getElementById('traer-2026');
  if (!boton) return;

  async function cargar(clases, ciclo){
    const filas = clases.map(c => filaDeClase(c, ciclo));
    const problemas = !filas.length ? ['La planilla no tiene ninguna clase.'] : problemasDePlanilla(filas);
    if (problemas.length) return aviso(problemas.slice(0, 5).join(' '), 'error');
    const carreras = [...new Set(filas.map(f => CARRERAS_PLANILLA[f.carrera]))];
    const sin = filas.filter(f => !f.materia_cod).length;
    if (!confirm(`Van a entrar ${filas.length} clases de ${ciclo} (${carreras.join(', ')}).` +
        (sin ? `\n${sin} no coinciden con ninguna materia del plan: se asignan después.` : '') +
        `\n\nReemplazan lo que haya cargado de esas carreras. ¿Seguimos?`)) return;
    const error = await reemplazarHorarios(filas);
    await vistaMaterias();
    aviso(error ? 'No se pudo cargar: ' + error : `Listo: ${filas.length} clases.`, error ? 'error' : 'ok');
  }

  boton.onclick = async () => {
    if (d.horarios.filas.length) return bajarPlanilla(d.horarios.filas);
    try {
      const r = await fetch('../donde-curso/horarios.csv');
      if (!r.ok) throw new Error('HTTP ' + r.status);
      await cargar(clasesDeLaPlanilla(await r.text()), CICLO_DEL_ARCHIVO);
    } catch(e){ aviso('No se pudo leer el archivo: ' + e.message, 'error'); }
  };
  document.getElementById('h-archivo').onchange = async ev => {
    const archivo = ev.target.files[0];
    if (!archivo) return;
    const ciclo = Number(val('h-anio'));
    if (!ciclo) return aviso('Poné el año lectivo de la planilla.', 'error');
    /* Excel en castellano suele guardar en latin-1: se nota en las tildes rotas. */
    const bytes = await archivo.arrayBuffer();
    let texto = new TextDecoder('utf-8').decode(bytes);
    if (texto.includes('�')) texto = new TextDecoder('windows-1252').decode(bytes);
    ev.target.value = '';
    await cargar(clasesDeLaPlanilla(texto), ciclo);
  };
}

/* ---------- Una materia ---------- */
function fichaMateria(cod){
  const m = materiasDePlan(carreraTablero).find(x => x.cod === cod);
  const e = estadoMateria(carreraTablero, m);
  const d = datosTablero;
  const nueva = { carrera: carreraTablero, materia_cod: m.cod, materia: m.nombre,
    anio_carrera: parseInt(m.anio) || null, dia: 'Lunes',
    docente: e.horarios[0]?.docente, ciclo: e.horarios[0]?.ciclo || 2027 };
  const ir = seccionDestino =>
    `<button class="mini" data-ir="${seccionDestino}">Ir a ${esc(seccion(seccionDestino).nombre)}</button>`;

  zona.innerHTML = `
    <button class="mini" id="volver">← Volver a las materias</button>
    <h3 class="titulo-pantalla" style="font-size:24px">${esc(m.nombre.toUpperCase())}</h3>
    <p class="letra-chica">Código ${esc(m.cod)}</p>

    <div class="titulo-seccion" style="font-size:var(--letra-guia)">GUÍA</div>
    <button class="boton ancho" id="editar-guia">${e.guia ? 'Editar la guía' : '+ Crear la guía'}</button>

    <div class="titulo-seccion" style="font-size:var(--letra-guia)">HORARIOS</div>
    ${d.horarios.error
      ? '<div class="aviso error">Hay que correr <b>sql/tabla-horarios.sql</b> en Supabase.</div>'
      : (!d.horarios.filas.length
          ? `<div class="aviso error">Antes de cargar clases sueltas, traé los de 2026 o subí
             una planilla desde la lista: si no, la app mostraría solo lo que cargues acá.</div>`
          : htmlClases(e.horarios) + htmlFormClase(nueva))}

    <div class="titulo-seccion" style="font-size:var(--letra-guia)">LO DEMÁS</div>
    <p>${marca(e.programa, 'Programa')} ${ir('programas')}</p>
    <p>${marca(e.catedra, 'Correo de cátedra')} ${ir('catedras')}</p>
    <p>${marca(e.material, 'Material')} ${ir('materiales')}</p>`;

  document.getElementById('volver').onclick = pintarTablero;
  document.getElementById('editar-guia').onclick = () =>
    editarGuia(carreraBase(carreraTablero), m, () => vistaMaterias().then(() => fichaMateria(cod)));
  zona.querySelectorAll('[data-ir]').forEach(b => b.onclick = () =>
    cuerpoIndice.querySelector(`.indice-item[data-p="${b.dataset.ir}"]`).click());

  const recargar = async texto => {
    await traerTablero(); fichaMateria(cod); aviso(texto, 'ok');
  };
  function engancharForm(){
    const boton = document.getElementById('guardar-clase');
    if (!boton) return;
    boton.onclick = async () => {
      const id = Number(document.getElementById('form-clase').dataset.id);
      const fila = {
        dia: val('h-dia'), tipo: nulo('h-tipo'), aula: nulo('h-aula'), docente: nulo('h-docente'),
        hora_inicio: horaProlija(val('h-ini')), hora_fin: horaProlija(val('h-fin')),
        ciclo: Number(val('h-ciclo'))
      };
      if (!fila.hora_inicio || !fila.ciclo) return aviso('Falta la hora de inicio o el año.', 'error');
      boton.disabled = true;
      const { error } = id
        ? await db.from('horarios').update(fila).eq('id', id)
        : await db.from('horarios').insert(Object.assign({}, nueva, fila));
      if (error){ boton.disabled = false; return aviso('No se pudo guardar: ' + error.message, 'error'); }
      recargar('Horario guardado.');
    };
  }
  engancharForm();

  zona.querySelectorAll('[data-editar-clase]').forEach(b => b.onclick = () => {
    const f = e.horarios.find(x => x.id === Number(b.dataset.editarClase));
    document.getElementById('form-clase').outerHTML = htmlFormClase(f);
    engancharForm();
    document.getElementById('form-clase').scrollIntoView({ block:'nearest' });
  });
  zona.querySelectorAll('[data-borrar-clase]').forEach(b => b.onclick = async () => {
    if (!confirm('¿Borrar esta clase?')) return;
    const { error } = await db.from('horarios').delete().eq('id', Number(b.dataset.borrarClase));
    if (error) return aviso('No se pudo borrar: ' + error.message, 'error');
    recargar('Clase borrada.');
  });
}
