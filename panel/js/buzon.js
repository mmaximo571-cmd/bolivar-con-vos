/* El panel · el buzón. */

/* ============================================================ */
/* ============================================================
   BUZÓN

   La bandeja vive en `cargar/?ver=buzon` y no acá: la usa el rol
   `comunicacion`, que no entra al panel (decisión del 30/9/2026), y
   se contesta desde el celular. Esto es la puerta, para que el equipo
   la encuentre desde donde ya trabaja.
   ============================================================ */
async function vistaBuzon(){
  const { count, error } = await db.from('buzon_pedidos')
    .select('id', { count:'exact', head:true }).eq('estado', 'recibido');
  /* Si la consulta falla, `count` llega vacío y decía «No hay pedidos
     sin contestar»: una tranquilidad falsa justo en lo que mide la
     meta de las 48 horas. */
  zona.innerHTML = `
      <div class="ficha">
        <p style="margin-top:0">${error
        ? 'No pudimos contar los pedidos sin contestar. Abrí la bandeja para verlos. '
        : count
        ? `<strong>${count} ${count === 1 ? 'pedido sin contestar' : 'pedidos sin contestar'}.</strong> `
        : 'No hay pedidos sin contestar. '}La meta es contestar todo en menos de 48 horas.</p>
        <a class="boton ancho" href="../cargar/?ver=buzon">Abrir la bandeja</a>
      </div>`;
}
