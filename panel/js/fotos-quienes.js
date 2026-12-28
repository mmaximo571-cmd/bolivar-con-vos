/* El panel · las fotos y la página Quiénes somos. */

/* ============================================================
   ¿QUIÉNES SOMOS?  ·  una sola página, no una lista

   Era la única pantalla que había que editar tocando el archivo. No
   tenía sentido: ese texto lo escribe la agrupación.

   No hay lista ni botón de «nuevo»: es UNA página. El formulario se
   abre directamente y guarda arriba de lo que había.
   ============================================================ */

/* Los bloques se escriben como el programa de una materia: un bloque
   por sección, el primer renglón es el título y los de abajo son los
   párrafos. Es la misma convención en toda la app. */
function leerBloques(texto){
  return texto.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => {
    const lineas = b.split('\n').map(l => l.trim()).filter(Boolean);
    return { titulo: lineas.shift() || '', parrafos: lineas };
  });
}
function escribirBloques(bloques){
  return (bloques || []).map(b =>
    (b.titulo || '') + '\n' + (b.parrafos || []).join('\n')).join('\n\n');
}

function leerRedes(texto){
  return texto.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const p = l.split(/\s*[·;|]\s*/);
    return { nombre: p[0] || '', url: (p[1] || '').trim() };
  }).filter(r => r.nombre);
}
function escribirRedes(redes){
  return (redes || []).map(r => r.nombre + ' · ' + (r.url || '')).join('\n');
}


/* ============================================================
   LAS FOTOS DE LA AGRUPACIÓN

   Una foto por bloque de texto: la foto va al lado de lo que ese
   bloque cuenta. Se suben al depósito «fotos» de Supabase desde el
   panel, o sea desde el celular, sin que pase por quien programa.

   Se achican ANTES de salir. Una foto de teléfono pesa 3 o 4 MB y en
   la red de la facultad eso no sube ni baja; achicada a 1600px de
   lado queda en 200 o 300 KB y en pantalla se ve igual.
   ============================================================ */

const MAX_LADO = 1600;

function achicarFoto(archivo){
  return new Promise(function(listo, fallo){
    const lector = new FileReader();
    lector.onerror = function(){ fallo(new Error('No se pudo leer ese archivo.')); };
    lector.onload = function(){
      const img = new Image();
      img.onerror = function(){ fallo(new Error('Ese archivo no es una imagen.')); };
      img.onload = function(){
        const escala = Math.min(1, MAX_LADO / Math.max(img.width, img.height));
        const lienzo = document.createElement('canvas');
        lienzo.width  = Math.round(img.width  * escala);
        lienzo.height = Math.round(img.height * escala);
        lienzo.getContext('2d').drawImage(img, 0, 0, lienzo.width, lienzo.height);
        lienzo.toBlob(function(b){
          b ? listo(b) : fallo(new Error('No se pudo preparar la foto.'));
        }, 'image/jpeg', 0.82);
      };
      img.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  });
}

async function subirFoto(archivo, prefijo){
  const chica  = await achicarFoto(archivo);
  const nombre = prefijo + '-' + Date.now() + '.jpg';
  const { error } = await db.storage.from('fotos')
    .upload(nombre, chica, { contentType:'image/jpeg' });
  if (error){
    if (/Bucket not found/i.test(error.message || ''))
      throw new Error('Falta activar el depósito de fotos: hay que correr sql/tabla-fotos.sql en Supabase.');
    if (/row-level security|Unauthorized/i.test(error.message || ''))
      throw new Error('Tu cuenta no tiene permiso para subir fotos. Tiene que estar como «equipo».');
    throw error;
  }
  return { url: db.storage.from('fotos').getPublicUrl(nombre).data.publicUrl,
           nombre: nombre };
}

/* Borra el archivo del depósito además de sacarlo de la pantalla. Si
   una compañera pide que saquen su foto, tiene que desaparecer de
   verdad, no solo dejar de mostrarse. */
async function borrarFoto(nombre){
  if (!nombre) return;
  try { await db.storage.from('fotos').remove([nombre]); } catch(e){ /* ya no estaba */ }
}

/* Dibuja una ranura de foto por cada bloque de texto y devuelve el
   mismo arreglo que le pasaron, ya modificado. Lo usan las dos
   pantallas: «¿Quiénes somos?» y el Consejo Directivo. */
function montarFotos(donde, bloques, imagenes, prefijo){
  const caja = document.getElementById(donde);
  if (!caja) return;

  function dibujar(){
    if (!bloques.length){
      caja.innerHTML = `<p class="letra-chica">Escribí primero los bloques de
          texto de acá arriba y guardá: cada bloque va a poder llevar su foto.</p>`;
      return;
    }
    caja.innerHTML = bloques.map(function(b, i){
      const f = imagenes[i] || {};
      return `
        <div class="ranura-foto">
          <p class="ranura-donde">Al lado de: <b>${esc(b.titulo || 'bloque sin título')}</b></p>
          ${f.url ? `
            <img class="ranura-vista" src="${esc(f.url)}" alt="">
            <div class="campo">
              <label for="epi-${i}">Qué se ve en la foto</label>
              <input id="epi-${i}" data-epi="${i}" value="${esc(f.epigrafe || '')}"
                     placeholder="Asamblea de carrera, mayo de 2026">
            </div>
            <div class="ranura-botones">
              <button class="boton borde" data-cambiar="${i}">Cambiar la foto</button>
              <button class="boton texto" data-sacar="${i}">Sacar la foto</button>
            </div>`
        : `
            <button class="boton borde ancho" data-cambiar="${i}">Elegir una foto</button>`}
          <input type="file" accept="image/jpeg,image/png,image/webp"
                 data-archivo="${i}" hidden>
          <div data-msj="${i}"></div>
        </div>`;
    }).join('');

    caja.querySelectorAll('[data-cambiar]').forEach(function(b){
      b.onclick = function(){
        caja.querySelector('[data-archivo="' + this.dataset.cambiar + '"]').click();
      };
    });

    caja.querySelectorAll('[data-epi]').forEach(function(c){
      c.oninput = function(){
        const i = +this.dataset.epi;
        imagenes[i] = Object.assign({}, imagenes[i], { epigrafe: this.value });
      };
    });

    caja.querySelectorAll('[data-sacar]').forEach(function(b){
      b.onclick = async function(){
        const i = +this.dataset.sacar;
        await borrarFoto((imagenes[i] || {}).nombre);
        imagenes[i] = null;
        dibujar();
      };
    });

    caja.querySelectorAll('[data-archivo]').forEach(function(c){
      c.onchange = async function(){
        const i = +this.dataset.archivo;
        const archivo = this.files && this.files[0];
        if (!archivo) return;
        const msj = caja.querySelector('[data-msj="' + i + '"]');
        msj.innerHTML = `<div class="aviso">Subiendo la foto…</div>`;
        try {
          const viejo = (imagenes[i] || {}).nombre;
          const nueva = await subirFoto(archivo, prefijo + '-' + (i + 1));
          imagenes[i] = { url: nueva.url, nombre: nueva.nombre,
                          epigrafe: (imagenes[i] || {}).epigrafe || '' };
          await borrarFoto(viejo);
          dibujar();
        } catch(e){
          msj.innerHTML = `<div class="aviso error">${esc(e.message || 'No se pudo subir.')}</div>`;
        }
      };
    });
  }

  dibujar();
}
async function vistaQuienes(){
  const { data, error } = await db.from('pagina_quienes').select('*').limit(1).maybeSingle();

  if (error){
    zona.innerHTML = /pagina_quienes/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr <b>sql/tabla-quienes.sql</b> en el SQL Editor de
             Supabase. Es una sola vez.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  const p = data || { bajada:'', bloques:[], redes:[], sumate:null, imagenes:[] };

  /* Las fotos se atan a los bloques YA GUARDADOS, no a lo que hay
     escrito en el cuadro de texto en este momento. */
  const imagenes = Array.isArray(p.imagenes) ? p.imagenes.slice() : [];
  const s  = p.sumate || {};
  const pu = p.puerta || {};

  zona.innerHTML = `
      <p class="letra-chica">Esto es lo que se lee en la pantalla
        <b>¿Quiénes somos?</b> de la app. Se guarda entero de una vez.</p>

      <div class="campo">
        <label for="titular">El titular</label>
        <p class="letra-chica" style="margin:0 0 6px">
          Es lo más grande de la pantalla. La barra <b>|</b> corta el renglón
          y lo que va entre <b>*asteriscos*</b> sale resaltado en color.<br>
          Ejemplo: <code>Esta app es|la parte *chica*</code></p>
        <input id="titular" value="${esc(p.titular || "")}" placeholder="Esta app es|la parte *chica*"></div>

      <div class="campo"><label for="bajada">La frase de arriba</label>
        <textarea id="bajada" style="min-height:70px"
          placeholder="Somos la Agrupación Simón Bolívar…">${esc(p.bajada || '')}</textarea></div>

      <div class="campo">
        <label for="bloques">Los bloques de texto</label>
        <p class="letra-chica" style="margin:0 0 6px">
          Un bloque por sección, separados con un renglón en blanco. El
          <b>primer renglón de cada bloque es el título</b> y los de abajo
          son los párrafos, uno por línea.</p>
        <textarea id="bloques" style="min-height:260px"
          placeholder="La agrupación&#10;Qué es la Agrupación Simón Bolívar y desde cuándo existe.&#10;&#10;Por qué hicimos esta app&#10;El problema que vimos.">${esc(escribirBloques(p.bloques))}</textarea>
      </div>

      <div class="campo">
        <label>Las fotos</label>
        <p class="letra-chica" style="margin:0 0 10px">
          Una foto por bloque, al lado de lo que ese bloque cuenta. Van
          mejor las fotos <b>de la agrupación haciendo algo</b> —una
          asamblea, una jornada, la mesa en el pasillo— que las fotos
          posadas.<br>
          Si agregás un bloque nuevo, guardá primero el texto y su ranura
          de foto aparece acá abajo.<br>
          Se recortan todas a la misma proporción, apaisadas, así que
          <b>dejá aire alrededor de la gente</b>: lo que queda muy al borde
          se pierde.<br>
          <b>Si en la foto se reconoce a alguien, pedile permiso antes de
          publicarla.</b> Sacarla después es un botón, pero ya la vio
          gente.</p>
        <div id="fotos-quienes"></div>
      </div>

      <div class="campo">
        <label for="puerta-titular">La banda amarilla que lleva al Consejo</label>
        <p class="letra-chica" style="margin:0 0 6px">
          Es lo que se lee justo antes del botón que va al Consejo
          Directivo. La barra <b>|</b> corta el renglón y lo que va entre
          <b>*asteriscos*</b> sale resaltado en color.</p>
        <input id="puerta-titular" value="${esc(pu.titular || '')}"
               placeholder="Donde se decide|lo que *te pasa*"></div>
      <div class="campo"><label for="puerta-texto">Qué dice abajo</label>
        <textarea id="puerta-texto" style="min-height:80px"
          placeholder="Los planes de estudio, las mesas…">${esc(pu.texto || '')}</textarea></div>
      <div class="dos-columnas">
        <div class="campo"><label for="puerta-boton-titulo">Qué dice el botón</label>
          <input id="puerta-boton-titulo" value="${esc(pu.boton_titulo || '')}"
                 placeholder="El Consejo Directivo"></div>
        <div class="campo"><label for="puerta-boton-bajada">Y su renglón chico</label>
          <input id="puerta-boton-bajada" value="${esc(pu.boton_bajada || '')}"
                 placeholder="Qué es, qué hacemos ahí y qué conseguimos"></div>
      </div>

      <div class="campo">
        <label for="redes">Dónde encontrarnos</label>
        <p class="letra-chica" style="margin:0 0 6px">
          Una red por línea: <b>Nombre · dirección</b>. Si una no tiene
          dirección, en la app aparece apagada en vez de como botón: no se
          publica un botón que no lleva a ningún lado.</p>
        <textarea id="redes" style="min-height:90px;font-family:var(--fuente-datos);font-size:var(--letra-densa)"
          placeholder="Instagram · https://www.instagram.com/SimonBolivarfts">${esc(escribirRedes(p.redes))}</textarea>
      </div>

      <div class="campo"><label for="sumate-titulo">El llamado del final</label>
        <p class="letra-chica" style="margin:0 0 6px">
          Dejá el título vacío si no lo querés mostrar.</p>
        <input id="sumate-titulo" value="${esc(s.titulo || '')}" placeholder="Sumate"></div>
      <div class="campo"><label for="sumate-texto">Qué dice</label>
        <textarea id="sumate-texto" style="min-height:80px">${esc(s.texto || '')}</textarea></div>
      <div class="dos-columnas">
        <div class="campo"><label for="sumate-boton">Qué dice el botón</label>
          <input id="sumate-boton" value="${esc(s.boton || '')}" placeholder="Escribinos"></div>
        <div class="campo"><label for="sumate-url">A dónde lleva</label>
          <input id="sumate-url" value="${esc(s.url || '')}" placeholder="https://..."></div>
      </div>

      <button class="boton ancho" id="guardar-quienes">Guardar la pantalla</button>
      <a class="boton borde ancho" href="../quienes/" target="_blank" rel="noopener"
         style="margin-top:10px">Ver cómo quedó ↗</a>
      <div id="msj"></div>`;

  montarFotos('fotos-quienes', Array.isArray(p.bloques) ? p.bloques : [],
              imagenes, 'quienes');

  document.getElementById('guardar-quienes').onclick = async function(){
    this.disabled = true; this.textContent = 'Guardando…';

    const titulo = val('sumate-titulo');
    const fila = {
      solo_una: true,
      titular: val('titular'),
      bajada:  val('bajada'),
      bloques: leerBloques(document.getElementById('bloques').value),
      imagenes: imagenes,
      redes:   leerRedes(document.getElementById('redes').value),
      puerta: {
        titular:      val('puerta-titular'),
        texto:        val('puerta-texto'),
        boton_titulo: val('puerta-boton-titulo'),
        boton_bajada: val('puerta-boton-bajada')
      },
      sumate:  titulo ? {
        titulo: titulo,
        texto:  val('sumate-texto'),
        boton:  val('sumate-boton') || 'Escribinos',
        url:    val('sumate-url')
      } : null
    };

    /* upsert: la primera vez la crea, después la pisa. Es una sola
       fila, así que no hay riesgo de duplicar. */
    const { error } = await db.from('pagina_quienes')
      .upsert(fila, { onConflict:'solo_una' });

    this.disabled = false; this.textContent = 'Guardar la pantalla';
    document.getElementById('msj').innerHTML = error
      ? `<div class="aviso error">No se pudo guardar: ${esc(error.message)}</div>`
      : `<div class="aviso ok">Listo. Ya se ve así en la app.</div>`;
  };
}
