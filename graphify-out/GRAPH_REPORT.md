# Graph Report - bolivar-con-vos  (2026-12-31)

## Corpus Check
- 192 files · ~453,644 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .geojson 4, .bin 3)

## Summary
- 1691 nodes · 2685 edges · 176 communities (116 shown, 60 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 131 edges (avg confidence: 0.85)
- Token cost: 349,538 input · 0 output

## Graph Freshness
- Built from commit: `d5654692`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- La carrera se elige una vez (bolivar-carrera-v2)
- Pantalla Mi año (carrera)
- tabla-anotados.sql
- Pantalla Info útil (trámites y FAQ)
- app.js
- avisanos.js
- pintarFinal (preparación de final)
- leer-programa.js
- Mi perfil (mi/index.html)
- manifest.json
- carreraActual
- arsenal.js
- estudiemos/portada.js
- htmlNovedades
- Las propuestas
- pintarNav
- ficha.js
- pantallaMiCuenta
- tabla-avisanos.sql
- tabla-registro.sql
- fecha-al-calendario.js
- riesgo.js
- PROMPT-FONOTECA.md
- Component
- LEEME · La Bolívar con vos
- Mails de las cátedras · material en crudo
- CASOS (audiogramas clínicos con diagnóstico escrito)
- tabla-cursada.sql
- El molde para armar una ficha de estudio
- vistaAvisanos (contactos y consultas)
- fondo-red.js
- Sección Instagram (posteos_ig)
- vistaAgenda (publicaciones)
- vistaRegistro (resumen de uso)
- El Trayecto Optativo: qué tiene que decir la pantalla
- tabla-organizador.sql
- pintar() (cuenta de las 120 horas por área)
- Pantalla Estudiemos (landing de herramientas)
- tabla-respaldos.sql
- tabla-riesgo.sql
- pintarAccesos
- pintarKit
- Chat y botón «Avisanos»
- voy.js
- leer-analitico.js
- El molde para pedirle diseño a una IA
- tabla-guia.sql
- abrirFicha / cerrarFicha (detalle de trámite)
- Bitácora · La Bolívar con vos
- tabla-quienes.sql
- invitarAInstalar
- capas.js
- tabla-consejo.sql
- Cómo sumar algo al Arsenal
- capas-base.js
- Las capas de base del mapa de riesgo
- convertir.ps1
- unir.ps1
- Prompt para abrir una sesión de código (17/9 en adelante)
- persistir (guardado local de trayectoria)
- crearCliente
- movimiento.js
- localStorage bolivar-carrera-resumen
- lib/feriazo.js
- Detalle de publicación (?id=)
- avisos/index.ts
- tabla-avisos.sql
- tarjeta-avance.js
- tabla-feriazo.sql
- session-start.sh
- pomodoro.js
- huella.js
- tabla-buzon.sql
- tabla-catedras.sql
- tabla-materiales.sql
- tabla-posteos-ig.sql
- HISTORIAL-SW.md
- Estética serigrafía
- pintarAvisos
- Glosario (texto en el HTML, tres puertas)
- Versión del service worker (sw.js vNN)
- El buscador mira toda la app
- parciales.js
- visor.js
- tabla-seguridad.sql
- tabla-publicaciones.sql
- public.campana_leidas
- vistaProgramas (programas de materias)
- Evaluación de la app y plan hacia 2027
- congreso.js
- tabla-congreso.sql
- sesionActual
- leer-aviso.js
- compartido.js
- Curaduría y lluvia de ideas sin Claude
- tabla-mi-ano.sql
- revisar-ficha.mjs
- arreglo-rls-rendimiento.sql
- arreglo-seguridad-11-10.sql
- mis-parciales/mis-parciales.js
- lib/mis-parciales.js
- montar
- previa/previa.js
- pruebas
- prenderAvisos
- empezarRecorrido
- tabla-ingresantes.sql
- anotar
- Prompts para las sesiones hacia las elecciones (24/9 al 6/11)
- cuandoEnBandeja
- desfase.js
- cartografias.js
- tabla-cartografias.sql
- leer.js
- referencias.js
- buscar (buscador de trámites, FAQ y cátedras)
- Pantalla Quiénes somos
- buscador.js
- programas.js
- estatico.mjs
- armar-datos.mjs
- inicio/portada.js
- package.json
- apertura.js
- dibujar
- base-de-mentira.mjs
- Pantalla El Consejo Directivo
- fotos-quienes.js
- ingreso.js
- js/congreso.js
- accesos.js
- inicio/estado.js
- pintarCalendario
- hoy.js
- vistaGuia
- js/instagram.js
- tramites.js
- utilidades.js
- pintarInstagram
- secciones.js
- tabla-previa.sql
- vistaAvisanos
- vistaCatedras
- categorias-materiales.js
- vistaConsejo
- pintarAvisanos
- vistaIngresantes
- vistaAgenda
- js/estado.js
- vistaRegistro
- semana.js
- materias.js
- public.guardar_semana
- recomendados.js
- tabla-grupos.sql

## God Nodes (most connected - your core abstractions)
1. `dibujar()` - 21 edges
2. `pintarNav()` - 20 edges
3. `Pantalla Mi año (carrera)` - 19 edges
4. `Pantalla Inicio` - 17 edges
5. `abrir()` - 15 edges
6. `public.guardar_semana()` - 15 edges
7. `pintar()` - 14 edges
8. `elegir()` - 13 edges
9. `actualizar()` - 12 edges
10. `arrancar()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `5. Registrar` --references--> `traerCatalogo()`  [INFERRED]
  .claude/skills/hacer-ficha/SKILL.md → estudiemos/portada.js
- `Pantalla Anatomofisiología (guía de materia)` --calls--> `conPaciencia()`  [EXTRACTED]
  anatomo/index.html → app.js
- `Patrón memoria local + conPaciencia (lectura con caché)` --conceptually_related_to--> `conPaciencia()`  [INFERRED]
  quienes/index.html → app.js
- `Pantalla El Consejo Directivo` --calls--> `guardarEnMemoria()`  [EXTRACTED]
  consejo/index.html → app.js
- `Patrón memoria local + conPaciencia (lectura con caché)` --conceptually_related_to--> `guardarEnMemoria()`  [INFERRED]
  quienes/index.html → app.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Herramientas de Estudiemos** — estudiemos_index, estudiemos_fichas_index, estudiemos_fonoteca_index, anatomo_index [EXTRACTED 1.00]
- **Lectura con memoria local y paciencia** — app_memoriade, app_conpaciencia, app_guardarenmemoria, quienes_index, consejo_index, anatomo_index, catedras_index, tramites_index, estudiemos_index [EXTRACTED 1.00]
- **Flujo de respaldo de la trayectoria con código** — carrera_index_persistir, carrera_index_subirrespaldo, carrera_index_pintarrespaldo, carrera_index_pedircodigo, rpc_respaldos [EXTRACTED 1.00]
- **Decisiones tomadas por el navegador de Instagram** — bitacora_navegador_instagram, bitacora_movimiento_js, bitacora_explicarerror, bitacora_service_worker_version, bitacora_lanzamiento_21_septiembre [INFERRED 0.85]
- **Preparación de final (Estudiemos)** — carrera_index_pintarfinal, carrera_index_vistanueva, carrera_index_vistapreparacion, carrera_index_pomodoro, tabla_preparaciones, tabla_programas [INFERRED 0.85]
- **Pantallas que muestran publicaciones de la agenda** — tabla_publicaciones, index_proximodelaagenda, index_calendario_mes, agenda_index_traer, agenda_index_detalle_publicacion, carrera_index_vistanueva [INFERRED 0.85]
- **El Panel edita el contenido que leen las pantallas públicas** — panel_index, tramites_index, quienes_index, consejo_index, anatomo_index, catedras_index, estudiemos_index [INFERRED 0.95]

## Communities (176 total, 60 thin omitted)

### Community 0 - "La carrera se elige una vez (bolivar-carrera-v2)"
Cohesion: 0.14
Nodes (12): Versión 2.0 de AI Studio (React + Tailwind), La carrera se elige una vez (bolivar-carrera-v2), Congelamiento de código (16-17/9), El embudo del 21 (hitos y origen de Instagram), Lanzamiento 21 de septiembre (Día del Estudiante), anotar(): registro de visitas, búsquedas y errores, Riel deslizable de herramientas de Estudiemos, Vercel (bolivar-con-vos.vercel.app, publica con push a main) (+4 more)

### Community 1 - "Pantalla Mi año (carrera)"
Cohesion: 0.21
Nodes (11): Pantalla Agenda (Fechas y novedades), Pantalla Mi año (carrera), Vista plan (Mi año), estilos.css, icono(), iconoDeCategoria(), Pantalla Inicio, lib/supabase.js (cliente Supabase completo) (+3 more)

### Community 2 - "tabla-anotados.sql"
Cohesion: 0.29
Nodes (6): public.anotable(), public.anotados, public.anotados_contacto, public.anotados_totales, public.anotados_totales_calc(), public.anotarme()

### Community 3 - "Pantalla Info útil (trámites y FAQ)"
Cohesion: 0.14
Nodes (16): anotarBusqueda(), errorEnCastellano(), explicarError(), mostrarError(), normalizar(), parametro(), Pantalla Cátedras, vistaCatedras (+8 more)

### Community 4 - "app.js"
Cohesion: 0.06
Nodes (31): aplicarTema(), avisarMostrandoGuardado(), avisarNoSePudoActualizar(), AVISOS_POR_DEFECTO, cajaDelAviso(), CARRERAS_APP, cuentaGuardada(), desdeCuando() (+23 more)

### Community 5 - "avisanos.js"
Cohesion: 0.21
Nodes (21): abrir(), buscar(), cerrar(), comoSeEscribe(), contactosDe(), decir(), enlaceDe(), fichaHTML() (+13 more)

### Community 6 - "pintarFinal (preparación de final)"
Cohesion: 0.18
Nodes (11): guardarPrep, pintarFinal (preparación de final), pintarMapa, Pomodoro de estudio, verPestana (pestañas plan/mapa/todo/final), Vista preparar final (Estudiemos), Vista mapa de correlativas, vistaNueva (nueva preparación) (+3 more)

### Community 7 - "leer-programa.js"
Cohesion: 0.24
Nodes (15): agruparReferencias(), buscarAnio(), buscarCodigo(), desdeTexto(), despegar(), digitos(), esRuido(), inicioDeReferencia() (+7 more)

### Community 8 - "Mi perfil (mi/index.html)"
Cohesion: 0.16
Nodes (14): explicarError() / errores en castellano, movimiento.js (entrarAlLlegar, encenderAlBajar), Webview de Instagram como navegador real, abrirHoja (ficha de materia), cargarCatedras, Bienvenida «La salida siempre es colectiva», mostrarBienvenida (una vez por día de estudio), pintarCuadro (animación de apertura) (+6 more)

### Community 9 - "manifest.json"
Cohesion: 0.09
Nodes (21): background_color, description, display, icons, id, lang, name, orientation (+13 more)

### Community 10 - "carreraActual"
Cohesion: 0.18
Nodes (10): armarBandeja(), avisoDeBandeja(), carreraActual(), carreraElegidaApp(), categoriaDePublicacion(), esParaMiCarrera(), juntarSeriesDeBandeja(), leerCarreraGuardada() (+2 more)

### Community 11 - "arsenal.js"
Cohesion: 0.18
Nodes (23): alFiltrar(), alMarcar(), armar(), arrancar(), avisar(), errorDeJSON(), esDeAfuera(), esNuevo() (+15 more)

### Community 12 - "estudiemos/portada.js"
Cohesion: 0.07
Nodes (35): 1. De dónde viene el contenido, 2. El nombre, 3. Camino A · Ficha de texto (a y b), 4. Camino C · Ficha con diseño propio (Claude Design), 5. Registrar, 6. Probar, 7. Cerrar, Hacer una ficha de Estudiemos (+27 more)

### Community 13 - "htmlNovedades"
Cohesion: 0.21
Nodes (13): abrir(), arrancar(), avisoLeido(), cuentaParaLaCampana(), guardarLeidas(), htmlNovedades(), itemDeBandeja(), juntarLeidas() (+5 more)

### Community 14 - "Las propuestas"
Cohesion: 0.17
Nodes (11): 1. Carga fácil de paros y grupos de estudio, 2. Anotarse a un grupo de estudio, 3. Calendario y avisos: que se revisen todos los días, 4. Época de parciales en Estudiemos, 5. Cartografía social del Gran La Plata, Cómo se anota, Descartadas, Las propuestas (+3 more)

### Community 15 - "pintarNav"
Cohesion: 0.17
Nodes (18): alarmaDeMesa(), esc(), escMulti(), hoyISO(), htmlEnlacesNav(), idDeLaAlertaVisible(), marcarModoIngreso(), marcarTitulos() (+10 more)

### Community 16 - "ficha.js"
Cohesion: 0.38
Nodes (10): aDom(), createElement(), dibujar(), esRico(), estiloTexto(), leer(), pasar(), rellenar() (+2 more)

### Community 17 - "pantallaMiCuenta"
Cohesion: 0.29
Nodes (3): pantallaMiCuenta(), pintarAfuera(), refrescar()

### Community 18 - "tabla-avisanos.sql"
Cohesion: 0.40
Nodes (4): freno_consultas, public.consultas, public.contactos, public.freno_consultas()

### Community 19 - "tabla-registro.sql"
Cohesion: 0.40
Nodes (3): freno_sucesos, public.freno_sucesos(), public.sucesos

### Community 20 - "fecha-al-calendario.js"
Cohesion: 0.19
Nodes (21): archivoICS(), bajarICS(), detalleDelEvento(), doblarRenglon(), escaparICS(), eventoICS(), horaNumeros(), htmlAgendarlo() (+13 more)

### Community 21 - "riesgo.js"
Cohesion: 0.07
Nodes (44): abrir(), aFila(), armarCapaBase(), armarMapa(), base(), bloquearDetras(), cambiarEstadoBase(), cargarBase() (+36 more)

### Community 22 - "PROMPT-FONOTECA.md"
Cohesion: 0.12
Nodes (16): Dónde vive, El navegador de Instagram, El orden, y por qué cada solapa tiene que poder salir sola, El volumen, si hay tonos, La Fonoteca: el simulador de práctica audiológica, La regla que va antes que todas, Lo que no se negocia, en todas las solapas, Nada copiado (+8 more)

### Community 23 - "Component"
Cohesion: 0.13
Nodes (15): crearMarcas(), avisar(), escribir(), leer(), poner(), tiene(), vacio(), get() (+7 more)

### Community 24 - "LEEME · La Bolívar con vos"
Cohesion: 0.67
Nodes (3): LEEME · La Bolívar con vos, Agrupación Simón Bolívar (Conducción del CEFTS, FTS-UNLP), Secciones de la app (Inicio, Info útil, Mi año, Estudiemos, Fechas, Perfil, ¿Quiénes somos?)

### Community 25 - "Mails de las cátedras · material en crudo"
Cohesion: 0.12
Nodes (15): 1er año, 1er año, 2do año, 2do año, 3er año, 3er año, 4to año, 4to año (+7 more)

### Community 26 - "CASOS (audiogramas clínicos con diagnóstico escrito)"
Cohesion: 0.50
Nodes (4): CASOS (audiogramas clínicos con diagnóstico escrito), devolucion / revision (corrección de respuestas), svgAudiograma, tipoCalculado (PTP, GAP y tipo de hipoacusia)

### Community 28 - "tabla-cursada.sql"
Cohesion: 0.48
Nodes (4): public.cursada, public.falta, public.preferencias, public.presente

### Community 29 - "El molde para armar una ficha de estudio"
Cohesion: 0.29
Nodes (6): Después de bajar el `.dc.html`, El molde para armar una ficha de estudio, Lo que no hay que pedirle a ninguno de los dos, Paso 1 · Para pegar en NotebookLM, Paso 2 · Para pegar en Claude Design, Qué hacer con lo que salga

### Community 30 - "vistaAvisanos (contactos y consultas)"
Cohesion: 0.67
Nodes (3): vistaAvisanos (contactos y consultas), Tabla Supabase consultas, Tabla Supabase contactos

### Community 31 - "fondo-red.js"
Cohesion: 0.19
Nodes (14): apagar(), armarTodo(), arrancar(), bucle(), Capa(), deLienzo(), esDeNoche(), marcarMedicion() (+6 more)

### Community 35 - "El Trayecto Optativo: qué tiene que decir la pantalla"
Cohesion: 0.29
Nodes (6): Cómo tiene que verse (lo que no se negocia), Dónde va a entrar, para que salga del tamaño correcto, El Trayecto Optativo: qué tiene que decir la pantalla, Las seis preguntas que la pantalla tiene que contestar, Lo que sabemos, y es poco, Por qué existe esta pantalla

### Community 38 - "Pantalla Estudiemos (landing de herramientas)"
Cohesion: 0.20
Nodes (11): Pantalla Anatomofisiología (guía de materia), bloqueModelo / sinFechas, Pantalla Fichas de estudio, Pantalla Fonoteca (práctica de audiogramas), Pantalla Estudiemos (landing de herramientas), llevarRiel / pintarFlechas (riel deslizable), Fonoteca oculta en Estudiemos (oculta:true, v71), vistaGuia (guía de materia Anatomo) (+3 more)

### Community 46 - "voy.js"
Cohesion: 0.25
Nodes (9): CATEGORIAS_CON_VOY, dejarContacto(), guardarVoy(), leerVoy(), limpiarVoy(), marcarVoy(), marcaVoy(), timbreDelTelefono() (+1 more)

### Community 47 - "leer-analitico.js"
Cohesion: 0.31
Nodes (10): carreraDelTexto(), emparejar(), filas(), iso(), leerAnalitico(), normal(), numeros(), parecido() (+2 more)

### Community 48 - "El molde para pedirle diseño a una IA"
Cohesion: 0.40
Nodes (4): Después de pegar lo que salga, El molde para pedirle diseño a una IA, Lo que NO hay que pedirle, Para copiar y pegar antes de cada pedido

### Community 54 - "invitarAInstalar"
Cohesion: 0.33
Nodes (6): anotarQueSeVio(), esiOS(), invitarAInstalar(), seDijoQueNo(), sePuedeInvitarAInstalar(), yaEstaInstalada()

### Community 55 - "capas.js"
Cohesion: 0.67
Nodes (3): capaRiesgo(), CAPAS_RIESGO, nombreCategoriaRiesgo()

### Community 57 - "Cómo sumar algo al Arsenal"
Cohesion: 0.22
Nodes (8): 1. Copiá un bloque, 2. Los campos, 3. El porqué, 4. Los links: solo legales, 5. Las tres cosas que rompen el archivo, 6. Antes de subirlo, probalo, 7. Después de subirlo, Cómo sumar algo al Arsenal

### Community 58 - "capas-base.js"
Cohesion: 0.22
Nodes (5): CAMPOS_DESCRIPCION, CAMPOS_NOMBRE, CAPAS_BASE, sinTildes(), tipoDePunto()

### Community 59 - "Las capas de base del mapa de riesgo"
Cohesion: 0.33
Nodes (5): De dónde salieron los que están (17/9/2026), Las capas de base del mapa de riesgo, Los cinco archivos, Los scripts, en `herramientas/`, Tres reglas antes de dejar un archivo acá

### Community 60 - "convertir.ps1"
Cohesion: 0.28
Nodes (4): Anillo(), Num(), Props(), Txt()

### Community 61 - "unir.ps1"
Cohesion: 0.73
Nodes (5): Area(), Dentro(), Simplificar(), X(), Y()

### Community 64 - "persistir (guardado local de trayectoria)"
Cohesion: 0.25
Nodes (7): marcar (cambiar estado de materia), pedirCodigo (recuperar respaldo), persistir (guardado local de trayectoria), pintarRespaldo, Respaldo con código, subirRespaldo, RPC crear_respaldo / guardar_respaldo / traer_respaldo

### Community 65 - "crearCliente"
Cohesion: 0.60
Nodes (4): crearCliente(), consulta(), guardia(), pedir()

### Community 66 - "movimiento.js"
Cohesion: 0.60
Nodes (3): claveDeEntrada(), entrarAlLlegar(), revisar()

### Community 67 - "localStorage bolivar-carrera-resumen"
Cohesion: 0.24
Nodes (6): localStorage bolivar-carrera-resumen, abrirDialogo (asistente de carga por pasos), elegirCarrera, pintarProgreso, pintarTodo, pintarMiCursada

### Community 68 - "lib/feriazo.js"
Cohesion: 0.09
Nodes (22): montarFeriazoCarga(), avisar(), htmlPendiente(), pintarFormulario(), pintarLista(), traer(), achicarFotoFeriazo(), altoFeriazo() (+14 more)

### Community 69 - "Detalle de publicación (?id=)"
Cohesion: 0.24
Nodes (10): Detalle de publicación (?id=), dibujar (agenda agrupada por mes), montarCal (calendario), pintarBajarTodo, refrescarAlVolver, traer (publicaciones), Calendario del mes (Inicio), pintarFilaCarrera (+2 more)

### Community 70 - "avisos/index.ts"
Cohesion: 0.08
Nodes (19): atender(), Aviso, avisosDeEventos(), avisosDeFinales(), avisosDelBuzon(), avisosDeMesas(), avisosDeNovedades(), Canal (+11 more)

### Community 71 - "tabla-avisos.sql"
Cohesion: 0.20
Nodes (4): public.avisos_enviados, public.avisos_pases, public.avisos_suscripciones, publicaciones_avisar_at

### Community 73 - "tarjeta-avance.js"
Cohesion: 0.52
Nodes (6): aBlob(), compartir(), dibujar(), esperarLaFuente(), tamanoQueEntra(), tramaDePuntos()

### Community 74 - "tabla-feriazo.sql"
Cohesion: 0.28
Nodes (11): al_sumar_feriazo, al_sumar_feriazo_producto, al_tocar_feriazo, feriazo_instagram_unico, feriazo_por_dueno, feriazo_productos_por_emprendimiento, public.feriazo, public.feriazo_productos (+3 more)

### Community 76 - "pomodoro.js"
Cohesion: 0.21
Nodes (21): cerrarHoja(), abrir(), arrancar(), cambiarPreset(), despertar(), despertarAudio(), guardar(), hoyEs() (+13 more)

### Community 77 - "huella.js"
Cohesion: 0.83
Nodes (3): anotar(), escribir(), leer()

### Community 78 - "tabla-buzon.sql"
Cohesion: 0.14
Nodes (7): buzon_al_moderar, public.buzon_categorias, public.buzon_pedidos, public.buzon_totales, public.buzon_totales_calc(), public.es_comunicacion(), public.modera_buzon()

### Community 91 - "parciales.js"
Cohesion: 0.48
Nodes (6): atajos(), carrera(), contarGrupos(), guardar(), leer(), pintar()

### Community 95 - "visor.js"
Cohesion: 0.15
Nodes (35): acercar(), atar(), bajar(), cajaVisible(), cargarVista(), colorCss(), compilar(), correr() (+27 more)

### Community 101 - "vistaProgramas (programas de materias)"
Cohesion: 0.33
Nodes (6): PLANES (PLAN_TS, PLAN_TGCR, PLAN_FONO), leerPrograma (lib/leer-programa.js), textoDelPdf, vistaProgramas (programas de materias), vistaProgramasPDF (carga masiva desde PDF), Tabla/bucket Supabase programas

### Community 102 - "Evaluación de la app y plan hacia 2027"
Cohesion: 0.08
Nodes (24): 1. Lo que dice el registro, 2. Qué anda, 3. Qué no anda, 4. Lo urgente: esta semana (9 al 15/11), 5. Objetivo 1: que la app le sirva a quien entra en 2027, 6. Objetivo 2: el salto de escala, 7. Cronograma de acá a febrero, 8. Lo que necesita a Máximo (+16 more)

### Community 104 - "congreso.js"
Cohesion: 0.19
Nodes (26): abrirHoja(), abrirLoQuePideElEnlace(), ahoraEnLaPlata(), botonYoutube(), cargarMuro(), diaLindo(), estadoDe(), etiquetaEstado() (+18 more)

### Community 105 - "tabla-congreso.sql"
Cohesion: 0.29
Nodes (7): al_tocar_congreso_mesa, public.congreso_apoyar(), public.congreso_intervenciones, public.congreso_intervenir(), public.congreso_mesas, public.congreso_muro(), public.congreso_votos

### Community 106 - "sesionActual"
Cohesion: 0.33
Nodes (6): esDelEquipo(), sesionActual(), Pantalla Panel (administración del equipo), panel() arranque y control de sesión, Tabla Supabase guardados, botonGuardar (guardados del usuario)

### Community 107 - "leer-aviso.js"
Cohesion: 0.29
Nodes (16): aISO(), bajarGritos(), buscarFecha(), buscarHora(), buscarLugar(), conAnio(), fechaValida(), leerAviso() (+8 more)

### Community 109 - "Curaduría y lluvia de ideas sin Claude"
Cohesion: 0.22
Nodes (8): 1. El cargador: lo que va antes de todo pedido, 2. Molde de curaduría, 3. Molde de lluvia de ideas, 4. Cómo vuelve a Claude en quince líneas, 5. Lo que Gemini hace mal acá, siempre, 6. Con qué más se puede seguir cuando no hay tokens, 7. Lo que no se delega, ni acá ni en ningún lado, Curaduría y lluvia de ideas sin Claude

### Community 111 - "revisar-ficha.mjs"
Cohesion: 0.13
Nodes (11): aqui, correctas, cuenta, errores, f, masLarga, nunca, ojos (+3 more)

### Community 113 - "arreglo-seguridad-11-10.sql"
Cohesion: 0.25
Nodes (3): perfiles_cuidar_rol, public.freno_consultas(), public.freno_sucesos()

### Community 114 - "mis-parciales/mis-parciales.js"
Cohesion: 0.14
Nodes (24): abrirFormParcial(), abrirFormPregunta(), aEvento(), avisar(), carrera(), cerrarPractica(), compartir(), cursando() (+16 more)

### Community 115 - "lib/mis-parciales.js"
Cohesion: 0.29
Nodes (11): claveMateria(), cuantoFaltaParcial(), DIAS_PARCIAL, diasHastaParcial(), escParcial(), esFechaParcial(), fechaParcialLarga(), leerMisParciales() (+3 more)

### Community 116 - "montar"
Cohesion: 0.33
Nodes (8): aplicar(), guardar(), montar(), abrir(), cerrar(), pintarTira(), prenderMarcador(), pedirLetra()

### Community 117 - "previa/previa.js"
Cohesion: 0.31
Nodes (16): armarEquipo(), armarRonda(), confirmarUso(), contar(), dibujarCupon(), empezarSolo(), ganar(), jugarEnRonda() (+8 more)

### Community 118 - "pruebas"
Cohesion: 0.10
Nodes (19): run, jobs, pruebas, name, on, pull_request, push, permissions (+11 more)

### Community 119 - "prenderAvisos"
Cohesion: 0.25
Nodes (9): apagarAvisos(), clavePublicaEnBytes(), guardarElTimbre(), guardarGustosDeAvisos(), gustosDeAvisos(), prenderAvisos(), seBancanLosAvisos(), suscripcionDeEsteTelefono() (+1 more)

### Community 120 - "empezarRecorrido"
Cohesion: 0.36
Nodes (10): empezarRecorrido(), ir(), pintar(), teclas(), terminar(), ubicar(), __recorridoBuscar(), RECORRIDOS (+2 more)

### Community 122 - "anotar"
Cohesion: 0.20
Nodes (12): anotar(), anotarCarreraApp(), anotarError(), anotarHito(), avisarQueNoArranca(), contarTelefono(), contarVisita(), deDondeVino() (+4 more)

### Community 124 - "Prompts para las sesiones hacia las elecciones (24/9 al 6/11)"
Cohesion: 0.22
Nodes (8): Bloque común (va siempre), Búsqueda: permanencia y estudio, Fuera del código (para el chat común, no para una sesión de código), Los 15 días (20/10 al 3/11): sin código, Prompts para las sesiones hacia las elecciones (24/9 al 6/11), Semana 1 (28/9 al 4/10): el buzón y la bandeja, Semana 2 (5/10 al 11/10): llegar a más, Semana 3 (12/10 al 18/10): cerrar y probar

### Community 125 - "cuandoEnBandeja"
Cohesion: 0.47
Nodes (6): cuandoEnBandeja(), fechaLinda(), isoVecino(), partesFecha(), rangoLindo(), traerNovedades()

### Community 126 - "desfase.js"
Cohesion: 0.70
Nodes (4): atajar(), curar(), recargar(), yaSeIntento()

### Community 127 - "cartografias.js"
Cohesion: 0.06
Nodes (82): abrir(), abrirFicha(), abrirFoto(), actualizar(), alBorrarseEnVivo(), alCambiarEnVivo(), alTocarMapa(), aplicarBase() (+74 more)

### Community 129 - "tabla-cartografias.sql"
Cohesion: 0.13
Nodes (4): public.cartografia_elementos, public.cartografia_miembros, public.cartografia_referencias, public.cartografias

### Community 130 - "leer.js"
Cohesion: 0.44
Nodes (8): campos(), esc(), leer(), linea(), maquinas(), noEsta(), pintar(), preguntas()

### Community 133 - "buscar (buscador de trámites, FAQ y cátedras)"
Cohesion: 0.67
Nodes (3): buscar (buscador de trámites, FAQ y cátedras), pedirCatedras, Tabla Supabase tramites

### Community 134 - "Pantalla Quiénes somos"
Cohesion: 0.24
Nodes (9): conPaciencia(), guardarEnMemoria(), memoriaDe(), Pantalla Glosario universitario, subirFoto / achicarFoto (storage fotos), vistaQuienes (editor Quiénes somos), Pantalla Quiénes somos, Bucket Supabase fotos (+1 more)

### Community 135 - "buscador.js"
Cohesion: 0.15
Nodes (14): buscar(), entrada, GLOSARIO, listaRes, PALABRAS_DE_PANTALLA, pedirCatedras(), pedirFichas(), pedirMaterias() (+6 more)

### Community 136 - "programas.js"
Cohesion: 0.26
Nodes (14): CARRERAS_PANEL, contarTextosPanel(), escribirPrograma(), formularioPrograma(), verPrevia(), leerPrograma(), nombreDePdf(), subirPdf() (+6 more)

### Community 137 - "estatico.mjs"
Cohesion: 0.17
Nodes (8): AFUERA, archivos(), RAIZ, arboles, fallas, lista, paginas, sw

### Community 138 - "armar-datos.mjs"
Cohesion: 0.15
Nodes (8): aqui, dirModelos, manifiesto, partes, requerir, salida, trozos, vistas

### Community 139 - "inicio/portada.js"
Cohesion: 0.24
Nodes (10): acomodarLogo(), capaApertura, capaApp, capaBienvenida, diaDeEstudio(), guardar(), mostrarApp(), mostrarBienvenida() (+2 more)

### Community 140 - "package.json"
Cohesion: 0.18
Nodes (12): dependencies, acorn@8.19.2, playwright@1.63.0, name, private, scripts, estatico, pantallas (+4 more)

### Community 141 - "apertura.js"
Cohesion: 0.29
Nodes (10): apertura(), CUE, escala(), escalaActual(), pintarCuadro(), suaveAmbos(), suaveCuad(), suaveFinal() (+2 more)

### Community 142 - "dibujar"
Cohesion: 0.21
Nodes (8): abrirIndice(), acomodarIndice(), dibujar(), pintarCabeza(), vistaBuzon(), vistaPrevia(), vistaCartografias(), vistaRiesgo()

### Community 143 - "base-de-mentira.mjs"
Cohesion: 0.26
Nodes (10): entrarComoEquipo(), preparar(), SITIO, TABLAS, TIPOS, USUARIO, relativa(), abrir() (+2 more)

### Community 144 - "Pantalla El Consejo Directivo"
Cohesion: 0.27
Nodes (9): armarPosteos() (embed IG diferido), Conquistas con posteo (CONQUISTAS, v70), htmlConquistas() (línea por año), Pantalla El Consejo Directivo, Solapa «Los logros» del panel (logros de pagina_consejo), vistaConsejo (editor Consejo Directivo), Tabla Supabase pagina_consejo, DEL_ARMAZON (+1 more)

### Community 145 - "fotos-quienes.js"
Cohesion: 0.33
Nodes (10): achicarFoto(), borrarFoto(), escribirBloques(), escribirRedes(), leerBloques(), leerRedes(), montarFotos(), dibujar() (+2 more)

### Community 146 - "ingreso.js"
Cohesion: 0.53
Nodes (8): diasHasta(), engancharModoIngreso(), etapasDeIngreso(), htmlPasoIngreso(), leerDelTelefono(), papelesListos(), pasosTildados(), pintarModoIngreso()

### Community 147 - "js/congreso.js"
Cohesion: 0.36
Nodes (7): EJES_CONGRESO, escribirExpositores(), leerExpositores(), pintarMesasCongreso(), pintarModeracion(), placaVisible(), vistaCongreso()

### Community 148 - "accesos.js"
Cohesion: 0.43
Nodes (6): accesosDeIngreso(), bajadaDeCategoria(), engancharCambioDeCarrera(), herramientasDe(), pintarAccesos(), pintarFilaCarrera()

### Community 149 - "inicio/estado.js"
Cohesion: 0.25
Nodes (7): categorias, memoria, mesasCongreso, placas, preguntas, publicaciones, tramites

### Community 150 - "pintarCalendario"
Cohesion: 0.38
Nodes (6): pintarCalendario(), pintarElegido(), tarjetas(), pintarCarrusel(), ir(), soltar()

### Community 151 - "hoy.js"
Cohesion: 0.43
Nodes (4): htmlLoQueVas(), pintarHoy(), pintarProximo(), proximoDeLaAgenda()

### Community 152 - "vistaGuia"
Cohesion: 0.52
Nodes (6): escribirModulos(), escribirParejas(), leerModulos(), leerParejas(), vistaGuia(), verCuenta()

### Community 153 - "js/instagram.js"
Cohesion: 0.48
Nodes (6): codigoDePosteo(), formularioPosteo(), fotoPublica(), montarPlacas(), dibujar(), vistaInstagram()

### Community 154 - "tramites.js"
Cohesion: 0.38
Nodes (4): formularioFaq(), formularioTramite(), vistaFaq(), vistaTramites()

### Community 155 - "utilidades.js"
Cohesion: 0.38
Nodes (3): enlace(), nulo(), val()

### Community 157 - "secciones.js"
Cohesion: 0.40
Nodes (4): grupoDe(), GRUPOS, seccion(), SECCIONES_PANEL

### Community 158 - "tabla-previa.sql"
Cohesion: 0.22
Nodes (11): public.guardar_semanas(), previa_cupones_creado_idx, public.previa_anotar(), public.previa_config, public.previa_cupon_json(), public.previa_cupones, public.previa_ganar(), public.previa_mi_cupon() (+3 more)

### Community 159 - "vistaAvisanos"
Cohesion: 0.50
Nodes (4): CARRERAS_CONTACTO, formularioContacto(), TIPOS_CONTACTO, vistaAvisanos()

### Community 160 - "vistaCatedras"
Cohesion: 0.50
Nodes (4): catedrasCache, NOMBRE_CARRERA, pintarCatedras(), vistaCatedras()

### Community 161 - "categorias-materiales.js"
Cohesion: 0.50
Nodes (4): formularioMaterial(), TIPOS_MATERIAL, vistaCategorias(), vistaMateriales()

### Community 162 - "vistaConsejo"
Cohesion: 0.70
Nodes (4): escribirLogros(), leerLogros(), vistaConsejo(), verCuenta()

### Community 163 - "pintarAvisanos"
Cohesion: 0.67
Nodes (4): menosMovimiento(), pintarAvisanos(), esconderGlobo(), mostrarGlobo()

### Community 165 - "vistaIngresantes"
Cohesion: 0.50
Nodes (3): CARRERAS_INGRESO, filtroIngreso, vistaIngresantes()

### Community 169 - "vistaRegistro"
Cohesion: 0.83
Nodes (3): resumenDeVotos(), telefonosPorSemana(), vistaRegistro()

### Community 170 - "semana.js"
Cohesion: 0.33
Nodes (7): elegirCarrera(), elegirMaterias(), elegirVerano(), emergente(), pintar(), semana(), semanaVerano()

### Community 171 - "materias.js"
Cohesion: 0.32
Nodes (5): cargarPlanes(), materiaDeNombre(), palabrasDeMateria(), PLANES_DE_MATERIAS, todasLasMaterias()

### Community 174 - "recomendados.js"
Cohesion: 0.60
Nodes (4): elegirRecomendados(), GRUPOS_LME, pedirRecomendados(), pintarRecomendados()

## Knowledge Gaps
- **54 isolated node(s):** `Congelamiento de código (16-17/9)`, `anotar(): registro de visitas, búsquedas y errores`, `Prefijos de archivo (pantalla-, material-, texto-, idea-)`, `Estudiemos: material de los grupos de estudio`, `Vista plan (Mi año)` (+49 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 553 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **60 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pantalla Fonoteca (práctica de audiogramas)` connect `Pantalla Estudiemos (landing de herramientas)` to `pintarNav`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Are the 19 inferred relationships involving `dibujar()` (e.g. with `vistaAgenda()` and `vistaAvisanos()`) actually correct?**
  _`dibujar()` has 19 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Congelamiento de código (16-17/9)`, `anotar(): registro de visitas, búsquedas y errores`, `Prefijos de archivo (pantalla-, material-, texto-, idea-)` to the rest of the system?**
  _54 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `La carrera se elige una vez (bolivar-carrera-v2)` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Fonoteca oculta en Estudiemos (oculta:true, v71)` connect `Pantalla Estudiemos (landing de herramientas)` to `estudiemos/portada.js`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `abrir()` (e.g. with `geometriaUsable()` and `estado()`) actually correct?**
  _`abrir()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Pantalla Info útil (trámites y FAQ)` be split into smaller, more focused modules?**
  _Cohesion score 0.14166666666666666 - nodes in this community are weakly interconnected._