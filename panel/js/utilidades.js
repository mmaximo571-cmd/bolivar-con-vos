/* El panel · lo que usan varias secciones: campos, avisos y categorías. */

/* -------- helpers -------- */
const val  = id => document.getElementById(id).value.trim();
const nulo = id => val(id) || null;
/* Los enlaces se guardan con https. Un PDF con http:// no abre en
   el celular: Chrome de Android lo descarga en vez de mostrarlo, y
   bloquea las descargas «inseguras» que salen de una página segura.
   Así estaban el plan de Fono y la resolución del tramo (18/9/2026). */
const enlace = id => { const v = nulo(id); return v ? v.replace(/^http:\/\//i, 'https://') : v; };

/* Antes esto se escribía adentro de `zona`, arriba de la lista. Se
   veía, pero un lector de pantalla no lo nombraba: quien no mira la
   pantalla no se enteraba de si había guardado o no. Ahora va a la
   caja con `role="status"`, que el lector lee sola.
   El «guardado» se borra a los siete segundos; el error NO, porque
   un error hay que poder leerlo con calma. */
function aviso(texto, clase){
  cajaAvisos.innerHTML = `<div class="aviso ${clase}">${esc(texto)}</div>`;
  clearTimeout(aviso.reloj);
  if (clase === 'ok')
    aviso.reloj = setTimeout(() => { cajaAvisos.innerHTML = ''; }, 7000);
}

async function cargarCategorias(){
  const { data } = await db.from('categorias').select('*').order('orden');
  categorias = data || [];
}

function opcionesCategoria(seleccionada){
  return `<option value="">— sin categoría —</option>` +
    categorias.map(c =>
      `<option value="${c.id}"${c.id === seleccionada ? ' selected' : ''}>${esc(c.emoji)} ${esc(c.nombre)}</option>`
    ).join('');
}
