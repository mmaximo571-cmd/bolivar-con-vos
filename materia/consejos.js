/* Los consejos de quien ya la cursó (sql/tabla-consejos-materia.sql).
   Se leen solo los aprobados; el que se manda espera a que lo revise el
   equipo en el panel. */

const CONSEJO_MINIMO = 20;
const CONSEJO_MAXIMO = 400;

/* Devuelve la caja de la sección. La pantalla se dibuja dos veces (lo
   guardado y después la red), así que se arma una sola vez y se vuelve a
   colocar: lo que la persona estaba escribiendo no se pierde. */
let cajaDeConsejos = null;
function consejosDeMateria(carrera, cod){
  if (cajaDeConsejos) return cajaDeConsejos;
  const caja = cajaDeConsejos = document.createElement('section');
  caja.className = 'mat-bloque';
  caja.id = 'mat-consejos';
  caja.hidden = true;

  const llave = 'consejos-' + carrera + '-' + cod;
  const memoria = memoriaDe(llave);
  if (memoria) pintar(memoria.datos);

  (async () => {
    try {
      const { data, error } = await conPaciencia(db.from('consejos_materia')
        .select('texto,cursada_anio').eq('carrera', carrera).eq('materia_cod', cod)
        .eq('estado', 'aprobado').order('creado_at', { ascending:false }).limit(30));
      /* Sin la tabla o sin señal no se ofrece un formulario que va a
         fallar: queda lo guardado, o nada. */
      if (error) return;
      pintar(data);
      guardarEnMemoria(llave, data);
    } catch(e){ console.error('consejos', e); }
  })();
  return caja;

  function item(c){
    return `<li><p>${esc(c.texto)}</p>${c.cursada_anio
      ? `<span>La cursó en ${esc(String(c.cursada_anio))}</span>` : ''}</li>`;
  }

  /* Los consejos y el formulario van en cajas separadas, para que cuando
     llega la red no se borre lo escrito. */
  function pintar(consejos){
    if (caja.hidden){
      const actual = new Date().getFullYear();
      caja.hidden = false;
      caja.innerHTML = `
        <div class="titulo-seccion">CONSEJOS DE QUIEN YA LA CURSÓ</div>
        <div class="mat-consejos-lista"></div>
        <details class="mat-unidad">
          <summary>¿Ya la cursaste? Dejá tu consejo</summary>
          <form class="mat-consejo-form" novalidate>
            <div class="campo">
              <label for="consejo-texto">Qué le dirías a quien la va a cursar</label>
              <textarea id="consejo-texto" maxlength="${CONSEJO_MAXIMO}"
                placeholder="Cómo estudiarla, qué leer primero, qué te sirvió"></textarea>
            </div>
            <div class="campo">
              <label for="consejo-anio">Año en que la cursaste (opcional)</label>
              <select id="consejo-anio"><option value="">Prefiero no decirlo</option>${
                [0, 1, 2, 3, 4, 5].map(n => `<option>${actual - n}</option>`).join('')}</select>
            </div>
            <p class="letra-chica">Es anónimo. No nombres a docentes ni compañeres.
              Lo revisa el equipo antes de publicarlo.</p>
            <button class="boton ancho" type="submit">Mandar consejo</button>
            <p class="letra-chica" role="status"></p>
          </form>
        </details>`;
      caja.querySelector('form').addEventListener('submit', mandar);
    }
    const lista = caja.querySelector('.mat-consejos-lista');
    lista.innerHTML = consejos.length
      ? `<ul class="mat-consejos">${consejos.slice(0, 3).map(item).join('')}</ul>${
          consejos.length > 3 ? `<details class="mat-unidad"><summary>Ver ${
            consejos.length - 3} más</summary><ul class="mat-consejos">${
            consejos.slice(3).map(item).join('')}</ul></details>` : ''}`
      : `<p class="letra-chica">Todavía no hay consejos de esta materia.</p>`;
  }

  async function mandar(ev){
    ev.preventDefault();
    const form = ev.target;
    const boton = form.querySelector('button');
    const estado = form.querySelector('[role="status"]');
    const texto = form.querySelector('textarea').value.trim();
    if (texto.length < CONSEJO_MINIMO){
      estado.textContent = `Escribí un poco más: al menos ${CONSEJO_MINIMO} letras.`;
      return;
    }
    boton.disabled = true;
    estado.textContent = 'Mandando…';
    let error;
    try {
      ({ error } = await conPaciencia(db.from('consejos_materia').insert({
        carrera, materia_cod: cod, texto,
        cursada_anio: Number(form.querySelector('select').value) || null
      })));
    } catch(e){ error = e; }
    boton.disabled = false;
    if (error){
      /* 54000 son los frenos de la base, que ya vienen explicados. */
      estado.textContent = error.code === '54000' ? error.message
        : 'No se pudo mandar. Revisá la conexión y probá de nuevo.';
      return;
    }
    form.reset();
    estado.textContent = '¡Gracias! Va a aparecer cuando el equipo lo revise.';
  }
}
