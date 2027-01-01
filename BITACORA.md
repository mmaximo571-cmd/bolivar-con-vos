# Bitácora · La Bolívar con vos

**Este archivo se lee primero, antes de tocar nada y antes de explorar el
repositorio.** Existe para eso: el trabajo va en sesiones cortas, y sin esto
cada sesión vuelve a leerse `LEEME.md` (50 KB) y a mirar la estructura entera.
Con seis arranques por día, eso se paga seis veces.

Si algo de acá quedó viejo, se corrige acá mismo al cerrar la sesión.

---

## El salto de escala, por frentes (28/12 al 5/3)

**Esta sección manda sobre el cronograma del 8/11, que queda abajo como
respaldo.** El plan completo está en el documento «La Bolívar con vos:
salto de escala» (https://claude.ai/artifact/5MAoMQNiii3LTWr8boqjMb,
privado de Máximo). Lo decidido el 28/12: crecer adentro de la FTS y
sumar funciones nuevas. Artes va en un proyecto aparte.

**El salto:** que la app la llene el equipo, que cada una de las 94
materias tenga su lugar y que aguante la entrada de una camada entera.

| Frente | Estado al 31/12 |
|---|---|
| 0. Cimientos | ✅ inicio y panel en módulos, pruebas automáticas (v118) |
| 1. Mi semana | boceto en `semana/`, sin enlazar; falta probarlo con 5 estudiantes |
| 2. Página por materia | ✅ `materia/` publicada (PR 27) |
| 3. Carga del equipo | ✅ PR 26 publicado y `sql/tabla-horarios.sql` corrido el 31/12; la tabla está vacía y la app muestra los horarios de 2026 hasta que se carguen los de 2027 |
| 4. Contenido de primer año | 1 guía de 23; falta quién las escriba |
| 5. Ingreso y difusión | La Previa ✅ (v120); el grupo en tres pasos, PR 31 en borrador: pide `sql/tabla-grupos.sql` y los links |
| 6. Avisos por carrera y materia | sin empezar, previsto para el 25/1 |
| 7. Medición | ✅ teléfonos por semana y «¿Te sirvió?» (v119) |
| 8. Funciones nuevas | Consejos ✅ (PR 28, SQL corrido el 31/12). Calendario suscribible ✅ (PR 29). Armá tu horario: espera los horarios 2027 |

**El calendario:** 28/12 al 10/1, frente 0 y arranca el 7; 11/1 al 24/1,
frentes 2, 3 y 1; 25/1 al 7/2, frentes 5, 6 y 8; 8/2 al 15/2, prueba
general en teléfonos (**desde el 8/2 no entra nada nuevo**); 16/2 al
5/3, lanzamiento en el curso introductorio.

**Para no pisarse:** un hilo por frente y no más de tres tocando código a
la vez. `VERSION` de `sw.js` y `graphify-out/` se actualizan al unir, no
en cada rama: el PR 29 chocó justo por eso.

**Las metas al 15/3** (leídas de la base el 31/12):

| | 8/11 | 31/12 | 15/3 |
|---|---|---|---|
| Ingresantes anotados | 0 | 32 | 300 |
| Avisos prendidos | 112 | 130 | 250 |
| Guías de primer año | 1 | 1 | 23 |
| Pedidos de Decilo sin responder | 2 | 2 (los del 21 y 25/10) | 0, y en menos de 48 h |
| Teléfonos por semana | no se medía | 115 desde el 28/12, semana sin cerrar | se fija en enero |

**Lo que está abierto:**
- **Una sola cuenta tiene el rol `equipo`** (1/1: la que era
  `comunicacion`; las otras 649 son `estudiante`). Quien cargue horarios
  o apruebe consejos lo va a necesitar.
- **Cuatro nombres antes del 10/1:** guías y fichas; horarios y fechas;
  Decilo y avisos; recibir en el curso. Sin eso las páginas de materia
  salen casi vacías.
- **Los 32 anotados figuran todos con `en_el_grupo` en falso:** hay que
  escribirles, o tildarlos en el panel si ya se los sumó.
- **La meta de 300 se queda sin medida si se une el PR 31**, que saca el
  formulario. Antes hay que elegir otra cuenta.

---

## Hacia el ingreso 2027 (de acá a febrero) · evaluación del 8/11

**Desde el 28/12 manda la sección de arriba; esta sigue valiendo para el
detalle de lo hecho y el porqué.** Las
elecciones se ganaron. El porqué de todo lo que sigue, con los números
leídos de Supabase ese día, está en `docs/EVALUACION-NOV-2026.md`: se
abre cuando haya que discutir una decisión, no en cada sesión.

**Los dos objetivos (Máximo):** que la app le sirva a quien entra en
2027, y un esquema de trabajo para que en 2027 sea la más completa de
la UNLP.

**El registro al 8/11:** 951 «eligió carrera» (38 % del padrón), ~400
«volvió instalada» por semana, 112 avisos prendidos (no crecen), 578
cuentas, ~150 visitas por día. Seis pantallas se llevan el 86 % de las
visitas. De 17.637 visitas, 12 trajeron `?de=`.

**Urgente, semana del 9/11:**
1. ~~`sql/tabla-ingresantes.sql` sin correr~~ ✅ **lo corrió Máximo el
   8/11**, verificado contra la base (tabla con RLS y las dos funciones).
   **El mismo día, Ingreso con lo propio de la FTS (v100)**: los dos pasos
   (preinscripción en SIU Guaraní y los originales en Ventanilla, 9 y 63,
   de 9 a 16), los días sin atención (9, 11, 12, 16, 19, 23 y 26/11; 7 y
   8/12; el aviso dice «Hoy no abre» y se va solo), el mail
   `ingreso@trabajosocial.unlp.edu.ar`, los tres videos, el curso
   introductorio obligatorio de febrero, «Vivo lejos de La Plata» (art. 12
   de la 964-26) y los planes en PDF de las cuatro carreras, **con el
   Profesorado en Trabajo Social**. **El 11/11 el Profesorado entró a Mi
   año (v103)**: `carrera/plan-prof.js`, transcripto del PDF de la FTS
   (las 39 materias con trayecto y correlativas, más el Trabajo Final;
   sin horas, porque el PDF no las trae). En Mi año es un cuarto botón;
   para el resto de la app y para la base es Trabajo Social
   (`carreraApp:'ts'`, y `planTs:'prof'` en la llave), y lo marcado se
   comparte con la Licenciatura. El ☰ dice «Trabajo Social» en vez de
   «Lic.». **Dos cosas para confirmar en Alumnos:** el PDF pide 321 (el
   seminario de Género) para Trabajo Social IV donde la Licenciatura pide
   231 (Trabajo Social III), que parece un error de tipeo; y la referencia
   del PDF dice que el asterisco es **«replica cuatrimestre»**, que son
   las mismas diez materias marcadas en la Licenciatura (ver «El asterisco
   (*) del plan de Trabajo Social»: la pregunta abierta probablemente se
   contesta con esto). **El mismo día, fuera de Mi año (v104):** Mis
   parciales sugiere las materias del Profesorado a quien lo eligió
   (lee `planTs`), Estudiemos reconoce sus materiales y videos como de
   Trabajo Social, el lector de programas del panel las reconoce y las
   guarda con `carrera = 'ts'`, y Cargar las sugiere al escribir.
   `estudiemos/anterior.html`, la versión vieja de Estudiemos, no se
   tocó.
   **Los mails de esas ocho cátedras, cargados el 11/11** en `catedras`
   con `carrera = 'ts'` y «(Profesorado)» en el nombre: salen en la ficha
   de cada materia en Mi año y en la pantalla Cátedras, dentro de Trabajo
   Social. Fuente: la nota
   de la FTS del 14/10 (actualizada el 26/10). **En Fechas**, la
   publicación 72, «Inscripción al ingreso 2027» (9/11 al 11/12), con el
   link a `ingreso/?de=fechas-ingreso`, `alarma` «ninguna» y sin aviso al
   celular: no se confunde con la alarma de las mesas. **Las
   fechas del curso introductorio** (16/2 al 5/3, nota de la FTS del 22/12)
   entraron a Ingreso y al modo ingreso del inicio el 28/12. Para leer
   la página de la FTS desde la nube hay un entorno propio,
   `bolivar-con-vos`, con `trabajosocial.unlp.edu.ar` y `unlp.edu.ar`.
2. **Decilo tiene dos pedidos sin contestar** (21 y 25/10).
3. ~~Fechas se termina el 18/12~~ ✅ **el calendario académico 2027 está
   cargado** (visto en la base el 31/12).
4. Novedad con aviso de las mesas de noviembre (inscripción 9 al 12/11).

**La propuesta de esquema (falta el visto de Máximo):**
- **El salto de escala se mide en cobertura, no en pantallas**: que las
  94 materias de las tres carreras tengan programa (hoy 44), cátedra
  (76), guía (1) y material. Meta para fin de 2027: las 94 con las tres
  primeras; primer y segundo año con material.
- **No se abre una pantalla nueva sin alguien que la mantenga y una
  meta que la mida.** En marzo se revisa la cola larga una por una.
- **Células**: comunicación (2 o 3), una persona referente por carrera,
  Estudiemos, ingreso. Máximo con Claude, el código.
- **Un informe por mes**, el primer lunes, y todo link con `?de=`.
- **Honda en la FTS, no ancha**: no se va a otras facultades en 2027.

**El cronograma:**

| Tramo | Fechas | Qué | Código |
|---|---|---|---|
| Encender | 9 al 15/11 | Tabla de ingresantes, Decilo al día, mesas, regla del `?de=`, sacar lo de las elecciones | revisión de seguridad de `ingresantes` y los cuatro errores propios del registro |
| La inscripción | 16/11 al 11/12 | Empuje a ingresantes; armar el grupo; convocar a quien escriba las guías; mesas de nov y dic | el informe del mes en el panel |
| Contenido de primer año | 12/12 al 31/12 | Las 23 guías de primer año; «Tu verano»; fichas de TS y la Tecnicatura | «Tu verano» y el «¿te sirvió?» |
| Receso | enero | Fichas; armar las células; la tabla de cobertura; calendario 2027 si sale | chequeos automáticos en GitHub |
| Febrero | 1/2 al 28/2 | Calendario 2027 antes del 15/2; curso de ingreso y mesas; horarios 2027; repaso de lo vencido | lo que pida el curso de ingreso |

**Metas al 28/2:** 300 en el grupo de ingresantes, 400 «soy
ingresante», 250 avisos prendidos, 23 de 23 guías de primer año, el
primer cuatrimestre de 2027 en Fechas, todo pedido de Decilo contestado
en menos de 48 h, todo link con `?de=`.

---

## Hacia las elecciones (4, 5 y 6 de noviembre) · plan fijado el 24/9

**Esta sección mandó sobre el resto de la bitácora hasta el 6/11.** Queda
como registro. Lo de
«Dónde estamos» para abajo es el registro del lanzamiento del 21/9.

**Cada sesión arranca con un prompt de `docs/prompts/PROMPT-ELECCIONES.md`**: uno por
tarea, en orden, con el material que necesita. ~~Se trabaja en la rama
`lanzamiento-2` hasta el lunes 19/10.~~ **Cambiado el 27/9: se trabaja en
`main` y se publica pieza por pieza.** Ver «La revisión del 10/10», acá
abajo, que manda sobre el resto de la sección, y después «El replanteo del
27/9».

### La revisión del 10/10: abrir Decilo esta semana

**Esto manda sobre el replanteo del 27/9 y sobre el resto de la sección.**

**El registro al 10/10**, leído de Supabase:

| Qué | 27/9 | 10/10 | Meta (corregida hoy) | Al ritmo de hoy |
|---|---|---|---|---|
| «Eligió carrera» | 694 | **793** | **1.000** | ~950 |
| Avisos prendidos (`avisos_suscripciones`) | 93 | **95** | **130** | ~110 |
| Cuentas | 474 | 522 | — | — |
| Pedidos en Decilo | 0 | **0** | todos contestados en menos de 48 h | — |
| Avisos entregados | 0 | **344** | — | — |
| «Compartió su avance» | — | 13 | — | — |

**Lo que anduvo.** **Los avisos al celular andan**: salieron dos tandas,
las dos por paros que avisan solos: 82 teléfonos el 30/9 y 90 el 7/10.
`avisos` va por la v12, así que «Voy» ya está subido. Los picos de visitas
siguen pegados a Instagram (el 28 y 29/9 por el paro de 72 h, el 6 y 7/10
por el congreso). Fuera de esos días, la app está en 140 a 170 visitas
diarias y entre 3 y 8 «eligió carrera».

**Lo que no anduvo.**
- **Decilo cumplió dos semanas publicado y sin enlazar**, y por eso tiene
  cero pedidos. La bandeja está lista desde el 30/9.
- **No se hizo la sesión 4** (el aviso al autor): `avisos` no tiene nada
  del buzón.
- **No se marcó ninguna novedad con aviso desde el 27/9.** Los 95
  teléfonos solo recibieron paros.
- **Los avisos prendidos no crecen**: desde el 27/9 entraron 17
  suscripciones y el total subió 2. Se pierden teléfonos casi al mismo
  ritmo en que entran.
- **La tarjeta para historias se compartió 13 veces en dos semanas.**
  No es la palanca de alcance que se esperaba: el alcance sigue
  saliendo de Instagram.
- Las sesiones se fueron a cosas fuera del plan (Arsenal, congreso,
  fichas, carga desde WhatsApp). Casi todo suma al eje de permanencia,
  pero se comió las sesiones del buzón.

**Lo decidido hoy (Máximo):**
1. **Decilo se abre esta semana**, antes del jueves 15/10. Si se abre
   el 20/10 o más tarde, queda poco margen para que se vea que se
   contesta.
2. **Después del enlace va la sesión 4**, el aviso al autor, antes
   del lunes 19/10.
3. **Las metas pasan a 1.000 y 130.** La de Decilo no cambia.
4. **El congreso no necesita nada**: las actividades ya están cargadas.

**El orden que queda:**

| Cuándo | Qué | Quién |
|---|---|---|
| Antes de la sesión A | ✅ Las respuestas de la bandeja, aprobadas el 10/10: quedan siete («No es nuestro» pasa a en gestión, «Repetido» se saca). ✅ El freno de textos repetidos pasa de un día a una hora (10/10, aplicado y probado). Que la persona con rol `comunicacion` (hay **una**) tenga los avisos prendidos y pruebe la bandeja en su teléfono | Máximo y comunicación |
| Sesión A, antes del jue 15/10 | ✅ **Hecha el 15/10 (v94).** Revisión de seguridad de `decilo/` y de la bandeja: sin hallazgos. Todo lo que sale de la base pasa por `esc`/`escMulti`, y los permisos de la base de verdad coinciden con `sql/tabla-buzon.sql` (sin cuenta, solo se escriben las cuatro columnas y solo se lee lo publicado; están los dos disparadores). Las respuestas ya no tenían la marca de borrador. Enlazado desde el Inicio (tarjeta negra debajo de los accesos) y desde Avisanos (en el saludo y al pasar con una persona). Con cero pedidos, el tablero ya no dice «0 de 0». El link para Instagram: `https://labolivarconvos.ar/decilo/?de=decilo-abre` | Claude |
| El mismo día | Publicar en Instagram que Decilo abrió: posteo e historia con el link `?de=` | Comunicación |
| Sesión B, antes del lun 19/10 | ✅ **Hecha el 15/10, con los dos avisos** (`avisos` v13, `reloj` v7). El **autor** recibe un aviso cuando su pedido pasa a en gestión y otro cuando pasa a resuelto, con la respuesta en el cuerpo; descartar no avisa. El **equipo** recibe uno por cada pedido que entra, en los teléfonos atados a una cuenta `equipo` o `comunicacion` (hoy son 2). Se probó en ensayo contra la base real (`?ensayo=si`, nuevo: arma todo sin mandar nada) y lo que ya andaba siguió igual. **Falta probarlo en un teléfono de verdad**: dejar un pedido con el aviso marcado, pasarlo a en gestión y esperar la hora en punto (de 9 a 21) | Claude |
| 20/10 al 3/11, sin código | Mirar la bandeja todos los días y contestar en menos de 48 h. **Una novedad con aviso por semana** | Comunicación |
| Lun 2/11 | El informe y la ficha «Cómo se vota» (hay recordatorio) | Máximo y Claude |

**Línea de corte:** si la sesión B no llega antes del 19/10, Decilo abre
igual, sin aviso al autor: quien deja un pedido mira el tablero. **Si la A
no llega antes del 19/10, Decilo no abre antes de votar**: por la misma
regla del 27/9, mejor no abrirlo que dejarlo mudo.

### El replanteo del 27/9: menos sesiones

**Esto manda sobre el resto de la sección.** Arranca una etapa con menos
sesiones de código, así que el plan del 24/9 se recorta: se cae el
lanzamiento en bloque del 19/10, se cae una pieza entera, y queda un orden
de cinco sesiones con línea de corte. Todo lo que sigue más abajo (las
piezas, la búsqueda, los prompts) vale salvo donde este replanteo diga otra
cosa.

**El registro al 27/9**, leído de Supabase, no estimado:

| Qué | 24/9 | 27/9 | Meta |
|---|---|---|---|
| Visitas (`sucesos`) | 6.953 | 10.464 | — |
| «Eligió carrera» (hitos) | 625 | **694** | 1.200 |
| Avisos prendidos | 84 | **93** | 300 |
| Cuentas | 432 | 474 | — |
| Consultas en Avisanos | 10 | 11 | — |
| Pedidos en el buzón | — | 0 (la tabla ya está) | ver abajo |
| **Avisos entregados** | — | **0** | — |

La curva de visitas desde el lanzamiento: 4.044 el 22/9, después 1.334,
1.755, 487, 273. Hoy son unas 270 por día y unos 8 «eligió carrera» por día.

**Las tres cosas que cambian el plan**

1. **Los avisos al celular nunca mandaron nada.** La función `avisos` está
   subida y activa, pero `pg_cron` **no está instalado** en el proyecto y
   `avisos_enviados` tiene **0 filas**: 93 teléfonos suscriptos desde el
   20/9 y ni un aviso entregado. Falta el paso 3 de «Lo que depende de
   Máximo», el bloque del reloj al final de `sql/tabla-avisos.sql`. Todo lo que
   el plan apoyaba en los avisos (el aviso al equipo, el resumen diario, el
   aviso al autor del pedido) estaba construido sobre algo que no corre.
2. **Al ritmo de hoy no se llega a las metas con código.** 8 por día por 37
   días dan unos 990 «eligió carrera», y 1 por día da unos 130 avisos. Los saltos
   los hizo Instagram, no la app: el 22/9 solo hizo 341. Lo que mueve la
   aguja es cada publicación, y la tarjeta para historias, que convierte a
   cada estudiante en distribución.
3. **S1 ya está hecho** (`sql/tabla-buzon.sql`, aplicado en Supabase el 24/9),
   pero vive en `lanzamiento-2`, que quedó **cuatro commits atrás de
   `main`**. Con pocas sesiones esa rama es un costo: obliga a gastar una
   sesión entera en el merge (S10) y junta divergencia mientras nadie la
   toca.

**Se publica pieza por pieza, no en bloque.** Con menos sesiones, un
lanzamiento en una sola fecha concentra todo el riesgo ahí y encima le quita
días de uso real al buzón antes del 4/11. Cada pieza sale viva el mismo día,
a `main`. **La rama `lanzamiento-2` se cierra**: en la sesión 2 se trae
`sql/tabla-buzon.sql` a `main` (la tabla ya está aplicada en producción, así que
traer el archivo no muestra nada) y de ahí en adelante se trabaja en `main`.
**El buzón no se enlaza desde Inicio ni desde Avisanos hasta la sesión 3**:
sube publicado pero sin puerta, así nadie lo encuentra antes de que haya
quien conteste.

**El orden, con la línea de corte**

| # | Sesión | Por qué va ahí |
|---|---|---|
| 1 | ✅ **El reloj de los avisos**, 27/9. Corre cada hora. Falta un secreto y no lo puede cargar Claude: ver abajo | Sin esto no avisa nada, y las tres sesiones que siguen se apoyan acá |
| 2 | ✅ **Buzón: la pantalla pública** (era S2), 27/9. Está en `decilo/`, publicada y sin enlazar | Es la pieza central |
| 3 | **La bandeja de comunicación** (era S3). Recién acá se enlaza el buzón desde Inicio. La bandeja, hecha el 30/9 en `cargar/?ver=buzon`; **falta enlazar el buzón** (ver abajo) | Un buzón sin quien conteste es peor que no tener buzón: el tablero público muestra «recibido» para siempre |
| 4 | **Aviso al autor cuando su pedido cambia de estado** (la mitad de S4) | Es lo que convierte pedidos en avisos prendidos |
| 5 | ✅ **La tarjeta para historias** (era S5), 27/9. Se adelantó: es la única que no esperaba material de nadie | La única palanca de alcance que es código |

**Con cinco sesiones entra todo. Con tres, entran la 1, la 2 y la 3. Con
dos, no se abre el buzón**: conviene no lanzarlo antes que lanzarlo mudo.

**La sesión 1, hecha el 27/9.** El reloj existe y corre: `pg_cron` y `pg_net`
instalados, `cron.job` con `avisos-cada-hora` a la hora en punto, y una
función nueva y chica, `reloj`, que es la que despierta a `avisos`. **La
clave de servicio no quedó escrita en el cron**, como decía el plan viejo,
porque lo que se programa ahí queda guardado en `cron.job` en texto: la base
se identifica con un pase de un solo uso que anota en `avisos_pases` y que
`reloj` borra al leerlo. Detalle en `sql/tabla-avisos.sql`, «6. EL RELOJ», y en
LEEME.md, «El reloj».

**Y apareció por qué nunca salió un aviso, que no era solo el reloj.** Con el
reloj andando, la corrida llega hasta el final y contesta el error: primero,
`VAPID_CONTACTO` estaba cargado como un correo pelado, sin `mailto:`, y
`web-push` rechaza la corrida entera por eso (arreglado en el código: ahora lo
completa en vez de fallar, porque un secreto mal escrito no tiene que apagar
el timbre de toda la facultad). Y después, lo que falta: **`VAPID_PRIVADA`
tiene cargada la clave pública, no la privada.** Las dos miden 87 caracteres y
son idénticas; una privada son 43. Eso explica los 93 teléfonos suscriptos
desde el 20/9 con cero avisos entregados, con todo lo demás pareciendo andar
bien.

**Y el primer disparo automático dejó una enseñanza** (27/9, 17:00): el reloj
corrió, el pase se usó, y la base igual anotó «Timeout of 5000 ms reached».
El que se cansó fue `pg_net`, que corta a los cinco segundos por omisión, y
dos funciones arrancando en frío no entran ahí. Los avisos se mandan igual
—el pedido ya salió—, pero se pierde la respuesta, que es lo único que dice
si una corrida sirvió. Quedó en 120000 ms, probado de nuevo: ahora la
respuesta vuelve entera.

**Lo único que falta para que los avisos anden** es cargar en Supabase ->
Edge Functions -> Secrets el `VAPID_PRIVADA` de verdad, la mitad privada del
par, la que se pasó aparte y no está en el repositorio. Después no hay que
tocar nada: a la hora en punto siguiente el reloj lo intenta solo. **No
generar un par nuevo sin necesidad**: la pública de `config.js` es la que ya
tienen guardada esos 93 teléfonos, y cambiar el par los deja afuera.

**Cómo se prueba de punta a punta, cuando el secreto esté** (no se pudo hoy, y
no por el secreto): hoy no hay nada que avisar. Las tres inscripciones
cargadas caen fuera de ventana, no hay novedades marcadas y no hay finales
cerca, así que la corrida contesta «0 avisos» aun estando todo bien. La forma
de probarlo es marcar una novedad en el panel, en «¿Le suena el teléfono a la
gente?», y esperar la hora en punto: eso es también lo que hace falta para los
15 días de contenido.

**La sesión 2, hecha el 27/9: la pantalla del buzón.** Está en **`decilo/`**,
que se llama así por el nombre del buzón. **El nombre de la carpeta se
decidió sin preguntar** porque no había a quién preguntarle y la sesión no
podía esperar: mientras la pantalla no esté enlazada desde ningún lado, la
dirección todavía se puede cambiar sin romperle nada a nadie, y una vez
enlazada y publicada en Instagram, no. Si `decilo/` no gusta, se cambia en la
sesión 3 y no antes.

Lo que hace: formulario sin cuenta (texto con tope de 10 a 800, categoría,
carrera precargada con la que la persona ya eligió, y «avisame al teléfono
cuando cambie» reusando los avisos que ya existen) y, abajo, el tablero con
los totales de la vista `buzon_totales` y la lista de lo publicado con el
estado y la fecha de cada cambio. Sin CSS nuevo: `.modulo`, `.campo`,
`.espacio-estado` para el estado, `.cuenta-total` para el número grande,
`.vacio` para los dos carteles de vacío y `.letra-chica` para las notas.
`sql/tabla-buzon.sql` se trajo de `lanzamiento-2` a `main`, que era lo que la
sesión 2 tenía que cerrar de esa rama.

**No está enlazada** desde Inicio ni desde Avisanos, ni entra en la fila de
secciones ni en el índice del pie: se enlaza en la sesión 3, cuando exista la
bandeja. **Y se abrió la primera categoría, «Cursada y estudio»**, que es la
única que el plan fija de antemano (el eje de permanencia). Las demás esperan
la lista del CEFTS. Con la categoría abierta el buzón ya recibe de verdad: si
se prefiere que no reciba nada hasta que haya quien conteste, es una línea de
SQL, anotada al final de `sql/tabla-buzon.sql`.

**Probado** con el servidor local a 375 px y con la base simulada, en los
cuatro caminos: sin categorías abiertas (no hay formulario, dice que el buzón
abre en unos días), con la carrera precargada, mandando un pedido que sale
bien (limpia el formulario y avisa qué pasa después) y con la base frenando
por caudal (muestra el mensaje de la base y **no** borra lo que la persona
escribió). Y contra la base real, con el rol `anon` y deshaciendo la
transacción: el insert de las cuatro columnas entra, y `anon` ve una categoría,
cero pedidos publicados y los totales en cero. **Lo que falta probar en un
teléfono de verdad** es el aviso al autor, porque el permiso de notificaciones
no se puede dar desde este entorno.

**La sesión 5, hecha el 27/9 (fuera de orden, a propósito).** Se adelantó
porque las sesiones 3 y 4 esperan material del equipo y esta no esperaba
nada. En Mi año, abajo del progreso, hay un botón **«Compartir mi avance»**
que arma una imagen de 1080x1920 con canvas y la comparte con
`navigator.share`; donde compartir no exista, la baja como archivo. El código
está en `carrera/tarjeta-avance.js` (nuevo) y el botón se engancha en
`pintarProgreso`.

Lo que dice la tarjeta: la carrera arriba, **«VOY 12 DE 31 materias
aprobadas»** en grande, la barra, el porcentaje, lo que está cursando y lo
que espera final, y abajo la marca chica con `labolivarconvos.ar`. El link
etiquetado `?de=historia-avance` va en el texto de lo compartido, no
dibujado: una imagen no tiene links. **El botón no aparece con cero
aprobadas**, por lo mismo que la barra de progreso no se dibuja en cero: no
es una historia que nadie suba.

Tres cosas que salieron de probarla y quedaron en el código: la tipografía se
**espera** (`document.fonts.load`) porque un canvas dibuja con la fuente que
tiene en ese instante, y sin esperar la tarjeta salía en la fuente del
sistema; el cuerpo de cada línea se **mide** y se baja hasta que entra, que
es lo que evitó que «Tecnicatura en Gestión Comunitaria del Riesgo» se fuera
del borde; y se pregunta con `canShare({files})` y no con `share`, porque hay
navegadores que tienen `share` y no aceptan archivos, y ahí el error llega
después de que la persona ya tocó el botón.

**Sin `v` nueva del service worker**, y por la misma regla de siempre:
`carrera/tarjeta-avance.js` y `decilo/index.html` son archivos nuevos que
nadie tiene guardados, `carrera/index.html` se sirve primero de la red, y no
cambió ni `estilos.css` ni nada del armazón.

**Probado** a 375 px con el avance sembrado en el teléfono (12 de 31): el
botón aparece con el texto justo, la imagen se arma, y compartir devuelve
«descargada» con el archivo `mi-avance-12-de-31.png`. **Falta un teléfono de
verdad** para ver el menú de compartir de Android y de iPhone, que es lo
único que no existe en este entorno.

**La sesión 3, la bandeja, hecha el 30/9 (sin enlazar todavía el buzón).**
**No quedó en el panel, como decía el encargo, sino en `cargar/`**, como una
pestaña «Buzón» al lado de «Cargar»: el 30/9 se decidió que el rol
`comunicacion` no entra al panel, y `cargar/` ya era su pantalla, pensada
para el celular. Máximo eligió esa opción. El panel suma un renglón
«Buzón» en Herramientas del equipo, con lo que hay sin contestar y el
botón que lleva a `cargar/?ver=buzon`.

Lo que hace: cuatro filtros con su número (sin contestar, en gestión,
resueltos, descartados), lo sin contestar **del más viejo al más nuevo**
y, pasadas las 36 horas, «lleva N horas sin respuesta». Cada pedido se
contesta en la misma tarjeta: en qué quedó (en gestión, resuelto,
descartar, con una línea que explica qué significa cada uno en el
tablero), la respuesta, y «publicarlo en el tablero», que se apaga solo al
descartar. El botón dice «Guardar y publicar» cuando publica, para que no
se publique sin darse cuenta. Sin CSS nuevo: `.pestanas`, `.modulo`,
`.espacio-estado`, `.chips`, `.campo`.

**Las respuestas ya escritas son un borrador de Claude**, con
`marca/VOZ.md`, porque las del equipo no llegaron: ocho, en la constante
`RESPUESTAS` de `cargar/index.html`, marcadas como borrador. Las que
necesitan un dato llevan [corchetes], y la bandeja **no deja guardar
mientras quede uno**, porque se publicaría tal cual. Tocar una no pisa lo
escrito a mano sin preguntar.

Dos cosas que la pantalla dice porque la base no las muestra: **si el
autor pidió aviso, se aclara que todavía no sale solo** (es la sesión 4),
y al guardar se pide la fila de vuelta, porque una cuenta sin permiso
recibe «listo» de la base sin que se toque nada.

**Probado** a 375 px con la base simulada: el orden, el aviso de las 36
horas, que no deje guardar sin estado ni con corchetes, guardar y
publicar, descartar (publicar queda apagado y deshabilitado), «Cambiar»
un pedido en gestión (trae el estado y la respuesta), no pisar lo
escrito, el contador de la pestaña y las flechas del teclado entre
pestañas. Sin errores en la consola ni desborde. **Falta** probarla con
una cuenta de verdad del rol `comunicacion`, en un teléfono.

**Lo que falta para cerrar la sesión 3 es enlazar el buzón** desde Inicio
y desde Avisanos, y es la última vez que se puede cambiar el nombre de
`decilo/` sin romper nada. Es de Máximo decidir cuándo: una vez
enlazado, se publica.

**La revisión de las tres sesiones (27/9, al cerrar).** Como las tres se
hicieron sin nadie del otro lado, se les pasó `/code-review` a fondo. Salieron
nueve cosas; ocho están arregladas y probadas de nuevo:

1. **La que más importaba: el permiso de avisos del buzón se pedía tarde.** El
   código preguntaba primero si el teléfono ya tenía timbre, y esa espera se
   come la ventana del toque: en iPhone el cartel del permiso **no habría
   aparecido nunca**. Ahora, si el permiso ya está dado se pregunta primero
   (no hay cartel que perder) y si no está dado `prenderAvisos()` es lo
   primero, sin ninguna espera antes. Es la misma regla que ya estaba escrita
   en `app.js` y que la pantalla nueva no respetaba.
2. **El buzón prometía un aviso que podía no llegar.** El timbre puede estar
   en el navegador y no en la base (la función lo borra a los tres rebotes), y
   ahí el pedido se guardaba sin suscripción. Ahora se vuelve a guardar el
   timbre antes de mandar el pedido.
3. **El botón de compartir podía quedar trabado** diciendo «Armando la
   imagen…» si el canvas fallaba. Ahora el fallo se anota en el registro y el
   botón vuelve.
4. **Y podía quedar con el rótulo pegado** si alguien lo tocaba dos veces
   seguidas: el reloj del primer toque le escribía encima al segundo.
5. **La tarjeta medía el nombre de la carrera con un peso y lo dibujaba con
   otro.**
6. **Y las dos líneas del número («VOY 38» / «DE 42») se medían por
   separado**, así que podían salir de distinto tamaño y el segundo renglón
   subírsele encima al primero. Ahora manda la más chica de las dos.
7. **La descripción de la categoría quedaba vieja** después de mandar un
   pedido, porque `reset()` cambia el valor y no avisa.
8. **El `reloj` contestaba 401 si la base fallaba** al comprobar el pase, o
   sea que un problema de la base se leía como un pase inválido. Ahora
   contesta 500 y dice qué pasó.

**La novena no es un error, es una decisión y es tuya.** `sql/tabla-buzon.sql`
rechaza un pedido cuyo texto ya llegó **en las últimas 24 horas, de
cualquiera**. Está para frenar el botón trabado, y de paso frena al que
automatiza. Pero si dos personas escriben el mismo reclamo obvio —«no
cargaron las notas de Antropología»—, el segundo se pierde sin avisar y
«llegaron» cuenta uno. Se puede dejar así, o pasar el freno a «el mismo texto
en la última hora», o sacarlo. No lo toqué: lo escribió la sesión del 24/9 a
propósito y con su propio `/security-review`.

**Lo que se corta**

- **La pregunta de la semana (S6), como código.** Las cuatro preguntas de B4
  siguen, pero se corren como encuesta de Instagram o formulario linkeado
  desde Novedades: sin tabla, sin panel y sin pantalla que mantener después.
- **El congelamiento (S8) y el merge (S10)**: no hay lanzamiento en bloque.
- **La ventana de pruebas (S9)** deja de ser un tramo: Máximo prueba en el
  teléfono al día siguiente de cada push, y lo que falle entra al principio
  de la sesión siguiente. La regla sigue siendo la misma: lo que no se probó
  en un teléfono real no existe.
- **El resumen diario de lo que lleva más de 24 h** (parte de S4): lo
  reemplaza una costumbre, alguien mira la bandeja una vez por día.
- **Los dos informes (S11) quedan en uno**, el 2/11, junto con la ficha
  «Cómo se vota» (S12).

**Las metas corregidas.** 1.200 y 300 dependen de las publicaciones, no de
las sesiones de código: al ritmo de hoy dan unos 990 y unos 130. Se dejan
como están, pero se sabe de dónde salen. **Los 150 pedidos se reemplazan
por: todos los que lleguen, contestados en menos de 48 h y a la vista en el
tablero.** Con 11 consultas en un mes de Avisanos, 150 no es una meta, es un
número; y que se vea que se contesta vale más que el volumen.

**Lo que bloquea, y no es código:** las categorías que el CEFTS puede
gestionar, las diez respuestas ya escritas, quiénes reciben el rol
`comunicacion` con su cuenta creada y los avisos prendidos, y la clave de
servicio para el reloj de la sesión 1.

### Qué se busca

Las elecciones las gana quien más presente estuvo. La app no pide el voto, y
no pasa a modo campaña: puede mostrar logros (las Conquistas ya están), pero
su trabajo sigue siendo servir. El salto de escala son dos cosas, elegidas
por Máximo:

1. **Llegar a más estudiantes.**
2. **Escuchar y responder**, y que se vea que se responde.

El reglamento electoral no pone ningún límite a lo digital (confirmado el
24/9).

### De dónde partimos (registro, 21/9 al 24/9 a la mañana)

| Qué | Cuánto |
|---|---|
| Visitas | 6.953 (2.996 el 21, después ~1.850 por día) |
| «Eligió carrera» (≈ teléfonos distintos) | 625 |
| «Volvió instalada» | 1.508 |
| Cuentas | 432 |
| Avisos al celular prendidos | 84 |
| Consultas en Avisanos | 10 |
| Reportes en el mapa | 1 |

**El padrón es de 2.500 estudiantes y el año pasado votaron 1.600**, que es
más o menos la gente que cursa. Hoy la app llega a unos 625 teléfonos: el 25 %
del padrón, el 39 % de quienes votan. **Escuchar casi no existe:** 10
consultas y 1 reporte.

### Metas al martes 3/11

| | Hoy | Meta |
|---|---|---|
| «Eligió carrera» | 625 | **1.200** (tres de cada cuatro que votan) |
| Avisos al celular | 84 | **300** |
| ~~Pedidos en el buzón~~ | — | ~~**150**, todos contestados en menos de 48 h~~ |

**Corregidas el 27/9** (ver el replanteo): las dos primeras dependen de las
publicaciones y no de las sesiones, y la tercera pasa a ser «todos los que
lleguen, contestados en menos de 48 h y a la vista en el tablero». Los
números de hoy están en la tabla del replanteo.

### El calendario

| Tramo | Fechas | Qué |
|---|---|---|
| 0. Decidir | jue 24/9 a dom 27/9 | Este plan. Errores revisados (ver abajo) |
| 1. Construir | lun 28/9 en adelante | Las cinco sesiones del replanteo, en orden. Cada una sale publicada el mismo día |
| ~~2. Probar~~ | ~~jue 15/10 a dom 18/10~~ | **Cambiado el 27/9:** la prueba en teléfono real es al día siguiente de cada push, no un tramo |
| ~~3. Lanzamiento 2.0~~ | ~~lun 19/10~~ | **Cambiado el 27/9:** no hay lanzamiento en bloque |
| 4. Los 15 días | mar 20/10 a mar 3/11 | Sin código nuevo: contenido y respuestas, todos los días |
| Elecciones | mié 4 a vie 6/11 | La app sigue como servicio |

### Las tres piezas

**1. El buzón «Decilo» (semana del 28/9) · la pieza central.**
Cualquier estudiante, sin cuenta, deja un pedido, un reclamo o una propuesta.
Se le pide **solo la carrera**: el anonimato es a propósito y sirve. El equipo
lo modera y, si se publica, queda en un tablero público con su estado
(*recibido · en gestión · resuelto*) y la fecha de cada cambio, más los
totales: cuántos llegaron, cuántos se resolvieron y en cuánto tiempo. Quien
dejó el pedido puede pedir que le avise el teléfono cuando cambie de estado:
se guarda la suscripción de ese teléfono, no a la persona. Así, cada pedido
también suma avisos prendidos. Se apoya en lo que ya hay: `consultas` de
Avisanos (permiso de insertar sin cuenta, con topes de largo en **todos** los
campos, ver el agujero del 2/9 en `sql/tabla-avisanos.sql`), las Conquistas del
Consejo y los avisos al celular.

**2. La bandeja del equipo de comunicación (misma semana, va con la 1).**
El buzón vive o muere según si alguien contesta. El que contesta es el
equipo de comunicación, así que la bandeja se piensa para esa gente y no
para quien programa:
- **Se usa desde el celular**, dentro del panel: una tarjeta por pedido con
  tres botones (*publicar y responder · en gestión · descartar*) y respuestas
  ya escritas que se editan antes de mandarlas.
- **Les avisa el teléfono** cuando entra un pedido nuevo, con la misma
  maquinaria de los avisos (`avisos_suscripciones.usuario_id` →
  `perfiles.rol`), y una vez por día les llega el resumen de lo que lleva más
  de 24 h sin respuesta.
- **Rol propio, `comunicacion`**: puede moderar y contestar el buzón y
  cargar novedades, pero no tocar el resto del contenido. Hoy el único rol
  con permisos es `equipo`, que puede editar todo. El alta se da a mano, como
  la del equipo (ver «Dar de alta a alguien del equipo» en `LEEME.md`).

**3. Llegar a más (semana del 5/10).**
- **La tarjeta para historias:** desde Mi año se arma una imagen con la
  estética de la serigrafía, «voy X de Y materias», con el link a la app
  etiquetado `?de=historia-avance`. Cada estudiante que la comparte hace
  circular la herramienta, no a la agrupación.
- **La pregunta de la semana:** una sola pregunta, con los resultados a la
  vista, para que los avisos tengan algo nuevo cada semana. Se carga desde la
  bandeja de comunicación.

### Lo que quedó afuera, y por qué

- **Los QR en las aulas:** la facultad está trabajando algo parecido, así que
  no es posible (24/9).
- **Herramientas para la militancia y el modo campaña:** no se eligieron, y
  con poca gente cada pantalla de más es una pantalla que nadie mantiene.
- **La ficha «Cómo se vota»:** queda guardada para la semana de las
  elecciones. Hay un recordatorio programado para el **lunes 2/11 a las
  9**: se le piden a Máximo los datos oficiales (lugar, horarios, qué llevar,
  padrón), se publica en Info útil y se saca después del 6/11.

### Los errores desde el 21/9 (revisados el 24/9)

De 61, **ninguno pide código**. 46 son «Script error.» en iPhone y 8 son
«Java object is gone» en Android: los dos vienen del navegador interno de
Instagram, que mete scripts propios (el primero llega sin detalle porque el
script es de otro origen). El resto son cargas cortadas: `icono is not
defined` o `CARRERAS_APP` sin definir, cuando `iconos.js` o `app.js` no
llegaron. Si alguno de esos dos crece en el registro, ahí sí hay que mirar.

### Plugins y conectores

- Para instalar: **marketing** (`campaign-plan`, `content-creation`,
  `performance-report`), **design** (`ux-copy`, `research-synthesis`,
  `accessibility-review`) y **canva** (`canva-resize-for-social-media`,
  `canva-bulk-create`).
- Ya disponibles: Supabase y Canva conectados, y las skills
  `frontend-design`, `dataviz`, `security-review` (obligatoria antes de abrir
  el buzón, porque se escribe sin cuenta) y `run`.
- Google Drive está conectado pero apagado en el chat de código: prenderlo
  para recibir material de colaboradores.

### El eje: permanencia y estudio (fijado el 24/9)

**Todo el plan se cuenta desde acá: que nadie se quede en el camino.** Las
elecciones se ganan estando presentes, y la forma más concreta de estar es
sostener a quien está por dejar o por estancarse.

**Por qué.** Cerca del 40 % abandona o cambia de carrera en primer año
(dato de la SPU). La retención de primer año en las universidades públicas
quedó entre 61 y 63 % de 2015 a 2022. Ezcurra lo llama «inclusión
excluyente»: el abandono se concentra en primer año, golpea más a los
sectores desfavorecidos, y buena parte se puede neutralizar desde la
institución y la organización.

**Qué ve la app hoy: casi nada.** 130 personas cargaron su horario y **1**
carga sus faltas. Las consultas de Avisanos piden orientación (el
certificado del SIU, el mail de una cátedra, el boleto), no contenido.

**Carreras:** Trabajo Social, Fonoaudiología y la Tecnicatura en Gestión
Comunitaria del Riesgo. Las tres ya tienen su plan en Mi año.

**Dos momentos, los dos prioridad** (Máximo, 24/9):

1. **Finales acumulados.** Materias regularizadas que nunca se rinden: la
   gente no se va, se estanca. Las mesas de diciembre llegan justo después
   de votar, y la app ya tiene Preparar final, la alarma de mesas y los
   avisos.
2. **Primer año.** La afiliación: entender regularidad, promoción, final y
   correlativas. El kit se arma en diciembre y enero para el ingreso 2027,
   pero la búsqueda empieza ahora.

(La regularidad durante la cursada, con las faltas que avisan, queda para
después de las elecciones: es código.)

**El programa de tutores pares de la FTS está inactivo** (24/9). Es un hueco
y es una propuesta: los grupos de estudio de Estudiemos ya hacen parte de
ese trabajo, y reactivar el programa es un pedido para llevar al Consejo.

**Cómo entra en el plan sin sumar código antes del 19/10:**
- Las 4 preguntas de la semana son la encuesta de permanencia (ya
  redactadas en `docs/prompts/PROMPT-ELECCIONES.md`).
- El buzón suma la categoría «Cursada y estudio».
- Los materiales «Si te está costando» y «Rendí lo que debés» son contenido
  cargado desde el panel durante los 15 días.

**B5 hecho (24/9): los datos de la app no alcanzan.** La trayectoria
(aprobadas, regulares) vive en el teléfono de cada quien: en Supabase hay
solo **17 respaldos** (7 de TS, 10 de Fono, ninguno de TGCR). Ninguna
materia llega a 10 personas en `cursada`, y las faltas las carga 1 persona.
Con la regla de no mostrar grupos de menos de 5, no sale ninguna lista de
materias. **La fuente real son las preguntas de B4** (sobre todo la 1 y la
2). Para más adelante, y es código: que Mi año anote un hito anónimo
«regularizó X» o «aprobó X» en `sucesos`, que no tiene columna de usuario.
Así se podría contar cuántas materias quedan regularizadas sin rendir, sin
poder seguir a nadie.

**B1 hecho (30/9): lo que dicen los anuarios de la UNLP.** Se hizo desde
una sesión local, porque en la nube `unlp.edu.ar` estaba bloqueado. Las
fuentes son los dos últimos *Anuarios Estadísticos* de la Secretaría de
Asuntos Académicos (SIU-Araucano): el
[2024](https://unlp.edu.ar/wp-content/uploads/2025/09/SAA_Anuario_2024.pdf)
y el
[2023](https://unlp.edu.ar/wp-content/uploads/2025/03/Anuario_UNLP_2023_SAA-corregido-final-1.pdf).
El número de cuadro de cada fila es el mismo en los dos.

| Dato de la FTS | 2023 | 2024 | UNLP 2024 | Fuente |
|---|---|---|---|---|
| Ingresantes | 708 | 755 | 33.079 | Cuadro 1 |
| Estudiantes | 2.252 | 2.491 | 123.134 | Cuadro 1 |
| Reinscriptas/os | 1.544 | 1.736 | 90.055 | Cuadro 1 |
| Reinscriptas/os con 2 o más materias aprobadas en el año | 1.073 | 1.126 | 50.030 | Cuadro 1 |
| Egresadas/os | 212 | 190 | 6.738 | Cuadro 1 |
| **Reinscriptas/os con 0 materias aprobadas en el año** | 240 (16 %) | **357 (21 %)** | 22.054 (24 %) | Cuadro 3 |
| Reinscriptas/os con 1 sola materia aprobada | 231 | 253 | 17.971 | Cuadro 3 |
| % de reinscriptas/os con 1 o más aprobadas | 84 % | 79 % | 76 % | Cuadro 3 |
| % de reinscriptas/os con 2 o más aprobadas | 69 % | 65 % | 56 % | Cuadro 3 |
| **Permanencia en primer año** (ingresantes que se reinscriben al año siguiente) | 66 % (887 de 2022 → 582) | 77 % (708 de 2023 → 547) | 78 % | Cuadro 5 |
| Estudiantes con madre/padre sin universidad completa | — | 66 % | 53 % | Cuadro 10 |
| Ingresantes con madre/padre sin universidad completa | — | 70 % | 56 % | Cuadro 10 |
| Egresadas/os primera generación universitaria | — | 57 % | 41 % | Cuadro 10 |
| Ingresantes a la Lic. en Trabajo Social (y Profesorado) | — | 392 | — | Cuadro 2 |
| Ingresantes a la Lic. en Fonoaudiología | — | 324 | — | Cuadro 2 |

Series de la FTS (cuadros 16, 17 y 18 del anuario 2024):

- **Ingresantes 2008-2024:** 484, 521, 616, 569, 611, 596, 565, 370, 414,
  345, 734, 585, 646, 778, 887, 708, 755.
- **Egresadas/os 2008-2024:** 88, 95, 272, 171, 232, 98, 244, 326, 173,
  106, 114, 216, 169, 285, 296, 212, 190.
- **Reinscriptas/os con 2 o más aprobadas 2013-2024:** 760, 832, 882, 743,
  700, 741, 923, 1.126, 1.154, 1.165, 1.073, 1.126.

El Cuadro 4 (actividad del año según el tramo de la carrera) da para la
FTS, en el tramo inicial (menos del 30 % del plan aprobado): 80, 634 y 354
en las columnas «con finales aprobados», «con cursadas aprobadas» y «con
inscripciones y sin actividades aprobadas». Leído en ese orden, **354
estudiantes del primer tramo se inscribieron y no aprobaron nada en todo
2024**, ni una cursada. El orden de las columnas sale del texto del PDF y
conviene confirmarlo mirando el cuadro antes de citarlo.

**Lo que dice, en tres renglones:** uno de cada cinco reinscriptos de la
FTS pasó 2024 sin aprobar ninguna materia, y eso creció de un año al otro
(240 → 357); la facultad tiene más estudiantes de primera generación que
el promedio de la UNLP (70 % de los ingresantes contra 56 %), que es
exactamente el grupo del que habla Ezcurra; y la permanencia en primer año
saltó de 66 % a 77 %, así que el problema más grande ya no es solo el
primer año sino **quedarse sin aprobar**, que es el de los finales
acumulados.

**Lo que no se encontró:**

- **Nada por carrera salvo los ingresantes de TS y Fono.** Permanencia,
  reinscriptos sin materias y egresados vienen solo por facultad. La
  Tecnicatura en Gestión Comunitaria del Riesgo no aparece: no entra entre
  las primeras 50 ofertas del Cuadro 2 (por diferencia, 755 − 392 − 324 =
  39 ingresantes, pero eso no está publicado como tal).
- **Tasa de egreso por cohorte ni duración real de la carrera.** Los
  anuarios dan egresados por año, no cuántos de cada cohorte terminan ni
  en cuántos años.
- **Cuántos finales se deben.** El anuario cuenta materias aprobadas, no
  cursadas regularizadas sin final: la cifra de «finales acumulados» sigue
  sin fuente, y la sigue teniendo que dar la encuesta de B4.

**En SEDICI**, de la FTS, sobre este tema:

- Matías Daniel Causa, [«El ingreso y el primer año universitario: notas
  sobre la situación problemática de una investigación en
  curso»](https://sedici.unlp.edu.ar/handle/10915/95151), ponencia, FTS,
  2019. Usa la «inclusión excluyente» de Ezcurra para el primer año de la
  FTS: estudiantes de primera generación y una universidad que sigue
  esperando a otro estudiante.
- Matías Daniel Causa, [«Los sentidos de la experiencia universitaria en
  Trabajo Social»](https://sedici.unlp.edu.ar/handle/10915/129147), tesis
  de doctorado (FaHCE), 2021. El primer año de la FTS entre 2018 y 2020,
  desde lo que dicen estudiantes y docentes. Es la fuente local más
  completa para B3.

**La búsqueda** tiene cinco líneas (datos de la UNLP, programas que existen,
la voz estudiantil, bibliografía y datos de la app). Cada una tiene su
prompt o su lista en `docs/prompts/PROMPT-ELECCIONES.md`, en «Búsqueda: permanencia y
estudio». **La red de las sesiones en la nube bloquea `unlp.edu.ar`,
`trabajosocial.unlp.edu.ar` y `sedici.unlp.edu.ar`**: para que Claude haga
la línea A hay que agregarlos en la configuración de red del entorno.

### Tareas para colaboradores (sin código)

- Lista de lo que el CEFTS puede gestionar, por categoría. Solo se abren
  en el buzón las categorías que tengan a alguien que las resuelva.
- Las respuestas ya escritas de la bandeja: unas diez, en el tono de la
  agrupación, a cargo del equipo de comunicación.
- Las cuatro primeras preguntas de la semana.
- Quiénes del equipo de comunicación reciben el rol `comunicacion`, y que
  cada una de esas personas cree su cuenta y prenda los avisos.

---

## Dónde estamos

- **Lanzamiento: lunes 21 de septiembre de 2026**, Día del Estudiante, con
  campaña en Instagram a 4.213 seguidores. **La fecha no se mueve: se mueve el
  alcance.**
- **El esquema de trabajo del 14 al 21 se fijó el 13/9 a la noche** y está en
  el cronograma, abajo: congelamiento el **jueves 17 a la noche**, unas 15
  sesiones de código, cada una con su objetivo. **Esa tabla manda sobre lo que
  diga cualquier otro renglón de esta sección.**
- **Los tres días que quedan se reordenaron el 17/9 a la noche**, y el
  cronograma de abajo ya está reescrito: el **viernes 18 es todo prueba en
  teléfono real y no entra código nuevo**, la lista de posteos se corre al
  **sábado 19**, el domingo 20 es una sola sesión corta y el lunes no entra
  nada. **Si el mapa de riesgo falla en el teléfono, se esconde y se lanza sin
  él**: ya está decidido, no se discute el viernes. Ver el cuadro y las notas
  que lo siguen.
- **Jueves 17: del lun 14 al mié 16 no entró nada.** Hoy se congela igual, y
  lo que no entre hoy se recorta. El recorte y el prompt corto para abrir cada
  sesión están en `docs/prompts/PROMPT-SESION.md`: pasan a después del 21 las solapas 2, 3
  y 4 de la Fonoteca y el rastreo del Trayecto; quedan el aviso de Mi año (si
  llegan los plazos) y las fichas que tengan texto.
- **Jueves 17, después del congelamiento: entró el mapa de riesgo** (`mapa/`),
  por decisión de Máximo («entra el 21»). No estaba en el cronograma ni es
  «Prácticas y territorio», que sigue para después del 21: es una herramienta
  sola, para el mapeo participativo en La Plata, Berisso y Ensenada. Está
  publicado, con la tabla aplicada en Supabase, y **falta probarlo en un
  teléfono** (va con las pruebas del vie 18). Después se le sumaron **cinco
  capas de base** (GeoJSON), que ya andan pero **esperan los archivos**.
  Detalle en «Hecho y publicado».
- El domingo 13 decía: hoy es **domingo 13 de septiembre**. Quedan **ocho días** para el
  lanzamiento y **cuatro de código**. Lo último que entró a la app fue del **7/9** (calendario del
  celular, buscador y mapa); el 8 solo se escribieron papeles —el buzón
  `entrada/` y `docs/prompts/PROMPT-FICHAS.md`— y del **9 al 12 no se trabajó** porque
  Máximo viajaba. Todo lo que hay está pusheado a `main`.
- Las cuatro decisiones de septiembre **siguen cerradas**: están contestadas y
  hechas.
- **El 7 entraron tres cosas que no estaban en el cronograma**, y no son
  invento: salieron de mirar la versión que Máximo armó en AI Studio
  (`Desktop/MÁXIMO/bolivar-con-vos 2.0`, React + Tailwind, 9.000 líneas). De
  ahí se tomaron **ideas, no código**: pasar una fecha al calendario, que el
  buscador mire toda la app, y que el mapa diga qué pide y qué abre cada
  materia. Lo que **no** se tomó y por qué está anotado abajo, en «Decisiones
  ya tomadas».
- **Máximo viaja del miércoles 9 al sábado 12**, a otra provincia. Eso ya no
  aprieta: del mar 8 al sáb 12 no queda ninguna tarea que lo necesite. Lo único
  que todavía espera material suyo son los **tres contactos por carrera** de
  Avisanos, y ese contenido puede entrar hasta el 20.
- El sábado 5 se usó para las fichas de estudio, y con eso **el sábado 12
  quedó hecho una semana antes**.
- **Al cerrar el domingo 6, el cronograma de acá al congelamiento del 13 está
  vacío.** El mar 8, el mié 9 y el jue 10 – vie 11 quedaron todos adelantados:
  los contactos, el plan que se imprime en vez de publicarse en PDF, y el
  glosario. **La última función del cronograma entró el 6, siete días antes del
  congelamiento.** Del 7 al 13 no queda ninguna tarea asignada.
- **El 8/9 esto cambió: sí se sigue construyendo.** El congelamiento se corrió
  al miércoles 16 o jueves 17 porque faltan herramientas por hacer. Lo que se
  achica es la ventana de pruebas: de ocho días pasa a tres o cuatro. Ver el
  cronograma.
- **Y quedó un agujero: esas «herramientas nuevas» no están escritas en ningún
  lado.** El cronograma reserva del 13 al 17 para hacerlas, pero no dice
  cuáles son ni en qué orden. Con tres o cuatro días de código, la lista es
  lo primero que hay que fijar: sin lista, cada sesión la reinventa. Se
  escribe acá, no en el chat.
- **Lo que sigue no es construir, es probar.** Con siete días libres antes del
  13 y una semana más de contenido y campaña, lo que falta es lo que nunca se
  pudo verificar acá: todo lo que depende del service worker —caché, andar sin
  señal, que Chrome ofrezca instalar— se prueba en producción, con el teléfono
  en la mano y con la app entrando por el navegador de Instagram, que es el
  navegador real de esta app. Eso no lo puede hacer nadie desde esta máquina.
- La app ya está viva en `bolivar-con-vos.vercel.app`. Vercel publica solo con
  cada `push` a `main`.

### Dónde vive cada cosa (4/9)

Había cuatro lugares donde podía vivir «qué hacemos ahora», y ninguno mandaba
sobre los otros. Ahora mandan así, y no se abre un quinto:

| | Qué |
|---|---|
| **`BITACORA.md`** | **el ahora.** Única fuente. Se lee al arrancar y se corrige al cerrar |
| `LEEME.md` | cómo funciona cada cosa. Referencia, no se lee al arrancar |
| `docs/prompts/PROMPT-DISENO.md` | el molde para pedirle pantallas a Gemini y que salgan en HTML de esta app, no en React |
| `docs/prompts/PROMPT-CURADURIA.md` | los otros dos moldes para Gemini —curar y hacer aparecer ideas— y con qué seguir cuando no hay tokens. Incluye el formato del **acta** con el que eso vuelve acá en 15 líneas. Los tres Gems listos para pegar están en `docs/prompts/gemini/` |
| `docs/prompts/PROMPT-FICHAS.md` | el molde de una ficha de estudio: NotebookLM ordena el contenido, Claude Design lo dibuja, y **nunca al revés** |
| `docs/prompts/PROMPT-TRAYECTO.md` | **el contenido de una pantalla sola** (13/9): las seis preguntas que el Trayecto Optativo tiene que contestar, y las cinco que todavía son `[FALTA]`. Se usa junto con `docs/prompts/PROMPT-DISENO.md`, no en lugar de él |
| `docs/prompts/PROMPT-FONOTECA.md` | **la Fonoteca** (13/9): el simulador de práctica audiológica. Las cuatro solapas con lo que depende cada una, y la regla que manda: **nada se publica sin el visto de la profesional**. Como la solapa 1 ya está escrita, el Paso 1 **no es para armarla sino para rediseñarla**, y el Paso 2 es la planilla que se le manda a ella. Va junto con `docs/prompts/PROMPT-DISENO.md` |
| `docs/EVALUACION-NOV-2026.md` | **la evaluación del 8/11** con los números de Supabase, y el porqué del plan hacia el ingreso 2027 y del esquema de trabajo de 2027. Respaldo, no se lee al arrancar |
| `marca/VOZ.md` | **la voz de la agrupación** (24/9): cómo se escribe lo que sale en nombre de la app, qué no se promete y cómo se etiquetan los links. Se le pasa a la IA antes de pedirle un texto (el plugin *Marketing* de Claude, NotebookLM, Gemini). Junta reglas que ya estaban decididas; si choca con `LEEME.md`, manda el LEEME |
| `entrada/` | **el buzón** (8/9). Lo que se trae de AI Studio o de donde sea se deja acá y se vacía en una sola sesión. No decide nada: es material de trabajo, no se sube |
| Memoria del proyecto | cómo se trabaja y qué no puede esta máquina |
| [Artifact del plan](https://claude.ai/code/artifact/25f7c752-e67f-465a-bf82-5913218cff95) | **congelado**, registro histórico. Ya no es el documento rector: quedó viejo cuando se rearmó el cronograma el 3/9 |

## Hecho y publicado

| Día | Qué | Commit |
|---|---|---|
| 2/9 | Cerradas las dos escrituras sin cuenta ni freno; azar fuerte en los códigos de respaldo; permisos de perfil corregidos; `TRUNCATE` revocado | `fa09983` |
| 3/9 | La alarma de inscripción sale de un dato (`alarma`/`periodo`) y no de un regex sobre el título | `07c3226` |
| 3/9 | La tipografía sube un punto y toda la app pasa por la escala `--letra-*` | `ef8737d` |
| 3/9 | Cinco pantallas dejan de bajar `lib/supabase.js` (212.718 → 6.357 bytes) | `6c91ada` |
| 3/9 | La app anota visitas, búsquedas y errores; solapa **Registro** en el panel | `6de2ac0` |
| 3/9 | El ícono de la app es el logo y no la «B» que inventaba Android; el service worker sube a `v5` para que los teléfonos ya instalados se enteren | `65968ac` |
| 3/9 | Inicio pinta los accesos y el kit de lo guardado mientras busca lo de ahora; sin red ya no se vacía la pantalla. Lo que lleva fecha sigue esperando a la red. `v6` | `0ad57f7` |
| 4/9 | Las cinco pantallas que faltaban guardan entre visitas: Info útil, Estudiemos, Anatomofisiología, ¿Quiénes somos? y El Consejo. `v7` | `38b6100` |
| 4/9 | Las materias que se rinden libres en Fonoaudiología, como listado de texto | `b95af25` |
| 4/9 | «Mi año» parte 1: la pregunta al entrar y la vista «Tu primer año» | `2a0f39f` |
| 4/9 | **El embudo del 21:** hitos (eligió carrera, marcó materia, instaló, volvió) y de qué link de Instagram vino cada visita. `v18` | `bc97ed6` |
| 5/9 | **Las ocho fichas de estudio del Equipo de Fonoaudiología**, en `estudiemos/fichas/`. Sin `v` nueva: son pantallas (van por red primero) y un archivo nuevo | `841c836` |
| 5/9 | La novena ficha, **el oído**, y los dos sellos del pie. El de Conducción va en vector | `a07cd8f` |
| 5/9 | **Los siete trípticos originales en PDF** (33 MB), en `estudiemos/tripticos/`. Van en el repo y no en un bucket de Supabase porque el MCP no sube archivos a storage. Si el repo pesa, mudarlos es cambiar la ruta en un lugar | `be80b2e` |
| 5/9 | **Estudiemos rediseñado:** buscador arriba, tres herramientas en superficie, y el amarillo una sola vez abajo en la invitación a compartir. `v19` | `db57993` |
| 5/9 | `docs/prompts/PROMPT-DISENO.md`: el molde para que lo que salga de Gemini entre sin traducir | `2a3e0a1` |
| 5/9 | **La carga rota de cada publicación.** El registro mostró «memoriaDe is not defined» en la portada: HTML nuevo con `app.js` viejo. Ahora recarga una sola vez cuando entra la versión nueva. `v20` | `4f1c0dd` |
| 5/9 | **Borrar mi cuenta**, y la nota de qué se guarda / quién lo ve / cómo se borra en la pantalla de registro. `sql/tabla-borrar-cuenta.sql` **ya está aplicado** en Supabase | `c9a2f41` |
| 5/9 | El renglón de «lo próximo» elegía lo más viejo y lo llamaba «Hoy». El 21 iba a tapar «Día del estudiante» con un período de tres meses | `e4b1f7c` |
| 5/9 | La portada, una vez por día, y botón **Crear mi cuenta** en la bienvenida | `8d3a12b` |
| 5/9 | El calendario, con nombre y flechas para quien no lo ve | `7c40e93` |
| 5/9 | **Las secciones se van abajo y son cuatro** (Inicio · Mi año · Estudiemos · Mi perfil). El calendario y el carrusel bajan al final. `v21` | `cca4d84` |
| 6/9 | **La portada pregunta en vez de invitar:** «¿Qué estás estudiando?» con las tres carreras, y después «¿Querés cargar tu trayectoria académica?». Se contesta ahí mismo; la carrera elegida se guarda en la llave de «Mi año», así que al entrar ya no se le vuelve a preguntar. Quien ya cargó su cursada sigue viendo la barra. `v23` | `8c7e407` |
| 6/9 | La bajada de la bienvenida deja de ser solo identidad: cada oración es uno de los tres botones —entrar, y armar la cuenta—. **No promete que la cuenta dé acceso a nada**, porque no lo da: `mi/` dice dos veces que la app anda entera sin cuenta. Sin `v` nueva: es solo `index.html`, que va por red primero | `c149000` |
| 6/9 | La pestaña dice **«Plan»** y deja de recortarse. Queda un píxel de margen en 320 px, y ahora la palabra más ancha de la fila es «FINALES» | `735d552` |
| 6/9 | **Fechas deja el tiempo real y baja 206 KB.** Pasa al cliente chico y se refresca al volver a la pantalla, con freno de 15 s. El JS de esa pantalla: 287 KB → 79 | `df2ea22` |
| 6/9 | **«Contacto de las cátedras» lleva a `/catedras/`** y no al PDF de Drive. Atrás vino la regla que faltaba: una ficha cuyo enlace no empieza con `http://` es una pantalla de la app y se abre adentro, sin pestaña nueva y con «→». El cartel del cuadrado dice **«En la app»** | `f7ef158` |
| 6/9 | **Los contactos de Avisanos, cargados** (7 nuevos). Y con eso aparecieron dos cosas rotas: el único contacto real que había estaba sin código de país, así que `wa.me` contestaba «número no válido» y el traspaso terminaba en un error; y el chat decía «SITIO OFICIAL» encima de preguntas frecuentes y de fichas que llevan adentro de la app | `467117d` |
| 6/9 | **El plan de estudios se imprime, y el PDF de 3,6 MB no se publica.** La pestaña «Plan» ya decía lo mismo que el archivo de la facultad y viaja con la app sin internet. Ahora esa vista se imprime con encabezado propio, sale aunque estés parado en otra pestaña, y en modo oscuro la hoja igual sale blanca. El cuadro del navegador ofrece «Guardar como PDF», así que de ahí salen el papel y el archivo. `v27` | `dbe9fcf` |
| 6/9 | **El botón de imprimir estaba al final del plan, o sea en ninguna parte.** Quedaba debajo de las cuarenta y dos materias, de las que se rinden libres y de la nota del asterisco: a cinco pantallas de scroll de donde se abre la pestaña. Máximo no lo encontró. Ahora abre la pestaña «Plan», arriba de PRIMER AÑO: a 350 px del principio contra los ~6.000 de antes. `v28` | `0992a25` |
| 6/9 | **Existe el glosario**, y la tarjeta de la portada deja de mentir. Once palabras que escribió Máximo, en tres grupos, con la respuesta corta en una línea y el detalle abajo. Cinco llevan a donde se hace la cosa. El texto va en el HTML y no en Supabase: es el reglamento, y así se lee sin señal. **Era la última función del cronograma.** `v29` | `19fba30` |
| 6/9 | Los turnos de examen **son nueve, faltaba noviembre.** Y ahora lo dice con el número adelante, para que a la próxima se note. Sin `v`: es solo la pantalla | `1e7f1ba` |
| 6/9 | **El glosario tenía una sola puerta.** Se llegaba únicamente por la tarjeta del kit de la portada, y volvía a «Info útil», que no llevaba para allá: una salida a un lugar sin entrada. Ahora está en el índice del pie —las doce pantallas— y con una puerta al final de Info útil. `v30` | `fe4c3b8` |
| 7/9 | **Una fecha se pasa al calendario del celular.** La app avisaba cuándo abría la inscripción a una mesa, pero avisar sirve solo si estás mirando la app ese día; ahora queda anotada en el teléfono y suena sola dos días antes. Dos caminos y no uno: el enlace de Google es una dirección web común y anda adentro del navegador de Instagram, el `.ics` queda para el iPhone y la compu. En el detalle de cada publicación que todavía viene, y abajo del calendario un botón que se baja todas las que faltan. `v32` | `3c40f05` |
| 7/9 | **El buscador miraba dos cosas de seis.** «Mesa de septiembre», «promoción» y «anatomo» daban SIN RESULTADOS y las tres estaban cargadas. Ahora mira trámites, preguntas, fechas, glosario, pantallas y cátedras. Cinco no cuestan un byte de más; las cátedras salen a la red recién cuando alguien escribe la segunda letra. Y los resultados llevan al lugar exacto: el glosario tiene una dirección por palabra (`#promocion`) y Cátedras acepta `?q=` | `82730c8` |
| 7/9 | **El mapa dibujaba las flechas pero no contestaba la pregunta.** Con cuarenta materias, seguir una flecha con el ojo es adivinar, y el resaltado que había era solo al pasar el mouse: en el celular no existía. Ahora se marcan los nodos con dos anillos —entero lo que pide, punteado lo que abre— y se marca al TOCAR, sin sacarle a la ficha su lugar. Arriba dice cuántas son de cada una. **No se apaga nada**: bajar a opacidad las materias sin relación deja el mapa ilegible. `v32` | `619892f` |

| 13/9 | **Dos datos que faltaban, publicados.** «Agrupación Gustavo **Legardón**» lleva tilde —confirmado, era un carácter en el glosario— y **Aulas Web** ya está en el índice del pie de las doce pantallas: `aulaswebgrado.ead.unlp.edu.ar`. Los sistemas de la UNLP pasan a cuatro. **`v33`**, por el mismo motivo que el `v30` del glosario: el pie lo dibuja `app.js`, que es armazón, y sin subir el número quien ya tiene la app sigue viendo tres sistemas | `5925643` |

| 13/9 | **Las pruebas dejan de contarse como visitas.** `anotar()` no distinguía esta máquina de producción, y de la visita se guarda solo el `pathname` —a propósito, para no poder seguir a nadie—, así que una carga de prueba quedaba en la misma tabla que alguien entrando de Instagram y **no había forma de separarlas después**. Con el 18 al 20 dedicados a probar, eso ensuciaba justo el número del 21. El freno es una lista de lo que NO cuenta (localhost, la IP de casa, un archivo abierto a mano) y no de lo que sí: al revés, el día que la app se mude a un dominio propio el registro se apagaría en silencio. **Sin `v` nueva a propósito:** el `app.js` viejo cuenta las visitas bien —son visitas reales—, y el freno solo hace falta donde se prueba, que siempre carga fresco | `7db9657` |

| 13/9 | **El Trayecto Optativo tiene pantalla.** `trayecto/`, dibujada en Claude Design: siete preguntas con la respuesta corta arriba, una cuenta de las 120 horas por área que queda guardada en el teléfono, las cuatro reglas, las cuatro dudas que todavía no tenemos confirmadas y a quién preguntar. Tres puertas: Info útil, el índice del pie y **el casillero del plan en «Mi año»**. El texto va en el HTML, como el glosario. **Una diferencia con el diseño:** las preguntas iban plegadas y acá van abiertas. El conteo de materias del progreso no se tocó: sigue siendo la deuda postergada. `v34` | `796e73a` |

| 13/9 | **La carrera se elige una vez y la app entera la sigue.** Pedido de Máximo sobre un documento de AI Studio; de ahí se tomó la idea y no el código (era React). Casi todo ya existía —la llave `bolivar-carrera-v2` con cada carrera por separado, y las consultas filtradas—; lo nuevo es **«Elegí tu carrera» en el menú ☰ de las doce pantallas** y **una fila de tres botones en el inicio**. Al cambiarla se acomodan solos: los **tres primeros accesos** del inicio (TS: Trayecto y Cátedras; Fono: Anatomofisiología y Fichas; Tecnicatura: Cátedras y Estudiemos **hasta que tenga herramientas propias**, que Máximo quiere sumar estos días), la barra de progreso, Mi año, Cátedras, el orden de Estudiemos y de las fichas, y el chat deja de preguntarla. Quien no contestó ve TS y se le sigue preguntando. `materiales` está **vacía** en Supabase: el orden de Estudiemos está escrito pero no se vio con datos. `v35` | `5645b2b` |

| 13/9 | **La Fonoteca existe, con los casos escondidos.** Solapa 1 —audiometría tonal y PTP— en `estudiemos/fonoteca/`, armada sin Claude Design (lo decidió Máximo): historia clínica, el audiograma en SVG con los símbolos del molde, el diagnóstico por oído y **una devolución que dice por qué**, con el PTP, la ósea y el GAP en números. Los seis casos llevan `aprobado:false` y **no se ven**; la profesional los mira en **`/estudiemos/fonoteca/?revision`**, con el diagnóstico escrito y un chequeo automático (los seis coinciden). La cuarta tarjeta de Estudiemos está escrita y con `hidden`. Estilos adentro de la página: **sin `v` nueva**. Falta el **generador de tonos** | `9ee3206` |
| 13/9 | **La Fonoteca, rediseñada con lo que salió de Claude Design.** Máximo bajó el `.dc.html` y de ahí entraron cuatro cosas, traducidas al idioma de la app: **los filtros del gráfico** —los dos oídos / sólo derecho / sólo izquierdo, y la vía ósea a la vista u oculta—, que es lo que permite leer cuarenta símbolos encimados y **no cambian ningún dato**; el **PTP en grande**, con el promedio de la ósea al lado, porque es el número del que sale el grado; **cada oído como tarjeta con su canto de color** y las opciones en dos columnas, que antes eran cuatro filas de botones y se sentía un formulario; y los símbolos de cada oído **escritos con palabras** para quien no distingue rojo de azul. Del diseño **no se tomó el código**: llegó como bundle de 928 KB con las fuentes adentro y `<x-dc>`. Sin `v` nueva: es solo la pantalla | `d23a10d` |

| 13/9 | **Los errores hablan en castellano.** Revisión de textos con `/design:ux-copy`. Sin señal, las pantallas mostraban «No se pudo conectar con la base. Failed to fetch», y el respaldo, la contraseña y el borrado de cuenta pasaban el mensaje de Supabase tal cual. Ahora `explicarError()` en `app.js` distingue cuatro casos —sin señal, sesión vencida, servidor 5xx, cualquier otro— y dice qué hacer; el detalle técnico se muestra en chiquito solo cuando no lo reconoce, porque dentro de Instagram no hay consola y la captura es lo único que nos llega. «No se pudo cargar los trámites» pasa a «No pudimos…», y «avisale al equipo» ahora es un enlace: «contanos por Instagram». El `panel/` no se tocó: es del equipo y ahí el mensaje crudo sirve. **`v36`**: `mi/` y `carrera/` llaman a `errorEnCastellano` justo cuando algo falla, y con el `app.js` viejo eso tira ReferenceError en vez de avisar. Probado en local con la red cortada a mano: el login sin señal muestra el texto nuevo | `826f5be` |

| 13/9 | **Las herramientas de Estudiemos pasan a ser un riel que se desliza**, con una tarjeta y media a la vista y el contador «01/03» a la derecha del título. El asomo de la siguiente **no es estética: es lo único que avisa que hay más**. A cambio de deslizar, cada tarjeta dice más: **la cinta de datos** de abajo, en monoespaciada, con cuánto hay adentro y **cuánto de eso es de tu carrera** —«9 fichas · 8 de la tuya» si sos de Fono, «1 de la tuya» si sos de TS—. Ese dato existía (8 fichas son de Fonoaudiología y 1 de Trabajo Social) y no lo decía ninguna pantalla. **A Gestión del Riesgo no se le escribe «ninguna de la tuya»**: se le muestra el reparto. La insignia dejó de estar posicionada por afuera —el riel tiene `overflow-x` y la recortaba— y pasó al primer renglón. Medido: el segundo renglón de la cinta da 8,3 de contraste y la flecha subió de 2,81 a 3,91. `v37` | `4b12693` |

| 13/9 | **Estudiemos se mueve como una landing**, con el lenguaje de movimiento de una referencia (getanchor.co) y **sin GSAP**: son 70 KB y el navegador del lanzamiento es el de Instagram. Entra el titular desde su máscara, después la bajada y el buscador, y al final las tarjetas del riel. El riel suma **flechas** (apagadas en los extremos), **flechas del teclado** y **arrastre con mouse**, con un viaje de 0,6 s propio, porque el suave del navegador no deja elegir la curva. El material entra al llegar **una sola vez**, y lo que ya entró no vuelve a entrar al filtrar (se reconoce por contenido, no por nodo). Las palabras de «Sumá tu granito de arena» se encienden al bajar. **Rompe a sabiendas la regla de 300 ms**, solo en esta pantalla y solo para entradas, no para interfaz: si en un celular se siente lento, se baja `--mov-destacada`. **No se hizo**: marquee de logos, tarjetas dispersas, mockup en perspectiva ni cabecera que se achica, porque la pantalla no tiene logos, ni collage, ni dispositivo, y la cabecera no es fija. `v38` | `7c1c765` |

| 13/9 | **El movimiento se lleva a Inicio y a Fichas**, y sale de Estudiemos a un archivo compartido, **`movimiento.js`** (entra al armazón): `entrarAlLlegar` y `encenderAlBajar`. La entrada al abrir es CSS puro con `data-entra` y `.mov-renglon`. En Inicio, **el grito de la bienvenida entra de a un renglón** y el logo se asienta al final; lo de la zona de fondo entra al llegar **con `soloAbajo`**: lo que se ve al abrir no espera, porque los accesos están escritos a mano justo para verse desde el primer cuadro. En Fichas, el título y la bajada entran, y las fichas de más abajo aparecen al llegar. **Las tres pantallas llaman con `typeof` delante**: con un armazón viejo siguen andando, quietas. `v39` | `99457f1` |

| 13/9 | **Revisión de animaciones de Estudiemos** con `/review-animations` (skills de Emil Kowalski). La regla de los 0,8 s sigue valiendo **solo para el titular**: el buscador, las herramientas y el riel son interfaz. **El buscador ya no entra con movimiento**: estaba invisible 0,33 s y se asentaba pasado el segundo. **Las herramientas** se asientan en 0,35 s con 0,15 s de espera y 40 ms entre tarjetas (antes, la última llegaba a los ~1,5 s). **El hover de la tarjeta, solo con mouse**: en el celular quedaba pegado al volver atrás. **El riel viaja en 0,26 s** y no en 0,6, con la curva quint que sí se parece a la de entrada (el comentario decía power3). **La flecha del riel** se aprieta a `.96` con `--t-toque`/`--sale`. **Lo que entra al llegar** sube 12 px en 0,35 s, con 40 ms entre piezas y hasta 3 (era 32 px, 0,6 s, 80 ms, hasta 5); toca también Inicio y Fichas. `movimiento.js` **lee `--mov-bloque`** en vez de tener 600 escrito a mano. **Las palabras de la invitación parten de 0,45** y no de 0,2: negro al 20 % sobre amarillo no se leía. `v41` | `2ec2c17` |

| 17/9 | **El mapa de riesgo**, para las prácticas territoriales. Pedido como React + Zustand + Tailwind; **se hizo con el stack de la app** (Máximo lo eligió): Leaflet 1.9.4 desde cdnjs, JS sin compilar, estilos aparte en `mapa/mapa.css` para no engordar el armazón. Tres capas —**hídrico, industrial, redes comunitarias**—, cada pin con color **y glifo** (💧🏭🤝), y una **hoja que sube desde abajo** para reportar: ubicación por GPS o tocando el mapa, capa y categoría, y 280 caracteres. **El reporte no depende del mapa ni de la señal**: se guarda primero en el teléfono (IndexedDB, y si no abre, localStorage) y se manda al abrir, al volver la señal, al volver a la pantalla y cada 30 s. El `id` lo pone el teléfono, así un reintento choca con la clave (23505) y no duplica. **Carga con cuenta, se publica recién cuando el equipo aprueba** en la pestaña nueva 🗺 del panel, y **nadie puede leer quién cargó qué** (permisos por columna). Las nueve categorías viven en `mapa/capas.js` y **las escribí yo: las tiene que mirar Máximo**. Sin Background Sync: no existe en iPhone ni en Instagram. Las calles (azulejos de OpenStreetMap) no se guardan sin señal; Leaflet sí, por una regla en `sw.js`. `sql/tabla-riesgo.sql` **aplicado en Supabase** y probado con una cuenta de estudiante y una del equipo dentro de una transacción deshecha: carga, duplicado, fuera de zona, más de 30 días, leer el autor, aprobar sin ser del equipo y lo que ve alguien sin cuenta, todo como tenía que dar. Entra al índice del pie. `v45` | `5b3d0f1` · `13c43c8` |
| 17/9 | **La Tecnicatura tiene su primera herramienta propia en el inicio:** el mapa de riesgo ocupa el acceso que tenía Estudiemos, que sigue en la barra de abajo. Sin `v`: es solo `index.html` | `b733ba6` |
| 17/9 | **El mapa suma cinco capas de base**, que no carga nadie desde la app: **riesgo hídrico** (arroyos y zonas inundables), **riesgo industrial**, **hábitat · RENABAP**, **redes de contención** (salud, clubes, bomberos) y **movilidad** (corredores seguros). Pedido como React/Next; hecho en el `mapa/` que ya existía. **La fila de chips pasó a un panel «Capas»** arriba del mapa, con interruptores de verdad y la muestra de color de cada capa (hace de leyenda): con ocho capas, los chips dejaban la mitad escondida. Cada GeoJSON está en `mapa/datos/`, **se baja recién al prender su capa** (arrancan apagadas: son datos del teléfono) y después lo guarda el service worker. Si no aparece, el renglón dice por qué: **falta el archivo, no es GeoJSON, está en POSGAR** y no en lat/long, o no hubo señal. Tocar un elemento abre su ficha con nombre, descripción y fuente; **mientras se marca un reporte, tocar un barrio pone el punto** y no abre la ficha. Los colores y los archivos viven en `mapa/capas-base.js`. **Un error que salió probando:** con tres canvas (rellenos, líneas, puntos) el de arriba se quedaba con el toque y los polígonos no se podían tocar; ahora es uno y el orden se pone a mano. **Los cinco GeoJSON todavía no están**: en producción las cinco capas dicen «Todavía no está cargada en la app». `v46` | `3c6ef5a` |

| 17/9 | **Las capas de base tienen datos, bajados desde acá.** **Cursos de agua** (824: arroyos, canales, desagües y ríos), **zonas industriales** (85, con el polo de YPF) y **redes de contención** (231: 63 hospitales, 79 centros de salud, 14 cuarteles y 74 clubes con nombre) salen de OpenStreetMap por la Overpass API; **RENABAP** (190 barrios de los tres partidos) del geoportal de Obras Públicas por WFS, porque la página del Ministerio ya no responde. Dos cosas que hubo que arreglar: **ese servidor devuelve los acentos rotos** —26 nombres de barrio repuestos con una tabla, ninguno dudoso— y **PowerShell 5.1 lee los `.ps1` como ANSI**, así que el propio script de conversión metía «MartÃ­n» hasta que se le puso la marca UTF-8 (ver memoria del entorno). Los desagües pasaron a línea fina: con el grosor de un arroyo tapaban el mapa. **Movilidad sigue sin archivo**: no hay dato público de corredores seguros, se dibujan. Cómo se rehace cada descarga está en `mapa/datos/LEEME.md` | `7d3fd07` |

| 17/9 | **Mi año se carga desde SIU Guaraní.** Quien tiene cuenta sube el «Reporte de materias - cursadas y finales» en PDF y se marcan solas las aprobadas (con nota y fecha) y las cursadas regulares (con el año). Se lee en el teléfono con pdf.js (`lib/leer-analitico.js`) y **el PDF no se sube**: tiene el DNI. Primero muestra lo leído y recién con «Cargar» guarda; no baja ningún estado; las optativas y lo que no está en el plan se muestran pero no se cargan. Probado con el analítico de Máximo: 24 aprobadas + 2 cursadas, cero renglones perdidos. **Y la regularidad vence a +4, no a +3:** el reporte dice 2024 → 31/3/2028; la app avisaba un año antes. La hoja ahora ofrece cinco años para elegir. | `2f3f3de` |

| 17/9 | **Sexta capa: peligrosidad de inundación** (ADA), separada de los cursos de agua para que quien solo quiera ver el arroyo no baje el archivo pesado. El dato sale de los **21 mapas de peligrosidad de La Plata** de `riesgohidrico.ada.gba.gov.ar` (uno por localidad, más Berisso por la cuenca Maldonado-Garibaldi; **Ensenada no está** en esa serie), que son Google My Maps y se bajan como KML. Son **42.427 polígonos, uno por manzana**: en un celular no entran. Se queda con **alta y media** (10.890) y deja afuera baja y muy baja a nula (31.537), que son la mayor parte del partido y harían ver toda la ciudad como inundable. El sur del mapa bajó a -35.25 porque Etcheverry llega hasta ahí. **La capa está en la app y el archivo NO**: dice «Todavía no está cargada». Falta correr `mapa/datos/herramientas/unir.ps1` hasta el final (unos 10 minutos) y dejar `peligrosidad.geojson`. Tres tropiezos anotados, los tres de PowerShell desarmando listas: se perdieron dos corridas de 10 minutos, una con 170.000 anillos de un punto | `bdffbbb` |

| 17/9 | **El panel no cargaba: quedaba en los esqueletos.** En el formulario de trámites, un comentario HTML (el de por qué el enlace es `type="text"`, del 6/9) tenía **comillas invertidas**, y ese formulario vive adentro de un texto de JavaScript que abre y cierra con comillas invertidas. La primera cerraba el texto antes de tiempo, el guion entero del panel daba `SyntaxError` y el navegador no corría nada: **no fallaba solo Trámites, se caía todo el panel**. Se cambiaron por «comillas latinas»; no cambia nada de lo que se ve. Se revisó la sintaxis de los guiones de todas las pantallas: **era el único**. **Regla: dentro del HTML que arma el guion, ni en los comentarios van comillas invertidas.** Lo de detrás del login no se pudo probar sin la cuenta del equipo. `v49`, para que quien tenía guardado el panel roto reciba el arreglado | `34496a2` |

| 17/9 | **Rediseño de tarjetas, etiquetas, acordeones y estados vacíos** (el `v48`, hecho en otra sesión y publicado recién después del arreglo del panel). **Dos fuentes y no cuatro:** salen Montserrat y Roboto Mono de las 19 pantallas; subtítulos, botones y datos pasan a Roboto (las fichas de Estudiemos cargan las suyas y no se tocaron). Las tarjetas tienen más aire, sombra suave, se aprietan al tocar y se levantan con mouse; los títulos dejan las mayúsculas. Las etiquetas pasan de pastilla negra a un tinte claro del color de la línea. Los acordeones se abren con animación. Los estados vacíos llevan ícono, título y una frase (Inicio y Agenda), y el flyer de una publicación va en un recuadro de alto fijo. **Un arreglo al subir:** la regla del acordeón apuntaba a `.lista`, pero en Trámites adentro va `.rejilla-fichas`: ahí se perdía el margen de abajo. Ahora es `> *`. Sale como **`v50`** y no `v48`: `v49` ya estaba publicado y con un número menor nadie recibe la hoja nueva | `e182490` |

| 18/9 | **Rediseño de la agenda (paquete «Perfecto mobile app design»), ronda 1.** Hoja nueva `estilos-rediseno.css`, cargada **después** de `estilos.css` en las 19 pantallas: papel blanco cálido en vez del amarillo suave, sombras suaves en vez de la segunda tinta, calendario de círculos (hoy = anillo, elegido = disco amarillo). En **Fechas**: el título de la tarjeta va primero, **insignia HOY roja** y cubo amarillo solo el día de hoy, banner negro **«Lo próximo»**, **chips para filtrar por línea** (filtran la lista, no el calendario), vacíos y esqueletos nuevos (el del calendario reserva el alto). **Dos choques resueltos:** la regla `.vacio` del paquete también agarraba los huecos del calendario antes del día 1 (`.cal-dia.vacio`) y la grilla se iba al doble del ancho → `:not(.cal-dia)`; y el banner se acotó a `#proximo` porque el inicio tiene su propio `.proximo`, callado a propósito. **No entró:** la campana de novedades (no hay de dónde sacar los avisos) y la **ronda 2** —Semana, época de parciales, faltas—, que pide las tablas `cursada` y `falta` y cuya `.hoja` pisaba las hojas de Carrera, Mapa y Trámites. `v51` | `d7d2423` |

| 18/9 | **Tablas de la ronda 2, creadas en Supabase** (`sql/tabla-cursada.sql`, ya corrido). `cursada` (materia, día 1-7, bloque mañana/tarde/noche, hora, aula, total de clases; una clase por celda), `falta` (una fila por falta, **sin contador guardado**: «te quedan» sale de contar filas) y `preferencias` (modo época de parciales y categorías visibles, **nunca cero** por un `check`). Las tres son privadas por usuario, sin excepción para el equipo, y `anon` no tiene permiso. Las preferencias van en tabla propia y **no en `perfiles`**, para no tener que abrir la fila donde vive `rol`. Probado: la cuenta A ve lo suyo, otra cuenta no ve ni borra nada de A. **Todavía no hay pantalla que las use**: la vista Semana, el modo parciales y la hoja de faltas son el paso siguiente | `f5f922e` |

| 18/9 | **Ronda 2 en pantalla: Semana, época de parciales y faltas.** **La cursada se carga a mano en Mi perfil** («Mi cursada»: materia, día, hora, aula, clases del cuatrimestre; el bloque sale de la hora). Iba a salir del reporte de SIU Guaraní, pero **ese reporte no trae horarios**: solo aprobadas y regularidades. Si aparece un comprobante de inscripción con horarios en PDF, se le puede escribir un lector como `lib/leer-analitico.js`. En **Fechas**: pestañas Mes/Semana adentro del calendario; la Semana pone días en filas y mañana/tarde/noche en columnas, con la cursada y las fechas de la agenda **de un solo día** (un período de semanas llenaría todas las tardes y taparía los huecos). Tocar una materia abre la **hoja de faltas**: lo grande es lo que te queda, tope al 80%, «Falté hoy» agrega una fila y «Deshacer» borra la última. **Época de parciales**: un interruptor que deja visibles solo las categorías que elijas (nunca cero), afecta lista, calendario, «Lo próximo» y Semana; se guarda en el teléfono y, con cuenta, en `preferencias`. **La librería grande de Supabase se baja en Fechas SOLO si hay una sesión guardada** (`sb-…-auth-token`): quien entra sin cuenta baja lo mismo que antes. Dos nombres que chocaban: la hoja es `.cursada-hoja` (`.hoja` es la de Carrera/Mapa/Trámites) y la lista de Mi perfil es `.lista-cursada` (`.mi-cursada` ya era otra pieza, amarilla). Probado primero con un cliente falso en el navegador y después **por Máximo con su cuenta, contra la base: anda**. `v52` | `6c6d8c0` |

| 18/9 | **La campana de novedades.** Va en la cabecera de todas las pantallas, al lado del perfil, con un globo rojo que cuenta lo no leído. **Las novedades son las publicaciones de la agenda de los últimos 14 días**: no hay tabla de avisos aparte, así el equipo no carga nada dos veces. Qué está leído vive en el teléfono (`bolivar-novedades`: la fecha hasta la que se marcó todo y las abiertas sueltas), sin cuenta. El panel entra desde la derecha con fondo de vidrio; un aviso de «Info importante» lleva punto rojo; «Marcar todas como leídas» y Escape andan. El pedido sale cuando la pantalla ya cargó y se guarda cinco minutos en la pestaña. **La cabecera pasa a 88/1fr/88** (los costados iguales para que la marca siga centrada) **y sin separación**: con 10px entre columnas, «LA BOLÍVAR / CON VOS» se partía en tres renglones. **Ojo:** hoy la campana está vacía y es correcto: las 46 publicaciones se cargaron juntas el 27/8. Se va a llenar con lo que el equipo publique de acá en adelante. `v53` | `37bd514` |

| 18/9 | **Cátedras se corría de costado en el teléfono.** El culpable era un correo: `configuraciondeproblemassociales@yahoo.com` es una sola «palabra» más ancha que la tarjeta, y empujaba la página 16 px. `.lista-correl a` pasa a `overflow-wrap:anywhere` y se parte en dos renglones. Ojo al buscar estos desbordes: el chip «Gestión del Riesgo» también asoma a la derecha, pero vive en una fila con scroll propio y no corre nada. `v54` | `65940df` |

| 18/9 | **Dominio propio: `labolivarconvos.ar`, y la mudanza.** Desde algunas redes Wi-Fi (el proveedor o el router) **todo `*.vercel.app` da «no existe» en el DNS**: la app salía «sin conexión» y con los logos rotos, y con datos móviles andaba. Se registró `labolivarconvos.ar` en NIC, delegado a `ns1/ns2.vercel-dns.com`; en Vercel la principal es sin www (`www` redirige). **La dirección vieja NO se redirige desde Vercel**: el teléfono guarda los datos por dirección, y una redirección del servidor dejaba a la gente en la nueva sin plan, carrera ni código de respaldo (pasó unos minutos el 18/9 y se revirtió). La redirige `app.js` («La mudanza»): prueba que la nueva conteste, empaqueta lo `bolivar-*` en el `#` y del otro lado escribe solo lo que falta, **una vez y solo si el referrer es la dirección vieja** (si no, un link armado podría plantar un código de respaldo ajeno). No viajan la sesión ni las copias de pantallas. Aviso arriba «Nos mudamos». Los `og:image` apuntan al dominio nuevo. Supabase: la nueva en Redirect URLs; el **Site URL pasa a `https://labolivarconvos.ar/mi/`** cuando esto esté arriba. Las fichas no cargan `app.js`: un link viejo a una ficha sigue en vercel.app, y está bien. `v57` | `706a92a` |
| 18/9 | **Primera ronda de feedback de estudiantes (v58).** **La campana no abría en el inicio**: su panel era `id="novedades"`, el mismo id que la lista de novedades de la portada, y `abrir()` creía que ya estaba abierto; pasa a `panel-novedades`. **«Mandanos tu resumen» no se veía en tema claro**: tenía de fondo `--tinta-borde`, que el rediseño volvió beige, con letra amarilla; va con `--negro` (igual la insignia de las herramientas y el tilde de «leído» en las fichas, que tenían el mismo problema). **El chat ofrece desde el saludo «Te pasamos con un compa de la Bolívar»**, no solo cuando no encuentra. **Los PDF del tramo optativo y del plan de Fono no abrían en el celular**: estaban cargados con `http://`, y Chrome de Android, que descarga los PDF en vez de mostrarlos, bloquea las descargas inseguras desde una página segura. Se pasaron a `https://` los cuatro enlaces así en `tramites` (29, 48, 49, 51), el plan de Fono pasó al que publica hoy la facultad (`2026/02/plan-de-estudios-de-lic-en-fonoaudiologia-1.pdf`), y **el panel guarda los enlaces con https** aunque se peguen con http. **El buscador de Info útil busca palabra por palabra**: «plan fono» o «resolución tramo optativo» daban cero. En la base: tilde de «Bolívar» en el titular de Quiénes somos y otros tildes del texto del Consejo. **Pendiente: los logros del Consejo** (la línea de tiempo existe, `pagina_consejo.logros` está vacío: los tiene que escribir la agrupación) | `ed1f29c` |
| 19/9 | **Rediseño de Estudiemos** (Máximo: «todo antes del 21», con plan B). **La portada ya no es un riel de tarjetas iguales para todos**: arriba, **«Seguí donde dejaste»** (lo último que abriste, cuánto leíste y un botón que te devuelve al mismo punto de la página); después **tres modos por lo que vas a hacer** —**Repasar** (fichas, cuadro de modelos, videos), **Practicar** (Fonoteca, 3D, finales) y **Territorio**—, en grilla y no en riel, **ordenados según la carrera** (la Tecnicatura arranca por Territorio, TS lo tiene segundo, Fono último). **Territorio** es un esquema propio del mapa de riesgo: 170 arroyos y canales simplificados y 188 barrios RENABAP (`estudiemos/territorio.js`, 7,5 KB, sacado de `mapa/datos/`), con los reportes **aprobados** que se traen de `reportes_riesgo`; el agua se dibuja al entrar en pantalla, los puntos aparecen y los seis más nuevos laten. Con cero reportes la fila de conteos se esconde y el pie invita a cargar el primero. **El buscador encuentra fichas y herramientas**, no solo apuntes (lee `fichas/index.html`, así una ficha nueva aparece sola). El material compartido **baja al final**. **La huella vive solo en el teléfono** (`estudiemos/huella.js`, localStorage `bolivar-huella`): la cargan las fichas por `ficha.js`, el cuadro, Fonoteca, videos, 3D y mapa. Una voz nueva, **Roboto Mono, solo para datos** (cuántas, cuándo, cuánto leíste). **Plan B: `estudiemos/anterior.html` es la pantalla vieja entera**; para volver, copiarla encima de `estudiemos/index.html`. **Falta probar en teléfono real.** `v62` | `a269767` |
| 19/9 | **Los videos «En un minuto» suben arriba del mapa** (pedido de Máximo). Dejan de ser una tarjeta de Repasar y pasan a una **fila de portadas verticales** entre «Seguí donde dejaste» y los modos, así que quedan antes que Territorio en las tres carreras. Los de tu carrera primero (la materia se busca en los planes), sin etiqueta: con 5 de 7 de Fono el cartel era ruido. Cada portada abre el reproductor en ese video (`videos/#v=`), y **el buscador encuentra cada video** por título y materia. Es el único deslizable de la pantalla, a propósito. `v63` | `5ba43b8` |
| 19/9 | **Arreglos de la revisión nocturna** (hechos en la rama `arreglos-noche-19-9` y **subidos a main el 19/9 a la mañana**). **El buscador de Estudiemos perdía las cuatro fichas de `leer/`** (Anatomo 3 a 6): guardaba solo la ruta, sin `?f=`, así que la primera abría «No encontramos la ficha» y las otras tres se descartaban por repetidas. **La pantalla de videos no definía `window.RAIZ`**: `app.js` registraba `/estudiemos/videos/sw.js` (404), y quien entraba por primera vez desde el link de un video se quedaba sin service worker. **`behavior:'instant'` con respaldo** en el reproductor y en «Seguí donde dejaste»: Safari anterior a 16.4 no lo conoce y tira error. **El registro ya no anota las transiciones que cancela el navegador** (`@view-transition`): del 17 al 19/9 eran 57 de los 63 errores y gastaban el cupo de tres por visita. Informe completo en `docs/INFORME-NOCHE.md` (fuera de git: tiene detalles de la base; **quedó solo en la otra computadora**). `v64` | `b4d3d18` · `faf2d0a` |
| 19/9 | **Revisión en producción antes del teléfono, y «Lo próximo» de Fechas.** Se recorrieron las pantallas en `labolivarconvos.ar` a 375 px (inicio, Fechas, Dónde curso, Estudiemos, videos, cuadro de modelos, Mi año, Mi perfil, Cátedras, Info útil, mapa, panel, Fonoteca, Consejo, Trayecto): sirve `v64`, ningún error en consola, ningún pedido fallido, nada se corre de costado; el buscador encuentra las fichas de `leer/` con su `?f=` y el video abre en el suyo. **Lo único roto: el banner «Lo próximo» de Fechas** (el del rediseño, `v51`) **repetía el error que el inicio tenía hasta el 5/9** (`de92a32`): ordenaba por `fecha_desde` todo lo que no terminó, así que ganaba «Desarrollo de seminarios» (18/8 al 21/11) y decía «Hoy» tres meses, tapando lo que venía; el 21 iba a esconder «Día del estudiante». Ahora es la misma regla que el inicio: primero lo que no empezó y, si no queda nada, lo que está en curso y termina antes, con «Hasta el …». Probado en local con los 46 datos reales contra cinco fechas. **La insignia HOY de cada tarjeta se deja**: va al lado del rango de fechas y se entiende. Sin `v` nueva: es una pantalla | `5bb9c3d` |
| 19/9 | **Mazo de repaso de Antropología de la Otredad.** 31 tarjetas de las cinco unidades de Teorías de la Cultura (215 B), materia común a **TS y Fono**: está en las dos listas de Fichas, es herramienta de Repasar en Estudiemos con «Sabés n de 31», y la huella lo anota como Mazo. Vino como **export standalone** de Claude Design, no como `.dc.html`: la plantilla se sacó de adentro del paquete y los clics pasaron de `sc-camel-on-click` a `onClick`, así corre con `ficha.js` **sin tocar el motor**. Por eso no hay `v` nueva: con el motor cambiado, quien ya tenía `ficha.js` guardado vería el mazo roto en la primera carga. Suma tema oscuro. Probado en local a 375 px, claro y oscuro. | `ca5f02e` |
| 19/9 | **El rótulo «Herramienta» del buscador de Estudiemos pisaba la descripción (v65).** Visto buscando «fonoteca» y «otredad» a 375 px. La columna del `.tipo` en `.est-hallazgo` medía `9ch`, y «HERRAMIENTA» son 11 letras con espaciado: se salía y se montaba sobre el nombre. Ahora mide `calc(11ch + 11 * .06em)`, lo justo para el rótulo más largo, y no se parte; los nombres siguen alineados de fila a fila. Los demás rótulos (Ficha, Video, Tríptico, Fonoteca, PDF…) entran. La lista de «Seguí donde dejaste» tiene su propio `.tipo` y **queda en `9ch`**: su rótulo más largo es «Fonoteca». **Sube `v`** porque `estudiemos.css` se sirve de lo guardado: sin número nuevo, la primera visita después de subir seguía mostrando el rótulo encimado. Probado en local a 375 px escribiendo en `#filtro`. **Probado en producción el 19/9** (`labolivarconvos.ar`, 375 px, «fonoteca», «otredad», «minuto»): en la segunda carga la columna mide 76 px, «Herramienta» entra justo y quedan 12 px hasta el nombre. La **primera carga salió todavía encimada** (57 px, el ancho viejo): el navegador ya tenía la v64 guardada y esa sirvió la hoja vieja mientras se instalaba la v65. Es lo esperado y confirma lo del día del lanzamiento: lo nuevo llega en la segunda carga. | `172a148` |
| 19/9 | **Línea de tiempo de Historia Social.** Once procesos de 1880 a 2001 de Historia Social de América Latina y Argentina (214, primer año de **TS**), en `estudiemos/fichas/historia-social/`: cada hito se abre con la síntesis, la bibliografía y una pregunta; filtro por categoría y «Abrir todo». Está en Fichas (Trabajo Social), es herramienta de Repasar en Estudiemos, sale en el buscador y la huella la anota como **Línea** (no «Línea de tiempo»: la columna de «Seguí» mide 9 letras). Vino como **export standalone**, igual que el mazo, y corre con `ficha.js` **sin tocar el motor**. Tres arreglos al diseño: **tocar un hito no hacía nada** (la plantilla llamaba a `n.onClick` y el código nunca lo definía); los `ref` pasaron a `id`, porque el motor no los entiende y además redibuja todo; y como cada toque redibuja, los hitos que ya entraron llevan `.visto` para no volver a animarse. Los hitos aparecían solo con `IntersectionObserver`: tienen **respaldo por posición al bajar**, porque en el panel de vista previa (y quizás algún webview) quedaban invisibles. Tema oscuro con `--tinta` como el mazo. Sin `v` nueva: la tarjeta de la portada llega en la segunda visita. Probado en local a 375 px, claro y oscuro. **Probado en producción el 19/9** (`labolivarconvos.ar`, 375 px): la línea abre, filtra y aparece sin errores de consola ni desborde. En la **primera carga** después de subir, la tarjeta no estaba en Repasar y la huella anotó la visita como «Ficha»: el service worker sirvió el `portada.js` y el `huella.js` guardados. En la **segunda** ya estaba todo: la tarjeta «De tu carrera», el buscador, y la visita anotada como Línea (el renglón viejo se pisa, no queda nada mal anotado). | `6b7436e` |
| 19/9 | **Repaso de Introducción a la Psicología.** Las cuatro partes del programa (bloque introductorio, unidad 1, unidades 2 y 3, unidad 4), materia común a **TS y Fono**, en `estudiemos/fichas/psicologia-introduccion/`: por unidad, conceptos, un cuadro comparativo, 22 fichas rápidas para dar vuelta y 10 preguntas de autoevaluación con su porqué, y qué sirve en la práctica de cada carrera. Está en las dos listas de Fichas (rótulo **Repaso**), es herramienta de Repasar en Estudiemos con «Respondiste n de 10» y sale en el buscador; la huella la anota como Ficha. Vino como **export standalone**, igual que el mazo y la línea, y corre con `ficha.js` **sin tocar el motor**. Arreglos al diseño: `sc-camel-on-click` pasa a `onClick`; el `key` de la unidad no existe en el motor y, como cada toque redibuja todo, dar vuelta una tarjeta hacía entrar de nuevo la unidad entera y responder reanimaba todas las devoluciones: ahora cada animación va solo en el dibujo que le toca. Las respuestas **se guardan en el navegador** (`bolivar-fichas-psicologia`; en el diseño se perdían al salir). Cambiar de unidad desde abajo vuelve al principio de la unidad nueva. Tema oscuro con `--tinta`. Sin `v` nueva. Probado en local a 375 px, claro y oscuro. | — |
| 19/9 | **La grilla «EN INSTAGRAM» del inicio se puede llenar: pestaña 📸 del panel.** Estaba construida a medias desde el 4/9 y **nunca se mostró**: la tabla `posteos_ig` existía vacía, la función `traer-instagram` quedó escrita y **sin nadie que la llame** —`pg_cron` y `pg_net` no están instalados en el proyecto—, y como el inicio esconde la sección cuando no hay filas, no se veía ni el hueco. **Se decide cargar a mano y no conectar la API de Meta**: la que servía (Instagram Basic Display) está dada de baja desde diciembre de 2024, y la que la reemplaza pide cuenta de empresa, app revisada y un token que **vence cada 60 días**, o sea una sección que un martes desaparece sola y nadie se entera. Cargando a mano, además, la agrupación **elige** qué placa va, que para el 21 es mejor que «las últimas seis». Si algún día la función automática arranca, escribe en la misma tabla y esto no se tira (ojo: el `id` de la API es el número del posteo y el del panel es el código del link, así que el mismo posteo por los dos caminos entraría dos veces). **El `id` sale del link** —`/p/ESTO/`— así que cargar dos veces el mismo posteo lo pisa en lugar de repetirlo, y el reconocedor acepta las dos formas que da Instagram: la de «Copiar enlace» y la de la barra del navegador, que mete el usuario en el medio (`/SimonBolivarfts/p/…`), más reels y tv. **Lo que costó encontrar: las políticas no alcanzaban.** La tabla se había creado para que la llenara solo la función automática con la llave de servicio, así que `authenticated` tenía **únicamente lectura** y PostgREST cortaba con «permission denied» antes de mirar ninguna política: faltaba el `grant insert, update, delete`. A `anon` no se le da escritura, así que quien no entró con cuenta queda afuera por los dos lados. El campo del texto **no es el epígrafe de Instagram con los hashtags**: es lo que escucha un lector de pantalla, porque una placa es texto adentro de una foto y sin eso el posteo no existe para esa persona. La placa se sube al mismo depósito y con la misma función que las fotos de «Quiénes somos». **Sin `v` nueva, y esta vez no se llega recién en la segunda carga**: el panel es una pantalla y las pantallas se sirven **primero de la red**, así que la pestaña está en la primera. `sql/tabla-posteos-ig.sql` **aplicado en Supabase** y probado con transacciones deshechas: el equipo carga, corrige y saca; un estudiante lee pero no carga (lo frena la política); sin cuenta ni siquiera llega (lo frena el permiso). Producción quedó en 0 filas. Las dos vistas nuevas, probadas con un banco de pruebas de 29 comprobaciones (lista vacía y con datos, links que no sirven, cambiarle el link a un posteo ya cargado, reemplazar la placa, sacarlo, y que no se cuele HTML en el texto). **Falta cargar el primer posteo de verdad**: eso lo hace la agrupación desde el panel | `—` |
| 19/9 | **Las placas de Instagram entran al río de novedades (v66).** Máximo: «la sección se pierde con el fondo, aparece muy chica y no tiene info». Las tres cosas eran ciertas y había una cuarta que no se veía: la grilla metía con `object-fit:cover` una placa **4:5 dentro de un cuadrado**, o sea que le comía el 20 % arriba y abajo, y en una placa —texto adentro de una imagen— eso corta renglones enteros. Se armaron cuatro variantes en un lienzo aparte y eligió la **miniatura al costado**: la placa deja de ser una grilla propia y pasa a ser **una `.tarjeta` más adentro de Novedades**, ordenada por fecha junto con lo escrito. No hay sección «EN INSTAGRAM»: como la agrupación publica allá casi todos los días y en la app cada tanto, la placa queda arriba **por reciente y no por tener lugar reservado**. Tope de **dos placas por río** (y cuatro tarjetas en total): sin tope, un fin de semana activo en Instagram empuja abajo la única novedad escrita, que suele ser la que importa. La consulta de `posteos_ig` viaja en el mismo `Promise.all` que las otras cuatro, así que **el río no espera ni una décima**, y queda **afuera del control de errores**: una novedad escrita que no llega es un error, una placa que no llega no. El enlace al perfil, que vivía en el título de la grilla, baja al final como «Seguinos en Instagram»: era el único del inicio. **Dos correcciones que salieron de probar corriendo.** La primera: el CSS lo escribí en `estilos.css` y **no ganaba ninguna regla**, porque de las tarjetas manda `estilos-rediseno.css`, que carga después; medido en el navegador, el `h3` seguía en 19 px y la sombra dura se volvía blanda. De paso quedó claro que el rediseño **ya había sacado el canto de color de 4 px** de todas las tarjetas a propósito («la línea editorial la dice la etiqueta pastel»), así que la placa tampoco lo lleva: Instagram no es una línea editorial, no es un tema, es una puerta. La segunda: el epígrafe **viene en un solo párrafo**, sin saltos de línea, así que cortar por `\n` devolvía los 434 caracteres y el recorte caía a mitad de palabra («…Ya está el repas»). Ahora corta por la primera oración, y **no por el primer punto**: eso dejaba «Dr. Pérez da la charla» en **«Dr.»**, y lo mismo con Lic., Prof., Av. o una hora escrita 18.30; se pide que la frase llegue a 30 caracteres. La placa va con `object-fit:contain` en un recuadro fijo de 130×162: entra entera, nunca recortada, y el hueco está reservado desde el primer cuadro para que la tarjeta no salte al llegar la foto. El `alt` de la imagen **queda vacío** a propósito: el texto ahora se lee en el titular, y repetirlo haría que un lector de pantalla lo diga dos veces. **Sube `v` a 66**: el inicio es una pantalla y llega fresco por la red, pero `estilos-rediseno.css` se sirve de lo guardado, y sin número nuevo la primera visita dibujaría las tarjetas nuevas con las reglas viejas. Probado corriendo a 375 px, **claro y oscuro**, con el posteo real: placa 130×162 sobre un original de 1080×1350, tarjeta de 343×200, sin errores de consola. El recortador de frases, con diez casos (abreviaturas, horas con punto, sin punto final, emojis, vacío). | `—` |
| 19/9 | **Los carruseles se pueden cargar enteros.** Máximo preguntó si era posible y eligió subir todas las placas, no escribir el número a mano. Una parte ya andaba sin tocar nada: un carrusel tiene la misma dirección que un posteo simple, así que cargando la portada el link abre la serie entera en Instagram (ojo: copiar el link **desde la primera placa**, porque si se copia mirando la tercera queda `?img_index=3` y a la gente le abre ahí). Lo que faltaba era guardarlas y avisar que hay más. **`imagenes text[]`** guarda la serie en orden; **`imagen` sigue siendo la portada y no se tocó**, que es lo que lee el inicio y lo que escribiría la función automática si algún día arranca. El posteo que ya estaba cargado pasó a ser un carrusel de una. El panel sube las placas **al elegirlas y no al guardar**, igual que las fotos de «Quiénes somos»: se ven al instante y el orden se arregla mirando, con un ↑ por placa y la primera marcada como portada. Sube **de a una y esperando** —diez en paralelo desde el wifi de la facultad es la forma más segura de que fallen la mitad— y si se corta a mitad de camino **las anteriores quedan cargadas** y lo dice. Tope de **10**: Instagram permite 20, pero diez ya es larguísimo y el tope evita que una elección equivocada suba media galería. `tipo` pasa a `CAROUSEL_ALBUM` cuando hay más de una, que es el vocabulario de la API. Sacar el posteo borra **todas** sus placas del depósito, incluidas las que se agregaron en esa pantalla sin llegar a guardarse. **Una decisión de diseño que se dio vuelta al verla.** El contador iba como insignia negra «1/5» arriba a la derecha de la placa, que es la convención de Instagram; se dibujó y **tapaba «Intro a la Filo»**, el titular de la placa. Eso contradice lo que se decidió el 19/9 al sacar el recorte cuadrado: si no se recorta una placa para no cortarle palabras, tampoco se le tapan con una insignia. El contador bajó al renglón de datos, **«19 SEP · 5 PLACAS ↗»**, que no tapa nada y además dice qué vas a encontrar del otro lado. **En el inicio se sigue viendo solo la portada**, y las otras se guardan igual: el día que se muestren adentro de la app no hay que volver a cargar nada. No se hace un visor propio —la miniatura mide 130 px, Instagram ya lo hace bien y, sobre todo, **cada placa es texto adentro de una imagen**: mostrar cinco obliga a escribir cinco descripciones por posteo o esas cuatro no existen para quien usa lector de pantalla, y eso nadie lo sostiene—. **Sin `v` nueva**: no cambió ni `estilos-rediseno.css` ni `sw.js`, todo quedó en dos pantallas, que se sirven primero de la red y llegan en la primera carga. Probado corriendo a 375 px, claro y oscuro, y con un banco de 22 comprobaciones (carrusel de tres, una sola, ninguna, el tope de 10, la red cortándose a mitad de subida, editar uno que ya existe, un posteo viejo sin lista, y que sacar borre todas sin repetir). | `—` |
| 19/9 | **Instagram vuelve a tener sección propia: una fila que se desliza y da la vuelta, más un visor (v67).** Pedido de Máximo: «un swipe infinito, con todas las publicaciones hacia los costados», y las dos cosas —la fila con todos los posteos y las placas de cada carrusel deslizables adentro de la app—. **Esto deshace la fusión de esta misma tarde**: con una fila propia, el posteo más nuevo aparecía dos veces, en la fila y en el río, así que las placas salen de Novedades y vuelven a `EN INSTAGRAM`, arriba del río porque es lo que más se mueve. Novedades queda solo con lo escrito, como estaba antes. **«Infinito» es dar la vuelta, no moverse solo**: lo que se mueve solo no se puede leer, y una placa es para leer. La vuelta se hace dibujando la fila **tres veces** y arrancando en la copia del medio; cuando el dedo se acerca al borde de una copia se salta un ancho entero de golpe, sin animación, y como las tres son idénticas no se ve nada. Así queda intacto el deslizamiento del sistema —dedo, rueda, teclado, barra— sin reimplementar ninguno. Con menos de tres posteos no se dan vueltas: serían dos tarjetas iguales mareando. El visor usa la misma `.hoja` que Info útil, el mapa y Mi año: las placas se deslizan de a una con `scroll-snap`, hay un contador «Placa 2 de 4» con `aria-live` —para quien no ve las placas es lo único que avisa que algo se movió, porque hay un epígrafe por posteo y no uno por placa— y **es el único lugar de la app donde el epígrafe se lee completo**. Cierra con la ✕, con Escape y tocando el fondo, y el foco vuelve a la tarjeta desde la que se abrió. **Dos errores encontrados probando, no leyendo.** El primero: la fila arrancaba pegada al principio en vez de en la copia del medio, porque un solo `requestAnimationFrame` no alcanza para que esté medida; se reintenta hasta que tenga ancho real. Al arreglarlo metí un segundo error —exigía que la posición quedara exacta, y el `scroll-snap` la corre unos píxeles, así que la vuelta **nunca se enganchaba**—; se sacó la exigencia. El segundo, más grave: **la página entera se corría de costado, 921 px**. El culpable era el nombre accesible de cada tarjeta, que va en `.solo-lectores` con `position:absolute`: sin un ancestro posicionado se ubica respecto de la PÁGINA, se escapa del riel y la estira. Con eso la hoja del visor se dibujaba torcida, medio corrida fuera de la pantalla. `.ig-tarjeta` pasa a `position:relative`. Es el mismo desborde que tuvo Cátedras el 18/9, por otra causa: **conviene mirar los otros rieles de la app que usen `.solo-lectores` adentro.** **Lo que NO se pudo probar:** que el salto de la vuelta se dispare con un dedo de verdad. El panel de vista previa **no entrega ni un evento `scroll`** —se midió: la posición cambia y llegan cero eventos, ni con asignación por código ni con rueda—, así que la vuelta quedó probada solo en su aritmética, con la función real y un riel de mentira en Node (ocho casos: el medio, los dos bordes, los dos límites exactos, y un riel sin medir). En un navegador de verdad el evento siempre llega; igual **es lo primero a mirar en el teléfono**, y si falla se apaga en una línea (`daLaVuelta = false`) y queda una fila común. Lo demás sí probado corriendo a 375 px con los tres posteos reales que cargó Máximo, claro y oscuro: la fila arranca en el medio, la página no se corre (0 px), el visor abre centrado con las cuatro placas cargadas, el contador, el epígrafe entero, y cierra por los tres caminos devolviendo el foco. Contraste del pie de la tarjeta en oscuro: 8,52. **Sube `v` a 67** porque las reglas de la fila viven en `estilos-rediseno.css`, que se sirve de lo guardado: sin número nuevo, la primera visita dibujaría las portadas apiladas una abajo de la otra. | `—` |
| 19/9 | **Los avisos al celular: la alarma de mesas deja de depender de que alguien abra la app (v68).** El agujero era viejo y grande: la ventana para anotarse dura cuatro días y la alarma de la portada **solo la ve quien entra**. Ahora se prende un interruptor en **Mi perfil** y el aviso llega con la app cerrada. Tres canales que se prenden por separado —**mesas**, **novedades**, **mis fechas de final**— porque no todo el mundo quiere lo mismo, y apagar los tres de una es lo que hace que se pierda el único que importaba. **Cuatro piezas y ninguna sirve sola:** el interruptor (`pintarAvisos` en `app.js`), el timbre guardado (`sql/tabla-avisos.sql`), quien manda (`supabase/functions/avisos/index.ts`, una vez por hora) y quien dibuja (oyente `push` en `sw.js`). **Las decisiones que no son obvias.** (1) El permiso **no se pide al entrar**: un cartel del sistema que aparece sin que nadie lo pidiera se cierra por reflejo, y en Chrome ese «no» es para siempre. Se pide recién al tocar el interruptor. (2) `requestPermission()` va **antes de cualquier `await`**: Safari solo lo deja pedir mientras dura el toque, y esperar al service worker primero hacía que el cartel nunca apareciera. (3) Se anota que el aviso salió **antes** de mandarlo, no después: el reloj corre cada hora y «mañana cierra la inscripción» saldría veinticuatro veces. (4) **Nadie puede leer `avisos_suscripciones`**, ni con sesión: un endpoint ajeno es un timbre abierto. Se entra por dos funciones `security definer` que escriben y no dejan leer. (5) Nada entre las 21 y las 9: un teléfono que suena a las cuatro de la mañana se apaga para siempre al otro día. (6) Las novedades **vencen a las 48 horas** de marcarlas (`avisar_at`, lo pone un disparador): sin eso, quien prende los avisos en marzo recibe de golpe lo que alguien marcó en octubre. (7) En iPhone hace falta la app instalada —límite de Safari—, así que ahí la tarjeta, en vez de decir que no se puede, **ofrece instalarla** reusando `invitarAInstalar()`. La tarjeta y el switch son los mismos de «Época de parciales»: dos interruptores que hacen lo mismo tienen que verse igual, así que **no hay CSS nuevo**. **Sube `v` a 68, y esta vez no es por estilo**: el service worker viejo no tiene el oyente `push`, o sea que un teléfono que se quede en la v67 puede suscribirse igual y no mostrar nunca lo que le llega. Probado corriendo a 375 px y en escritorio: la tarjeta en sus tres estados (apagada, prendida y **bloqueada** —el navegador de la vista previa tiene las notificaciones denegadas de fábrica, que resultó ser una buena forma de probar ese camino—), el guardado local, y la regla de que no se pueden apagar los tres canales. **Lo que NO se pudo probar acá y hay que mirar en el teléfono:** el envío de punta a punta, porque el navegador embebido no da el permiso. **No anda hasta que se hagan los tres pasos en Supabase** que están en «Lo que depende de Máximo». | `—` |
| 24/9 | **`marca/VOZ.md`: la guía de voz para escribir placas, epígrafes y textos de la app.** Junta lo que estaba repartido en `LEEME.md`, `BITACORA.md`, `PROMPT-DISENO.md` y los comentarios de las pantallas: quién habla (nosotres, de vos, con la e), los mensajes de fondo, cómo se llaman las secciones, lo que no se promete, «Qué dice la placa» del panel y las etiquetas `?de=`. **Lo que no estaba escrito no se inventó**: hashtags, firma, temas a evitar y placas de ejemplo quedan como lista para que complete la agrupación. Sin `v` nueva: no toca la app. `marca/` está fuera del grafo | `—` |
| 24/9 | **`PROMPT-DISENO.md` al día con el rediseño.** El molde que se le pega a una IA antes de pedir una pantalla seguía describiendo la app de antes del 17/9: sombra dura `2px 2px 0`, cuatro fuentes con Montserrat y Roboto Mono, radios de 10 y 6, y `--tinta-borde` como si fuera negro (el mismo malentendido que dejó invisible «Mandanos tu resumen» en `v58`). Ahora dice lo que sirve `estilos-rediseno.css`: fondo blanco cálido, `--superficie-2`, dos sombras (`--sombra-1` reposo, `--sombra-2` lo que se levanta), radios 14/10/20, dos voces (Archivo Black y Roboto; Roboto Mono solo en la portada de Estudiemos), etiquetas pastel `--et-*`, el amarillo también en el chip activo y el día elegido, y que el CSS nuevo va en `estilos-rediseno.css` porque en `estilos.css` puede no ganar. Solo documentación: sin `v` nueva | — |
| 24/9 | **Las 17 fichas de texto son una pantalla más de la app (v73).** Salió de la propuesta de diseño de Estudiemos (variante A): las fichas de Anatomo y DFOF tenían un sistema propio de Claude Design —Archivo, letra de terminal, «M1·ANQ·11», `~/fichas/... $ open`, sombras duras— y **no tenían modo oscuro ni la barra de la app**. Ahora cargan `estilos.css` y `estilos-rediseno.css`, tienen cabecera, barra de abajo y oscuro, y la plantilla (una sola, igual en las diecisiete) usa `.titulo-pantalla`, `.tarjeta`, `.chip`, `.etiqueta` y `.titulo-seccion`. Arriba: la materia, el título, la **entrada** (que el diseño viejo no mostraba), la fuente y una barra de progreso de las preguntas; debajo, un **índice pegado** (Qué es · Cómo funciona · Preguntas · Falta). Las piezas van **siempre abiertas** y no en acordeón: el motor redibuja todo en cada toque y un acordeón se cerraría solo al responder. Las respuestas se marcan con celeste hondo (bien) y rojo (mal). **Se deja afuera el ESQUEMA MENTAL**, igual que en `leer/`: son instrucciones de dibujo para Claude Design («al presionar el botón 1 se muestra en rojo…») y no hay dibujo. `ficha-texto.js`: pinta cabecera y pie, los estilos sueltos pasan a clases, y la materia de Anatomo pierde la cita del cuadernillo pegada. **Ni el parser, ni `ficha.js`, ni los `.txt` se tocaron.** Cada `index.html` bajó de ~16 KB a ~6 KB. Sube `v`: la hoja y la lógica se sirven de lo guardado. Probado en local a 375 px, claro y oscuro: las 17 cargan con sus 8 preguntas y sus 2 máquinas, sin errores de consola ni desborde. **Falta probar en teléfono real.** | — |
| 24/9 | **Las fichas de texto dicen qué te falta (variante C sobre la A, misma v73).** Debajo del título, un bloque negro con tres cifras —**partes vistas**, **preguntas bien**, **sin responder**— y **un solo botón amarillo** con lo que más sirve hacer ahora: «Probate con las 8 preguntas» la primera vez, «Seguí con las 5 que faltan» después (te lleva a la primera sin responder y le pone el foco), «Mirá por qué erraste 2» cuando están todas y alguna mal, y «Volver a hacer las preguntas» si están todas bien. Abajo, «Seguir leyendo: …» con la primera parte que no viste. Al final de las preguntas, «Borrar mis respuestas». **Se guarda en el teléfono, por ficha** (`bolivar-ficha-<nombre>`, lo mismo que hace el repaso de Psicología) y no en la huella: la huella anota la visita, esto es lo de adentro. Se guarda también cuántas preguntas tenía la ficha: si el texto cambia de cantidad, las respuestas viejas se descartan. **Una parte cuenta como vista cuando estuvo en pantalla**, no cuando se pasó por encima: en la primera prueba, «Probate» saltaba hasta las preguntas y daba por vistas Qué es y Cómo funciona; ahora mientras dura el salto no se mira nada y además la parte tiene que estar a la vista. Probado en local a 375 px, claro y oscuro: primera visita, tres respuestas, recarga (quedan), las ocho, borrar; sin errores de consola. | — |
| 30/9 | **Propuesta 3, tanda 1: categorías y avisos que salen solos (v77).** `publicaciones` suma `categoria` (paro, grupo, actividad, fecha, comunicado), `materia`, `suspendido`, `publicado_at` y `cambiado_at`; las marcas las pone un disparador y un `check` impide que la categoría contradiga al tipo. **Los paros se publican directo** desde `cargar/` (decisión del 30/9), que suma «Una actividad» y la lista «Lo que cargaste» para editar, suspender o publicar lo propio; la base deja tocar solo lo de `creado_por`. La función `avisos` (v10) manda por canal (paros, grupos, actividades) **al publicarse, a la mañana del día y si cambia o se suspende**, este último solo a quien ya había recibido algo de esa publicación; nada suena dos veces (`tambien`). Los grupos van a quien tiene esa materia marcada o en su cursada; sin ninguna, a todos. Fechas: puntos por categoría, el paro pinta el día entero, filtros por categoría, lo suspendido tachado y «Cambió» por tres días. Perfil: un interruptor por canal y elección de materias. SQL **aplicado en producción** y probado con una transacción deshecha; la lógica de avisos, probada en Node con cinco casos. Detalle en `docs/PROPUESTAS.md` (propuesta 3). | `—` |
| 30/9 | **Propuesta 3, tanda 2: la campana como bandeja y la tarjeta «Hoy» (v78).** La campana deja de ser la lista de las últimas diez y pasa a tener **Hoy, Esta semana, Cambios y Nuevo**; cada publicación va una vez y lo que ya pasó no va. **Lo leído va por aviso y no por publicación** (`pub:ID:nueva`, `pub:ID:cambio:<ms>`, `pub:ID:hoy:<fecha>`): el globo tiene algo que decir el día del paro aunque el paro se haya leído al publicarse, y vuelve a sonar si un grupo cambia de aula. Con cuenta, lo leído se junta en **`campana_leidas`** (`sql/tabla-campana.sql`, **aplicado** y probado con dos cuentas en una transacción deshecha), solo en las pantallas con la librería grande. Tabla propia y no columna de `preferencias`: una fila creada por la campana le apagaba a Fechas el modo parciales. En el inicio, **la tarjeta «Hoy»** reemplaza al renglón de lo próximo cuando hoy pasa algo o la persona tiene clases: roja si hay paro, «Tu materia» en los grupos suyos, y lo próximo abajo. Las clases salen de una **copia liviana de la cursada** que dejan Fechas y Perfil en el teléfono, porque el inicio no tiene sesión; se borra al cerrar sesión. `lib/datos.js` suma `or`. «Lo que marcaste Voy» pasa a la tanda 3. **De paso:** la ilustración del patio del fondo del inicio no se veía desde el 27/9 (ruta relativa rota al repartir los estilos). Probado: 15 casos en Node de lo leído y la sincronización (con la hora de Argentina), y el inicio real a 390 px en claro y oscuro con las consultas a Supabase respondidas con datos de ejemplo: con paro, grupo y clases, y sin nada hoy (vuelve el renglón). | `—` |
| 30/9 | **El calendario del mes se rehizo, y el del inicio pasó a ser el mismo (v79).** Máximo mandó una captura de Fechas: cada período largo («Desarrollo de seminarios», del 18/8 al 21/11) rayaba todas las semanas y con varios a la vez no se entendía nada. Se buscaron referencias de calendarios de teléfono y se tomó lo que coincide: la grilla es para ubicarse y el detalle va en la lista; **puntos** para lo de un día, una **banda suave** (el rango de Material) para lo que dura de 2 a 10 días, y lo más largo va abajo en **«Todo el mes»** con hasta cuándo dura. El paro sigue pintando el día. **Decisión: los dos calendarios marcan lo mismo**, así que el del inicio dejó su código propio (solo mesas y asuetos) y usa `montarCalendario`; Fechas suma las opciones. Las flechas del teclado pasaron al calendario compartido. **Datos corregidos en producción:** tres «Grupo de estudio» cargados con la línea gremial habían quedado como paros (el disparador ahora mira el título primero), y «Paro Docente 72 horas», cargado como novedad, pasó a paro con el visto bueno de Máximo (sale el aviso del día). Probado con un calco de los datos reales de septiembre, a 390 px, claro y oscuro. | `—` |
| 30/9 | **Tanda 3 de la propuesta 3: «Voy» y «Me anoto» (v80).** Las sesiones en la nube se quedaron sin tokens y la terminó una sesión local: primero se unió el PR #5 (tandas 1 y 2, v79 en producción), después se aplicó `sql/tabla-anotados.sql` con 22 pruebas antes y se armó `lib/voy.js`, la caja de «Voy» en el detalle de Fechas, las pestañas Días y Mío, el paro cruzado con la cursada, «Dijiste que vas» en el inicio y los contadores en `cargar/`. La función `avisos` v11 (avisarle a quien marcó «Voy» aunque tenga la categoría apagada) quedó escrita ese día y se subió el 30/9 a las 10:31, con el visto bueno de Máximo. Detalle en `docs/PROPUESTAS.md`, propuesta 3 | — |
| 30/9 → 3/10 | **Salud mental, El Arsenal y la bandeja del Buzón (v82).** Se hicieron el 30/9 a la mañana y quedaron sin subir hasta el 3/10. **Salud mental** (`salud-mental/`, hoja `css/pantallas/salud-mental.css`, que carga también `tramites.css` para los acordeones): el 0800 y el 135 escritos en el HTML para que se vean sin JavaScript, el servicio gratuito de la UNLP, 8 líneas, 12 lugares con filtros y la hoja de cada uno, y los derechos de la Ley 26.657. Datos escritos en la pantalla, como Espacios, y no en Supabase. En el inicio **ocupa el lugar de «Certificados»** (la categoría 4 sigue en Info útil; lo eligió Máximo) y desde el 3/10 está en el índice del pie y en el buscador del inicio. **El Arsenal** (`estudiemos/arsenal/`): libros, artículos y pelis con el porqué, marcas «Para el finde» y «Me sirvió» guardadas en el teléfono, la lista en `datos.json` que se edita a mano (instructivo en `COMO-SUMAR.md`), y su tarjeta en Estudiemos. `sw.js` pide esa carpeta primero a la red (v82, ver `docs/HISTORIAL-SW.md`). **La bandeja del Buzón**: ver «La sesión 3» más arriba. **Antes de publicar se le pasó una revisión con verificación de cada hallazgo (3/10)** y se corrigió: siete datos de Salud mental contra las fuentes oficiales (la UNLP es 47 N° 380 y los turnos, martes de 14 a 17 y jueves de 9 a 12; el 135 atiende de 8 a 24 y desde La Plata va el 0800 345 1435; los teléfonos del San Martín eran los de la Dirección; Larrain 4435; Diagonal 114; Elina de la Serna 8 N° 483 con los teléfonos de la Región Sanitaria XI; Colegio de Psicólogos, Distrito XI), la clase `.urgente` de Salud mental que pisaba la alerta de la mesa y los paros de la campana (ahora `salud-urgente`), el Arsenal colgado con señal floja la primera vez, y en la bandeja: Descartar ya no despublica sin avisar, no se pierde una respuesta a medio escribir, y el panel no dice «no hay pedidos» cuando la consulta falla. **Queda para Máximo:** confirmar llamando el 0800-333-4111 que el recursero daba para el Elina de la Serna (se sacó por no aparecer en ninguna fuente) y el horario del 0800-222-5462 de Provincia, que anunció el 8/9 que pasaría a 24 horas. | — |
| 4/10 | **Propuesta 4: la época de parciales en Estudiemos (v83, sin publicar).** Va con el reel de `marca/REEL-PARCIALES.md`: se vienen los parciales y la semana del 27/9 al 3/10 Estudiemos fue el 12 % de las visitas. **La tira** (`estudiemos/parciales.js`) va arriba de todo hasta el 21/11: el interruptor «Época de parciales» de Fechas, con el mismo dibujo, y atajos: a los grupos de estudio (solo si hay de hoy en adelante; llevan a `agenda/?cat=grupo`, que Fechas ahora entiende), y a las fichas de tu carrera (TS o Fono; la Tecnicatura no tiene). **Salud mental no va, a propósito** (Máximo, 4/10): sufrir por los parciales es normal y no todo padecimiento pide atención; ponerla al lado de los parciales lo trataba como si sí. **Tres hitos nuevos:** «prendió época de parciales» (en la tira y en Fechas), «terminó un pomodoro» (también el que terminó con la pantalla cerrada) y «abrió una ficha» (en `app.js`, al tocar el link: las fichas dibujadas no cargan `app.js`). **Lo que costó ver:** con cuenta, Fechas copiaba la preferencia de la cuenta al teléfono y pisaba lo prendido desde Estudiemos, que no tiene sesión. Ahora la clave `bolivar-enfoque` lleva la fecha y gana lo más nuevo. Probado en local con un espía en `anotar` (en localhost no se anota nada): los tres hitos, una vez por visita, y el índice de fichas no cuenta. Lo de la cuenta no se pudo probar sin entrar. |
| 7/10 | **Cargar sin volver a escribir: pegar el mensaje, subir la placa, repetir (sin subir el service worker).** El obstáculo: en la vorágine nadie carga los paros y las actividades, porque cargar es hacer dos veces lo que ya se avisó por WhatsApp e Instagram. Máximo pidió que sea **gratis sí o sí** (una API paga, aunque sea menos de un dólar por mes, no se puede sostener). **Pegar el mensaje:** `lib/leer-aviso.js` lee el texto con reglas, en el teléfono y sin ningún servicio: qué es, día, hora, lugar y el asunto del título. Gana la clase que aparece primero («Asamblea para definir el paro» es una asamblea); «paro de 48 hs» no es una hora y «a la mañana» no es mañana. Pruebas en `pruebas-avisos/pruebas-leer-aviso.mjs` (15 casos). **Subir la placa:** función `leer-placa` con Gemini en su nivel gratis; el proyecto de Google NO tiene facturación, así que sin cupo deja de leer y no cobra. Solo la usan `equipo` y `comunicacion`; prueba tres modelos «lite» en orden (y `GEMINI_MODELO` para cambiarlo sin código). Probada con placas reales: `gemini-3.5-flash-lite`, unos 10 segundos. La primera versión forzaba el motivo del paro a empezar con «Por…» y salió «Paro: Por nodocente»: la v2 pone quién para si la placa no dice por qué. **Nunca publica sola:** lo leído llena los pasos de `cargar/`, arriba de cada paso dice qué no encontró y si la fecha salió de «mañana», y se termina en la vista previa de siempre. **Repetir:** en `cargar/`, «Repetir otro día» y «Repetir algo que ya pasó» copian todo menos la fecha; en el panel, «Duplicar con otra fecha». |
| 7/10 | **«Compartir con La Bolívar» desde el celular (v85).** El paso 3 de lo de arriba: desde WhatsApp o la galería, Compartir → La Bolívar, y el mensaje o la placa llegan a `cargar/` ya leídos, sin copiar ni pegar. Es `share_target` en `manifest.json`: el POST a `/compartir` lo ataja `sw.js` (el sitio es estático, no hay quien lo reciba), lo guarda en la caja `bolivar-compartido` y manda a `cargar/?compartido=1`; `lib/compartido.js` lo lee y lo borra apenas lo usa (lo de más de media hora no cuenta). La caja no lleva versión y el `activate` no la borra: una actualización justo en ese momento perdería lo que alguien acaba de mandar. **Le aparece a todo el que tenga la app instalada, no solo al equipo** (Android no deja elegir): sin cuenta, la entrada dice que puede mandarlo por Decilo; con cuenta y sin permiso, en vez de «no podés» sale «¿Querés avisarnos?» y Decilo se abre con el texto puesto. Un link suelto de Instagram no se puede leer: se pide la captura de la placa. **Solo Android con la app instalada desde Chrome;** en iPhone no existe. A los teléfonos que ya la tienen instalada, la opción les aparece cuando Chrome actualiza la app (puede tardar un día; reinstalarla lo apura). Probado en local con el service worker de verdad: placa, mensaje, link suelto, sin cuenta y sin permiso. |
| 7/10 | **Los Gems de Gemini entran a `main`, y limpieza de ramas.** `PROMPT-CURADURIA.md` y los tres textos de los Gems (`docs/prompts/gemini/`) estaban solo en la rama `claude/gemini-curation-ideation-6e30b7` desde el 6/9. Se trajeron al día: el cargador ya no habla del lanzamiento del 21/9 ni del congelamiento del 13, sino de las elecciones; la estética es la del rediseño; `3-diseno.txt` lleva el molde actual de `PROMPT-DISENO.md` (antes describía la sombra dura y Montserrat); y se corrigieron `estilos.css`, el dominio viejo y «no manda notificaciones». **Si se usan los Gems, hay que volver a pegarles el texto nuevo.** Se borraron 7 ramas locales y 13 de GitHub: todas estaban enteras en `main`, salvo `lanzamiento-2` y dos ramas locales de respaldo, cuyo contenido ya había entrado a `main` en otros commits. Después se borró también la de los Gems: en GitHub queda solo `main`. | — |
| 7/10 | **Mi año se guarda en la cuenta (v86).** El problema: les estudiantes armaban la cuenta en el celular, entraban con ella en la tablet y Mi año estaba vacío, porque vivía solo en el teléfono y la cuenta nunca lo tuvo; el código de respaldo lo pasaba una vez, pero después cada aparato pisaba al otro. Ahora, con sesión, cada cambio se guarda también en **`mi_ano`** (`sql/tabla-mi-ano.sql`: una fila por cuenta, cada quien lee la suya y escribe solo por `guardar_mi_ano`, que no pisa si otro aparato guardó en el medio). Al abrir Mi año (y al volver a mirarlo, y al volver la señal) se trae lo de arriba. Si cambió solo un aparato, manda ese, así que desmarcar o «Empezar de nuevo» viaja; si cambiaron los dos, **se juntan materia por materia y queda el estado más avanzado** (lo eligió Máximo). La primera vez de una cuenta en un aparato también se juntan; si el aparato estaba con otra cuenta (tablet compartida), no se mezcla. Sin sesión todo sigue igual, y la caja del respaldo invita a entrar con la cuenta. Probado: 24 casos en Node con dos aparatos y una base falsa que se porta como la función, y el SQL entero contra producción en `begin … rollback` con dos cuentas reales (RLS, versión vieja, tamaño, sin cuenta), verificado después que no quedó nada. **`sql/tabla-mi-ano.sql` aplicado en producción el 7/10.** Cada estudiante tiene que abrir Mi año una vez en el celular con la sesión iniciada para que suba lo que ya tenía. | — |
| 7/10 | **El Arsenal pasa de 3 a 19 materiales (sin subir el service worker: la carpeta va por red primero).** Dos tandas en `estudiemos/arsenal/datos.json`. **Lecturas (9):** cuatro libros de cátedra de la FTS (*Procesos de intervención en Trabajo Social*, *Antropología e intervención social*, *Entre precariedades y derechos*, *El trabajo social en escenarios comunitarios de relegación social*), la revista *Escenarios*, dos de Fono (fonoaudiología social y comunitaria; la Comunidad Sorda en la UNLP en 2020) y dos del 2 de abril para la TGCR (*Bases científicas para una ciudad resiliente*, *Inundados La Plata*). **Pelis y cortos (7):** *Cruzar el muro* (CELS, Melchor Romero), *Desamparados bajo el agua* (0221), *Sordoyentes* (Señas en Acción), *La comunidad sorda* (CAS), el corto de la UNLP sobre las inundaciones, y *Liturgia villera* y *Transitando el abismo* (César González). **El criterio:** solo links legales y gratis, de EDULP, SEDICI, revistas UNLP o el canal de YouTube de quien lo hizo o de la institución (comprobado con la ficha de cada video); se dejaron afuera las copias de terceros (*Tire dié*) y CINE.AR Play, que pide cuenta para ver el catálogo. Los «por qué» salen de los resúmenes, las descripciones y la prensa, no de leer o ver cada obra entera. `pruebas-avisos/arsenal.py`: 19 materiales, 0 problemas; publicado y comprobado en labolivarconvos.ar. **Queda para Máximo:** ver *Transitando el abismo* antes de dejarlo (no tiene clasificación por edad y *Diagnóstico esperanza* sí lleva +16), y confirmar la trama de *Sordoyentes* (salió de una nota sobre la obra de teatro, no del corto) y si tiene subtítulos. Lo que no vaya se saca con `"oculto": true`. | — |
| 7/10 | **El Arsenal pasa a llamarse «Leé, mirá, escuchá» y tiene tarjeta en el inicio (v87).** Máximo no lo encontraba: solo se llegaba desde Estudiemos › Repasar. Eligió el nombre y una tarjeta propia (no un cuadro de la grilla). **En el inicio**, debajo de «A dónde ir»: la tarjeta entera lleva a la pantalla y anda sin JavaScript; abajo, tres tapas dibujadas con el color de cada tipo (amarillo libros, negro pelis, papel revistas y artículos), una para leer, una para ver y una para escuchar mientras haya de cada una, que cambian cada día y salen de la disciplina de la carrera elegida (si son menos de tres, de toda la lista). Cada tapa abre la pantalla en ese material (`#m-id`). `datos.json` se pide recién cuando la tarjeta está por verse. En el celular las tapas van en una fila que se desliza (en un tercio de pantalla no entraba «Diagnóstico»); desde 720 px, las tres enteras. **El nombre** cambia en la pantalla, en la tarjeta de Estudiemos, en el pie y en el buscador del inicio (que ahora contesta a «libros», «pelis», «revistas»); la carpeta sigue siendo `estudiemos/arsenal/` para no romper los links que ya circulan, y la llave `bolivar-arsenal` del teléfono tampoco cambia. Se sube el service worker por `app.js`. | — |
| 7/10 | **Fichas de texto: la correcta ya no es siempre la B (v88).** En las 21 fichas de `estudiemos/fichas/textos/` la correcta de la autoevaluación caía casi siempre en la B (anato-3, 4 y 6, ocho de ocho; la mayoría seis o siete): se aprobaba sin leer. Se reordenaron las opciones de 73 preguntas para que cada ficha quede **3/3/2 entre A, B y C**, sin tres iguales seguidas. **Ningún texto cambió:** se intercambió la correcta con la opción de la letra destino y se actualizó «- CORRECTA:»; ningún POR QUÉ nombraba una letra. Se controló con el parser real (mismas opciones, misma correcta, mismo POR QUÉ en cada pregunta). Como `ficha-texto.js` guarda la **letra** que tocó cada persona, ahora guarda también una huella del orden de las opciones: si no coincide, descarta las respuestas y conserva las partes vistas. `leer.js` (anato-3 a 6) no guarda nada. **Quien ya había respondido alguna de estas fichas la encuentra sin respuestas** (una sola vez). Para que no vuelva a pasar: `PROMPT-FICHAS.md` pide repartir las correctas, y `revisar-ficha.mjs` avisa también si una letra no es la correcta en ninguna (ese script y la skill viven en `.claude/`, que no va a git). Probado a 375 px en dfof-1-prematurez y anato-3; publicado y comprobado en labolivarconvos.ar. | — |
| 7/10 | **Los buscadores encuentran fichas (sin subir el service worker: el inicio va por red primero y `portada.js` no está en el armazón).** Los datos de `sucesos` mostraron que lo que se buscaba en el inicio sin encontrarlo era material de estudio («ficha», «resumen», «intro», «teoría», «trabajo social ii», «bases neuropsicol»), y el buscador solo mandaba a la portada de Estudiemos. **En el inicio** (`index.html`, `pedirFichas()`): ahora trae las fichas sueltas, leídas de las tarjetas de `estudiemos/fichas/` como hace `traerCatalogo()` en Estudiemos, así una ficha nueva aparece en los dos sin tocar nada. Se piden recién con la segunda letra, como las cátedras; «Para imprimir» queda afuera; van antes que la cátedra, y **primero las de la carrera elegida** (con TS, «ficha» trae Psicología y Modelos antes que las de Fono). **En Estudiemos** (`portada.js`): el buscador anota lo que se escribe con `anotarBusqueda`, como el inicio, Trámites y Cátedras, para saber qué fichas faltan con las palabras de quien las busca. Probado en la vista previa: «laringe», «historia social», «antropologia» y «anatomo» traen sus fichas; «trabajo social iii» no trae nada y queda anotado. **Lo que dijeron los datos, para lo que sigue:** 31 fichas de Fono y 5 de TS, cuando 34 de las 39 personas que armaron «Preparar un final» son de TS; desde el 4/10, de 49 visitas al índice de fichas solo 14 abrieron una; las materias más preparadas sin nada en Estudiemos son Trabajo Social III (5) y V (3). Faltan los PDF. De paso, `.gitignore` deja subir `.claude/skills/`: la skill `hacer-ficha` y su revisor entran al repo y los ven las sesiones en la nube. | — |
| 10/10 | **RLS: revisión con la skill `supabase` y arreglo de rendimiento (`sql/arreglo-rls-rendimiento.sql`, aplicado).** Seguridad: sin huecos (RLS en las 35 tablas, vistas con `security_invoker`, nadie se cambia el rol, el perfil nuevo solo toma `nombre` del registro). Lo que sí había: 45 políticas que calculaban `auth.uid()` o el `exists` de «¿es del equipo?» **fila por fila**; ahora `(select auth.uid())` y `(select public.es_equipo())`, una vez por consulta. Con 45 cuentas no se notaba; hoy son 522. **Ojo: `es_equipo()` no la puede ejecutar `anon`**, por eso solo va en políticas `to authenticated`. Además: 5 índices de llaves foráneas, se borra `posteos_ig_fecha` (repetido), `search_path` fijo en `tocar_congreso_mesa`, y el disparador `publicaciones_cuidar_creado_por`: fuera del equipo nadie cambia quién creó una publicación (una política no ve la fila vieja). Ensayado antes con `begin … rollback` contra producción con cuentas de estudiante, equipo (prestado dentro de la transacción), comunicación y sin cuenta; aplicado en una sola transacción y verificado con los dos revisores: `auth_rls_initplan` de 45 a 0. Quedan a propósito las 16 tablas con políticas superpuestas (ver la cabecera del archivo). **Hallazgo aparte: no hay ninguna cuenta con rol `equipo`** (1 `comunicacion`, 521 `estudiante`), así que hoy nadie entra a `/panel/` | `—` |
| 11/10 | **«Cómo llegar a la facu» (`llegar/`), para les ingresantes que no son de La Plata (v89).** La esquina grande (9 y 63), un esquema dibujado de Avenida 7 (estación y terminal → Plaza Italia → San Martín → Rocha → bajarse en 7 y 63/64 → dos cuadras por 63), qué hacer según desde dónde se llega (estación, terminal, centro, otro lado; se recuerda en el teléfono), cómo se lee la ciudad (números, «entre», avenidas, diagonales, plazas) y antes de subir (SUBE, boleto gratuito → `tramites/?categoria=11`, seña, timbre, ramal). Escrita en el HTML para que abra sin señal; el viaje en vivo se manda a Google Maps. **Los recorridos salen de las relaciones de colectivos de OpenStreetMap (Overpass, 11/10) cruzadas con Moovit**: Este 12, Este 14, 520 ramal 18, 202 ramal El Carmen y 307 ramal A16 bajan por Avenida 7; 275 y 202 G pasan por 66 y 10. **Sin precios ni horarios a propósito.** **Falta que alguien de la agrupación lo confirme tomándolos**: sobre todo dónde arranca cada ramal en la estación. Puertas: cuarta tarjeta del kit «Si recién empezás», el pie y el buscador del inicio (micro, colectivo, dónde queda…). Hoja propia `css/pantallas/llegar.css`. Probado a 375 px, claro y oscuro. **Después, el mismo día: los colores de cada línea** (sección «Los micros que te sirven», con un costado de micro dibujado por línea): Este y 520 amarillo y blanco (misma empresa, se confunden: mirá el número), 202 rojo con franjas amarilla y celeste y su ramal El Carmen de **cartel rojo**, 307 verde agua y rojo, 275 blanco, verde y amarillo. Fuentes en el comentario de la pantalla (Wikipedia, xcolectivo, Municipalidad, 0221). Se suma el **Este 16** y el 520 se nombra «ramal 1 (ex 18)», como quedó renumerado. **«Ver en el mapa» abre Google Maps** y no OpenStreetMap. Sin `v` nueva: la v89 todavía no se publicó. **Corrección de Máximo: el boleto universitario no es gratis** (te acreditan muchos boletos en la SUBE, pero se pagan); se corrigió en la pantalla y en la bajada de la categoría 11 del inicio, que decía «el boleto gratuito». La guía de Supabase ya lo decía bien («viajar más barato»). | — |
| 11/10 | **Salud mental con el recursero de la FTS (sin subir SW: la pantalla va red primero y no se tocó CSS).** Se sumó la «Red de atención en salud mental y consumos problemáticos» (2024) de la **Mesa de Salud Mental de la FTS**, convocada por la Dirección de Redes en Salud (Secretaría de Relaciones Institucionales); el crédito va visible al pie, en el HTML (lo pidió Máximo). Nuevo: Inclusión Educativa de la FTS, «¿Guardia o turno?», el 0800 666 0101 y la línea de violencias de los CAPS, 20 lugares más (hospitales, centros comunitarios, CPA, instituciones conveniadas), WhatsApp de turnos, el filtro «Consumos», los 40 CAPS por barrio y el mapa. Donde el recursero choca con lo corregido el 3/10 quedó lo corregido; los números mal escritos del recursero no se pusieron (detalle en el comentario de `salud-mental/index.html`). **Queda para Máximo:** confirmar que los CPA son de consumos (el recursero no lo dice; se marcaron así), los turnos repetidos de los CAPS 21 y 22, y los números que faltan. | — |
| 11/10 | **«Ingreso 2027» (`ingreso/`), la inscripción para empezar en 2027 (v90).** Sale de la **resolución 964-26 de la UNLP** (la pasó Máximo): inscripción del **9/11 al 11/12/2026** por formulario virtual desde la página de cada facultad, una sola carrera y una sola universidad (declaración jurada). La pantalla tiene: las fechas en grande con un estado que cambia solo (faltan N días / abierta, quedan N / cerró), «Agendá que abre» a Google Calendar (solo antes del 9/11, con `urlGoogleCalendar` de `lib/fecha-al-calendario.js`), la **lista de papeles que se tilda y queda en el teléfono** (`bolivar-ingreso-papeles`), los cuatro pasos del trámite, las **fechas que hay que cumplir** (30/6 y 12/7/2027 secundario, 27/8 vacunas, 26/11 residencia, 3/3/2028 título; la próxima se marca, las pasadas se apagan) y seis casos plegables (secundario sin terminar, título del exterior, lengua, extranjeros, me trabé, prórrogas). Escrita en el HTML para que abra sin señal. **Falta lo propio de la FTS, a propósito**: curso de ingreso, la dirección del formulario y el mail de consultas no se publicaron para 2027, y las guías viejas no sirven (en 2025 la FTS cerraba en febrero). Cuando salga, se suma. Puertas: **primera tarjeta del kit** «Si recién empezás», el pie y el buscador del inicio (inscripción, anotarme, papeles…). Hoja propia `css/pantallas/ingreso.css`. Probado a 375 px, claro y oscuro. | — |
| 24/10 | **El modo ingreso 2027 (v98): el grupo de WhatsApp, Primeros pasos y los recorridos guiados.** Lo pidió Máximo: juntar contactos de ingresantes para armar el grupo, orientar más sobre la app y tener instructivos. Decidido con él: «Soy ingresante» en el inicio **y** Ingreso más grande; se piden nombre, WhatsApp, carrera y localidad (opcional); lo ve el panel y **no tiene fecha de borrado**; instructivos como página **y** como recorrido en pantalla. **El grupo** (`ingreso/#grupo`, arriba de todo): formulario con consentimiento, va a `ingresantes` por `anotar_ingresante()` (security definer, sin cuenta), que limpia el número a `549…` (acepta 0221 15…, +54 sin 9, etc.), pisa la fila si el número o el teléfono ya estaban y frena a 30 por minuto. El teléfono guarda una marca (`bolivar-ingreso-grupo`) y con ella se corrige o **se borra sola** (`borrar_ingresante()`). `anon` no lee nada. **`sql/tabla-ingresantes.sql` NO está aplicado**: se ensayó con begin/rollback contra producción el 24/10 (números, duplicados, permisos, borrado) y no quedó nada; mientras no se corra, el formulario dice «todavía no está abierta la lista, escribinos por Instagram». **El panel**: solapa «Ingresantes» (La agrupación): cuántos por carrera, cuántos no son de La Plata y de dónde, filtro por carrera y «sin sumar», «Escribirle» abre wa.me con un saludo, «Copiar los números sin sumar» (uno por renglón, para pegar al crear el grupo), tilde «ya está en el grupo», borrar de a uno o toda la lista (escribiendo BORRAR). **El inicio**: a quien no eligió carrera se le pregunta «¿Empezás la facu en 2027?» (`bolivar-ingresante`); con sí, o si ya se anotó al grupo, arriba aparecen tres tarjetas (el grupo, la inscripción —después del 11/12 pasa a «las fechas que siguen»—, la app paso a paso) y el kit sube abajo; se apaga con «Ya curso» y solo hasta el 30/4/2027. **Primeros pasos** (`primeros-pasos/`, hoja propia): siete fichas plegables (instalarla en Android e iPhone, el inicio, Fechas, los avisos, Mi cursada, Estudiemos, el glosario), un link a una ficha llega abierta (`#avisos`), marca las ya recorridas, botón para mandarla por WhatsApp. En el pie y en el buscador. **Los recorridos** (`lib/recorrido.js`, en inicio, agenda, mi y estudiemos, fuera del armazón): `?recorrido=inicio|fechas|avisos|cursada|estudiemos` oscurece la pantalla e ilumina cada parte con una tarjeta (Siguiente, Atrás, Salir, flechas y Esc); un paso cuya parte no está a la vista se saltea, y al primero se lo espera 3 s. Los textos se cotejaron con cada pantalla (los canales de avisos reales, «Época de parciales», el archivo de Fechas). La tarjeta del kit (`.tarjeta-kit`) **bajó de `inicio.css` a `04-tarjetas.css`** porque ahora la usan tres pantallas; se midió que en el inicio quedó igual, y `orden-css.py` sigue en los 4 pares de siempre. Probado a 375 px en la vista previa: validaciones y errores del formulario, el «listo», las dos entradas del modo ingreso, los cinco recorridos, y la vista del panel con una base de mentira. **Queda para Máximo:** correr `sql/tabla-ingresantes.sql` en el SQL Editor y dar de alta a quien vaya a sumar gente (el panel pide rol `equipo`). | — |
| 11/11 | **El modo ingreso 2027 pasa a ser un interruptor de toda la app (v102).** El pedido: más básico y más accesible, que esconda lo que un ingresante no necesita y con un esquema más dinámico. **El estado** vive en `app.js` («EL MODO INGRESO 2027»): misma llave `bolivar-ingresante` ('2027'/'no'), `modoIngreso()`, `ponerModoIngreso()`, el evento `bolivar:ingreso` y el atributo `data-ingreso` del `<html>` (en el inicio lo pone el `<head>`, para que no se vea un instante lo escondido). Se apaga solo después del 30/4/2027. **El interruptor** va en el ☰, abajo de las secciones (`role="switch"`, anuncia el cambio en voz alta y el menú no se cierra: se lo ve cambiar). **La navegación se achica**: salen Mi año, Estudiemos, Espacios y el Feriazo; entran Ingreso, Cómo llegar, el glosario y la app paso a paso; la barra de abajo pasa a Inicio · Ingreso · Info útil · Fechas. El pie y el buscador siguen completos: **saca ruido, no puertas**. La alerta de inscripción a mesas no sale en modo ingreso. **El inicio**: las tres tarjetas fijas pasan a ser **«Tu ingreso 2027», un recorrido en cuatro etapas con fecha** (Anotarte hasta el 11/12, El verano, Febrero con el curso introductorio, Marzo y abril). La de hoy va abierta con los días que faltan y una barra de cuánto llevás; las otras, plegadas (`<details>`). Lo que la app sabe sola se marca solo (el grupo, los papeles tildados en Ingreso, los avisos, la app instalada, el paso a paso visto); lo de afuera (el formulario, Ventanilla, el plan por mail…) se tilda a mano en `bolivar-ingreso-pasos`. Los nueve accesos pasan a ser los de ingreso (Ingreso, Cómo llegar, Glosario, Becas, Boleto, Fechas, Info útil, Salud mental, la app paso a paso), y `inicio.css` esconde Decilo, el Feriazo, Leé mirá escuchá, el kit y Mis parciales. Ingreso suma `#papeles` y `#tramite` para que el recorrido lleve al lugar justo. **El menú se desliza entero** (antes se deslizaba la lista sola y en el celular se veían seis secciones). Probado con Playwright a 390 px, claro y oscuro, con la fecha en noviembre y en diciembre y la base de mentira: prender y apagar desde el ☰ y desde el inicio, el foco después de cada cambio, tildar a mano. **`orden-css.py` y `refs.py` no se corrieron**: no están en el repositorio. | — |
| 11/11 | **El sello del ingreso 2027 en Ingreso (v105).** Lo pidió Máximo, con los tres rótulos de la campaña («INGRESO 2027 · FTS · UNLP»): borde negro grueso, sombra roja corrida, apenas torcidos, bloques de amarillo, negro y celeste y una estrella roja de ocho puntas en la esquina. **La cabecera** de `ingreso/` cambia la ceja «Ingreso 2027» por el sello apaisado, escrito en HTML (se lee con el lector y abre sin señal), con un contorno blanco de calcomanía para despegarlo de la banda negra y una entrada que «lo pega» (sin movimiento si se pidió menos). **La ventana de inscripción** lleva el marco del sello sin torcerse, las fechas en el año apretado del sello y, mientras está abierta, la estrella en lugar del borde amarillo. **Los títulos de sección** de la pantalla pasan a ser la franja negra con letras amarillas estiradas. Letra nueva solo en Ingreso: Archivo con el eje de ancho (`--fuente-sello`, unos 35 KB), que estira «INGRESO» y aprieta «2027»; color nuevo `--rojo-chispa` para la estrella, más vivo que la sombra para no perderse encima de ella. Todo lo del sello vive en `css/pantallas/ingreso.css`: si la tarjeta «Tu ingreso 2027» del inicio lo quiere, sube a la base. Probado con Playwright a 390 y 1280 px, claro y oscuro. | — |
| 11/11 | **El sello también en «Tu ingreso 2027» del inicio (v106).** Lo pidió Máximo. El título del bloque pasa a ser el sello chico («TU INGRESO 2027 · FTS · UNLP»), y la etapa de hoy toma el marco de la ventana de Ingreso (borde grueso, sombra roja). **El sello subió a la base**: `.sello` y `.sello.chico` a `css/base/05-secciones.css`, sus `@keyframes` a `12-movimiento.css` y la forma de la estrella a `--estrella` en tokens; en `ingreso.css` quedan los títulos y la ventana. **La animación de pegarse pasó a `.se-pega`**, que pone solo Ingreso: el inicio repinta el bloque con cada tilde y el sello se volvía a pegar cada vez. El inicio pide Archivo con eje de ancho, pero el navegador la baja solo si dibuja el sello, o sea en modo ingreso. Probado con Playwright a 390 px, claro y oscuro, con la base de mentira; Ingreso dio igual píxel por píxel antes y después de mover las reglas. | — |
| 12/11 | **El sello también en Primeros pasos (v107).** Lo pidió Máximo. La ceja «Primeros pasos» pasa a ser el sello de Ingreso, el mismo (es parte del kit del ingreso y se manda al mismo grupo), con la animación de pegarse. El número de cada ficha pasa a ser el bloque del año en chico: amarillo, borde negro, cifra apretada y sombra roja; la ficha recorrida lleva el tilde sobre el celeste claro del sello. **Los títulos como la franja negra subieron a la base**: estaban en `ingreso.css` con `.pantalla-ingreso`, y ahora son `.ingreso-2027 .titulo-seccion` en `05-secciones.css`; la clase `ingreso-2027` va en el `<body>` de Ingreso y de Primeros pasos. Probado con Playwright a 390 px, claro y oscuro; Ingreso comparado contra `main` píxel por píxel (solo cambió el suavizado de una esquina). | — |
| 17/11 | **Anatomía en 3D: un visor propio para tocar las piezas (`anatomo/3d/`).** Máximo vio en redes «Astra»: no es una herramienta de anatomía sino un modelo de IA con el que alguien programó *Human Atlas*, un visor web sobre **BodyParts3D 4.0** (DBCLS, **CC BY 4.0**). Se hizo lo mismo a medida de la materia, con el stack de la app: **WebGL 1 a mano, sin Three.js** (eran 670 KB para una pantalla). Tres vistas, una por módulo: **laringe** (32 piezas: los cartílagos, los ocho intrínsecos, ligamentos y membranas, supra e infrahioideos), **deglución** (34: lengua, velo, constrictores, hioides, dientes) y **respiración** (23: nariz, árbol bronquial, diafragma, costillas, intercostales). Se gira con un dedo, se acerca con dos, **se toca una pieza y dice qué hace**; «Aislar» deja una sola; los grupos se esconden; **«Practicar»** pregunta «tocá el…» y cuenta los aciertos. **Sin WebGL o para lector de pantalla, la lista de piezas sirve igual.** Los nombres y las funciones están en `anatomo/3d/piezas.js` y **los escribí yo: los tiene que mirar alguien de la cátedra o de Fono**. La geometría (`datos/*.bin`, 1 a 1,7 MB cada una) la arma `armar-datos.mjs` desde el repositorio de Human Atlas; si se toca `piezas.js` hay que volver a correrlo. **BodyParts3D no trae pulmones, oído medio ni interno, ni nervios**: el oído sigue con Sketchfab. **En la base:** los módulos 2, 3 y 4 de la guía tienen `visor` (el enlace amarillo «Tocá cada pieza») y el 2 suma el modelo de Sketchfab *Pharynx and Floor of Mouth* (Dundee, CC BY-NC-SA 4.0, la licencia sacada del buscador: **conviene confirmarla en la página**). El panel ahora conserva `visor` al guardar. En Estudiemos, tarjeta nueva «Anatomía en 3D». Sin `v` nueva: nada de esto va al armazón | |
| 17/11 | **El oído medio en la guía, y avisos para una sola carrera (v108).** **Audición** suma *Structures of the Ear* de Anatomary en Sketchfab (tímpano y huesecillos; CC BY-NC según el buscador, **conviene confirmarlo en la página**): el módulo ya tenía el oído interno, así que la guía ahora lee `modelos` (los que siguen al primero) y el panel los conserva. **`publicaciones.carreras`** (`sql/tabla-publicaciones.sql`, sección 10, **aplicado**): vacío es para todas; con valores, la campana, el inicio y Fechas se lo esconden a quien eligió otra carrera (`esParaMiCarrera` en `app.js`) y se lo muestran a quien no eligió ninguna. **El aviso al celular todavía no sabe de carreras** (la suscripción no la guarda), así que la base prohíbe `carreras` con `avisar`. En el panel, el formulario de cada publicación tiene «¿Para qué carrera?» (casillas; ninguna o todas es para todas, y no deja combinarlo con el aviso al celular) y la lista marca «Solo Fonoaudiología». En `cargar/`, el paso 3 pregunta «¿Para quién es?» con chips («Todas las carreras» marcado; las tres juntas es lo mismo), lo conserva al corregir y al repetir, y la vista previa lo muestra con la etiqueta «Solo …». **Ojo con los eventos:** paros, grupos y actividades suenan solos por su canal, y la suscripción no sabe la carrera: con una carrera marcada se esconden en la app de las otras, pero el aviso al celular les llega a todas. Las dos pantallas lo dicen Lo estrenó el aviso del visor 3D para Fono (id 73) | |
| 11/11 → 17/11 | **Los grupos de estudio que se repiten todas las semanas (v109).** El pedido: cargar el grupo de los jueves una vez y que quede para las semanas que se elijan. **Cada encuentro sigue siendo su fila** en `publicaciones`, y las de una serie comparten `serie_id` (sección 11 de `sql/tabla-publicaciones.sql`, **aplicada en producción**): así el calendario, «Voy», los números para el WhatsApp, el aviso de la mañana y suspender uno solo andan como siempre, sin una regla de repetición que cada pantalla tenga que calcular. **`cargar/`**: en el paso del día, solo para los grupos (`repetible` en `CLASES`), «¿Se repite?» con «Solo ese día» o «Todos los jueves», por 4, 8 o 12 semanas o hasta un día (tope 20), y la lista de fechas a la vista; la vista previa dice que suena **un solo aviso** y el botón, «Publicar los 8 encuentros» (un solo `insert`: entran todos o ninguno). Lee «todos los jueves», «cada martes» o «todas las semanas» de un mensaje pegado o de una placa (`semanal` en `lib/leer-aviso.js`) y lo deja en 4 semanas. «Lo que cargaste» muestra la serie en una tarjeta (el día de la semana, la hora y el lugar del próximo, las fechas que quedan con las suspendidas tachadas, cuántos se anotaron al próximo y los números de toda la serie juntos) con «Editar todos los que vienen» (si cambia el día, se corren todos), «Sumar 4 semanas más», «Suspender todos» y, plegado, cada encuentro con su Editar y su Suspender. **Fechas**: en la lista por meses la serie es una tarjeta por mes, con «Todos los jueves · también 20/11 y 27/11»; el detalle de un encuentro trae los otros días como enlaces y «Pasar los 8 encuentros a tu calendario». «Me anoto» sigue siendo por encuentro. **La campana** nombra la serie una vez (el encuentro de esta semana, o la serie en «Nuevo» con la clave `serie:…:nueva`), y el buscador del inicio también. **La función `avisos` (v14, desplegada)**: una «nueva» por serie con el día, la hora, el lugar y cuándo empieza; el «Hoy» de cada encuentro como siempre; un solo aviso de cambio por serie y por corrida, con el texto según lo que cambió (uno, varios, todos o se suspendieron), solo a quien ya tenía la serie. Probada con casos armados en Node y con `?ensayo=si` contra la base; las pantallas, con Playwright a 390 px y una base de mentira (alta de 8 encuentros en un solo POST, corregir corriendo el día y sin correrlo, sumar semanas, suspender uno y todos, el mensaje pegado, Fechas, la campana y el buscador), sin errores de página. `orden-css.py` y `refs.py` no se corrieron: no están en el repositorio. Una actividad semanal (la asamblea de cada martes) sería sumar `repetible: true` en `CLASES.actividad`. | — |
| 18/11 | **Cartografías sociales (`cartografias/`), tanda 1 de 3 (v110).** La propuesta 5 de `docs/PROPUESTAS.md`. Máximo decidió: **grupos cerrados** (quien crea coordina y reparte un código de seis letras; solo los del grupo ven y dibujan, sin moderación porque no es público), **puntos, líneas y zonas**, **ocho referencias fijas + las propias** de cada grupo (las crea quien coordina, hasta 20) y **pantalla aparte** de `mapa/`. **La base** (`sql/tabla-cartografias.sql`, **corrido en producción el 18/11**; después se le pasó `(select auth.uid())` a cuatro políticas y un índice a `creada_por`, que avisó el asesor de rendimiento de Supabase, **también aplicado** el 18/11): `cartografias`, `cartografia_miembros`, `cartografia_referencias`, `cartografia_elementos` (geometría GeoJSON en `jsonb`; un `check` revisa la forma y que cada vértice caiga en los tres partidos, hasta 500) y `cartografia_intentos`. Se entra por `crear_cartografia` y `sumarme_a_cartografia` (20 códigos fallidos por hora); las políticas preguntan por `es_de_la_cartografia` y `coordina_la_cartografia` para no recursar. Borra lo propio quien lo dibujó y cualquier cosa quien coordina; quien coordina no se puede ir (borra el mapa). Si quien la creó borra su cuenta, el mapa queda (`set null`). Probado en un Postgres 16 local con un `auth` de mentira: tres personas, permisos, geometrías malas, frenos, cascada, y que corre dos veces. **La pantalla**: la lista (tus cartografías, sumarte, crear), el link `?sumarme=CÓDIGO` que se pasa por WhatsApp (sin sesión guarda el código para cuando vuelva), y la cartografía abierta: Leaflet como en `mapa/`, «Un lugar / Un recorrido / Una zona» a dedo (cada toque un vértice, «Deshacer», «Listo»; el lugar puede salir del GPS), qué es + nombre + relato, la ficha al tocar, la leyenda que prende y apaga y cuenta, y «Actualizar». Probada con Playwright a 390 px y una base de mentira, sin desborde horizontal. **Del armazón cambia solo `app.js`** (el índice del pie, y con él el buscador). `mapa/` suma un renglón que lleva acá. **Falta**: tanda 2 (editar lo dibujado, las capas de base de `mapa/`, exportar GeoJSON e imagen, manejar el grupo) y tanda 3 (dibujar sin señal, publicar). | — |
| 18/11 | **Cartografías: la pantalla, más propia (sin subir el service worker: nada es del armazón).** **La portada** abre con un plano dibujado del casco de La Plata: el cuadrado girado, las avenidas cada seis cuadras con su plaza, las dos diagonales y el rombo, el Bosque, el río, Berisso y Ensenada. Encima se «pegan» las ocho referencias fijas como figuritas de taller, con una animación corta que respeta «menos movimiento». Sale de `REFERENCIAS_FIJAS` (`dibujarPlano()`), así que es la leyenda de verdad. Es un dibujo, no un mapa. Sin cartografías, la lista muestra tres pasos numerados (crear, pasar el código, dibujar). En la compu, «Sumarme» y «Crear» van lado a lado. **Una cartografía abierta**: el código pasa a un talón amarillo de una fila con «Invitar» (el menú de compartir del teléfono; en la compu, WhatsApp) y «Copiar el link», así el mapa queda más arriba. La línea de arriba dice el rol y cuánta gente hay. La leyenda va en dos columnas desde 560 px y la ficha lleva la franja del color de su referencia. En el modo oscuro, los pines y las muestras tienen el borde del color del texto: si no, «Recorridos», que es negra, desaparecía. Probado con Playwright a 390 y 1000 px, claro y oscuro, sin desborde ni errores. | — |
| 18/11 | **Cartografías sociales, tanda 2 de 3 (sin subir el service worker: nada es del armazón).** **Corregir lo dibujado**: la ficha de lo propio tiene «Corregir», que carga la forma con sus puntos para arrastrar y después el formulario con lo que decía; guarda `editado_at` y la ficha dice «corregido el…». Lo corrige solo quien lo dibujó (quien coordina puede borrarlo, no cambiarle las palabras a otra persona). Ahora todo dibujo tiene puntos que se arrastran, y una zona se cierra tocando el primero. Dos trampas encontradas en la prueba: la hoja de Leaflet carga después y le ganaba a `.carto-vertice` (va con `.leaflet-marker-icon` adelante), y al soltar un punto el navegador dispara un toque en el mapa que sumaba otro (se ignora lo que llega en 400 ms). **El grupo con apodos** (decisión de Máximo): cada quien elige cómo lo ve cada grupo; sin apodo, «Participante N» por orden de llegada. El nombre de `perfiles` no sale nunca. La lista de gente, «Que coordine», «Quitarle la coordinación» o «Dejar de coordinar» (tiene que quedar una), «Sacar del grupo», «Cambiar el código» (el viejo y el link dejan de andar) y quien coordina se puede ir si queda otra. La ficha dice «Lo dibujó Lu». **Información de base**: las capas de `mapa/` (carga `../mapa/capas-base.js` y pide `../mapa/datos/`), en un plano y un canvas debajo de lo del grupo; lo prendido queda en el teléfono. **Bajar el mapa**: la imagen se dibuja a mano en un canvas (teselas de OSM, capas de base, lo del grupo y un pie con el nombre, la leyenda de lo que aparece y las fuentes), y si las teselas no se pueden usar sale sin calles y lo dice; los datos, en GeoJSON con referencia, nombre, relato y fechas, sin quién lo dibujó. **La base** (`sql/tabla-cartografias.sql`, sección «Tanda 2», **aplicada en producción el 18/11** como la migración `cartografias_tanda_2`): `apodo` en `cartografia_miembros`, `coordina_alguien_mas`, `cartografia_cambiar_rol`, `cartografia_cambiar_codigo` y la política de irse. Probada en Postgres 16 local, junto con lo de la tanda 1. Sin esa sección, la pantalla anda como en la tanda 1 (lee el error 42703 y sigue sin apodos). Probado con Playwright a 390 px y una base de mentira: el grupo entero, corregir arrastrando, cerrar la zona con el primer punto, capas de base (y «Todavía no está cargada» para las que no tienen archivo), las dos descargas y la base vieja. Sin desborde ni errores. **No se pudo comprobar** el camino de la imagen cuando las teselas no tienen CORS: la prueba no lo reproduce. | — |
| 18/11 | **Cartografías sociales, tanda 3 de 3 (sin subir el service worker: nada es del armazón).** **Sin señal**: lo nuevo y lo corregido que no sale va a una cola en el teléfono (`bolivar-carto-cola`, en localStorage) y se manda solo al abrir la pantalla, al volver la señal, al volver a la pestaña y cada 30 s; se ve punteado y la ficha dice «en el teléfono, sin mandar». Corregir algo que todavía no salió cambia el alta (sin `editado_at`, que en un alta la base no deja escribir). Borrar pide señal. Cada cartografía abierta deja una copia (`bolivar-carto-copia-<id>`) y se anota en la lista guardada: sin señal se abre lo bajado, con la sesión guardada en el teléfono (`getSession`, porque `sesionActual` pregunta al servidor). **En vivo** con Realtime: altas y cambios filtrados por la cartografía (las políticas deciden quién recibe), bajas por id; la marca «En vivo» aparece cuando el canal se suscribe. **Publicar** (decisiones de Máximo: foto del momento y sin autoría): quien coordina pide, la base saca la foto (`cartografia_pedir_publicacion`, sin `autor`), el equipo la lee en el panel (sección nueva «Cartografías», que carga `../cartografias/referencias.js`) y la publica o la rechaza con un motivo que el grupo lee en su pantalla. Lo publicado se ve sin cuenta en la lista y en `?ver=`; el equipo la mira antes en `?revisar=`. Quien coordina o el equipo despublica. Una trampa: `arrancar()` se llamaba arriba del guion y el camino de `?ver=`, que no espera nada, usaba `estado` antes de que existiera; ahora se llama al final. **La base** (`sql/tabla-cartografias.sql`, sección «Tanda 3», **aplicada en producción el 18/11** como la migración `cartografias_tanda_3`): `cartografia_pedidos` y `cartografias_publicadas` (dos tablas: los permisos de columna son por rol y con una sola cualquiera leería la foto sin revisar), `cartografia_pedir_publicacion`, `cartografia_aprobar`, `cartografia_rechazar` y `cartografia_elementos` en la publicación `supabase_realtime`. Probada en Postgres 16 local con quien coordina, quien participa, el equipo y sin cuenta, más las pruebas de las tandas 1 y 2. Pantalla y panel probados con Playwright a 390 px y una base de mentira (en vivo, sin señal de punta a punta, publicar, rechazar, aprobar, la versión pública sin cuenta), sin errores ni desborde. **No se probó** Realtime contra Supabase de verdad. | — |

**Ojo con lo de las materias libres.** El listado sale de un documento que se
llama, textualmente, «**Propuesta** de materias libres … para agregar al régimen
de regularidad o anexar al plan de estudios». No está aprobado, y la app lo dice
con todas las letras. Si alguien confirma que se aprobó (o que no), hay que
cambiar `notaLibres` en `carrera/plan-fono.js`, que es el único lugar donde vive
ese texto.

### El asterisco (*) del plan de Trabajo Social

**Qué es, en una línea:** una marca que está **en el PDF de la facultad**, al
lado de diez materias del plan 2015. No la inventó la app: la app la copió tal
cual (`marcada:true` en `carrera/plan.js`) y **no sabe qué significa**, así que
lo dice: «Todavía no tenemos confirmado qué condición indica: si te toca alguna,
preguntá en Alumnado» (`notaAsterisco`, el único lugar donde vive ese texto).

**Lo que se midió el 13/9, y es un patrón limpio.** Las diez marcadas son
**todas** las cuatrimestrales de **64 horas de 2.º año en adelante**, sin una
sola excepción:

| | |
|---|---|
| 2.º año | Introducción a la Psicología · Teoría del Estado · Economía Política |
| 3.º año | Trabajo Social y Sujetos Colectivos |
| 4.º año | Psicología del desarrollo · Teoría y Práctica de la Educación · Derecho de infancia · Salud Colectiva |
| 5.º año | Filosofía Social · Debate contemporáneo y Trabajo Social |

Y las únicas cuatrimestrales de 64 h que **no** llevan asterisco son **las
cuatro de 1.º año**. Las de 96 y 128 horas no llevan ninguna. O sea: el
asterisco no señala materias sueltas, señala **una categoría entera** —64 horas,
cuatrimestral, de 2.º para arriba—. Eso descarta que sea una nota al pie de tres
o cuatro casos particulares.

**Por qué igual no se puede escribir qué significa.** Que sean todas de la misma
categoría dice que hay una regla, no cuál es. Las dos hipótesis siguen abiertas:
que se puedan **rendir libres**, o que sean las que se **eligen** para completar
el trayecto. El indicio a favor de «libres» es que cuatro de las seis materias
que TS comparte con Fonoaudiología están marcadas con asterisco **y** figuran
como libres en la propuesta de Fono —pero las otras dos, no—. Apunta para ese
lado y no alcanza.

**La pregunta para Alumnado, tal cual:** «En el plan 2015 de la Licenciatura en
Trabajo Social, las materias cuatrimestrales de 64 horas de 2.º a 5.º año
figuran con un asterisco. ¿Qué condición indica ese asterisco? ¿Que se pueden
rendir libres?». Hasta que haya respuesta, `notaAsterisco` se deja como está:
decir «no sabemos, preguntá» es correcto; adivinar en la pantalla de alguien que
está armando su cursada, no.

## El cronograma

Rearmado el 3/9 sobre la capacidad real: entre el jueves 3 y el viernes 4
entran 2 o 3 sesiones.

| Día | Qué | Espera algo de |
|---|---|---|
| jue 3 | ✅ Guardado entre visitas: el mecanismo y la pantalla Inicio | — |
| vie 4 · 1 | ✅ Guardado en las cinco pantallas que faltan | — |
| vie 4 · 2 | ✅ Materias libres de Fono, adelantado del mar 8. Y de paso apareció que `--letra-mini` llevaba un día apagada | — |
| vie 4 · 3 | ✅ **«Mi año» parte 1:** la pregunta al entrar y la vista «Tu primer año» | — |
| vie 4 · 4 | ✅ **El embudo del 21** y la bitácora como única fuente | — |
| vie 4 · 5 | ✅ **Contactos de las cátedras, parte 1:** la tabla, los 142 mails y la ficha de materia. Adelantado del lun 7 | — |
| vie 4 · 6 | ✅ **Cátedras parte 2:** la pantalla `catedras/` con buscador y la solapa del panel. El lun 7 queda libre | — |
| sáb 5 | ✅ **Las nueve fichas de estudio** y los siete trípticos en PDF. Se comió la tarea del sáb 12 | — |
| dom 6 | ✅ **Cerradas las cuatro decisiones**, y las tres que quedaban están hechas y publicadas: la pestaña «Plan», Fechas sin tiempo real, y la ficha de cátedras apuntando a `/catedras/` | — |
| lun 7 | ✅ Adelantado al vie 4. **Queda libre** | — |
| mar 8 | ✅ Adelantado al dom 6: los contactos ya están cargados y andando. **Queda libre** | — |
| mié 9 | ✅ Adelantado al dom 6. **El plan en PDF no va: va impreso.** Ver abajo | — |
| jue 10 – vie 11 | ✅ Adelantado al dom 6: **el glosario está hecho y publicado**. Los horarios se fueron al año que viene. **Queda libre** | — |
| sáb 12 | ✅ Adelantado al sáb 5. **Queda libre** | — |
| ~~dom 13~~ | ~~Congelamiento~~. **Movido el 8/9:** hacen falta más días para las herramientas nuevas | — |
| dom 13 · 1 | ✅ **Las seis deudas chicas, contestadas.** Legardón con tilde y Aulas Web publicados; Avisanos cerrado en dos contactos; el asterisco medido; las etiquetas de campaña explicadas; y el molde del Trayecto Optativo escrito | — |
| dom 13 · 2 | ✅ **El Trayecto Optativo tiene pantalla.** Diseñado, escrito y publicado el mismo día que el molde. Ver arriba | — |
| dom 13 · 3 | ✅ Fonoteca solapa 1 (casos escondidos), Estudiemos con movimiento, Espacios autogestivos, grafo. **Y el cuestionario que fijó el esquema de abajo** | — |

**El esquema del 13/9 a la noche.** Salió de un cuestionario con Máximo y
reemplaza lo que había acá. Lo que manda:

- **Congelamiento: jueves 17 a la noche** (no el 16).
- **Seis sesiones por día.** Del lun 14 al mié 16, **mitad contenido y mitad
  código**: tres de cada. El jueves 17, las seis son de código.
  **Unas 15 sesiones de código en total.** Cada renglón de abajo es una
  sesión, y cada sesión es un objetivo y un commit.
- **Todo entra el 21** (decisión de Máximo), salvo lo primero que se
  recorta: **Prácticas y territorio de la Tecnicatura pasa a después del 21.**
  Si igual no entra, lo siguiente que se recorta se decide el jue 17 a la
  mañana, no antes.

| Día · sesión de código | Objetivo | Espera de Máximo |
|---|---|---|
| lun 14 · 1 | ✅ **Fonoteca: generador de tonos.** Hecho el **jue 17**: del 14 al 16 no se trabajó. Arranca bajo, rampa de 30 ms, se corta solo a los 3 s, elige oído | — |
| lun 14 · 2 | ✅ Hecho el jue 17. En la web de la FTS no hay nada nuevo sobre 3 de las 4 dudas; sí la oferta del 2.º cuatrimestre 2026 (publicación del 3/9), que entró como sección «Lo que hay este cuatrimestre» con horas y link. La duda de los seminarios sigue. Era: **Trayecto Optativo: rastrear en la página de la facultad** los cuatro puntos sin confirmar. Lo que se encuentre con fuente, entra; lo que no, sigue diciendo que falta | — |
| lun 14 · 3 | ⏭ **Después del 21** (Máximo, 17/9): sin texto ni visto. Era: **Fonoteca solapa 2: GRBAS**, como definiciones. Dice que el audio llega después | — |
| mar 15 · 1 | ⏭ **Después del 21**. Era: **Fonoteca solapa 3: fonética rioplatense**, como definiciones | — |
| mar 15 · 2 | ⏭ **Después del 21**. Mientras, la ficha diseñada de anquiloglosia ya está en fichas/. Era: **Fonoteca solapa 4: anquiloglosia** | — |
| mar 15 · 3 | ✅ Entró en jue 17 · 2 y 3. Era: **Fichas de Fono, tanda 1** (dos o tres) | textos de NotebookLM con `docs/prompts/PROMPT-FICHAS.md` |
| mié 16 · 1 | ✅ Entró en jue 17 · 2 y 3. Era: **Fichas de Fono, tanda 2** | ídem |
| mié 16 · 2 | ⏭ **Después del 21**: en la carpeta ESTUDIEMOS no hay material de la Tecnicatura. Era: **Fichas de la Tecnicatura, tanda 1**. Es su primera cosa propia en Estudiemos | ídem |
| mié 16 · 3 | ✅ Entró en jue 17 · 1. Era: **Aviso en Mi año, parte 1:** con lo que la persona ya marcó, qué se le está por vencer y adónde ir. Sin cuenta, en el celular. **Antes, preguntas cortas**: es un módulo nuevo | **los plazos de regularidad**, a más tardar el mié 16 a la mañana |
| jue 17 · 1 | ✅ **Aviso en Mi año, partes 1 y 2 juntas.** Regla de Máximo: la cursada vence en marzo del tercer ciclo lectivo después del que se aprobó (2024 → marzo 2027). Al marcar «me falta el final» la hoja pregunta el año (opcional, se guarda en `datos.regular`); en «Finales que tenés pendientes» sale un aviso rojo con lo vencido y lo que vence en 12 meses, cada tarjeta dice hasta cuándo vale, y todo manda a confirmar en SIU Guaraní | — |
| jue 17 · 2 | ✅ **Fichas de Fono, todas las que había (21).** Llegaron como texto de NotebookLM sin dibujar: las arma una sola página, `estudiemos/fichas/leer/?f=<nombre>`, desde `fichas/textos/*.txt` (máquinas como chips, preguntas que se corrigen; los ESQUEMA quedan afuera). 6 de Anatomo por módulo y 15 de Desarrollo de la Función Oral Faríngea; dos repetidas no entraron | — |
| jue 17 · 3 | ✅ **Fichas, tanda 3: 17 de las 21 dibujadas.** Llegó la entrega de Claude Design (17 `.dc.html`, misma clase y estilos, distinto dibujo). Cada una en `estudiemos/fichas/<nombre>/` con su `<template>`; la clase vive una vez en `ficha-texto.js`, los estilos en `assets/fichas-texto.css`, y `ficha.js` aprendió `setState(fn)`, props y el texto con formato de `React.createElement`. Quedan en `leer/` las Anatomo 3 a 6. Solo en claro. SW v44 | — |
| jue 17 · 4 | ✅ **Llegó el visto** de la profesional a los seis casos (confirmado por Máximo el 17/9). No hubo que prender nada: estaban publicados desde el 13/9; se corrigieron los comentarios. Solapas 2 a 4 (GRBAS, fonética, anquiloglosia): **después del 21**, decisión de Máximo. Era: **Fonoteca: prender o no.** Si llegó el visto, se muestran los casos y la cuarta tarjeta; si no, se decide ahí si sale sin casos o escondida | **el visto de la profesional** |
| jue 17 · 5 | ✅ Colchón: la tarjeta de Fichas en Estudiemos seguía diciendo «9 fichas / 8 de Fono» y «Nueve temas»; ahora 30 (29 Fono, 1 TS). Buscador en fichas/: después del 21 | — |
| **jue 17 · 6** | ✅ **Congelado el 17/9 a la noche.** SW queda en v44 (subida hoy con ficha.js): lo que cambió después son pantallas, que van primero a la red, así que otra versión solo haría bajar todo de nuevo. Grafo al día. Desde acá, solo arreglos. Era: **Congelamiento.** `v` del service worker, `graphify update .`, bitácora al día | — |
| jue 17 · fuera del cronograma | ✅ **El mapa de riesgo**, después del congelamiento y por decisión de Máximo. Sube el SW a **v45** (lo de arriba decía v44): `app.js` suma el mapa al pie y `sw.js` guarda Leaflet. Tabla aplicada en Supabase. Después, las **cinco capas de base** con el panel «Capas»: SW **v46**. Ver «Hecho y publicado» | — |
| **vie 18** | **El día que no se mueve. Cuatro sesiones, las cuatro de prueba en teléfono real.** 1) la app entera en el Android de Máximo, **entrando desde el link de Instagram**; 2) lo mismo en el iPhone prestado, que Safari rompe lo que Chrome no; 3) el mapa de riesgo: reportar con cuenta (GPS y tocando el mapa), aprobarlo en el panel y verlo sin cuenta; 4) abrir `mapa/` por segunda vez en modo avión, para ver que el reporte queda guardado y sale solo al volver la señal. Si para entonces están los GeoJSON, **prender RENABAP en el teléfono más viejo** que haya: son cientos de polígonos y es lo único de las capas que no se pudo medir acá. **La lista de posteos ya no sale de acá:** pasó al sáb 19 | los dos teléfonos |
| sáb 19 | **Sin agenda propia: se llena con lo que haya roto el viernes.** Si no rompió nada, entra **la lista de posteos** —qué publicación lleva a qué pantalla— y los links `?de=` escritos | la lista de posteos |
| dom 20 | **Una sola sesión, corta. Todo arriba**, y verificar la segunda carga: el service worker entrega lo nuevo recién ahí, así que si esto falla el lunes se ve una versión vieja | — |
| **lun 21** | **Lanzamiento. No entra nada nuevo.** Máximo está todo el día: se mira la solapa Registro y, si aparece un error, **arreglo chico, probado corriendo, y push** | — |
| jue 24/9 · S1 (rama `lanzamiento-2`) | ✅ **`sql/tabla-buzon.sql`**: `buzon_pedidos`, `buzon_categorias`, vista `buzon_totales` y rol `comunicacion` (buzón y novedades). Aplicado en Supabase (`tabla_buzon`) y probado con los roles `anon` y `authenticated`: 25 casos, incluidos los topes de largo, el freno de 30 por hora y que `suscripcion_id` no se lee. El /security-review encontró que comunicación podía hacer sonar la alarma de mesas con `alarma` en null: cerrado, ahora tiene que ser `'ninguna'`. **Las categorías están todas cerradas** hasta que llegue la lista del CEFTS | la lista de categorías |

**El reordenamiento del 17/9 a la noche.** Del lun 14 al mié 16 no se trabajó, pero las seis sesiones del jueves están hechas y encima entró el mapa de riesgo: lo que se cayó ya estaba movido al después del 21. Lo que cambia es el criterio de los tres días que quedan, y es uno solo: **lo que no se probó en un teléfono real no existe**, y hoy la app entera está en esa situación. Por eso el viernes es todo prueba y no entra código nuevo, y por eso la lista de posteos —que no es trabajo de código— se corre al sábado.

**Las tres cosas que Máximo tiene que decidir no son sesiones.** Las nueve categorías de `mapa/capas.js`, quién modera el mapa y los GeoJSON que faltan se contestan por mensaje y se aplican en minutos. No hay que reservarles tiempo.

**Decidido de antemano, para no discutirlo cansado el viernes: si el mapa de riesgo da problemas en el teléfono, no se arregla a las corridas — se esconde del inicio y se lanza sin él.** Entró después del congelamiento, por fuera del cronograma, es la pieza más grande sin probar y **no es parte de lo que se prometió para el 21**: es una herramienta para las prácticas territoriales, que arrancan después. Queda publicado, se sigue probando con calma y se enciende cuando esté.

**Lo que pasó el viernes 18 (anotado el sáb 19).** No fue solo prueba: entraron de **`v55` a `v64`**. Una parte salió de probar (la primera ronda de feedback de estudiantes, `v58`) y otra son pantallas nuevas: Dónde curso, los videos «En un minuto», el cuadro de modelos y el rediseño de Estudiemos. **Ninguna de esas pantallas figura probada en un teléfono real**, así que el sábado arranca por ahí, con la misma regla: lo que falle y no se arregle chico, se vuelve atrás (Estudiemos tiene su plan B en `estudiemos/anterior.html`). La lista de posteos queda para después de esa prueba.

**Lo que Máximo tiene que hacer afuera, en orden:**

1. ✅ **Hecho: la profesional dio el visto (confirmado el 17/9).** ~~**Hoy o el lun 14:** mandarle a la profesional el link
   `estudiemos/fonoteca/?revision` con los seis casos. Todavía no se los pasó,
   y sin visto los casos no salen.~~
2. **Lun 14 – mié 16 (las sesiones de contenido):** pasar los PDFs de Fono y
   de la Tecnicatura por NotebookLM con `docs/prompts/PROMPT-FICHAS.md`. Son más de seis
   fichas. Cada texto tiene que estar listo antes de su sesión.
3. **Mié 16 a la mañana:** los plazos de regularidad (años y turnos). Sin eso
   el aviso de Mi año no se puede escribir.
4. **Vie 18:** conseguir el iPhone.

**Después del 21, ya decidido que no entra:** Prácticas y territorio de la
Tecnicatura (el mapa de riesgo ya existe y, cuando esa sección se arme, va
adentro), las fichas que no lleguen, el audio de GRBAS y pares mínimos,
Rinne y Weber, enmascaramiento, el editor de casos para la profesional, el
Trayecto dentro del conteo de materias (`carrera/plan.js`), bajar las fuentes
y partir `estilos.css`. Y **pensar con tiempo la permanencia**: «que no
abandonen» y «estudiar con más herramientas» empiezan el 21 con el aviso de
Mi año, pero no terminan ahí.

### Las «herramientas nuevas»: lo que hay y lo que falta (13/9)

El 8/9 se corrieron cuatro días para esto y **la lista nunca se escribió**. Se
escribió el 13, y ese mismo día se hizo la primera:

1. ~~**El Trayecto Optativo en Info útil.**~~ ✅ **Hecho y publicado el 13/9**,
   el mismo día que se escribió el molde. **No es una materia** —son actividades
   que se acreditan— y la app lo dibujaba como una porque el plan lo lista con
   código `255`, 120 horas, 5.º año. El estudiante de 5.º veía un casillero sin
   ninguna explicación en toda la app. Ahora `trayecto/` contesta siete
   preguntas y tiene tres puertas. Cuatro de las respuestas siguen sin
   confirmarse, y la pantalla lo dice en vez de inventarlas.

2. **La Fonoteca**, cuarta herramienta de Estudiemos. Molde en
   `docs/prompts/PROMPT-FONOTECA.md`, **reescrito entero el 13/9 a la tarde** cuando Máximo
   pasó su diseño de AI Studio, el TP de la cátedra y los aportes de la
   profesional de fono. **No es una colección de sonidos: es un entrenador para
   leer audiogramas**, y el generador de tonos es una parte chica. Cuatro
   solapas —audiometría tonal y PTP, GRBAS, fonética rioplatense y
   anquiloglosia—, y Máximo las quiere las cuatro el 21.

   **Lo que hay que mirar de frente: dos de las cuatro dependen de audio que no
   existe.** GRBAS es evaluación perceptual —se escucha una voz y se le pone un
   número— y «pares mínimos» también es escuchar. La cátedra tiene una
   aplicación con material y hay que preguntar si lo comparte. Sin eso, esas dos
   solapas son pantallas de definiciones, y **eso está bien si lo dicen**: lo
   que no puede pasar es una solapa que diga «escuchá la voz» y no tenga
   ninguna.

   **La solapa 1 no depende de nadie y sostiene sola la herramienta.** Los
   símbolos, los cinco grados y las tres reglas de clasificación los pasó Máximo
   desde el material de la facultad y están transcriptos en el molde. **Seis
   casos propios, distintos a los ocho del TP** —eso lo pidió la profesional y
   además el TP es material de la cátedra—, y **ninguno se publica sin su visto
   caso por caso**: un audiograma mal clasificado le enseña mal a alguien que
   después diagnostica.

   Queda anotado para después: el **Rinne y el Weber** del TP, el
   **enmascaramiento** —que es lo que ella llama «otros signos», y son las dos
   filas que el tablero de AudGen tiene y nosotros no—, y un **editor** para que
   ella cargue casos sola. Hoy sumar un caso es agregar una línea de números y
   se la pide a alguien; en el tablero que ella pasó, se editan.

**Y la Fonoteca abre una decisión de una línea que hay que tomar antes de
escribir el HTML:** Estudiemos tiene **tres** herramientas en superficie y que
sean tres fue decisión del 5/9 —el amarillo quedó para una sola cosa, abajo—.
Una cuarta tarjeta cambia esa fila. O es la cuarta, o se llega desde «Fichas
para estudiar», que es de donde viene el tema. Las dos se defienden; lo que no
se puede es descubrirlo con el HTML ya escrito.

**Lo que falta es decidir si hay algo más**, y decidirlo ya: quedan tres o
cuatro días de código. Con la ventana así, **cada herramienta tiene que caber en
una sesión**; lo que no entre se parte en dos o se corta el alcance. Y el
**mié 16 al mediodía se cierra la lista**: lo que no esté empezado ahí pasa a
`entrada/` como `idea-*` y es post-21. Cerrarla el 16 y no el 17 deja el jueves
para el error que aparezca, que siempre aparece.

### Lo que este cronograma dejó a la vista (al 6/9)

**El cuello de botella era el contenido, y se destrabó.** Cuando esto se escribió
el 3/9, de siete tareas cinco esperaban material de Máximo y tres lo recibían el
mismo día en que había que construir con él. Hoy: los mails llegaron el 4/9, los
PDFs del plan el 4/9, los de materiales el 5/9, y los horarios se fueron al año
que viene. **De las siete queda una sola esperando material: los tres contactos
por carrera de Avisanos, y ese contenido puede entrar hasta el 20** —lo que se
congela el 13 es el código, no los textos—.

**Lo que sale de ahí, ahora que Máximo viaja del 9 al 12:** del mar 8 al sáb 12
no hay ninguna tarea que lo necesite. El plan en PDF (mié 9) ya tiene sus
archivos, y el jue 10 – vie 11 quedó libre. Son cuatro días de trabajo que no
dependen de nadie más, justo los días en que no va a estar.

## Decisiones ya tomadas — no volver a discutirlas

- **La facultad es aliada, no antagonista.** Nada del copy se apoya en «lo que
  la facultad no te dice».
- **El agujero de `respaldos` no era un agujero:** RLS sin políticas y funciones
  `SECURITY DEFINER` son el diseño a propósito (patrón de llave). Ya auditado
  entero; lo revisado y sano está anotado en `sql/tabla-seguridad.sql` para no
  volver a auditarlo.
- **La base no frena nada.** No proponer optimizaciones de consultas ni de
  índices: el trabajo está del lado del navegador.
- **Una pantalla que necesita sesión usa `lib/supabase.js`.** El cliente chico
  no renueva el token y una sesión que no se renueva falla en silencio.
- **Nada de tiempo real ni de subir archivos en el cliente chico.**
- **`estilos.css` no se parte antes del congelamiento.** Son 162 KB y es lo más
  grande que queda, pero es texto: Vercel lo manda comprimido y desde la segunda
  visita sale del service worker. Partirlo es riesgo alto —ya pasó lo de
  `--letra-mini`— y ganancia baja. Después del 13 se puede discutir.
- **Lo que sí queda por bajar son las fuentes**, y es lo único del camino
  crítico que el service worker **no** guarda y que no se puede comprimir más
  (el woff2 ya viene comprimido). Se bajan cuatro familias y diez pesos, y el
  CSS usa cuatro: `700` (63 veces), `400` (11), `800` (1) y `500` (1).
  **Montserrat 600 se baja y no se usa en ningún lado.** Media sesión, riesgo
  casi cero, y pega justo en la llegada desde Instagram.

### Qué NO se trajo de la versión 2.0 de AI Studio (7/9)

Se miró entera y se tomaron tres cosas. Lo demás quedó afuera **a propósito**,
para no volver a discutirlo cada vez que alguien abra esa carpeta:

- **La barra de navegación de abajo.** Ya la sacamos y ganamos 64 px en cada
  pantalla. Está explicado en `LEEME.md`, «La navegación se mudó arriba».
- **El «Asistente Simón».** Es un chat con ocho `if` de palabras clave. Promete
  conversación y contesta un FAQ; lo mismo lo hace el buscador sin prometer de
  más. Y ya tenemos Avisanos, que lleva a una persona de verdad.
- **Los colores tal cual.** La 2.0 escribe `#0195B1` a mano como color de
  estado («aprobada»), y acá el celeste es el foco del teclado. Además usa
  texto de 10 y 11 px, por debajo de nuestro mínimo (`--letra-mini`, 12).
- **Su calculadora de vencimiento de regularidad.** La idea sirve; el dato no:
  dice «3 años y **5** llamados anuales» y nosotros ya corregimos que los
  turnos son **nueve**. Si se hace, los plazos los confirma el Equipo. Máximo
  dijo que los tiene: **falta que los pase.**
- **El mapa de correlativas y el modal de nota.** No hacía falta traerlos: lo
  nuestro ya los tenía y en varias cosas mejor (el promedio nuestro aclara
  sobre cuántas notas está hecho; el de la 2.0 no).

### Guardado entre visitas (3/9)

- **Va en la página, no en `sw.js`.** El service worker entrega la respuesta y
  la página no puede saber si vino de la red o de una caja: pintaría una fecha
  vieja como si fuera de ahora. Su regla de no guardar datos de Supabase **no
  se toca**.
- **Nunca se pinta de memoria lo que lleva fecha:** la alarma de inscripción,
  el renglón de lo próximo, el calendario y la pantalla Fechas. Esperan la red.
  `publicaciones` ni siquiera se guarda.
- **Una semana de vida** (`GUARDADO_VIDA` en `app.js`). Más viejo que eso se
  tira y la pantalla espera, como el primer día.
- **La pantalla Fechas queda afuera del guardado.** Su contenido *son* las
  fechas.
- **Nada que dependa de una sesión se guarda.** En una computadora de la
  facultad se lo lleva quien entra después.

### Cómo quedó, con las cinco pantallas (4/9)

- **De memoria sale el qué; el cuándo espera a la red.** Es la regla de arriba
  dicha para adentro de una pantalla. En Anatomofisiología se guarda el
  programa —qué entra en cada módulo, qué leer, cómo se aprueba— y **no se
  guarda ninguna fecha**: ni «las fechas que no hay que perderse» ni el cuándo
  se dicta cada módulo. Los campos se sacan **antes de guardar**, no al pintar,
  así lo viejo ni siquiera está para mostrarse por error.
- **Info útil se guarda sin filtrar por sección.** Las tres puertas —todo, «Mi
  carrera», «Mis derechos»— son la misma consulta: comparten una entrada, y
  entrar por una deja servidas a las otras dos.
- **Los `plazo` de los trámites se revisaron uno por uno** antes de guardarlos:
  son duraciones y ventanas que se repiten («tarda 20 a 25 días hábiles»,
  «la inscripción va de noviembre a marzo»), no vencimientos de este mes.
- **¿Quiénes somos? y El Consejo ahora avisan.** Ya tenían un texto de
  emergencia escrito en el archivo, pero **se caían en silencio**: nadie sabía
  que estaba viendo otra cosa. Ahora es lo guardado primero, el respaldo recién
  si nunca se vio la página de verdad, y siempre con el renglón que lo dice.
- **Si la red contesta que ya no hay nada, se olvida** (`olvidarMemoria`). Una
  materia despublicada o una lista vaciada es una respuesta, y es la más nueva
  que tenemos: sin esto seguiría en pantalla para siempre.
- **Los favoritos (`guardados`) no entran**, por la regla de la sesión.
- **«Mi año» quedó afuera a propósito:** lo suyo es sesión (`preparaciones`) y
  fechas (`publicaciones`), y además se reescribe en la sesión siguiente.

### «Mi año»: ingresante o avanzado (3/9)

- Se pregunta **al entrar a Mi año la primera vez, junto con la carrera**. Un
  solo momento, dos preguntas.
- El ingresante ve una **vista propia, «Tu primer año»**, en lugar de «Mi
  cursada», con la pestaña **Finales oculta** hasta que tenga una cursada
  aprobada. Mapa y Plan completo quedan.
- **Se esconde el 0%:** una barra vacía y «0 de 31» recibe con un cero a quien
  todavía no empezó.
- Los textos van **escritos en el archivo**, como el Kit de ingreso. Nada de
  tabla nueva: el congelamiento es el domingo 13.
- **Nunca se borra ni se esconde lo ya marcado.** Cambia lo que se muestra
  arriba, no lo guardado.

**Tres cosas que se decidieron construyéndolo (4/9), y conviene no deshacer:**

- **A quien ya venía usando la app no se le pregunta nada.** Si tiene materias
  marcadas, la respuesta ya la sabemos: se deduce `avanzado` y listo.
  Preguntarle sería hacerle repetir algo que su propio uso contesta.
- **La vista de ingresante se apaga sola** en cuanto marca su primera materia.
  A partir de ahí «Mi cursada» dice la verdad y «Tu primer año» sería un cartel
  viejo. `guardado.momento` **no** se toca: cambia lo que se muestra.
- **«Con qué empezás» muestra todo lo que no pide correlativas**, no solo primer
  año. En Fono eso suma una materia de segundo. La tarjeta dice «2° año», así
  que no engaña, y filtrarla sería que la app decida por la persona.

### El embudo del 21 (4/9)

Hasta hoy la app contestaba «cuánta gente entró» y nada más. El 21 la pregunta
es otra: **de los que entraron, ¿a cuántos les sirvió?**

- **No se rompe la regla de privacidad.** Sigue sin haber columna de usuario, así
  que esto **no es un recorrido**: no se puede decir «de estas 1.000 personas,
  300 marcaron materia». Se cuenta cada hito por separado y se divide. **La
  proporción es la métrica**, y ninguna fila sabe de quién es.
- **Cuatro hitos:** `eligió carrera`, `marcó materia`, `instaló`, `volvió
  instalada`. Van en la misma tabla `sucesos`, con tipo nuevo `hito` y el
  nombre en `detalle`.
- **Uno por visita y por nombre.** Quien marca treinta materias cuenta una vez:
  el número que buscamos es cuánta gente llegó hasta ahí, no cuánto usó el que
  ya llegó.
- **`volvió instalada` es la única señal de retorno posible** sin unir dos
  visitas. Alguien que abre en modo instalado, volvió. Por eso vale doble.
- **`instaló` sale del evento `appinstalled`, no de «tocó el botón».** Entre una
  cosa y la otra está el cartel del sistema, que mucha gente cancela. En iOS ese
  evento no existe, así que ahí la instalación se ve por `volvió instalada`.
- **La atribución viaja en el `detalle` de la visita** (`?de=historia-carreras`).
  Es un dato del **link**, no de la persona: no hace falta fila ni tipo nuevo. Se
  limpia a mano antes de mandarla —solo letras, números y guiones, 40 caracteres—
  porque va derecho a la base.
- **Los dos caminos a «marcó materia» están enganchados**, el de a una materia y
  el del diálogo de bienvenida. Si faltara el segundo, el camino más usado sería
  justo el que no se cuenta.

**Ojo: los hitos no entran hasta que se corra el SQL.** La restricción de la
tabla todavía solo acepta `visita`, `error` y `busqueda`; hasta que Máximo corra
`sql/tabla-registro.sql` de nuevo, cada hito se rechaza en la base. No rompe nada
—el registro nunca rompe la pantalla— pero no se anota.

### Los contactos de las cátedras (4/9)

- **Se atan por código de materia, no por nombre.** Los mails vinieron
  abreviados —«Epis», «Intro a la psico», «Inves I»— y el plan los tiene
  completos. Por `materia_cod` enganchan los 75; por nombre no enganchaba ni la
  mitad.
- **Una materia compartida son dos filas**, una por carrera. Salud Colectiva
  (253) la cursan Trabajo Social y Fono, con la misma cátedra. Dos filas para
  que la pantalla filtre por carrera sin pensar, y para que el día que una
  carrera cambie de cátedra no haya que desarmar nada.
- **Se bajan todas de una y se guardan entre visitas.** Son 30 filas y ~5 KB en
  Trabajo Social. Pedirlas de a una sería una consulta cada vez que alguien abre
  una ficha. Y un mail de cátedra **no lleva fecha**, así que mostrar el de la
  semana pasada no miente: vale la regla de siempre, de memoria sale el qué.
- **Un contacto que rebota es peor que no tener contacto.** Las tres que no
  tienen mail usable entraron con `publicado = false`: están anotadas para el
  panel y no se muestran en la app.
- **No hace falta subir el service worker:** solo cambió `carrera/index.html`,
  que se sirve red primero.

**Cargado: 75 cátedras publicadas y 142 mails.** 30 de Trabajo Social, 33 de
Fono y 12 de TGCR.

**La pantalla `catedras/` (parte 2):**

- **No entra en `SECCIONES`.** Son siete secciones y esto es una herramienta de
  consulta, no una octava. Se llega desde el pie de Mi año y desde Info útil.
- **Usa el cliente chico** (`lib/datos.js`): solo lee datos públicos. 6 KB en
  vez de 213.
- **Arranca en la carrera de la persona**, leída de lo que guardó Mi año. Si
  nunca entró, Trabajo Social, que es la más numerosa.
- **Buscar pisa el chip de carrera.** Quien escribe «anatomo» quiere esa
  materia, no «esa materia si está en la carrera que tenía elegida»: filtrando
  por las dos cosas, buscar algo de otra carrera no daría nada y parecería que
  no está cargado. Buscando se agrupa por carrera; sin buscar, por año.
- **El año vive en la tabla y no se saca de `plan.js`**, para que esta pantalla
  agrupe sin bajar los tres planes: son 20 KB para un solo dato. Los planes
  siguen siendo la fuente.
- **La solapa del panel valida el mail antes de guardar.** Una dirección con
  tildes o sin arroba no entra — es exactamente el error que nos trajo hasta
  acá. Y las cátedras sin contacto salen arriba de todo con aviso, porque son
  las que hay que resolver.
- **No hace falta subir el service worker:** solo se agregó una página y se
  tocaron dos, y las páginas se sirven red primero.

~~**Queda una decisión de contenido:**~~ ✅ **Resuelta el 6/9.** La entrada
«Contacto de las cátedras» (trámite 33) apuntaba a un PDF en Drive y ahora lleva
a `/catedras/`, con el botón «Buscar mi cátedra». Cambiado en la base.

**Lo que quedó afuera:** el **Profesorado en Trabajo Social** no existe como
carrera en la app, así que sus ocho mails no tienen dónde ir. Y el
**«Taller de metodología»** de Fono vino como de 3° año, pero en el plan el II
es de 4° y el de 3° es el Taller I (833). Sin mail, así que no urge.

### El plan de estudios no se publica en PDF: se imprime (6/9)

La tarea del mié 9 decía «Plan de estudios en PDF» y traía una decisión adentro:
los archivos que dio la facultad pesan **1,8 MB y 3,6 MB**. Contestada: **no se
publican.**

El motivo es que ya existían. La pestaña **«Plan»** de `carrera/` muestra el
plan entero desde `carrera/plan.js`, `plan-fono.js` y `plan-tgcr.js` —transcripto
del mismo PDF—, viaja con la app y anda sin internet. Publicar el archivo era
hacer bajar 3,6 MB, por celular y adentro del navegador de Instagram, para
repetir lo que la pantalla ya dice. Y el repositorio ya carga con los 33 MB de
los trípticos.

Lo que se hizo en su lugar: **esa vista se imprime**. Botón «Imprimir el plan»,
y un bloque `@media print` colgado de `.pantalla-carrera` —la clase del `<body>`
de esa pantalla y de ninguna otra— que apaga cabecera, pestañas, botones y las
otras tres vistas, y deja el plan con un encabezado que dice la carrera, la
facultad y la fecha. Tres cosas que no son obvias:

- **El plan sale aunque estés parado en «Mapa» o en «Finales».** Quien hace
  Ctrl+P espera el plan, no una hoja en blanco. El selector `#vista-todo[hidden]`
  le gana en especificidad al `[hidden]{display:none !important}` de la base.
- **En papel siempre es de día.** Con el teléfono en modo oscuro la hoja salía
  con fondo casi negro. Las variables de color se redefinen en el `<body>` dentro
  del bloque de impresión, así que ganan sobre las del `:root` oscuro. Medido:
  fondo `#FFF`, texto `#1A1A1A`.
- **El navegador de Instagram no imprime.** Es un WebView y ahí `print()` no
  hace nada: no falla, no avisa, no pasa nada. Como es la puerta por la que va a
  entrar casi todo el mundo el 21, el aviso de «tocá los tres puntitos y abrilo
  en el navegador» **se muestra por user agent antes de que toque**, y no después
  de que el botón se quede mudo.
- **El botón va arriba de la pestaña, no al final.** Salió al final en la
  primera versión y Máximo no lo encontró: quedaba debajo de las cuarenta y dos
  materias, a cinco pantallas de scroll. Vale como regla y no como anécdota: en
  esta pantalla, **lo que va después del plan no lo ve nadie**. El botón de
  «Empezar de nuevo» sigue ahí abajo a propósito —eso se busca cuando se
  necesita—, pero nada que uno tenga que descubrir puede vivir en esa zona.

Y de paso **el «Guardar como PDF» sigue existiendo**: está en el mismo cuadro
del navegador, en «Destino». O sea que de la pantalla salen el papel y el
archivo, y el archivo sale con lo que la persona tenga marcado.

**Lo que se pierde:** el PDF original tiene el sello y la firma de la facultad,
y la hoja impresa no. Si alguna vez hace falta el documento oficial para un
trámite, va como enlace a Drive, no como archivo en el repositorio.

### El glosario, y las dos cosas que hay que confirmar (6/9)

Las once definiciones las escribió Máximo y están publicadas tal como las
mandó, salvo dos retoques y dos dudas. **Viven en `glosario/index.html` y en
ningún otro lado**: no salen de Supabase a propósito, porque son el reglamento
—no cambian de un mes para el otro— y así la pantalla se lee sin señal, que es
cuando el ingresante la necesita: en el pasillo, antes de entrar a Alumnado.
Si algo de esto cambia, se edita ese archivo.

**Lo que se cambió del original, y por qué:**

- **La dirección del SIU.** El texto decía `guarani.unlp.edu.ar`, que es el
  genérico de la Universidad. Se puso el de la Facultad —
  `guarani-trabajosocial.unlp.edu.ar/acceso`— que es el que la app ya usa en el
  pie, en Info útil y en el linktree. Está anotado en `app.js` que ninguna de
  esas tres direcciones se pone de memoria.
- **«Agrupacion» sin tilde**, en la entrada del CEFTS. En la misma oración la
  otra estaba bien escrita: era un tipeo.

**Las dos que había que confirmar: ✅ las dos cerradas.**

1. ~~**«Agrupación Gustavo Legardon».**~~ ✅ **Confirmado el 13/9: lleva tilde.**
   Dice **Legardón** en `glosario/index.html`. Era un solo carácter, y no se
   corrigió de memoria a propósito: es el nombre de una agrupación compañera, y
   ni «Legardon» ni «Frente Malvinas Argentinas» aparecían en ninguna otra parte
   de la app, así que no había con qué contrastarlo.
2. ~~**Los turnos de examen.**~~ ✅ **Corregido el 6/9: son nueve, faltaba
   noviembre.** La entrada dice ahora «febrero, marzo, mayo, julio, agosto,
   septiembre, octubre, noviembre y diciembre», y lo dice con el número
   adelante —«que son nueve»— para que a la próxima se note si falta uno. La
   agenda de la app tiene sus propias fechas cargadas: si alguna vez se
   contradicen, manda la agenda, que es la que se actualiza.

### El «Kit de Inicio» del cronograma quedó viejo (4/9)

La tarea del sáb 5 decía «Mi año: el Kit de Inicio». Se escribió el 3/9, cuando
«Tu primer año» iba a ser un modo aparte para el ingresante. El commit `d57a177`
lo mató a propósito el 4/9: dejaba de aplicarse apenas marcabas tu primera
materia. **Ese Kit ya no tiene dónde ir.**

Lo que sí existe es el **Kit de ingreso de la portada**, y tiene un agujero
real: la tarjeta «Glosario universitario» promete «qué es una cursada, un final,
una promoción, una correlativa» y lleva a `quienes/`, que es la página de la
agrupación. **La palabra «glosario» aparece una sola vez en todo el código: en
la tarjeta que lo promete.** Es una promesa incumplida en la portada, dirigida
justo al ingresante que es el público del 21. Escribir ese glosario es trabajo
pendiente y sin fecha asignada.

## Decisiones pendientes — ✅ cerradas el domingo 6

**Las cuatro están contestadas.** Las tres que quedaban se cerraron hoy y las
tres están hechas y publicadas.

1. ~~**¿Quién actualiza los horarios en marzo?**~~ ✅ **Contestada el 6/9: no
   van.** «Esa tarea se revisará el año que viene, cuando se tengan.» O sea que
   los horarios **salen del cronograma del 21** y el jue 10 – vie 11 queda
   libre. Lo que había detrás de la pregunta sigue en pie para marzo: unos
   horarios propios que nadie actualice mienten el año entero, así que cuando
   se retome, primero el nombre de quien los mantiene y después el código.
2. ~~**¿Qué muestra la portada el 21?**~~ ✅ **Contestada el 5/9, y había un
   bug detrás.** El lugar de la alarma no queda vacío: lo ocupa lo próximo de la
   agenda. Pero ese renglón elegía mal —ordenaba por `fecha_desde`, así que
   ganaba siempre lo más viejo— y el 21 iba a decir «Hoy · Desarrollo de
   seminarios de 2.º cuatrimestre», un período que arrancó el 18/8 y termina el
   21/11, tapando «Día del estudiante». Arreglado: ahora dice **«Hoy · Día del
   estudiante»**. No era solo el 21: del 18/8 al 21/11 ese renglón mentía todos
   los días sin alarma.
3. ~~**¿Fechas conserva el tiempo real?**~~ ✅ **Contestada el 6/9: se refresca
   al volver.** Hecho y publicado. Fechas era la única pantalla que cargaba la
   librería grande de Supabase por UNA función, `db.channel(...)`: 212.718 bytes
   por eso. Ahora usa el cliente chico (6.357) y vuelve a pedir los datos cuando
   la pestaña se hace visible o el teléfono devuelve la página al tocar «atrás»,
   con un freno de 15 segundos. El JS de la pantalla pasó de 287 KB a 79. Lo que
   se pierde: quien tenga Fechas abierta **en ese momento** ve la novedad al
   volver a la pantalla y no al instante.
4. ~~**El texto de la pestaña «Plan completo»**~~ ✅ **Contestada el 6/9: dice
   «Plan».** Hecho y publicado. Medido con las cuatro pestañas a la vista: en
   375 px cada una recibe 78 px de texto y «Plan» ocupa 41; en 320 px reciben 64
   y la palabra más ancha pasa a ser «FINALES», con 62,8. **Queda un píxel de
   margen**: cualquier palabra nueva en esa fila se mide antes de escribirla.

**Y se cerró de paso una decisión de contenido que estaba anotada arriba:**
«Contacto de las cátedras» (ficha 33 de Info útil) ya no lleva al PDF de Drive
sino a `/catedras/`. El dato está cambiado en la base. Trajo código atrás: todas
las fichas se dibujaban como enlaces de afuera —pestaña nueva y «↗»—, y ahora la
regla la decide el enlace (con `http://` va afuera; sin eso, adentro de la app).
En el navegador de Instagram, que es el navegador real de esta app, abrir una
pantalla propia en pestaña nueva rompe el botón de volver.

## Lo que depende de Máximo

| Qué | Para cuándo |
|---|---|
| **Los avisos al celular: quedan dos pasos.** ~~(1) Correr `sql/tabla-avisos.sql`~~ **✅ hecho el 20/9/2026**, verificado contra la base: las dos tablas, las dos columnas de `publicaciones`, las tres funciones, el disparador, el índice y RLS prendido sin policies. Probado por la API real: guardar un timbre sin cuenta anda, leer la tabla desde afuera da «permission denied», un endpoint inventado se rechaza. **El orden importaba:** el panel manda `avisar` en cada guardado, así que subir la v68 con esa columna sin existir dejaba el panel sin poder guardar **ninguna** publicación. Ya no puede pasar. (2) En **Edge Functions** subir `supabase/functions/avisos/index.ts` y cargar los tres secretos: `VAPID_PRIVADA` (la que te pasé aparte, **no está en el repositorio y no hay otra copia**), `VAPID_PUBLICA` (la misma que está en `config.js`) y `VAPID_CONTACTO` (un correo del equipo). (3) Pegar el bloque del reloj que está al final de `sql/tabla-avisos.sql`, reemplazando la clave de servicio. **Probarlo desde un celular de verdad**, que es lo único que no se puede probar desde acá. **Cerrado en parte el 27/9.** El (2) estaba hecho y **el (3) lo hizo Claude**: el reloj corre cada hora, sin la clave de servicio escrita en el cron (ver «La sesión 1» en el replanteo). **Lo que queda es de Máximo y es una sola cosa:** en Edge Functions -> Secrets, `VAPID_PRIVADA` tiene cargada la clave **pública** en vez de la privada, y por eso no salió nunca un aviso. Cargar la privada de verdad, la que se pasó aparte. **No generar un par nuevo**: deja afuera a los 93 teléfonos ya suscriptos | **ya**: es lo único que frena los avisos |
| ~~Correr `sql/tabla-registro.sql` de nuevo~~ | ✅ hecho. Verificado el 5/9 contra la base: entran los cuatro hitos (9 anotados) |
| **Etiquetar los links de Instagram** con `?de=`. Ver «Las etiquetas de campaña» abajo: no hay nada que generar, el link se escribe a mano | antes del 21 |
| **Cargar los primeros posteos en la pestaña 📸 del panel.** Sin eso la grilla «EN INSTAGRAM» del inicio no aparece: no falla, se esconde. Son tres campos por posteo (link, placa, qué dice la placa) y se ven los seis más nuevos | antes del 21 |
| Mirar la solapa **Registro** y el campo **«¿Alimenta la alarma?»** en el panel | cuanto antes |
| **Revisar las nueve categorías del mapa de riesgo** en `mapa/capas.js`: las escribió Claude, no la cátedra. El `nombre` se cambia cuando sea; el `id`, nunca una vez que haya reportes | antes del 21 |
| **Decidir quién del equipo modera el mapa** (pestaña 🗺 del panel). Sin moderación no aparece ningún punto | antes de la primera práctica |
| **Faltan dos GeoJSON, no cinco** (corregido el 17/9 a la noche): `peligrosidad.geojson` y `movilidad.geojson`. Ya están cargados y andando `hidrico`, `industrial`, `renabap` y `contencion`. Van en `mapa/datos/` con las tres reglas de `mapa/datos/LEEME.md`: en lat/long (WGS84), menos de 500 KB cada uno y recortados a los tres partidos. Sin ellos esas dos capas existen pero no muestran nada | cuando estén |
| **La fuente de las dos capas que faltan** (organismo y año). Va en `fuente` de `mapa/capas-base.js` y sale en cada ficha. **Movilidad sigue con `fuente:''`**, y un polígono sin fuente es una afirmación sin firma | con los archivos |
| ~~La dirección de Aulas Web~~ | ✅ **entregada el 13/9 y publicada:** `https://aulaswebgrado.ead.unlp.edu.ar/`. Está en el índice del pie de las doce pantallas. Los sistemas ahora son cuatro y el orden no es alfabético: primero los dos donde se entra con usuario y contraseña —SIU y Aulas Web—, después las dos instituciones |
| ~~Prender *Leaked password protection*~~ | ❌ **No se puede: es de plan Pro.** Cerrado el 5/9. **NO apagar el alta de cuentas**: el registro de estudiantes es a propósito, ya está hecho en `mi/`, y es lo que va a permitir personalizar la app |
| ~~Confirmar el mail con tildes de «Promoción y prevención en audiología»~~ | ✅ confirmado el 5/9: era un error de tipeo. Ya publicado sin tildes. **Falta escribirle una vez** para saber si la casilla existe |
| ~~Los mails de las cátedras~~ | ✅ entregados el 4/9 |
| ~~Los tres PDFs del plan de estudios~~ | ✅ entregados el 4/9, y **decidido el 6/9: no se publican.** El plan se muestra como página —ya existía— y ahora además se imprime. Los archivos quedan afuera del repositorio |
| ~~Los PDFs de los materiales de estudio~~ | ✅ entregados el 5/9, seis días antes. Ya publicados en `estudiemos/tripticos/` |
| ~~Tres contactos por carrera para Avisanos~~ | ✅ **cerrado el 13/9: quedan en dos y está bien.** Trabajo Social 4 (con Maxi), Tecnicatura 2, Fonoaudiología 2. **No hay más gente disponible**, y los que faltan se incorporan a fin de año, de cara al ingreso 2027. Con dos por carrera funciona: no es una tarea pendiente del 21 |

### Las etiquetas de campaña (13/9)

El 13/9 quedó claro que esto se había entendido como una herramienta que
faltaba construir. **No hay nada que generar.** La etiqueta es texto que se
escribe al final de la dirección, a mano, en el momento de programar la
publicación:

```
https://bolivar-con-vos.vercel.app/?de=dia-del-estudiante
```

Eso es todo. `?de=` y un nombre. La app lo lee en `deDondeVino()` de `app.js`,
lo guarda con la visita y aparece en la solapa **Registro** del panel.

**Tres reglas y una trampa:**

- **Solo minúsculas, números y guiones.** El código limpia todo lo demás y
  recorta a 40 caracteres. `?de=promoción` se guarda como `promocin`: los
  acentos y los espacios **desaparecen sin avisar**. Nunca una tilde, nunca
  una ñ, nunca un espacio.
- **Un nombre distinto por publicación.** Si dos posteos llevan la misma
  etiqueta, se suman y no se sabe cuál funcionó. Si dos llevan la misma a
  propósito —una historia y el posteo del mismo tema—, que sea porque querés
  medirlos juntos.
- **La etiqueta va después del `?` y antes del `#`.** Sirve en cualquier
  pantalla, no solo en la portada, y conviene: el link de cada publicación
  tiene que caer **donde está la cosa de la que habla**, no siempre en el
  inicio. La forma es
  `https://bolivar-con-vos.vercel.app/glosario/?de=que-es-una-promocion#promocion`.
- **La trampa:** sin etiqueta **la visita se cuenta igual**. O sea que el
  registro no va a mostrar un hueco ni un error: va a mostrar visitas sin
  origen, y eso se ve recién cuando lo mirás. Un link sin etiquetar no falla,
  solo no informa.

**Lo que falta es la lista de publicaciones de la campaña**, que no está
escrita en ningún archivo de este repositorio. Cuando esté, se escribe una
etiqueta por publicación y se pegan los links armados. Eso no es trabajo de
código: se puede hacer el 18, el 19 o el 20.

## Cómo se trabaja

- **Una variable de CSS no está bien porque esté escrita en el archivo: está
  bien si el navegador la resuelve.** El 4/9 se descubrió que `--letra-mini`
  llevaba un día sin existir en la app, aunque el archivo la tenía: un comentario
  mal cerrado en el commit de tipografía hacía que el parser descartara esa
  declaración y solo esa. Catorce lugares quedaron heredando el tamaño de al
  lado. **No se detecta leyendo el archivo ni contando líneas: se detecta
  midiendo.** Con una sonda alcanza:
  `s=document.createElement('span'); s.style.fontSize='var(--letra-mini)'`
  puesta en la raíz — si mide 16px, la variable no existe.
- **Una sesión, un objetivo, un commit.** El objetivo se dice antes de empezar.
- **Nada de «revisá toda la app» en una sesión corta.** Las auditorías amplias
  son lo más caro que existe.
- **Archivos grandes, por partes.** `estilos.css` 143 KB, `index.html` 54 KB,
  `LEEME.md` 50 KB, `panel/index.html` 109 KB. Nunca enteros: por selector o por
  pantalla.
- **Se publica con `git push`**, y va derecho a `main` porque es lo que Vercel
  mira. Antes de pushear, comprobar que sea un avance limpio.
- **Se publica sin preguntar** (decidido el 3/9): no hace falta pedir permiso
  para cada push. Pero **se publica lo que se probó corriendo, no lo que se
  leyó**. Hay dos redes, y conviene usar las dos: levantar el servidor de
  `HttpListener`, abrir la pantalla y mirar consola y comportamiento; y
  **correr la lógica en Node** (esta máquina tiene `node v24.19.0` y
  `python 3.14.7`, aunque acá dijera que no hasta el 20/9/2026). Node es la
  única forma de probar el panel y Mi perfil **sin loguearse**: se copia la
  función a un archivo aparte y se le arma un `document`, un `db` y un
  `localStorage` de mentira. Así se probaron las vistas de Instagram y, el
  20/9, las 92 comprobaciones de los avisos. Lo que no se pueda verificar así se comitea, se avisa y **no
  se sube**. Pesa por lo de acá abajo: quien ya tiene la app se lleva la versión
  vieja en la primera carga, así que un error publicado no se arregla al
  instante ni revirtiéndolo enseguida.
- **Ojo el día del lanzamiento:** el service worker sirve la versión guardada en
  la primera carga y la nueva recién en la segunda. **Todo tiene que estar
  arriba el 20, no el 21.**
- Las limitaciones de esta máquina (heredocs que se rompen, servidor de prueba
  con `HttpListener`, el panel de vista previa que no dibuja con la ventana
  minimizada ni entrega eventos `scroll`) están en la memoria del proyecto, no
  acá. **Node sí hay**, ver arriba.
- **La base se puede mirar desde acá.** El conector de Supabase está autorizado
  para el proyecto `kcgewgelfgyndbszfdep`. Para leer, directo. Para **ensayar un
  SQL sin dejarlo puesto**, mandarlo envuelto en `begin; … rollback;` con un
  bloque `do $$ … $$` que levante `raise exception` si algo no cumple, y
  **después verificar con un `select` que no quedó nada**. Lo que el conector no
  puede: Authentication (SMTP, Site URL) ni los secretos de Edge Functions.
