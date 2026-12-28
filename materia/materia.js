/* ============================================================
   LA PÁGINA DE UNA MATERIA · materia/?c=ts&m=211%20A

   Junta en un solo lugar lo que la app ya sabe de una materia:
   horarios, cátedra, programa, guía, material, fechas y correlativas.
   De la mayoría todavía se sabe poco, así que lo que no hay no dibuja
   su bloque vacío: va todo junto en un renglón al final.

   Sin `?m=` es la lista de materias, para elegir.

   Los consejos de quien ya la cursó los dibuja `consejos.js`.
   ============================================================ */
(async function paginaDeMateria(){
  document.getElementById('cabecera').innerHTML = htmlCabecera();
  document.getElementById('pie').innerHTML = htmlPie();
  pintarNav('carrera');

  const caja = document.getElementById('materia');
  const materias = todasLasMaterias();
  const NOMBRE_CARRERA = { ts:'Trabajo Social', fono:'Fonoaudiología', tgcr:'Gestión del Riesgo' };
  const DICTADO = { anual:'Anual', '1c':'1° cuatrimestre', '2c':'2° cuatrimestre', libre:'Libre' };

  const carrera = parametro('c') || (carreraElegidaApp() || {}).id || 'ts';
  const cod = parametro('m');
  const m = materias.find(x => x.carrera === carrera && x.cod === cod);
  if (!m){ lista(); return; }

  const deLaCarrera = materias.filter(x => x.carrera === carrera);
  const esEsta = nombre => {
    const hallada = materiaDeNombre(nombre, deLaCarrera);
    return !!hallada && hallada.cod === m.cod;
  };
  document.title = m.nombre + ' · La Bolívar con vos';

  /* Primero lo guardado, así la segunda visita abre aunque no haya
     señal. Después la red pisa lo que haya cambiado. */
  const llave = 'materia-' + carrera + '-' + cod;
  const memoria = memoriaDe(llave);
  if (memoria){
    pintar(memoria.datos);
    avisarMostrandoGuardado(memoria.cuando);
  }

  const datos = Object.assign({ horarios:[], catedra:null, programas:[], guia:null,
                                materiales:[], fechas:[], fichas:[] }, memoria && memoria.datos);
  let fallo = false;

  /* Cada fuente por su lado: que una se caiga no deja sin las otras. */
  async function traer(clave, pedido){
    try { datos[clave] = await conPaciencia(pedido()); }
    catch(e){ fallo = true; console.error(clave, e); }
  }
  async function deLaBase(consulta){
    const { data, error } = await consulta;
    if (error) throw error;
    return data;
  }
  const hoy = hoyISO();

  await Promise.all([
    traer('horarios', leerHorariosDeLaMateria),
    traer('catedra', async () => (await deLaBase(db.from('catedras')
      .select('mails,telefono,nota').eq('carrera', carrera).eq('materia_cod', cod)
      .eq('publicado', true)))[0] || null),
    traer('programas', () => deLaBase(db.from('programas')
      .select('anio,catedra,unidades,pdf_url,revisado').eq('carrera', carrera)
      .eq('materia_cod', cod).eq('publicado', true).order('anio', { ascending:false }))),
    traer('guia', async () => elegirGuia(await deLaBase(db.from('guia_materia')
      .select('*').eq('carrera', carrera).eq('publicado', true)))),
    traer('materiales', async () => (await deLaBase(db.from('materiales')
      .select('titulo,materia,tipo,descripcion,link_url').eq('publicado', true).order('orden')))
      .filter(x => esEsta(x.materia))),
    traer('fechas', async () => (await deLaBase(db.from('publicaciones')
      .select('id,titulo,fecha_desde,fecha_hasta,hora,lugar,materia,suspendido,carreras')
      .eq('publicado', true)
      .or('fecha_desde.gte.' + hoy + ',fecha_hasta.gte.' + hoy)
      .order('fecha_desde')))
      .filter(p => p.materia && esEsta(p.materia) &&
                   (!(p.carreras || []).length || p.carreras.includes(carrera)))),
    traer('fichas', leerFichasDeLaMateria)
  ]);

  pintar(datos);
  if (fallo){
    if (memoria) avisarNoSePudoActualizar(memoria.cuando);
    else caja.insertAdjacentHTML('afterbegin', `<div class="aviso error" role="status">
      No pudimos traer todo. Revisá la conexión y volvé a abrir la pantalla.</div>`);
  } else {
    guardarEnMemoria(llave, datos);
    sacarAvisoGuardado();
  }

  /* ---------- De dónde sale cada cosa ---------- */

  /* La guía de Anatomofisiología quedó guardada con 812, que en el plan
     es Fundamentos: es la 814. */
  function elegirGuia(guias){
    return (guias || []).find(g => {
      const anatomo = carrera === 'fono' && /anatomofisiolog/i.test(g.materia);
      return anatomo ? cod === '814' : g.materia_cod === cod;
    }) || null;
  }

  /* El archivo de «Dónde curso». Trabajo Social y el Profesorado vienen
     sin código, así que esas filas se cruzan por nombre. */
  async function leerHorariosDeLaMateria(){
    const r = await fetch('../donde-curso/horarios.csv');
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const de = { 'Lic. en Trabajo Social':'ts', 'Profesorado en Trabajo Social':'ts',
                 'Tecn. en Gestión Com. del Riesgo':'tgcr', 'Lic. en Fonoaudiología':'fono' };
    const dato = v => { v = (v || '').trim(); return v === '-' ? '' : v; };
    const campos = linea => (linea.match(/("([^"]|"")*"|[^,]*)(,|$)/g) || [])
      .map(c => c.replace(/,$/, '').replace(/^"|"$/g, '').replace(/""/g, '"'));
    return (await r.text()).split(/\r?\n/).slice(1).map(campos)
      .filter(f => de[dato(f[0])] === carrera &&
                   (dato(f[2]) ? dato(f[2]) === cod : esEsta(dato(f[3]))))
      .map(f => ({ docente:dato(f[4]), tipo:dato(f[5]), dia:dato(f[6]),
                   ini:dato(f[7]), fin:dato(f[8]), aula:dato(f[9]) }))
      .filter(c => c.dia);
  }

  /* Las fichas salen de las tarjetas de `estudiemos/fichas/`, que dicen
     de qué materia son en `data-materias="fono:814,…"`. */
  async function leerFichasDeLaMateria(){
    const base = new URL('../estudiemos/fichas/', location.href);
    const r = await fetch(base.href);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
    const vistas = {}, halladas = [];
    doc.querySelectorAll('a.tarjeta[data-materias]').forEach(a => {
      if (!a.dataset.materias.split(',').includes(carrera + ':' + cod)) return;
      const url = new URL(a.getAttribute('href'), base).href;
      if (vistas[url]) return;
      vistas[url] = true;
      const texto = s => ((a.querySelector(s) || {}).textContent || '').replace(/\s+/g, ' ').trim();
      halladas.push({ url:url, titulo:texto('h3'), detalle:texto('p'),
                      tipo:texto('.material-tipo') || 'Ficha' });
    });
    return halladas;
  }

  /* ---------- El dibujo ---------- */
  function bloque(titulo, html){
    return `<section class="mat-bloque"><div class="titulo-seccion">${titulo}</div>${html}</section>`;
  }

  function tarjeta(url, tipo, titulo, detalle){
    const afuera = /^https?:/i.test(url) && new URL(url).origin !== location.origin;
    return `<a class="tarjeta" href="${esc(urlSegura(url))}"${afuera ? ' target="_blank" rel="noopener"' : ''}>
      <span class="material-tipo guia">${esc(tipo)}</span>
      <h3>${esc(titulo)}</h3>${detalle ? `<p>${esc(detalle)}</p>` : ''}</a>`;
  }

  function pintar(d){
    const faltan = [], partes = [];

    if ((d.horarios || []).length){
      const docentes = [...new Set(d.horarios.map(h => h.docente).filter(Boolean))];
      partes.push(bloque('CUÁNDO Y DÓNDE SE CURSA', `
        <ul class="lista-correl">${d.horarios.map(h => `
          <li class="mat-clase"><strong>${esc(h.dia)} ${esc(h.ini)}${h.fin ? '–' + esc(h.fin) : ''}</strong>
            <span>${esc([h.tipo, h.aula || 'Aula a confirmar'].filter(Boolean).join(' · '))}</span></li>`).join('')}
        </ul>
        <p class="letra-chica">${docentes.length ? esc(docentes.join(' · ')) + '. ' : ''}Horarios del
          ciclo 2026. <a href="../donde-curso/">Guardalos en Dónde curso</a>.</p>`));
    } else faltan.push('los horarios');

    const c = d.catedra;
    if (c && ((c.mails || []).length || c.telefono)){
      partes.push(bloque('A QUIÉN LE ESCRIBÍS', `
        <ul class="lista-correl simple">
          ${(c.mails || []).map(x => `<li><a href="mailto:${esc(x)}">${esc(x)}</a></li>`).join('')}
          ${c.telefono ? `<li>${esc(c.telefono)}</li>` : ''}
        </ul>
        <p class="letra-chica">Es el contacto de la cátedra, no de la agrupación.${c.nota ? ' ' + esc(c.nota) : ''}</p>`));
    } else faltan.push('el contacto de la cátedra');

    if (d.guia) partes.push(bloque('LA GUÍA DE LA MATERIA', guia(d.guia)));

    if ((d.programas || []).length){
      const p = d.programas[0];
      const unidades = p.unidades || [];
      partes.push(bloque('PROGRAMA' + (p.anio ? ' ' + esc(String(p.anio)) : ''), `
        <div class="mat-pila">
        ${d.programas.filter(x => x.pdf_url).map(x => `
          <a class="boton borde ancho" href="${esc(urlSegura(x.pdf_url))}" target="_blank" rel="noopener">
            Ver el programa${x.anio ? ' ' + esc(String(x.anio)) : ''} (PDF)</a>`).join('')}
        </div>
        ${unidades.map(u => `
          <details class="mat-unidad">
            <summary>${esc(u.titulo || 'Unidad')}</summary>
            <ul>${(u.textos || []).map(t => `<li>${esc([t.autor, t.anio ? '(' + t.anio + ')' : '']
              .filter(Boolean).join(' '))}${t.autor || t.anio ? ' · ' : ''}${esc(t.titulo || '')}</li>`).join('')}</ul>
          </details>`).join('')}
        ${unidades.length && !p.revisado ? `<p class="letra-chica">La lista de textos se armó leyendo el
          PDF y puede tener errores: ante la duda, vale el PDF.</p>` : ''}`));
    } else faltan.push('el programa');

    const estudiar = (d.fichas || []).map(f => tarjeta(f.url, f.tipo, f.titulo, f.detalle))
      .concat((d.materiales || []).filter(x => x.link_url)
        .map(x => tarjeta(x.link_url, x.tipo, x.titulo, x.descripcion)));
    if (estudiar.length)
      partes.push(bloque('PARA ESTUDIAR', `<div class="lista">${estudiar.join('')}</div>`));
    else faltan.push('fichas y apuntes');

    partes.push('<div id="mat-consejos"></div>');

    partes.push(bloque('FECHAS', `
      ${(d.fechas || []).length ? `<div class="lista">${d.fechas.map(p => tarjeta(
        '../agenda/?id=' + p.id, p.suspendido ? 'Suspendido' : 'Fecha', p.titulo,
        [rangoLindo(p.fecha_desde, p.fecha_hasta), p.hora, p.lugar].filter(Boolean).join(' · '))).join('')}</div>`
      : `<p class="letra-chica">No hay fechas próximas cargadas solo para esta materia.</p>`}
      <p class="letra-chica"><a href="../agenda/">Mesas e inscripciones en Fechas</a> ·
        <a href="../carrera/#finales">Preparar el final</a></p>`));

    partes.push(correlativas());

    caja.innerHTML = `
      <p class="ceja-materia">${esc(m.cod)} · ${m.anio}° año · ${DICTADO[m.dictado] || ''}${
        m.horas ? ' · ' + m.horas + ' h' : ''}</p>
      <h1 class="titulo-pantalla">${esc(m.nombre)}</h1>
      <p class="bajada">${esc(NOMBRE_CARRERA[carrera])}${m.profesorado ? ' (Profesorado)' : ''} ·
        <a href="./?c=${esc(carrera)}">todas las materias</a></p>
      ${partes.join('')}
      ${faltan.length ? `<p class="letra-chica mat-falta">Todavía no tenemos ${esc(enFrase(faltan))} de
        esta materia. Si lo tenés, pasanoslo por
        <a href="https://www.instagram.com/SimonBolivarfts" target="_blank" rel="noopener">Instagram</a>.</p>` : ''}`;
    document.getElementById('mat-consejos').replaceWith(consejosDeMateria(carrera, m.cod));
  }

  function enFrase(cosas){
    return cosas.length < 2 ? cosas[0]
      : cosas.slice(0, -1).join(', ') + ' ni ' + cosas[cosas.length - 1];
  }

  /* Anatomofisiología tiene pantalla propia, con sus modelos 3D. Las
     demás guías que cargue el equipo se dibujan acá. */
  function guia(g){
    if (carrera === 'fono' && m.cod === '814')
      return `<div class="lista">${tarjeta('../anatomo/', 'Guía', g.materia,
        'El programa módulo por módulo, con la bibliografía y los modelos 3D.')}</div>`;
    const de = a => Array.isArray(a) ? a : [];
    const puntos = (titulo, items) => items.length
      ? `<div class="modulo"><h4>${esc(titulo)}</h4><ul>${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
    return `<div class="mat-pila">
      ${g.bajada ? `<p>${esc(g.bajada)}</p>` : ''}
      ${puntos('Equipo docente', de(g.equipo))}
      ${de(g.modulos).map(u => puntos([u.numero, u.titulo].filter(Boolean).join('. ') || 'Módulo',
        de(u.contenidos))).join('')}
      ${puntos('Fechas clave', de(g.fechas_clave).map(f => [f.fecha, f.que].filter(Boolean).join(': ')))}
      ${puntos('Prácticos', de(g.practicos).map(p => [p.titulo, p.detalle].filter(Boolean).join(': ')))}
      ${de(g.aprobacion).map(a => puntos(a.titulo || 'Cómo se aprueba', de(a.requisitos))).join('')}
    </div>`;
  }

  function correlativas(){
    const porCod = {};
    m.plan.materias.forEach(x => { porCod[x.cod] = x; });
    const cursar = m.plan.materias.find(x => x.cod === m.cod);
    const previas = (cursar.paraCursar || cursar.correl || []).filter(x => porCod[x]);
    const abre = m.plan.materias.filter(x => (x.paraCursar || x.correl || []).includes(m.cod));
    const lista = items => `<ul class="lista-correl simple">${items.map(x =>
      `<li><a href="${esc(urlMateria('../', carrera, x.cod))}">${esc(x.nombre)}</a></li>`).join('')}</ul>`;
    return bloque('CORRELATIVAS', `
      ${previas.length ? `<p class="letra-chica">Para cursarla necesitás:</p>${lista(previas.map(x => porCod[x]))}`
        : `<p class="letra-chica">Para cursarla no pide ninguna materia.</p>`}
      ${abre.length ? `<p class="letra-chica">Te abre la puerta a:</p>${lista(abre)}` : ''}
      <p class="letra-chica"><a href="../carrera/">Marcá cómo venís en Mi año</a></p>`);
  }

  /* ---------- Sin materia elegida: la lista ---------- */
  function lista(){
    let activa = NOMBRE_CARRERA[carrera] ? carrera : 'ts';
    caja.innerHTML = `
      <h1 class="titulo-pantalla">Materias</h1>
      <p class="bajada">Horarios, cátedra, programa y fichas, materia por materia.</p>
      <div class="buscador">
        <input id="filtro" type="search" autocomplete="off"
               placeholder="Buscar una materia…" aria-label="Buscar una materia">
      </div>
      <div class="chips" id="chips" role="group" aria-label="Carrera"></div>
      <div id="lista-materias"></div>`;
    const filtro = document.getElementById('filtro');
    const chips = document.getElementById('chips');
    const zona = document.getElementById('lista-materias');

    function dibujar(){
      chips.innerHTML = Object.keys(NOMBRE_CARRERA).map(c => `
        <button class="chip" data-carrera="${c}" aria-pressed="${c === activa}">${esc(NOMBRE_CARRERA[c])}</button>`).join('');
      const escrito = filtro.value.trim();
      const filas = escrito ? buscarMaterias(materias, escrito, activa)
        : materias.filter(x => x.carrera === activa)
            .sort((a, b) => a.anio - b.anio);
      let ultimo = null;
      zona.innerHTML = filas.map(x => {
        const rotulo = escrito ? NOMBRE_CARRERA[x.carrera] : x.anio + '° año';
        const corte = rotulo !== ultimo ? `<div class="titulo-seccion">${esc(rotulo)}</div>` : '';
        ultimo = rotulo;
        return corte + `<a class="tarjeta mat-fila" href="${esc(urlMateria('../', x.carrera, x.cod))}"><h3>${esc(x.nombre)}</h3></a>`;
      }).join('') || `<div class="vacio">No encontramos ninguna materia con eso.</div>`;
    }
    chips.addEventListener('click', e => {
      const b = e.target.closest('[data-carrera]');
      if (!b) return;
      activa = b.dataset.carrera;
      filtro.value = '';
      dibujar();
    });
    filtro.addEventListener('input', () => { anotarBusqueda(filtro.value); dibujar(); });
    dibujar();
  }
})();
