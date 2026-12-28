/* El panel · programas de las materias, a mano y desde el PDF. */

/* ============================================================ */

/* ============================================================
   PROGRAMAS · lo que el equipo carga una vez y usan todos

   Se carga PEGANDO el programa tal como viene de la cátedra, no
   llenando un campo por texto: un programa tiene treinta textos y
   nadie va a tipear treinta formularios.
   ============================================================ */
const CARRERAS_PANEL = { ts:'Trabajo Social', tgcr:'Gestión del Riesgo', fono:'Fonoaudiología' };

/* De texto pegado a unidades: un bloque por unidad, el primer renglón
   es el título y los de abajo son los textos, uno por línea. */
function leerPrograma(texto){
  return texto.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => {
    const lineas = b.split('\n').map(l => l.trim()).filter(Boolean);
    return {
      titulo: lineas.shift(),
      textos: lineas.map(l => {
        const p = l.split(/\s*[·;]\s*/);
        if (p.length >= 3) return { autor:p[0], anio:p[1], titulo:p.slice(2).join(' · ') };
        if (p.length === 2) return { autor:p[0], anio:'', titulo:p[1] };
        return { autor:'', anio:'', titulo:p[0] };
      })
    };
  });
}

function escribirPrograma(unidades){
  return (unidades || []).map(u =>
    (u.titulo || '') + '\n' + (u.textos || []).map(t =>
      [t.autor, t.anio, t.titulo].filter(Boolean).join(' · ')).join('\n')
  ).join('\n\n');
}

function contarTextosPanel(unidades){
  return (unidades || []).reduce((s, u) => s + (u.textos || []).length, 0);
}

async function vistaProgramas(){
  const { data, error } = await db.from('programas')
    .select('*').order('carrera').order('materia');

  if (error){
    zona.innerHTML = /programas/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr <b>sql/tabla-organizador.sql</b> en el SQL Editor de
             Supabase. Es una sola vez.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  zona.innerHTML =
    `<button class="boton ancho" id="desde-pdf">📄 Cargar programas desde PDF</button>
       <button class="boton ancho borde" id="nuevo" style="margin-top:8px">+ Cargar uno a mano</button>
       <p class="letra-chica" style="margin-bottom:6px;margin-top:8px">
         Cada estudiante se lleva una copia al empezar a preparar el final, y
         puede editarla. Corregir el programa acá no le reescribe el plan a
         quien ya lo empezó.</p>` +

    /* Los programas cargados desde PDF entran como borrador, y en
       borrador no los ve nadie: la pantalla de la materia solo pide
       los publicados. Cargar 45 de una y después tener que abrirlos
       de a uno para publicarlos no era una revisión cuidadosa, era
       un castigo. Este botón aparece solo si hay borradores. */
    (data.some(p => !p.publicado)
      ? `<div class="aviso" style="margin-bottom:10px">
             Hay <b>${data.filter(p => !p.publicado).length}</b> en borrador.
             Mientras estén así no los ve ningún estudiante.
             <button class="boton ancho" id="publicar-todos" style="margin-top:8px">
               Publicar los ${data.filter(p => !p.publicado).length}</button>
           </div>`
      : '') +
    (data.length ? data.map(p => `
        <button class="tarjeta" data-id="${p.id}">
          <h3>${esc(p.materia)}</h3>
          <p>${esc(CARRERAS_PANEL[p.carrera] || p.carrera)}${p.catedra ? ' · ' + esc(p.catedra) : ''}</p>
          <div class="meta">
            <span>${(p.unidades || []).length} unidades</span>
            <span>${contarTextosPanel(p.unidades)} textos</span>
            ${p.anio ? `<span>${p.anio}</span>` : ''}
            <span>${p.publicado ? 'Publicado' : 'Borrador'}</span>
          </div>
        </button>`).join('')
      : `<div class="vacio">Todavía no hay ningún programa cargado.</div>`);

  document.getElementById('nuevo').onclick = () => formularioPrograma(null);
  document.getElementById('desde-pdf').onclick = () => vistaProgramasPDF(data);

  const publicarTodos = document.getElementById('publicar-todos');
  if (publicarTodos) publicarTodos.onclick = async function(){
    const borradores = data.filter(p => !p.publicado);
    if (!confirm('¿Publicar ' + borradores.length + ' programas?\n\n' +
                 'A partir de ahí los estudiantes los ven al preparar un final. ' +
                 'Se puede volver atrás uno por uno.')) return;
    this.disabled = true; this.textContent = 'Publicando…';
    const { error } = await db.from('programas')
      .update({ publicado: true })
      .in('id', borradores.map(p => p.id));
    if (error){
      this.disabled = false; this.textContent = 'Publicar los ' + borradores.length;
      alert('No se pudieron publicar: ' + error.message);
      return;
    }
    vistaProgramas();
  };
  zona.querySelectorAll('.tarjeta[data-id]').forEach(b => {
    b.onclick = () => formularioPrograma(data.find(x => x.id === Number(b.dataset.id)));
  });
}

function formularioPrograma(p){
  /* Se mira el id, no el objeto: la carga desde PDF abre este mismo
     formulario con lo que leyó ya puesto, y eso sigue siendo un
     programa nuevo. Con `!p` a secas intentaría actualizar la fila
     de id `undefined` y no guardaría nada, sin decir por qué. */
  const esNuevo = !(p && p.id);
  p = p || { carrera:'ts', publicado:true, unidades:[] };

  zona.innerHTML = `
      <button class="mini" id="volver">← Volver a la lista</button>
      <h3 class="titulo-pantalla" style="font-size:24px">${esNuevo ? 'CARGAR UN PROGRAMA' : 'EDITAR EL PROGRAMA'}</h3>

      <div class="dos-columnas">
        <div class="campo"><label for="carrera">Carrera</label>
          <select id="carrera">${Object.keys(CARRERAS_PANEL).map(k =>
          `<option value="${k}"${p.carrera === k ? ' selected' : ''}>${CARRERAS_PANEL[k]}</option>`).join('')}
          </select></div>
        <div class="campo"><label for="materia_cod">Código de la materia *</label>
          <input id="materia_cod" value="${esc(p.materia_cod || '')}" placeholder="211 A"></div>
      </div>
      <p class="letra-chica" style="margin-top:-6px">
        El código tiene que ser <b>igual al del plan de estudios</b>: es lo que
        conecta el programa con la materia. Está en la solapa «Plan».</p>

      <div class="campo"><label for="materia">Nombre de la materia *</label>
        <input id="materia" value="${esc(p.materia || '')}" placeholder="Trabajo Social I"></div>

      <div class="dos-columnas">
        <div class="campo"><label for="catedra">Cátedra</label>
          <input id="catedra" value="${esc(p.catedra || '')}" placeholder="Opcional"></div>
        <div class="campo"><label for="anio">Año del programa</label>
          <input id="anio" type="number" value="${p.anio || ''}" placeholder="2026"></div>
      </div>

      <div class="campo">
        <label for="unidades">El programa</label>
        <p class="letra-chica" style="margin:0 0 6px">
          Pegalo tal como viene. Una unidad por bloque, separando los bloques
          con un renglón en blanco. El primer renglón de cada bloque es el
          título de la unidad y los de abajo son los textos, uno por línea.
          Para separar autor, año y título usá <b>·</b> o punto y coma.</p>
        <textarea id="unidades" style="min-height:300px;font-family:var(--fuente-datos);font-size:var(--letra-densa)"
          placeholder="Unidad 1: El campo profesional&#10;Carballeda · 2002 · La intervención en lo social&#10;Rozas Pagaza · 1998 · Una perspectiva teórica metodológica&#10;&#10;Unidad 2: La cuestión social&#10;Castel · 1997 · Las metamorfosis de la cuestión social">${esc(escribirPrograma(p.unidades))}</textarea>
      </div>
      <div id="vista-previa"></div>

      <div class="campo"><label for="publicado">¿Lo ven los estudiantes?</label>
        <select id="publicado">
          <option value="si"${p.publicado ? ' selected' : ''}>Sí, publicado</option>
          <option value="no"${p.publicado ? '' : ' selected'}>No, borrador</option>
        </select></div>

      <button class="boton ancho" id="guardar">Guardar</button>
      ${esNuevo ? '' : `<button class="boton ancho peligro" id="borrar" style="margin-top:10px">Eliminar</button>`}
      <div id="msj"></div>`;

  /* Se ve al toque cómo va a quedar leído: si el formato está mal, se
     nota acá y no después, cuando ya lo copió un estudiante. */
  const campo = document.getElementById('unidades');
  const previa = document.getElementById('vista-previa');
  function verPrevia(){
    const u = leerPrograma(campo.value);
    previa.innerHTML = u.length
      ? `<div class="aviso ok">Van a quedar <b>${u.length}</b>
             unidad${u.length === 1 ? '' : 'es'} y
             <b>${contarTextosPanel(u)}</b> textos.</div>`
      : '';
  }
  campo.addEventListener('input', verPrevia);
  verPrevia();

  document.getElementById('volver').onclick = vistaProgramas;

  document.getElementById('guardar').onclick = async function(){
    if (!val('materia_cod') || !val('materia')){
      document.getElementById('msj').innerHTML =
        '<div class="aviso error">Falta el código o el nombre de la materia.</div>';
      return;
    }
    this.disabled = true; this.textContent = 'Guardando…';
    const fila = {
      carrera:     val('carrera'),
      materia_cod: val('materia_cod'),
      materia:     val('materia'),
      catedra:     nulo('catedra'),
      anio:        val('anio') ? Number(val('anio')) : null,
      unidades:    leerPrograma(campo.value),
      publicado:   val('publicado') === 'si'
    };
    const { error } = esNuevo
      ? await db.from('programas').insert(fila)
      : await db.from('programas').update(fila).eq('id', p.id);
    if (error){
      this.disabled = false; this.textContent = 'Guardar';
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">${/duplicate|unique/i.test(error.message)
          ? 'Ya hay un programa cargado para esa materia, cátedra y año.'
          : 'No se pudo guardar: ' + esc(error.message)}</div>`;
      return;
    }
    vistaProgramas();
  };

  const borrar = document.getElementById('borrar');
  if (borrar) borrar.onclick = async function(){
    if (!confirm('¿Eliminar este programa?\n\nA quien ya lo esté usando no se le borra: se llevó una copia.')) return;
    const { error } = await db.from('programas').delete().eq('id', p.id);
    if (error){
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo eliminar: ${esc(error.message)}</div>`;
      return;
    }
    vistaProgramas();
  };
}

/* ============================================================
   CARGAR PROGRAMAS DESDE PDF

   Cincuenta y tres materias. Pegar cada programa a mano en el
   formulario de arriba es una tarde entera por carrera, y encima
   hay que rehacerlo cada año cuando las cátedras publican los
   nuevos. Acá se arrastran los PDFs y salen leídos.

   TRES COSAS QUE NO SON OBVIAS:

   1. El PDF NO SE MANDA A NINGÚN LADO PARA LEERLO. pdf.js le saca
      el texto en la máquina de quien lo sube. Al servidor va el
      resultado, y el archivo solo si se pide guardarlo.

   2. NADA SE GUARDA SOLO. Se lee todo, se muestra qué entendió de
      cada uno, y recién con «Guardar» se escribe. Un parser que
      guarda sin mostrar es un parser que se equivoca en silencio, y
      el error aparece meses después, cuando alguien estudia con un
      programa mal cargado.

   3. LO QUE NO PUDO LEER NO SE PIERDE. Se abre en el formulario de
      siempre con el texto del PDF ya extraído, así igual no hay que
      copiar y pegar desde el visor de PDF.
   ============================================================ */

/* Le saca el texto a un PDF, hoja por hoja. El `-layout` que hace
   pdftotext no existe acá, así que se reconstruyen los renglones
   por la coordenada Y de cada pedazo: si dos pedazos están a la
   misma altura, van en el mismo renglón. Sin esto sale todo el
   programa en una sola línea y no se reconoce ni una unidad. */
async function textoDelPdf(archivo){
  pdfjsLib.GlobalWorkerOptions.workerSrc = '../lib/pdf.worker.js';
  const datos = await archivo.arrayBuffer();
  const doc   = await pdfjsLib.getDocument({ data: datos }).promise;
  let texto = '';

  for (let n = 1; n <= doc.numPages; n++){
    const hoja = await doc.getPage(n);
    const cont = await hoja.getTextContent();
    let renglones = [], actual = null;

    cont.items.forEach(it => {
      if (!it.str) return;
      const y = Math.round(it.transform[5]);
      /* Dos puntos de tolerancia: los acentos y las viñetas vienen
         un pelo más arriba que el resto del renglón. */
      if (actual && Math.abs(actual.y - y) <= 2){
        actual.partes.push(it.str);
      } else {
        if (actual) renglones.push(actual);
        actual = { y: y, partes: [it.str] };
      }
    });
    if (actual) renglones.push(actual);

    texto += renglones.map(r => r.partes.join('')).join('\n') + '\n';
  }
  return texto;
}

/* Nombre dentro del depósito. Lleva la materia adelante para que se
   entienda de qué es al mirar el depósito, y la hora al final para
   que subir dos veces la misma materia no pise el archivo anterior. */
function nombreDePdf(lectura){
  const base = (lectura.materia || lectura.archivo)
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
  return (lectura.carrera || 'sin-carrera') + '-' + base + '-' + Date.now() + '.pdf';
}

async function subirPdf(archivo, nombre){
  const { error } = await db.storage.from('programas')
    .upload(nombre, archivo, { contentType: 'application/pdf' });
  if (error){
    if (/Bucket not found/i.test(error.message || ''))
      throw new Error('Falta correr sql/tabla-programas-pdf.sql en Supabase.');
    if (/row-level security|Unauthorized/i.test(error.message || ''))
      throw new Error('Tu cuenta no tiene permiso para subir archivos. Tiene que estar como «equipo».');
    throw error;
  }
  return db.storage.from('programas').getPublicUrl(nombre).data.publicUrl;
}

function vistaProgramasPDF(yaCargados){
  const CARRERAS = CARRERAS_PANEL;
  let lecturas = [];

  zona.innerHTML = `
      <button class="mini" id="volver">← Volver a los programas</button>
      <h3 class="titulo-pantalla" style="font-size:24px">CARGAR DESDE PDF</h3>

      <div class="zona-soltar" id="soltar">
        <p style="margin:0 0 10px"><b>Arrastrá acá los PDFs de los programas.</b><br>
          <span class="letra-chica">Todos juntos si querés. Se leen en tu teléfono o
          computadora: no se mandan a ningún lado hasta que toques Guardar.</span></p>
        <input type="file" id="archivos" accept="application/pdf" multiple hidden>
        <button class="boton borde" id="elegir">Elegir archivos</button>
      </div>

      <div class="dos-columnas">
        <div class="campo"><label for="anio-tanda">Año de estos programas</label>
          <input id="anio-tanda" type="number" value="${new Date().getFullYear()}"></div>
        <div class="campo"><label for="publicar-tanda">¿Los ven los estudiantes?</label>
          <select id="publicar-tanda">
            <option value="no">No todavía, borradores</option>
            <option value="si">Sí, publicados</option>
          </select></div>
      </div>
      <p class="letra-chica" style="margin-top:-6px">
        El año se usa solo para los programas donde el PDF no lo dice.
        Arrancan como borrador a propósito: así se pueden revisar contra
        el PDF antes de que alguien estudie con ellos.</p>

      <div id="lista"></div>
      <div id="msj"></div>`;

  document.getElementById('volver').onclick = vistaProgramas;
  const entrada = document.getElementById('archivos');
  const soltar  = document.getElementById('soltar');
  const lista   = document.getElementById('lista');

  document.getElementById('elegir').onclick = () => entrada.click();
  entrada.onchange = () => procesar([...entrada.files]);

  ['dragenter', 'dragover'].forEach(e => soltar.addEventListener(e, ev => {
    ev.preventDefault(); soltar.classList.add('encima');
  }));
  ['dragleave', 'drop'].forEach(e => soltar.addEventListener(e, ev => {
    ev.preventDefault(); soltar.classList.remove('encima');
  }));
  soltar.addEventListener('drop', ev => {
    procesar([...ev.dataTransfer.files].filter(f => /\.pdf$/i.test(f.name)));
  });

  /* ---------- Leer ---------- */
  async function procesar(archivos){
    if (!archivos.length) return;
    lista.innerHTML = `<div class="aviso">Leyendo ${archivos.length} archivo${archivos.length === 1 ? '' : 's'}…</div>`;

    for (const archivo of archivos){
      let lectura;
      try {
        const texto = await textoDelPdf(archivo);
        lectura = LeerPrograma.desdeTexto(texto);
        lectura.archivo = archivo.name;
        lectura.file    = archivo;
        lectura.calidad = LeerPrograma.calidad(lectura.unidades);
        lectura.guardar = !!(lectura.materia && lectura.unidades.length);
      } catch(e){
        lectura = { archivo: archivo.name, file: archivo, materia: '', carrera: null,
                    materia_cod: '', anio: null, unidades: [], calidad: 0,
                    guardar: false, crudo: '',
                    avisos: ['No se pudo abrir el PDF: ' + (e.message || e)] };
      }
      /* Si esa materia ya está cargada, se avisa antes y no después
         de que la base rechace el duplicado. */
      const repetido = (yaCargados || []).find(p =>
        p.carrera === lectura.carrera && p.materia_cod === lectura.materia_cod);
      if (repetido){
        lectura.avisos = lectura.avisos.concat(['Esta materia ya está cargada. Si lo guardás, se reemplaza.']);
        lectura.reemplaza = repetido.id;
      }
      lecturas.push(lectura);
      pintarLista();
    }
  }

  /* ---------- Mostrar ---------- */
  function pintarLista(){
    if (!lecturas.length){ lista.innerHTML = ''; return; }

    const listos = lecturas.filter(l => l.guardar).length;

    lista.innerHTML = lecturas.map((l, i) => {
      const clase = !l.unidades.length ? 'mal' : (l.avisos.length ? 'avisa' : 'bien');
      const textos = LeerPrograma.contarTextos(l.unidades);
      return `
        <div class="lectura ${clase}">
          <input type="checkbox" data-i="${i}" class="marcar" ${l.guardar ? 'checked' : ''}
                 ${l.materia && l.unidades.length ? '' : 'disabled'} style="margin-top:4px"
                 aria-label="Guardar ${esc(l.materia || l.archivo)}">
          <div class="crecer">
            <h4>${esc(l.materia || 'No se reconoció la materia')}</h4>
            <div class="archivo">${esc(l.archivo)}</div>
            <div class="cuentas">
              ${l.carrera ? esc(CARRERAS[l.carrera]) + ' · ' : ''}
              ${l.materia_cod ? 'cód. ' + esc(l.materia_cod) + ' · ' : ''}
              ${l.unidades.length} unidades · ${textos} textos
              ${textos ? ' · ' + l.calidad + '% con autor y año' : ''}
            </div>
            ${l.avisos.length
            ? `<div class="porque">⚠ ${l.avisos.map(a => esc(a)).join('<br>⚠ ')}</div>` : ''}
            ${l.materia ? '' :
            `<div class="porque">Sin materia reconocida no se puede guardar solo:
                 abrilo y elegí la materia a mano.</div>`}
          </div>
          <button class="mini" data-abrir="${i}">Abrir</button>
        </div>`;
    }).join('') + `
        <div class="campo" style="margin-top:12px">
          <label><input type="checkbox" id="guardar-pdf" checked>
            Guardar también el PDF original, para que se pueda ver el oficial</label>
        </div>
        <button class="boton ancho" id="guardar-todo" ${listos ? '' : 'disabled'}>
          Guardar ${listos} programa${listos === 1 ? '' : 's'}</button>`;

    lista.querySelectorAll('.marcar').forEach(c => {
      c.onchange = () => { lecturas[+c.dataset.i].guardar = c.checked; pintarLista(); };
    });
    /* «Abrir» lleva al formulario de siempre, con lo leído ya puesto.
       Para los que fallaron es la salida: el texto del PDF va en el
       campo grande y se acomoda a mano, sin copiar del visor. */
    lista.querySelectorAll('[data-abrir]').forEach(b => {
      b.onclick = () => {
        const l = lecturas[+b.dataset.abrir];
        formularioPrograma({
          carrera: l.carrera || 'ts', materia_cod: l.materia_cod, materia: l.materia,
          catedra: null, anio: l.anio || Number(val('anio-tanda')) || null,
          unidades: l.unidades.length ? l.unidades
                  : [{ titulo: 'Pegar acá el programa', textos: [] }],
          publicado: false
        });
      };
    });
    document.getElementById('guardar-todo').onclick = guardarTodo;
  }

  /* ---------- Guardar ---------- */
  async function guardarTodo(){
    const boton = document.getElementById('guardar-todo');
    const conPdf = document.getElementById('guardar-pdf').checked;
    const anioTanda  = Number(document.getElementById('anio-tanda').value) || null;
    const publicados = document.getElementById('publicar-tanda').value === 'si';
    const elegidos = lecturas.filter(l => l.guardar);

    boton.disabled = true;
    let hechos = 0, fallados = [];

    for (const l of elegidos){
      boton.textContent = `Guardando ${hechos + 1} de ${elegidos.length}…`;
      try {
        let pdfUrl = null, pdfNombre = null;
        if (conPdf){
          pdfNombre = nombreDePdf(l);
          pdfUrl    = await subirPdf(l.file, pdfNombre);
        }
        const fila = {
          carrera: l.carrera, materia_cod: l.materia_cod, materia: l.materia,
          anio: l.anio || anioTanda, unidades: l.unidades,
          publicado: publicados, pdf_url: pdfUrl, pdf_nombre: pdfNombre,
          revisado: false,
          origen: l.archivo + (l.avisos.length ? ' · ' + l.avisos.join(' ') : '')
        };
        const { error } = l.reemplaza
          ? await db.from('programas').update(fila).eq('id', l.reemplaza)
          : await db.from('programas').insert(fila);
        if (error) throw error;
        hechos++;
      } catch(e){
        fallados.push(l.archivo + ': ' + (e.message || e));
      }
    }

    document.getElementById('msj').innerHTML =
      `<div class="aviso ${fallados.length ? 'error' : 'ok'}">
           Se guardaron <b>${hechos}</b> de ${elegidos.length}.
           ${publicados ? '' : 'Quedaron como borrador: se publican desde la lista.'}
           ${fallados.length ? '<br>No entraron:<br>' + fallados.map(esc).join('<br>') : ''}
         </div>`;
    boton.textContent = 'Guardar';
    boton.disabled = false;
    if (hechos) setTimeout(vistaProgramas, 2500);
  }
}
