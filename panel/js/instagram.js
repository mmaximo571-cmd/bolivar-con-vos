/* El panel · los posteos de Instagram. */

/* ============================================================
   EN INSTAGRAM  ·  las placas que se ven en el inicio

   La grilla del inicio sale de `posteos_ig`. Se carga a mano y no
   desde la API de Meta: la que servía para esto está dada de baja
   desde diciembre de 2024, y la que la reemplaza pide cuenta de
   empresa, app revisada y un token que vence cada 60 días —o sea,
   una sección que desaparece sola un martes y nadie se entera—.
   Cargando a mano, además, la agrupación ELIGE qué placa va. Todo el
   porqué está escrito en `sql/tabla-posteos-ig.sql`.

   La placa se sube al mismo depósito que las fotos de «Quiénes
   somos» y con la misma función, así que se achica en el teléfono
   antes de salir.
   ============================================================ */

/* El código que se lee en el link: instagram.com/p/ESTO/. Se usa de
   `id`, así el mismo posteo cargado dos veces se pisa en lugar de
   aparecer repetido en la grilla.

   El tramo opcional del medio es el nombre de usuario: «Copiar
   enlace» da `instagram.com/p/CODIGO/`, pero la barra del navegador
   da `instagram.com/SimonBolivarfts/p/CODIGO/`, y las dos van a
   llegar acá pegadas. */
function codigoDePosteo(url){
  const m = String(url || '')
    .match(/instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(?:p|reels?|tv)\/([A-Za-z0-9_-]+)/i);
  return m ? m[1] : null;
}

function fotoPublica(nombre){
  return db.storage.from('fotos').getPublicUrl(nombre).data.publicUrl;
}

async function vistaInstagram(){
  const { data, error } = await db.from('posteos_ig')
    .select('*').order('publicado_at', { ascending:false });

  if (error){
    zona.innerHTML = /posteos_ig/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr <b>sql/tabla-posteos-ig.sql</b> en el SQL Editor
             de Supabase. Es una sola vez.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  zona.innerHTML =
    `<button class="boton ancho" id="nuevo">+ Cargar posteo</button>
       <p class="letra-chica" style="margin-bottom:6px">
         Es la grilla <b>EN INSTAGRAM</b> del inicio: se ven los
         <b>seis más nuevos</b> y cada uno abre el posteo en Instagram.
         Esto no publica nada en Instagram: son placas ya publicadas,
         copiadas a la app. Si no hay ninguna, la sección no aparece.</p>` +
    (data.length ? data.map(p => `
        <button class="tarjeta" data-id="${esc(p.id)}">
          <h3>${esc((p.epigrafe || '').split('\n')[0].slice(0, 70) || 'Sin texto')}</h3>
          <p>${esc(p.permalink)}</p>
          <div class="meta">
            <span>${p.publicado_at
            ? new Date(p.publicado_at).toLocaleDateString('es-AR')
            : 'sin fecha'}</span>
            ${(p.imagenes || []).length > 1
            ? `<span>Carrusel de ${p.imagenes.length}</span>` : ''}
            ${p.imagen ? '' : '<span>Sin placa: no se ve en el inicio</span>'}
          </div>
        </button>`).join('')
      : `<div class="vacio">Todavía no hay ningún posteo cargado, así que
             la sección no aparece en el inicio.</div>`);

  document.getElementById('nuevo').onclick = () => formularioPosteo(null);
  zona.querySelectorAll('.tarjeta[data-id]').forEach(b => {
    b.onclick = () => formularioPosteo(data.find(x => x.id === b.dataset.id));
  });
}

/* Las placas de un carrusel, en orden. Se suben al elegirlas y no al
   guardar, igual que las fotos de «Quiénes somos»: así se ven al
   instante y el orden se arregla mirando, que es como se arregla un
   orden. `lista` se muta acá adentro; el formulario la guarda tal
   como quedó.

   Instagram permite hasta 20, pero 10 ya es un posteo larguísimo y el
   tope evita que una elección equivocada suba media galería. */
const TOPE_PLACAS = 10;

function montarPlacas(donde, lista, msj){
  const caja = document.getElementById(donde);
  if (!caja) return;

  function dibujar(){
    if (!lista.length){
      caja.innerHTML = `<p class="letra-chica" style="margin:0 0 10px">
          Todavía no elegiste ninguna.</p>`;
      return;
    }
    caja.innerHTML = lista.map(function(nombre, i){
      return `
        <div class="ranura-foto" style="display:flex;gap:12px;align-items:center;margin-bottom:8px">
          <img src="${esc(fotoPublica(nombre))}" alt=""
               style="flex:0 0 56px;width:56px;height:70px;object-fit:contain;
                      background:var(--superficie-2);border:1px solid var(--linea);
                      border-radius:6px">
          <span style="flex:1 1 auto;font-family:var(--fuente-datos);font-size:var(--letra-chica)">
            ${i === 0 ? '<b>Portada</b>' : 'Placa ' + (i + 1)}</span>
          <button class="boton borde" data-antes="${i}" ${i === 0 ? 'disabled' : ''}
                  aria-label="Mover la placa ${i + 1} un lugar antes">↑</button>
          <button class="boton texto" data-sacar="${i}"
                  aria-label="Sacar la placa ${i + 1}">✕</button>
        </div>`;
    }).join('');

    caja.querySelectorAll('[data-antes]').forEach(function(b){
      b.onclick = function(){
        const i = +this.dataset.antes;
        if (i < 1) return;
        const x = lista[i - 1]; lista[i - 1] = lista[i]; lista[i] = x;
        dibujar();
      };
    });

    caja.querySelectorAll('[data-sacar]').forEach(function(b){
      b.onclick = async function(){
        const i = +this.dataset.sacar;
        const nombre = lista[i];
        lista.splice(i, 1);
        dibujar();
        /* Se borra del depósito recién después de sacarla de la
           lista: si el borrado falla, igual dejó de estar en el
           posteo, que es lo que se pidió. */
        await borrarFoto(nombre);
      };
    });
  }

  caja.__agregar = async function(archivos){
    const lugar = TOPE_PLACAS - lista.length;
    if (lugar <= 0){
      msj.innerHTML = `<div class="aviso error">Ya hay ${TOPE_PLACAS} placas, que es el tope.</div>`;
      return;
    }
    const vienen = [...archivos].slice(0, lugar);
    /* De a una y esperando: subir diez en paralelo desde un celular
       en el wifi de la facultad es la forma más segura de que fallen
       la mitad. */
    for (let i = 0; i < vienen.length; i++){
      msj.innerHTML = `<div class="aviso">Subiendo ${i + 1} de ${vienen.length}…</div>`;
      try {
        lista.push((await subirFoto(vienen[i], 'ig')).nombre);
        dibujar();
      } catch(e){
        msj.innerHTML = `<div class="aviso error">No se pudo subir la número
            ${i + 1}: ${esc(e.message || e)}. Las anteriores quedaron cargadas.</div>`;
        return;
      }
    }
    msj.innerHTML = archivos.length > vienen.length
      ? `<div class="aviso">Se subieron ${vienen.length}. El tope es ${TOPE_PLACAS}.</div>`
      : '';
  };

  dibujar();
}

function formularioPosteo(p){
  const esNuevo = !p;
  p = p || {};

  zona.innerHTML = `
      <button class="mini" id="volver">← Volver a la lista</button>
      <h3 class="titulo-pantalla" style="font-size:24px">${esNuevo ? 'CARGAR POSTEO' : 'EDITAR POSTEO'}</h3>

      <div class="campo"><label for="permalink">El link del posteo *</label>
        <p class="letra-chica" style="margin:0 0 6px">
          En Instagram: los tres puntitos del posteo →
          <b>Copiar enlace</b>. Queda algo como
          <code>instagram.com/p/C1a2b3c4/</code>.</p>
        <input id="permalink" value="${esc(p.permalink || '')}"
               placeholder="https://www.instagram.com/p/..."></div>

      <div class="campo"><label>Las placas *</label>
        <p class="letra-chica" style="margin:0 0 10px">
          Si es un carrusel, subí <b>todas</b>, en el mismo orden que en
          Instagram. <b>La primera es la portada</b>: es la única que se
          ve en el inicio, con un «1 de 5» en la esquina que avisa que
          hay más. Las demás se guardan para adentro. Se achican solas
          antes de subirse.</p>
        <div id="placas-ig"></div>
        <input id="placa" type="file" accept="image/jpeg,image/png,image/webp"
               multiple hidden>
        <button class="boton borde ancho" id="agregar-placas">+ Elegir placas</button>
        <div id="msj-placas"></div></div>

      <div class="campo"><label for="epigrafe">Qué dice la placa *</label>
        <p class="letra-chica" style="margin:0 0 6px">
          <b>No es el epígrafe de Instagram con los hashtags.</b> Es lo que
          escucha quien usa lector de pantalla y lo que se lee si la imagen
          no carga. Una placa es texto adentro de una foto: sin esto, para
          esa persona el posteo no existe. Se usa la <b>primera línea</b>,
          así que tiene que entenderse sola.</p>
        <textarea id="epigrafe" style="min-height:90px"
          placeholder="Jueves 21: feria del libro usado en el hall, de 10 a 17.">${esc(p.epigrafe || '')}</textarea></div>

      <div class="campo"><label for="fecha">Cuándo se publicó</label>
        <p class="letra-chica" style="margin:0 0 6px">
          Es lo que ordena la grilla, el más nuevo primero. Vacío se toma hoy.</p>
        <input id="fecha" type="date"
               value="${p.publicado_at ? String(p.publicado_at).slice(0, 10) : ''}"></div>

      <button class="boton ancho" id="guardar">Guardar</button>
      ${esNuevo ? '' : `<button class="boton ancho peligro" id="borrar" style="margin-top:10px">Sacar del inicio</button>`}
      <a class="boton borde ancho" href="../" target="_blank" rel="noopener"
         style="margin-top:10px">Ver cómo quedó ↗</a>
      <div id="msj"></div>`;

  document.getElementById('volver').onclick = vistaInstagram;

  /* Lo que ya tiene el posteo. `imagenes` es la serie entera; los
     posteos cargados antes de los carruseles (19/9/2026) tienen solo `imagen`, así
     que esos entran como un carrusel de una. */
  const placasDelPosteo = Array.isArray(p.imagenes) && p.imagenes.length
    ? p.imagenes.slice()
    : (p.imagen ? [p.imagen] : []);

  const cajaPlacas = document.getElementById('placas-ig');
  montarPlacas('placas-ig', placasDelPosteo, document.getElementById('msj-placas'));

  document.getElementById('agregar-placas').onclick = function(){
    document.getElementById('placa').click();
  };
  document.getElementById('placa').onchange = async function(){
    if (this.files && this.files.length) await cajaPlacas.__agregar(this.files);
    /* Se limpia para que elegir el mismo archivo dos veces seguidas
       vuelva a disparar el `change`. */
    this.value = '';
  };

  document.getElementById('guardar').onclick = async function(){
    const msj     = document.getElementById('msj');
    const codigo  = codigoDePosteo(val('permalink'));

    if (!codigo){
      msj.innerHTML = `<div class="aviso error">
          Ese link no parece un posteo de Instagram. Tiene que tener la
          forma <code>instagram.com/p/…</code> y se copia desde los tres
          puntitos del posteo, no desde la barra del navegador del
          perfil.</div>`;
      return;
    }
    if (!val('epigrafe')){
      msj.innerHTML = '<div class="aviso error">Falta escribir qué dice la placa.</div>';
      return;
    }
    if (!placasDelPosteo.length){
      msj.innerHTML = '<div class="aviso error">Falta elegir al menos una placa.</div>';
      return;
    }

    this.disabled = true; this.textContent = 'Guardando…';
    try {
      const fecha = val('fecha');
      const fila = {
        id:           codigo,
        permalink:    enlace('permalink'),
        /* El vocabulario es el de la API de Instagram, que es la que
           escribiría acá si algún día se conecta. */
        tipo:         placasDelPosteo.length > 1 ? 'CAROUSEL_ALBUM' : 'IMAGE',
        epigrafe:     val('epigrafe'),
        /* `imagen` es la portada y `imagenes` la serie entera, con la
           portada primero. El inicio lee la portada para dibujar y
           cuenta la serie para el «1 de 5». */
        imagen:       placasDelPosteo[0],
        imagenes:     placasDelPosteo,
        publicado_at: fecha ? fecha + 'T12:00:00Z' : new Date().toISOString()
      };

      /* upsert y no insert: el `id` sale del link, así que cargar dos
         veces el mismo posteo lo pisa en vez de duplicarlo en la
         grilla. */
      const { error } = await db.from('posteos_ig')
        .upsert(fila, { onConflict:'id' });
      if (error) throw error;

      /* Si le corrigieron el link y ahora apunta a otro posteo, el
         `id` cambió y la fila vieja quedaría suelta en la grilla. */
      if (!esNuevo && p.id && p.id !== codigo)
        await db.from('posteos_ig').delete().eq('id', p.id);

      vistaInstagram();
    } catch(e){
      this.disabled = false; this.textContent = 'Guardar';
      msj.innerHTML =
        `<div class="aviso error">No se pudo guardar: ${esc(e.message || e)}</div>`;
    }
  };

  const borrar = document.getElementById('borrar');
  if (borrar) borrar.onclick = async function(){
    const cuantas = placasDelPosteo.length;
    if (!confirm('¿Sacar este posteo del inicio? Se borran del depósito ' +
                 (cuantas === 1 ? 'su placa' : 'sus ' + cuantas + ' placas') + '.')) return;
    const { error } = await db.from('posteos_ig').delete().eq('id', p.id);
    if (error){
      document.getElementById('msj').innerHTML =
        `<div class="aviso error">No se pudo sacar: ${esc(error.message)}</div>`;
      return;
    }
    /* Las que estaban guardadas Y las que se agregaron en esta
       pantalla sin llegar a guardarse: si no, quedan en el depósito
       sin nadie que las nombre. */
    for (const nombre of new Set(placasDelPosteo.concat(p.imagenes || [], p.imagen || [])))
      await borrarFoto(nombre);
    vistaInstagram();
  };
}
