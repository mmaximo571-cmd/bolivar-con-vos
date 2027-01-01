/* El panel · los horarios: las clases de una materia y la carga de la
   planilla entera. Se llega desde «Materias». */

const DIAS_CLASE = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];

/* '8:00', '8' o '08.00' -> '08:00'. Lo que no se entiende queda vacío. */
function horaProlija(t){
  const m = /^\s*(\d{1,2})(?:[:.h](\d{2}))?/.exec(t || '');
  if (!m || +m[1] > 23 || +(m[2] || 0) > 59) return null;
  return m[1].padStart(2, '0') + ':' + (m[2] || '00');
}

/* Una clase de la planilla -> una fila de la tabla. */
function filaDeClase(c, ciclo){
  const mat = buscarMateriaPlan(c.carrera, c.cod, c.materia);
  return {
    carrera: c.carrera, materia_cod: mat ? mat.cod : '', materia: c.materia,
    anio_carrera: parseInt(c.anio) || (mat ? parseInt(mat.anio) || null : null),
    docente: c.docente || null, tipo: c.tipo || null,
    dia: DIAS_CLASE.find(d => normalizar(d) === normalizar(c.dia)) || c.dia,
    hora_inicio: horaProlija(c.ini), hora_fin: horaProlija(c.fin),
    aula: c.aula || null, ciclo
  };
}

/* Las clases de UNA materia, con su formulario para agregar otra. */
function htmlClases(clases){
  if (!clases.length) return '<div class="vacio">Sin horarios cargados.</div>';
  return clases.slice().sort((a, b) =>
      DIAS_CLASE.indexOf(a.dia) - DIAS_CLASE.indexOf(b.dia) ||
      String(a.hora_inicio).localeCompare(String(b.hora_inicio)))
    .map(f => `
      <div class="tarjeta"><div class="fila-item">
        <div class="crecer">
          <h3>${esc(f.dia)} ${esc(f.hora_inicio || '')}${f.hora_fin ? '–' + esc(f.hora_fin) : ''}</h3>
          <p>${esc([f.tipo, f.aula || 'Aula a confirmar', f.docente, f.ciclo].filter(Boolean).join(' · '))}</p>
        </div>
        <button class="mini" data-editar-clase="${f.id}">Editar</button>
        <button class="mini rojo" data-borrar-clase="${f.id}">Borrar</button>
      </div></div>`).join('');
}

function htmlFormClase(f){
  const campo = (id, rotulo, valor, extra = '') => `
    <div class="campo"><label for="${id}">${rotulo}</label>
      <input id="${id}" value="${esc(valor || '')}" ${extra}></div>`;
  return `<div class="ficha" id="form-clase" data-id="${f.id || ''}">
    <div class="dos-columnas">
      <div class="campo"><label for="h-dia">Día</label>
        <select id="h-dia">${DIAS_CLASE.map(d =>
          `<option${d === f.dia ? ' selected' : ''}>${d}</option>`).join('')}</select></div>
      ${campo('h-tipo', 'Tipo', f.tipo, 'placeholder="Teórico, Práctico…"')}
    </div>
    <div class="dos-columnas">
      ${campo('h-ini', 'Empieza', f.hora_inicio, 'type="time"')}
      ${campo('h-fin', 'Termina', f.hora_fin, 'type="time"')}
    </div>
    <div class="dos-columnas">
      ${campo('h-aula', 'Aula', f.aula)}
      ${campo('h-ciclo', 'Año lectivo', f.ciclo, 'type="number"')}
    </div>
    ${campo('h-docente', 'Docente', f.docente)}
    <button class="boton ancho" id="guardar-clase">${f.id ? 'Guardar cambios' : '+ Agregar clase'}</button>
  </div>`;
}

/* LA PLANILLA ENTERA. Primero entra lo nuevo y recién después se borra
   lo viejo: si la carga falla a la mitad, no se pierde nada. Solo se
   reemplazan las carreras que vienen en la planilla. */
async function reemplazarHorarios(filas){
  const carreras = [...new Set(filas.map(f => f.carrera))];
  const viejas = [];
  for (const c of carreras){
    const { data, error } = await db.from('horarios').select('id').eq('carrera', c);
    if (error) return error.message;
    viejas.push(...data.map(x => x.id));
  }
  const { error } = await db.from('horarios').insert(filas);
  if (error) return error.message;
  if (viejas.length){
    const r = await db.from('horarios').delete().in('id', viejas);
    if (r.error) return 'Se cargaron los nuevos pero no se pudieron borrar los ' +
      'anteriores: ' + r.error.message + '. Volvé a cargar la planilla.';
  }
  return null;
}

function problemasDePlanilla(filas){
  const carreras = Object.keys(CARRERAS_PLANILLA);
  return filas.map((f, i) =>
      !carreras.includes(f.carrera) ? `Renglón ${i + 2}: no conozco la carrera «${f.carrera}».` :
      !DIAS_CLASE.concat('Domingo').includes(f.dia) ? `Renglón ${i + 2}: no conozco el día «${f.dia}».` : null)
    .filter(Boolean);
}

/* La planilla de lo que hay cargado, para corregirla en Excel y volver a subirla. */
function bajarPlanilla(filas){
  const celda = v => /[",;\n]/.test(v) ? '"' + String(v).replace(/"/g, '""') + '"' : v;
  const lineas = [COLUMNAS_PLANILLA.join(',')].concat(filas.map(f => [
    CARRERAS_PLANILLA[f.carrera], ANIOS_PLANILLA[f.anio_carrera] || '-', f.materia_cod || '-',
    f.materia, f.docente || '-', f.tipo || '-', f.dia, f.hora_inicio || '-', f.hora_fin || '-',
    f.aula || '-'
  ].map(celda).join(',')));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + lineas.join('\n')], { type:'text/csv' }));
  a.download = 'horarios.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
