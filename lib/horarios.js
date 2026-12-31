/* ============================================================
   LOS HORARIOS · de dónde salen (28/12/2026)

   Desde hoy los carga el equipo en el panel y viven en la tabla
   `horarios`. `donde-curso/horarios.csv` queda de respaldo: es lo que
   se muestra mientras la tabla no exista o esté vacía.

   Lo usan Dónde curso y el panel. Cada clase sale así:
     { carrera:'ts'|'prof'|'tgcr'|'fono', cod:'814' o '',
       materia, anio:'1er Año', docente, tipo, dia:'Lunes',
       ini:'17:00', fin, aula, ciclo:2027 }
   ============================================================ */

/* El nombre de cada carrera tal como lo escribe la planilla. */
const CARRERAS_PLANILLA = {
  ts:   'Lic. en Trabajo Social',
  prof: 'Profesorado en Trabajo Social',
  tgcr: 'Tecn. en Gestión Com. del Riesgo',
  fono: 'Lic. en Fonoaudiología'
};
const ANIOS_PLANILLA = ['', '1er Año', '2do Año', '3er Año', '4to Año', '5to Año'];
const COLUMNAS_PLANILLA = ['Carrera','Año_de_Cursada','Codigo_Materia','Materia','Docente',
  'Tipo_Clase','Dia','Hora_Inicio','Hora_Fin','Aula_Sede'];
/* El año del archivo de respaldo: se cambia si se reemplaza el archivo. */
const CICLO_DEL_ARCHIVO = 2026;
const GUARDADO_HORARIOS = 'bolivar-horarios';

/* Comillas dobles, comas adentro de comillas y "" como comilla. Acepta
   también punto y coma: así exporta un Excel en castellano. */
function leerCSVHorarios(texto){
  texto = texto.replace(/^﻿/, '');
  const primera = texto.split(/\r?\n/)[0];
  const corte = primera.split(';').length > primera.split(',').length ? ';' : ',';
  const filas = []; let fila = [], campo = '', entre = false;
  for (let i = 0; i < texto.length; i++){
    const ch = texto[i];
    if (entre){
      if (ch === '"' && texto[i+1] === '"'){ campo += '"'; i++; }
      else if (ch === '"') entre = false;
      else campo += ch;
    } else if (ch === '"') entre = true;
    else if (ch === corte) { fila.push(campo); campo = ''; }
    else if (ch === '\n' || ch === '\r'){
      if (ch === '\r' && texto[i+1] === '\n') i++;
      fila.push(campo); filas.push(fila); fila = []; campo = '';
    } else campo += ch;
  }
  if (campo || fila.length){ fila.push(campo); filas.push(fila); }
  return filas.filter(f => f.some(x => x.trim()));
}

/* La planilla entera -> clases. La primera fila son los títulos. Un «-»
   quiere decir que el dato no está. */
function clasesDeLaPlanilla(texto){
  const dato = v => { v = (v || '').trim(); return v === '-' ? '' : v; };
  const carreraDeNombre = nombre => Object.keys(CARRERAS_PLANILLA)
    .find(k => CARRERAS_PLANILLA[k] === nombre) || nombre;
  return leerCSVHorarios(texto).slice(1).map(f => ({
    carrera: carreraDeNombre(dato(f[0])), anio: dato(f[1]), cod: dato(f[2]),
    materia: dato(f[3]), docente: dato(f[4]), tipo: dato(f[5]),
    dia: dato(f[6]), ini: dato(f[7]), fin: dato(f[8]), aula: dato(f[9]),
    ciclo: CICLO_DEL_ARCHIVO
  })).filter(c => c.materia && c.dia);
}

/* Una fila de la tabla -> una clase. */
function claseDeLaTabla(f){
  return {
    id: f.id, carrera: f.carrera, cod: f.materia_cod || '', materia: f.materia,
    anio: ANIOS_PLANILLA[f.anio_carrera] || '', docente: f.docente || '',
    tipo: f.tipo || '', dia: f.dia, ini: f.hora_inicio || '', fin: f.hora_fin || '',
    aula: f.aula || '', ciclo: f.ciclo
  };
}

/* PRIMERO LA TABLA; SI NO, LO ÚLTIMO QUE LLEGÓ DE ELLA; SI NO, EL
   ARCHIVO. El orden importa: sin señal, después de cargar 2027, el
   archivo mostraría los horarios del año anterior.
   `raiz` es el camino hasta la carpeta de la app ('../'). */
async function traerHorarios(base, raiz){
  let sinTabla = false;
  try {
    const { data, error } = await base.from('horarios').select('*').order('id').limit(1000);
    if (error) throw error;
    if (data.length){
      const clases = data.map(claseDeLaTabla);
      try { localStorage.setItem(GUARDADO_HORARIOS, JSON.stringify(clases)); } catch(e){}
      return clases;
    }
    sinTabla = true;
  } catch(e){
    sinTabla = /horarios|42P01|PGRST205/.test(String(e.message) + e.code) &&
      e.code !== 'sin-red';
  }
  if (!sinTabla){
    try {
      const guardado = JSON.parse(localStorage.getItem(GUARDADO_HORARIOS));
      if (Array.isArray(guardado) && guardado.length) return guardado;
    } catch(e){}
  }
  const r = await fetch((raiz || '') + 'donde-curso/horarios.csv');
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return clasesDeLaPlanilla(await r.text());
}
