/* El inicio · las novedades. */

/* ---------- Novedades: UN SOLO RÍO ----------
   Hasta el 19/9/2026 esto eran dos cosas: las novedades escritas acá
   y, más abajo, una grilla aparte con las placas de Instagram en
   cuadraditos de 109 px, sin una palabra. Eran la sección que menos
   se entendía del inicio: se perdía contra el papel porque era lo
   único que no iba sobre una tarjeta, y no decía nada.

   Ahora es una sola lista ordenada por fecha. La placa es un tipo de
   novedad más: la agrupación publica en Instagram casi todos los
   días y en la app cada tanto, así que queda arriba por reciente y
   no por tener un lugar reservado.

   El tope de dos placas no es capricho. Sin tope, un fin de semana
   activo en Instagram empuja abajo del todo la única novedad
   escrita, que suele ser la que importa. */
/* La dirección del depósito se arma a mano y no con `db.storage`:
   esta pantalla usa el cliente chico de `lib/datos.js`, que no tiene
   storage. Con la librería grande andaría, pero bajarla entera para
   formar una dirección sería pagar 100 KB por esto. */
const DEPOSITO_FOTOS = (window.BOLIVAR_CONFIG || {}).url +
  '/storage/v1/object/public/fotos/';

/* De un epígrafe entero a lo que entra en la tarjeta.

   Cortar por el salto de línea no servía: los epígrafes de la
   agrupación vienen en un solo párrafo, así que «la primera línea»
   devolvía los 434 caracteres enteros y el recorte terminaba a mitad
   de palabra («…Ya está el repas»). Se corta en el primer punto, que
   es donde la idea termina sola. Sin punto, se corta por largo pero
   respetando la última palabra entera. */
function primeraFrase(texto){
  const t = String(texto || '').replace(/\s+/g, ' ').trim();
  if (!t) return '';
  /* No sirve el PRIMER punto, sirve el primero que deje una frase de
     largo razonable: «Dr. Pérez da la charla» cortaba en «Dr.», y lo
     mismo pasa con Lic., Prof., Av. o una hora escrita 18.30. Si
     ningún punto llega a los 30 caracteres, se usa todo. */
  const busca = /\.(\s|$)/g;
  let m, frase = t;
  while ((m = busca.exec(t))){
    if (m.index >= 30){ frase = t.slice(0, m.index + 1); break; }
  }
  return frase.length > 150
    ? frase.slice(0, 150).replace(/\s+\S*$/, '') + '…'
    : frase;
}

/* ---------- Novedades ----------
   Volvieron a ser solo las escritas. Entre el 19/9 a la tarde y el
   19/9 a la noche las placas de Instagram vivieron acá adentro,
   mezcladas por fecha; se deshizo cuando Máximo pidió la fila
   deslizable con TODOS los posteos: con una fila propia, el posteo
   más nuevo aparecía dos veces, en la fila y en el río. */
function pintarNovedades(){
  /* Sin red tampoco: «todavía no hay novedades publicadas» sería
     falso, y encima justo cuando puede haber una que importa. */
  if (!huboRed) return;
  const caja = document.getElementById('novedades');
  const novedades = publicaciones.filter(p => p.tipo === 'novedad').slice(0, 3);
  if (!novedades.length){
    caja.innerHTML = `<div class="vacio" role="status">
          <span class="vacio-icono" aria-hidden="true">✨</span>
          <strong class="vacio-titulo">Pronto habrá novedades</strong>
          <p>Cuando publiquemos algo nuevo, va a aparecer acá.</p>
        </div>`;
    return;
  }
  caja.innerHTML = novedades.map(p => `
        <a class="tarjeta ${esc(p.linea)}" href="agenda/?id=${p.id}">
          <span class="etiqueta ${esc(p.linea)}">${esc(NOMBRE_LINEA[p.linea] || p.linea)}</span>
          <h3>${esc(p.titulo)}</h3>
          ${p.cuerpo ? `<p>${esc(p.cuerpo.slice(0,140))}${p.cuerpo.length > 140 ? '…' : ''}</p>` : ''}
        </a>`).join('');
}
