/* El panel · el registro de uso. */

/* ============================================================
   EL REGISTRO  ·  qué le pasa a la app

   Las cuentas las hace la base y manda un solo objeto. Bajar
   miles de filas para sumarlas acá sería justo lo que estuvimos
   sacándole a la app.

   Lo único que se lee acá y no se puede tocar: es una pantalla
   para mirar, no para editar.
   ============================================================ */
/* Las últimas cuatro semanas, de lunes a domingo. Se cuentan en la
   base con `count` (sin bajar filas): cada teléfono manda un solo
   hito «teléfono: …» por semana (ver `contarTelefono` en app.js). */
async function telefonosPorSemana(){
  const lunes = new Date();
  lunes.setHours(0, 0, 0, 0);
  lunes.setDate(lunes.getDate() - (lunes.getDay() + 6) % 7);
  const semanas = [0, 1, 2, 3].map(async n => {
    const desde = new Date(lunes); desde.setDate(desde.getDate() - 7 * n);
    const hasta = new Date(desde); hasta.setDate(hasta.getDate() + 7);
    const contar = patron => db.from('sucesos')
      .select('id', { count:'exact', head:true })
      .eq('tipo', 'hito').like('detalle', patron)
      .gte('creado_at', desde.toISOString()).lt('creado_at', hasta.toISOString());
    const [todos, vuelven] = await Promise.all(
      [contar('teléfono:%'), contar('teléfono: volvió%')]);
    return { desde: desde.getDate() + '/' + (desde.getMonth() + 1),
             total: todos.count || 0, volvieron: vuelven.count || 0 };
  });
  return (await Promise.all(semanas)).filter(s => s.total);
}

/* «sirvió sí /tramites/» → una fila por pantalla. */
function resumenDeVotos(votos){
  const por = {};
  votos.forEach(v => {
    const [, voto, pantalla] = v.texto.split(' ');
    const f = por[pantalla] || (por[pantalla] = { si:0, no:0 });
    f[voto === 'sí' ? 'si' : 'no'] += Number(v.n) || 0;
  });
  return Object.keys(por).sort().map(p => `<div style="display:flex;justify-content:space-between;gap:12px;
           padding:5px 0;border-bottom:1px solid var(--linea)">
           <span style="font-family:var(--fuente-datos);font-size:var(--letra-nota)">${esc(p)}</span>
           <span style="font-family:var(--fuente-datos);font-size:var(--letra-nota)">${por[p].si} sí · ${por[p].no} no</span></div>`);
}

async function vistaRegistro(){
  const { data, error } = await db.rpc('resumen_registro');

  if (error){
    zona.innerHTML = /resumen_registro|does not exist|function/i.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr <b>sql/tabla-registro.sql</b> en el SQL Editor de
             Supabase. Es una sola vez.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  const r    = data || {};
  const dias = r.por_dia   || [];
  const pant = r.pantallas || [];
  const busq = r.busquedas || [];
  const errs = r.errores   || [];
  /* Los hitos de teléfonos y de «¿Te sirvió?» tienen su tarjeta. */
  const todos = r.hitos    || [];
  const hits = todos.filter(h => !/^(teléfono:|sirvió )/.test(h.texto));
  const votos = todos.filter(h => /^sirvió /.test(h.texto));
  const semanas = await telefonosPorSemana();
  const lleg = r.llegadas  || [];

  if (!dias.length && !busq.length && !errs.length){
    zona.innerHTML = `<div class="aviso">
        <strong>Todavía no hay nada anotado.</strong><br>
        La app empieza a registrar en cuanto alguien la abra. Volvé
        en un rato.</div>`;
    return;
  }

  const numero = (n, txt) => `
      <div style="flex:1 1 120px">
        <div style="font-family:var(--fuente-titulo);font-size:28px;line-height:1">${esc(String(n ?? 0))}</div>
        <div style="font-size:var(--letra-chica);color:var(--texto-suave);
                    text-transform:uppercase;letter-spacing:.08em;margin-top:4px">${txt}</div>
      </div>`;

  /* La barra sale de una proporción, no de un ancho fijo: así el
     día más alto llena la fila y el resto se lee en relación. */
  const tope = Math.max(1, ...dias.map(d => Number(d.n) || 0));
  const barra = (etiqueta, n, total) => `
      <div style="display:flex;align-items:center;gap:10px;padding:4px 0">
        <span style="width:52px;flex:0 0 auto;font-family:var(--fuente-datos);
                     font-size:var(--letra-chica);color:var(--texto-suave)">${esc(etiqueta)}</span>
        <span style="flex:1;height:10px;background:var(--linea);border-radius:5px;overflow:hidden">
          <span style="display:block;height:100%;width:${Math.round((Number(n)||0)/total*100)}%;
                       background:var(--texto)"></span>
        </span>
        <span style="width:44px;flex:0 0 auto;text-align:right;
                     font-family:var(--fuente-datos);font-size:var(--letra-chica)">${esc(String(n))}</span>
      </div>`;

  const lista = (titulo, filas, vacio) => `
      <div class="tarjeta" style="margin-top:14px">
        <div style="font-family:var(--fuente-sub);font-weight:700;
                    font-size:var(--letra-chica);text-transform:uppercase;
                    letter-spacing:.08em;margin-bottom:8px">${titulo}</div>
        ${filas.length ? filas.join('') :
        `<p style="color:var(--texto-suave);font-size:var(--letra-nota);margin:0">${vacio}</p>`}
      </div>`;

  zona.innerHTML = `
      <div class="tarjeta">
        <div style="display:flex;gap:16px;flex-wrap:wrap">
          ${numero(r.visitas_hoy,  'visitas hoy')}
          ${numero(r.visitas_7d,   'visitas · 7 días')}
          ${numero(r.busquedas_7d, 'búsquedas · 7 días')}
          ${numero(r.errores_7d,   'errores · 7 días')}
        </div>
      </div>

      ${lista('Teléfonos distintos por semana',
            semanas.map(s => `<div style="display:flex;justify-content:space-between;gap:12px;
                     padding:5px 0;border-bottom:1px solid var(--linea)">
                     <span style="font-size:var(--letra-nota)">semana del ${esc(s.desde)}</span>
                     <span style="font-family:var(--fuente-datos);font-size:var(--letra-nota)">
                       ${s.total} <span style="color:var(--texto-suave)">· ${s.volvieron} ya habían entrado</span></span></div>`),
            'Todavía no hay teléfonos contados.')}

      ${lista('¿Te sirvió? · 7 días', resumenDeVotos(votos),
            'Todavía nadie contestó.')}

      ${lista('Visitas por día', dias.map(d => barra(d.dia, d.n, tope)),
            'Todavía no hay visitas anotadas.')}

      ${lista('El embudo · 7 días',
            hits.map(h => {
              const v = Number(r.visitas_7d) || 0;
              const pct = v ? Math.round((Number(h.n)||0) / v * 100) : null;
              return `<div style="display:flex;justify-content:space-between;gap:12px;
                     padding:5px 0;border-bottom:1px solid var(--linea)">
                     <span style="font-size:var(--letra-nota)">${esc(h.texto)}</span>
                     <span style="font-family:var(--fuente-datos);font-size:var(--letra-nota)">
                       ${esc(String(h.n))}${pct === null ? '' :
                       ` <span style="color:var(--texto-suave)">· ${pct}%</span>`}</span>
                   </div>`;
            }),
            'Todavía nadie eligió carrera ni marcó una materia.')}

      ${lista('De dónde llegaron · 30 días',
            lleg.map(l => `<div style="display:flex;justify-content:space-between;gap:12px;
                     padding:5px 0;border-bottom:1px solid var(--linea)">
                     <span style="font-family:var(--fuente-datos);font-size:var(--letra-nota)">${esc(l.texto)}</span>
                     <span style="font-family:var(--fuente-datos);font-size:var(--letra-nota)">${esc(String(l.n))}</span></div>`),
            'Ningún link trajo etiqueta todavía. Se le agrega «?de=loquesea» al link de Instagram.')}

      ${lista('Pantallas más abiertas · 7 días',
            pant.map(p => `<div style="display:flex;justify-content:space-between;gap:12px;
                     padding:5px 0;border-bottom:1px solid var(--linea)">
                     <span style="font-family:var(--fuente-datos);font-size:var(--letra-nota)">${esc(p.pantalla)}</span>
                     <span style="font-family:var(--fuente-datos);font-size:var(--letra-nota)">${esc(String(p.n))}</span></div>`),
            'Todavía no hay visitas anotadas.')}

      ${lista('Lo que la gente busca · 30 días',
            busq.map(b => `<div style="display:flex;justify-content:space-between;gap:12px;
                     padding:5px 0;border-bottom:1px solid var(--linea)">
                     <span style="font-size:var(--letra-nota)">${esc(b.texto)}</span>
                     <span style="font-family:var(--fuente-datos);font-size:var(--letra-nota);
                                  color:var(--texto-suave)">${esc(String(b.n))}</span></div>`),
            'Nadie buscó nada todavía.')}

      ${lista('Lo que se rompió · 30 días',
            errs.map(e => `<div style="padding:7px 0;border-bottom:1px solid var(--linea)">
                     <div style="font-size:var(--letra-nota);word-break:break-word">${esc(e.texto)}</div>
                     <div style="font-size:var(--letra-chica);color:var(--texto-suave);margin-top:2px">
                       ${esc(String(e.n))} ${Number(e.n) === 1 ? 'vez' : 'veces'} ·
                       ${esc(e.aparatos || '—')} · última ${esc(e.ultima || '')}</div></div>`),
            'No se rompió nada. Es una buena noticia.')}

      <p style="color:var(--texto-suave);font-size:var(--letra-chica);margin-top:14px">
        No se guarda nada que permita reconocer a una persona: ni cuenta, ni
        dirección de internet, ni nada que una dos visitas entre sí. Del
        aparato solo queda si era iPhone, Android o computadora. Lo anotado
        se borra solo a los noventa días.</p>`;
}
