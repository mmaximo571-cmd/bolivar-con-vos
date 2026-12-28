/* El panel · el Consejo. */

/* ============================================================
   EL CONSEJO DIRECTIVO  ·  su propia página, con línea de tiempo

   Igual que «¿Quiénes somos?»: una sola fila, se guarda entera. Lo
   que cambia es que acá hay LOGROS, y van con año porque en la
   pantalla se dibujan como una línea de tiempo: el orden cuenta la
   acumulación del trabajo.
   ============================================================ */

/* Un logro por bloque: primer renglón «2025 · Título», el resto es el
   detalle. Misma convención que los programas y los bloques. */
function leerLogros(texto){
  return texto.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => {
    const lineas = b.split('\n').map(l => l.trim()).filter(Boolean);
    const cabeza = (lineas.shift() || '').split(/\s*[·;]\s*/);
    return {
      anio:    cabeza.length > 1 ? cabeza[0] : '',
      titulo:  cabeza.length > 1 ? cabeza.slice(1).join(' · ') : cabeza[0],
      detalle: lineas.join(' ')
    };
  });
}
function escribirLogros(logros){
  return (logros || []).map(l =>
    [l.anio, l.titulo].filter(Boolean).join(' · ') +
    (l.detalle ? '\n' + l.detalle : '')).join('\n\n');
}

async function vistaConsejo(){
  const { data, error } = await db.from('pagina_consejo').select('*').limit(1).maybeSingle();

  if (error){
    zona.innerHTML = /pagina_consejo/.test(error.message || '')
      ? `<div class="aviso error">
             <strong>Falta activar esta sección.</strong><br>
             Hay que correr <b>sql/tabla-consejo.sql</b> en el SQL Editor de
             Supabase. Es una sola vez.
           </div>`
      : `<div class="aviso error">No se pudo cargar: ${esc(error.message)}</div>`;
    return;
  }

  const p = data || { titular:'', bajada:'', bloques:[], logros:[], imagenes:[] };

  /* Igual que en «¿Quiénes somos?»: las fotos se atan a los bloques
     ya guardados, no a lo que hay escrito en el cuadro ahora mismo. */
  const imagenes = Array.isArray(p.imagenes) ? p.imagenes.slice() : [];

  zona.innerHTML = `
      <p class="letra-chica">Esto es lo que se lee en la pantalla
        <b>El Consejo Directivo</b>, a la que se llega desde
        «¿Quiénes somos?».</p>

      <div class="campo">
        <label for="titular">El titular</label>
        <p class="letra-chica" style="margin:0 0 6px">
          La barra <b>|</b> corta el renglón y lo que va entre
          <b>*asteriscos*</b> sale resaltado.<br>
          Ejemplo: <code>El Consejo|*Directivo*</code></p>
        <input id="titular" value="${esc(p.titular || '')}"
               placeholder="El Consejo|*Directivo*"></div>

      <div class="campo"><label for="bajada">La frase de arriba</label>
        <textarea id="bajada" style="min-height:70px"
          placeholder="El Consejo Directivo es donde se decide…">${esc(p.bajada || '')}</textarea></div>

      <div class="campo">
        <label for="bloques">Los bloques de texto</label>
        <p class="letra-chica" style="margin:0 0 6px">
          Un bloque por sección, separados con un renglón en blanco. El
          primer renglón de cada bloque es el título.</p>
        <textarea id="bloques" style="min-height:220px">${esc(escribirBloques(p.bloques))}</textarea>
      </div>

      <div class="campo">
        <label>Las fotos</label>
        <p class="letra-chica" style="margin:0 0 10px">
          Una foto por bloque. Acá funcionan bien las del Consejo
          sesionando o las de una comisión trabajando: se ve dónde se
          toman las decisiones.<br>
          Se recortan a la misma proporción, apaisadas: dejá aire
          alrededor de la gente.<br>
          <b>Si en la foto se reconoce a alguien, pedile permiso antes de
          publicarla.</b></p>
        <div id="fotos-consejo"></div>
      </div>

      <div class="campo">
        <label for="logros">Los logros</label>
        <p class="letra-chica" style="margin:0 0 6px">
          Uno por bloque, separados con un renglón en blanco. El primer
          renglón es <b>año · qué se consiguió</b> y lo de abajo es el
          detalle, si hace falta. <b>Van del más viejo al más nuevo</b>:
          así se dibujan en la pantalla.</p>
        <textarea id="logros" style="min-height:220px;font-family:var(--fuente-datos);font-size:var(--letra-densa)"
          placeholder="2024 · Boleto universitario para posgrado&#10;Se aprobó por unanimidad después de dos años de reclamo.&#10;&#10;2025 · Ampliación de la sala de informática">${esc(escribirLogros(p.logros))}</textarea>
        <div id="cuenta-logros"></div>
      </div>

      <button class="boton ancho" id="guardar-consejo">Guardar la pantalla</button>
      <a class="boton borde ancho" href="../consejo/" target="_blank" rel="noopener"
         style="margin-top:10px">Ver cómo quedó ↗</a>
      <div id="msj"></div>`;

  montarFotos('fotos-consejo', Array.isArray(p.bloques) ? p.bloques : [],
              imagenes, 'consejo');

  /* Se ve al toque cuántos van a quedar: si el formato está mal, se
     nota acá y no cuando ya está publicado. */
  const campoLogros = document.getElementById('logros');
  const cuenta = document.getElementById('cuenta-logros');
  function verCuenta(){
    const l = leerLogros(campoLogros.value);
    const sinAnio = l.filter(x => !x.anio).length;
    cuenta.innerHTML = !l.length ? '' :
      `<div class="aviso ${sinAnio ? 'error' : 'ok'}">
           Van a quedar <b>${l.length}</b> logro${l.length === 1 ? '' : 's'}.
           ${sinAnio ? `<b>${sinAnio}</b> sin año: escribilos como
             <b>2025 · qué se consiguió</b>.` : ''}
         </div>`;
  }
  campoLogros.addEventListener('input', verCuenta);
  verCuenta();

  document.getElementById('guardar-consejo').onclick = async function(){
    this.disabled = true; this.textContent = 'Guardando…';
    const { error } = await db.from('pagina_consejo').upsert({
      solo_una: true,
      titular: val('titular'),
      bajada:  val('bajada'),
      bloques: leerBloques(document.getElementById('bloques').value),
      imagenes: imagenes,
      logros:  leerLogros(campoLogros.value)
    }, { onConflict:'solo_una' });

    this.disabled = false; this.textContent = 'Guardar la pantalla';
    document.getElementById('msj').innerHTML = error
      ? `<div class="aviso error">No se pudo guardar: ${esc(error.message)}</div>`
      : `<div class="aviso ok">Listo. Ya se ve así en la app.</div>`;
  };
}
