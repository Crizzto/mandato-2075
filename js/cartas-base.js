/* =====================================================================
   MANDATO 2075 — Cartas base (genéricas, sin fecha)
   1. Gabinete era moderna (2020–2060)
   2. Era postapocalíptica (2061–2150)
   3. Acertijos del Bufón
   4. Firulais, la mascota (azar) + cartas raras
   ===================================================================== */
(window.CARTAS = window.CARTAS || []).push(

/* ---------------------------------------------------------------
   1. GABINETE — ERA MODERNA (2020–2060)
   --------------------------------------------------------------- */

// Comandante Militar
{ id: "b_com_tanques", char: "comandante", window: [2020, 2060],
  text: "Necesitamos renovar los tanques. Los nuestros son más viejos que yo, y yo ya cobro pensión.",
  left:  { label: "Rechazar", def: -7, money: 7 },
  right: { label: "Aprobar compra", def: 14, money: -14 } },

{ id: "b_com_servicio", char: "comandante", window: [2020, 2060],
  text: "Propongo servicio militar obligatorio para todos los jóvenes de 18 años. Disciplina, señor.",
  left:  { label: "Ni hablar", pop: 7, def: -7 },
  right: { label: "Que se alisten", def: 14, pop: -14 } },

{ id: "b_com_ejercito_secreto", char: "comandante", window: [2020, 2060], once: true,
  text: "Puedo entrenar un batallón fantasma que no aparezca en ningún presupuesto. Si un día nos invaden, ellos responderán.",
  left:  { label: "Demasiado turbio", def: -7, pop: 4 },
  right: { label: "Hágalo", money: -14, pop: -7, add: ["ejercito_secreto"], result: "Oficialmente, ese batallón no existe." } },

{ id: "b_com_desfile", char: "comandante", window: [2020, 2060],
  text: "Un desfile militar subiría la moral. Tanques, aviones, fuegos artificiales. Los vecinos tomarán nota.",
  left:  { label: "Cancelarlo", def: -7, money: 7 },
  right: { label: "Gran desfile", pop: 7, def: 7, money: -14 } },

{ id: "b_com_frontera", char: "comandante", window: [2020, 2060],
  text: "Hay movimientos extraños en la frontera norte. Camiones sin placas, de noche. ¿Despliego tropas?",
  left:  { label: "Esperar", def: -7, money: 4 },
  right: { label: "Desplegar", def: 7, money: -7, pop: -4 } },

{ id: "b_com_drones", char: "comandante", window: [2025, 2060],
  text: "Los drones autónomos son más baratos que los soldados. Y no se quejan del rancho.",
  left:  { label: "Mantener humanos", pop: 7, money: -7 },
  right: { label: "Flota de drones", def: 14, pop: -7, money: -7 } },

{ id: "b_com_armisticio", char: "comandante", window: [2020, 2060], req: { status: ["guerra"] },
  text: "El enemigo propone un armisticio. Perderíamos territorio, pero la guerra terminaría mañana.",
  left:  { label: "Firmar la paz", def: -7, pop: 14, remove: ["guerra"], result: "Las campanas suenan. Los generales no aplauden." },
  right: { label: "Seguir peleando", def: 7, pop: -14, money: -7 } },

// Ministra de Salud
{ id: "b_sal_hospitales", char: "salud", window: [2020, 2060],
  text: "Los hospitales públicos están saturados. Hay pacientes en los pasillos. Necesito presupuesto ya.",
  left:  { label: "Más fondos", pop: 14, money: -14 },
  right: { label: "Que se arreglen", pop: -14, money: 7 } },

{ id: "b_sal_vacunacion", char: "salud", window: [2020, 2060],
  text: "Propongo exigir el esquema de vacunación completo para entrar a escuelas y oficinas.",
  left:  { label: "Voluntaria", pop: 7, money: -4, result: "Los antivacunas celebran. Los virus también." },
  right: { label: "Obligatoria", pop: -7, money: -7, remove: ["epidemia"] } },

{ id: "b_sal_cura", char: "salud", window: [2020, 2060], req: { status: ["epidemia"] },
  text: "Tenemos un tratamiento eficaz contra el brote. Producirlo en masa costará una fortuna.",
  left:  { label: "Producirlo", pop: 7, money: -14, remove: ["epidemia"], result: "Las curvas de contagio por fin bajan." },
  right: { label: "Esperar", pop: -7, money: 7 } },

{ id: "b_sal_reabrir", char: "salud", window: [2020, 2060], req: { status: ["cuarentena"] },
  text: "Los contagios bajaron por tercera semana seguida. ¿Levantamos la cuarentena?",
  left:  { label: "Aún no", pop: 4, money: -7 },
  right: { label: "Reabrir todo", money: 14, eco: -7, remove: ["cuarentena"], result: "Los tráficos regresan. Los cubrebocas, no." } },

{ id: "b_sal_azucar", char: "salud", window: [2020, 2060],
  text: "Un impuesto a las bebidas azucaradas reduciría la diabetes un 20%. Los refresqueros ya amenazan.",
  left:  { label: "Aplicarlo", money: 7, pop: -7 },
  right: { label: "No tocar", pop: 7, money: -7, result: "Los hospitales pagarán la cuenta después." } },

{ id: "b_sal_bunker", char: "salud", window: [2020, 2060], once: true,
  text: "Quiero un búnker médico subterráneo con filtros contra radiación y semillas. Por si el aire se vuelve irrespirable.",
  left:  { label: "Innecesario", money: 4, eco: -4 },
  right: { label: "Construirlo", money: -14, pop: -4, add: ["bunker"], result: "Ojalá nunca tengas que bajar." } },

{ id: "b_sal_mental", char: "salud", window: [2020, 2060],
  text: "La depresión es la epidemia silenciosa de esta década. Pido una red nacional de terapia gratuita.",
  left:  { label: "Aprobada", pop: 14, money: -14 },
  right: { label: "Más adelante", pop: -7, money: 4 } },

// Director Agrícola
{ id: "b_agr_transgenicos", char: "agricola", window: [2020, 2060],
  text: "Una corporación ofrece semillas transgénicas resistentes a la sequía. A cambio, quiere patentes exclusivas.",
  left:  { label: "Rechazarlas", eco: 7, money: -7 },
  right: { label: "Aceptarlas", money: 14, eco: -7, pop: -4 } },

{ id: "b_agr_agua", char: "agricola", window: [2020, 2060],
  text: "Los acuíferos se agotan. Propongo cobrar el agua a las industrias como si fuera oro.",
  left:  { label: "Cobrarla", eco: 14, money: -7 },
  right: { label: "Agua libre", eco: -14, money: 7 } },

{ id: "b_agr_granos", char: "agricola", window: [2020, 2060], req: { status: ["hambruna"] },
  text: "Puedo importar granos de emergencia. Los proveedores cobran como usureros, pero hay hambre.",
  left:  { label: "Importar", pop: 7, money: -14, remove: ["hambruna"], result: "Hay tortillas otra vez en las mesas." },
  right: { label: "Racionar", pop: -14, money: 4 } },

{ id: "b_agr_reforestar", char: "agricola", window: [2020, 2060],
  text: "Un millón de árboles en las laderas evitaría deslaves. Necesito brazos y dinero.",
  left:  { label: "Plantar", eco: 14, money: -7 },
  right: { label: "Mejor vivienda", eco: -7, pop: 7, money: 4 } },

{ id: "b_agr_langostas", char: "agricola", window: [2020, 2060],
  text: "Una plaga de langostas avanza hacia el sur. Puedo fumigar con pesticidas fuertes antes de que lleguen.",
  left:  { label: "Fumigar", eco: -14, money: 7 },
  right: { label: "Control biológico", eco: 7, money: -7, pop: -4 } },

{ id: "b_agr_carne", char: "agricola", window: [2028, 2060],
  text: "La carne cultivada en laboratorio ya es rentable. ¿Subsidiamos su producción?",
  left:  { label: "Subsidiar", eco: 14, money: -7, pop: -4 },
  right: { label: "Proteger ganaderos", pop: 7, eco: -7 } },

// Gobernador Interior
{ id: "b_gob_iva", char: "gobernador", window: [2020, 2060],
  text: "Las arcas están vacías. Puedo subir el IVA tres puntos y nadie lo notará. Bueno, todos lo notarán.",
  left:  { label: "Subirlo", money: 14, pop: -14 },
  right: { label: "No subir", money: -7, pop: 4 } },

{ id: "b_gob_metro", char: "gobernador", window: [2020, 2060],
  text: "Una nueva línea de metro uniría los barrios del oriente con el centro. Tardará cinco años.",
  left:  { label: "Construir", pop: 14, money: -14 },
  right: { label: "Postergar", pop: -7, money: 4 } },

{ id: "b_gob_fuerza_especial", char: "gobernador", window: [2020, 2060], once: true,
  text: "Puedo formar una unidad de élite leal solo a ti. Pagada en efectivo, sin preguntas.",
  left:  { label: "Formarla", money: -14, pop: -7, add: ["fuerza_especial"], result: "Hombres de negro vigilan tu puerta." },
  right: { label: "No la necesito", def: -4, pop: 4 } },

{ id: "b_gob_fondo", char: "gobernador", window: [2020, 2060], once: true,
  text: "Propongo apartar el 5% del presupuesto en un fondo de emergencia que nadie pueda tocar.",
  left:  { label: "Ahorrar", money: -14, pop: -4, add: ["fondo_emergencia"], result: "Un colchón para días negros." },
  right: { label: "Gastarlo ya", pop: 7, money: -4 } },

{ id: "b_gob_soborno", char: "gobernador", window: [2020, 2060],
  text: "Un alcalde fue grabado recibiendo sobornos en una caja de zapatos. Es de nuestro partido.",
  left:  { label: "Destituirlo", pop: 7, money: -7 },
  right: { label: "Protegerlo", pop: -14, money: 7 } },

{ id: "b_gob_camaras", char: "gobernador", window: [2020, 2060],
  text: "Los asaltos en carretera se duplicaron. Pido cámaras con reconocimiento facial en cada esquina.",
  left:  { label: "Instalarlas", def: 7, pop: -7, money: -7 },
  right: { label: "Policía de barrio", pop: 7, money: -7 } },

// Líder Religioso
{ id: "b_rel_templos", char: "religioso", window: [2020, 2060], once: true,
  text: "Si financias la reconstrucción de los templos, el pueblo rezará por ti. Y le costará más lincharte.",
  left:  { label: "Financiar", money: -14, eco: -4, add: ["templos"], result: "Las campanas repican con tu nombre." },
  right: { label: "Estado laico", pop: -7, money: 4 } },

{ id: "b_rel_ayuno", char: "religioso", window: [2020, 2060],
  text: "Propongo un día nacional de ayuno y oración por la paz.",
  left:  { label: "Decretarlo", pop: 7, money: -7 },
  right: { label: "Que sea opcional", pop: -7, money: 7 } },

{ id: "b_rel_comedores", char: "religioso", window: [2020, 2060],
  text: "Nuestros comedores alimentan a miles cada día. Pedimos exención total de impuestos.",
  left:  { label: "Concederla", pop: 7, money: -7 },
  right: { label: "Que paguen", money: 7, pop: -7 } },

{ id: "b_rel_profeta", char: "religioso", window: [2020, 2060],
  text: "Un predicador radical llena estadios anunciando el fin del mundo. Sus fieles empiezan a armarse.",
  left:  { label: "Arrestarlo", def: 7, pop: -14 },
  right: { label: "Tolerarlo", pop: 7, def: -7 } },

// Jefe de Inteligencia
{ id: "b_int_espias", char: "inteligencia", window: [2020, 2060],
  text: "Detectamos espías extranjeros en el Ministerio de Energía. ¿Los expulsamos o los alimentamos con datos falsos?",
  left:  { label: "Expulsarlos", def: 7, money: -7 },
  right: { label: "Desinformarlos", def: 7, money: 7, pop: -7, result: "Si esto se filtra, el escándalo será tuyo." } },

{ id: "b_int_mensajes", char: "inteligencia", window: [2020, 2060],
  text: "Puedo leer cada mensaje privado del país. Solo necesito tu firma en este papel.",
  left:  { label: "Firmar", def: 14, pop: -14 },
  right: { label: "Romper el papel", pop: 7, def: -7 } },

{ id: "b_int_romance", char: "inteligencia", window: [2020, 2060], once: true,
  text: "Tenemos fotos tuyas con alguien que no es tu cónyuge. Podemos enterrarlas... o dejar que la historia conmueva al pueblo.",
  left:  { label: "Enterrarlas", money: -7, def: -4 },
  right: { label: "Dejar que fluya", pop: -7, money: -4, add: ["romance"], result: "Las telenovelas no tienen nada que envidiarte." } },

// Embajador
{ id: "b_emb_tlc", char: "embajador", window: [2020, 2060],
  text: "Los vecinos proponen un tratado de libre comercio. Nuestros agricultores ya bloquean carreteras.",
  left:  { label: "Firmar", money: 14, pop: -7, eco: -4 },
  right: { label: "Rechazar", pop: 7, money: -7 } },

{ id: "b_emb_refugiados", char: "embajador", window: [2020, 2060],
  text: "Miles de refugiados piden asilo en la frontera sur. Huyen de una guerra que no es nuestra.",
  left:  { label: "Acogerlos", pop: 7, money: -14 },
  right: { label: "Cerrar frontera", def: 7, pop: -7 } },

{ id: "b_emb_cumbre", char: "embajador", window: [2020, 2060],
  text: "Nos invitan a una cumbre climática. Exigen recortar emisiones un 40% en diez años.",
  left:  { label: "Comprometerse", eco: 14, money: -14 },
  right: { label: "No ir", eco: -7, money: 7, pop: -4 } },

{ id: "b_emb_mediacion", char: "embajador", window: [2020, 2060], req: { status: ["guerra"] },
  text: "Un país neutral ofrece mediar en la guerra. Pide que reconozcamos nuestros errores en público.",
  left:  { label: "Aceptar", pop: -7, def: -7, remove: ["guerra"], result: "Tragas orgullo. Se callan los cañones." },
  right: { label: "Jamás", def: 7, money: -7 } },

// Director de Investigación
{ id: "b_inv_fusion", char: "investigacion", window: [2025, 2060],
  text: "Un reactor experimental podría darnos energía casi infinita. O explotar. Probablemente lo primero.",
  left:  { label: "Financiarlo", money: -14, eco: 7 },
  right: { label: "Demasiado riesgo", money: 4, eco: -4 } },

{ id: "b_inv_universidades", char: "investigacion", window: [2020, 2060],
  text: "Las universidades piden doblar su presupuesto. Nuestros mejores cerebros se van al extranjero.",
  left:  { label: "Doblarlo", pop: 7, money: -14 },
  right: { label: "Recortarlo", money: 7, pop: -7 } },

{ id: "b_inv_satelite", char: "investigacion", window: [2020, 2060],
  text: "Podemos lanzar nuestro primer satélite propio de observación climática y militar.",
  left:  { label: "Lanzarlo", eco: 7, def: 7, money: -14 },
  right: { label: "Rentar uno", money: 4, def: -7 } },

{ id: "b_inv_bacterias", char: "investigacion", window: [2020, 2060], req: { status: ["radiacion"] },
  text: "Desarrollé bacterias que comen material radiactivo. Aún no sé qué más comen.",
  left:  { label: "Liberarlas", eco: 7, pop: -7, remove: ["radiacion"], result: "La radiación baja. Desaparecen algunos gatos." },
  right: { label: "Más pruebas", money: -7, eco: -4 } },

// Vocera Ciudadana
{ id: "b_ciu_marcha", char: "ciudadana", window: [2020, 2060],
  text: "Medio millón de personas marchan por salarios dignos. Esperan que salgas al balcón a hablarles.",
  left:  { label: "Hablarles", pop: 14, money: -7 },
  right: { label: "Ignorarlos", pop: -14, money: 7 } },

{ id: "b_ciu_renta", char: "ciudadana", window: [2026, 2060],
  text: "Pedimos una renta básica universal. Las máquinas ya hacen nuestro trabajo; que también paguen nuestra comida.",
  left:  { label: "Aprobarla", pop: 14, money: -14 },
  right: { label: "Imposible", pop: -7, money: 7 } },

{ id: "b_ciu_maestros", char: "ciudadana", window: [2020, 2060],
  text: "Los maestros llevan tres semanas en huelga. Los niños ya olvidaron las tablas de multiplicar.",
  left:  { label: "Subir sueldos", pop: 7, money: -7 },
  right: { label: "Descontarles", money: 7, pop: -14 } },

{ id: "b_ciu_rentas", char: "ciudadana", window: [2020, 2060],
  text: "Las rentas subieron 300% en cinco años. Hay familias durmiendo en sus autos.",
  left:  { label: "Controlar rentas", pop: 14, money: -7 },
  right: { label: "Libre mercado", money: 7, pop: -7 } },

// Cónyuge Presidencial (vida personal, apoyo político)
{ id: "b_cny_gala", char: "conyuge", window: [2020, 2060],
  text: "Organicé una cena de gala con empresarios. ¿Me acompañas o vuelves a cenar frente a tu escritorio?",
  left:  { label: "Ir a la gala", money: 7, pop: -7, result: "La foto con los millonarios no cae bien." },
  right: { label: "Seguir trabajando", pop: 7, money: -7 } },

{ id: "b_cny_fundacion", char: "conyuge", window: [2020, 2060],
  text: "Quiero lanzar una fundación para huérfanos de guerra. Con mi nombre, claro.",
  left:  { label: "Apoyarla", pop: 7, money: -7 },
  right: { label: "No es momento", pop: -7, money: 4 } },

{ id: "b_cny_playa", char: "conyuge", window: [2020, 2060],
  text: "Llevas un año sin descansar. Una semana en la playa, por favor. Por los dos.",
  left:  { label: "Ir a la playa", pop: -7, money: -4, result: "Las fotos en traje de baño no ayudan." },
  right: { label: "Ni un día", pop: -4, money: 4, result: "Tus ojeras salen en todos los noticieros." } },

/* ---------------------------------------------------------------
   2. ERA POSTAPOCALÍPTICA (2061–2150)
   --------------------------------------------------------------- */

{ id: "b_pa_raciones", char: "agricola", window: [2061, 2150],
  text: "El agua potable alcanza para 40 días. Propongo raciones de dos litros por persona.",
  left:  { label: "Racionar", pop: -7, eco: 7 },
  right: { label: "Perforar más hondo", eco: -14, pop: 7, money: -7 } },

{ id: "b_pa_hidroponia", char: "agricola", window: [2061, 2150],
  text: "Puedo convertir los túneles del metro abandonado en granjas hidropónicas bajo luz LED.",
  left:  { label: "Construirlas", money: -14, eco: 7, remove: ["hambruna"], result: "Lechugas pálidas, pero lechugas." },
  right: { label: "No hay energía", pop: -7, money: 4 } },

{ id: "b_pa_cosecha_mutada", char: "agricola", window: [2061, 2150],
  text: "La cosecha salió mutada. Los tomates tienen dientes. Son comestibles... probablemente.",
  left:  { label: "Repartirla", pop: 7, eco: -7, add: ["radiacion"] },
  right: { label: "Quemarla", eco: 7, add: ["hambruna"] } },

{ id: "b_pa_boveda", char: "agricola", window: [2061, 2150], once: true,
  text: "Encontramos una bóveda de semillas intacta bajo el hielo del norte. Llegar ahí cuesta vidas.",
  left:  { label: "Expedición", money: -14, eco: 14, def: -7 },
  right: { label: "Vender ubicación", money: 14, eco: -7 } },

{ id: "b_pa_tormenta", char: "agricola", window: [2061, 2150],
  text: "Una tormenta de polvo radiactivo se acerca desde el desierto. Llega en tres días.",
  left:  { label: "Evacuar al sur", pop: 7, money: -14 },
  right: { label: "Sellar casas", pop: -7, add: ["radiacion"] } },

{ id: "b_pa_zona_roja", char: "salud", window: [2061, 2150],
  text: "Hay sobrevivientes atrapados en la zona roja. Rescatarlos expone a mis médicos a la radiación.",
  left:  { label: "Rescatarlos", pop: 14, add: ["radiacion"] },
  right: { label: "Sellar la zona", pop: -14, eco: 4 } },

{ id: "b_pa_mutaciones", char: "salud", window: [2061, 2150],
  text: "Nacen niños con mutaciones. Los fanáticos lo llaman maldición; yo los llamo pacientes.",
  left:  { label: "Hospital especial", money: -14, pop: 7 },
  right: { label: "Aislarlos", pop: -7, def: 7 } },

{ id: "b_pa_yoduro", char: "salud", window: [2061, 2150], req: { status: ["radiacion"] },
  text: "Fabriqué pastillas de yoduro con algas del canal. Alcanzan para la mitad del país.",
  left:  { label: "Repartirlas", money: -7, pop: -7, remove: ["radiacion"], result: "La otra mitad no lo olvidará." },
  right: { label: "Solo el gabinete", pop: -14, def: 7 } },

{ id: "b_pa_fiebre", char: "salud", window: [2061, 2150],
  text: "Una fiebre hemorrágica escapó de un laboratorio en ruinas. Debemos cerrar la ciudad hoy.",
  left:  { label: "Cerrarla", pop: -7, add: ["cuarentena"] },
  right: { label: "Seguir abiertos", money: 7, add: ["epidemia"] } },

{ id: "b_pa_saqueadores", char: "comandante", window: [2061, 2150],
  text: "Saqueadores en motos atacaron el convoy de combustible. Sé dónde acampan.",
  left:  { label: "Arrasar el campamento", def: 7, pop: -7 },
  right: { label: "Negociar", money: -7, def: -7, pop: 7 } },

{ id: "b_pa_ojivas", char: "comandante", window: [2061, 2150],
  text: "Encontramos un arsenal de antes del Colapso. Ojivas incluidas. Todavía funcionan.",
  left:  { label: "Desmantelarlas", def: -7, eco: 7 },
  right: { label: "Rearmarnos", def: 14, eco: -14 } },

{ id: "b_pa_desertores", char: "comandante", window: [2061, 2150],
  text: "Los reclutas desertan por hambre. O les doy raciones dobles o fusilo a uno de ejemplo.",
  left:  { label: "Raciones dobles", def: 7, pop: -7, money: -7 },
  right: { label: "Fusilar", def: 7, pop: -14 } },

{ id: "b_pa_muro", char: "comandante", window: [2061, 2150],
  text: "Propongo levantar un muro de chatarra alrededor de la capital.",
  left:  { label: "Construirlo", def: 14, money: -7, pop: -7 },
  right: { label: "Ciudad abierta", pop: 7, def: -7 } },

{ id: "b_pa_sol_negro", char: "religioso", window: [2061, 2150],
  text: "El Culto del Sol Negro predica que el Colapso fue castigo divino y que tú eres el próximo sacrificio.",
  left:  { label: "Perseguirlos", def: 7, pop: -7 },
  right: { label: "Dialogar", pop: 7, def: -7 } },

{ id: "b_pa_templos_refugio", char: "religioso", window: [2061, 2150], once: true,
  text: "Los templos subterráneos pueden servir de refugio. Si los bendices, el pueblo te perdonará mucho.",
  left:  { label: "Bendecirlos", money: -7, eco: -4, add: ["templos"], result: "Velas, rezos y muros de concreto." },
  right: { label: "Son búnkeres", def: 7, pop: -7 } },

{ id: "b_pa_agua_bendita", char: "religioso", window: [2061, 2150],
  text: "Los peregrinos traen 'agua bendita' de un lago sagrado. Brilla en la oscuridad.",
  left:  { label: "Prohibirla", pop: -7, eco: 7 },
  right: { label: "Que crean", pop: 7, add: ["radiacion"] } },

{ id: "b_pa_chatarreros", char: "gobernador", window: [2061, 2150],
  text: "Los chatarreros del sur ofrecen cobre y baterías a cambio de agua potable.",
  left:  { label: "Intercambiar", money: 14, eco: -7 },
  right: { label: "Confiscar", money: 7, pop: -14 } },

{ id: "b_pa_moneda_agua", char: "gobernador", window: [2061, 2150],
  text: "El dinero de papel ya solo sirve para prender fogatas. Propongo una moneda respaldada en litros de agua.",
  left:  { label: "Moneda-agua", money: 14, eco: -7 },
  right: { label: "Trueque libre", money: -7, pop: 7 } },

{ id: "b_pa_censo", char: "gobernador", window: [2061, 2150],
  text: "No sabemos cuántos somos. Un censo costará caro, pero sin él repartimos a ciegas.",
  left:  { label: "Hacer censo", money: -7, pop: 7 },
  right: { label: "Repartir a ojo", pop: -7, money: 4 } },

{ id: "b_pa_bunker_elite", char: "gobernador", window: [2061, 2150], once: true,
  text: "Hay un búnker de la élite de antes del Colapso, sellado, con filtros funcionales. Es tuyo si lo reclamas.",
  left:  { label: "Reclamarlo", pop: -7, add: ["bunker"], result: "El pueblo murmura: el líder ya tiene su agujero." },
  right: { label: "Hacerlo hospital", pop: 14, money: -7 } },

{ id: "b_pa_caravana", char: "embajador", window: [2061, 2150],
  text: "Una caravana de diez mil refugiados del desierto llega a nuestras puertas.",
  left:  { label: "Abrir puertas", pop: 7, add: ["hambruna"] },
  right: { label: "Cerrar puertas", def: 7, pop: -14 } },

{ id: "b_pa_nomadas", char: "embajador", window: [2061, 2150],
  text: "Las tribus nómadas del norte ofrecen alianza militar a cambio de medicinas.",
  left:  { label: "Aliarse", def: 14, pop: -7 },
  right: { label: "Rechazar", def: -7, money: 4 } },

{ id: "b_pa_radio", char: "inteligencia", window: [2061, 2150],
  text: "Captamos una transmisión de radio de otro país sobreviviente. Piden nuestras coordenadas.",
  left:  { label: "Responder", pop: 7, def: -14 },
  right: { label: "Silencio", def: 7, pop: -7 } },

{ id: "b_pa_traidor", char: "inteligencia", window: [2061, 2150],
  text: "Alguien vende nuestras rutas de agua a los saqueadores. Puedo interrogar a todo el gabinete.",
  left:  { label: "Interrogar", def: 7, pop: -7, money: -4 },
  right: { label: "Confiar", def: -7, pop: 7 } },

{ id: "b_pa_reactor", char: "investigacion", window: [2061, 2150],
  text: "Puedo reactivar la vieja central nuclear. Electricidad para todos... o un segundo Chernóbil.",
  left:  { label: "Reactivar", gamble: { p: 0.6,
           win:  { money: 14, pop: 7, result: "Las luces vuelven a la ciudad." },
           lose: { eco: -14, pop: -7, result: "Fuga en el núcleo. Otra vez." } } },
  right: { label: "Seguir a oscuras", money: -7, pop: -7 } },

{ id: "b_pa_purificador", char: "investigacion", window: [2061, 2150],
  text: "Diseñé un purificador solar de agua. Producirlo en masa vaciará el tesoro.",
  left:  { label: "Producirlo", eco: 14, money: -14 },
  right: { label: "Solo el ejército", def: 7, pop: -7 } },

{ id: "b_pa_raspar", char: "investigacion", window: [2061, 2150], req: { status: ["radiacion"] },
  text: "Podemos raspar la capa contaminada del suelo y enterrarla en las minas viejas.",
  left:  { label: "Raspar", money: -14, remove: ["radiacion"], result: "Cien mil palas. Un país más limpio." },
  right: { label: "Esperar", eco: -7, pop: -7 } },

{ id: "b_pa_comedores", char: "ciudadana", window: [2061, 2150],
  text: "La gente está comiendo ratas. Pedimos comedores comunitarios en cada barrio.",
  left:  { label: "Abrirlos", pop: 14, money: -14 },
  right: { label: "Cada quien", pop: -14, money: 7 } },

{ id: "b_pa_escuelas", char: "ciudadana", window: [2061, 2150],
  text: "Los niños no saben leer. Ya nadie recuerda cómo era el mundo antes del Colapso.",
  left:  { label: "Abrir escuelas", pop: 7, money: -7 },
  right: { label: "Primero sobrevivir", pop: -7, def: 4 } },

{ id: "b_pa_almacenes", char: "ciudadana", window: [2061, 2150],
  text: "Corre el rumor de que el gabinete esconde comida en los almacenes del palacio. La plaza hierve.",
  left:  { label: "Abrir almacenes", pop: 14, eco: -7, money: -7 },
  right: { label: "Toque de queda", def: 7, pop: -14 } },

{ id: "b_pa_jardin", char: "conyuge", window: [2061, 2150],
  text: "Planté un jardín en la azotea del palacio. Es lo único verde que queda en la ciudad.",
  left:  { label: "Abrirlo al público", pop: 7, eco: -7 },
  right: { label: "Que sea nuestro", eco: 7, pop: -7 } },

/* ---------------------------------------------------------------
   3. ACERTIJOS DEL BUFÓN
   --------------------------------------------------------------- */

{ id: "b_buf_plomo", char: "bufon",
  text: "¡Jo, jo! Dime, majestad: ¿qué pesa más, un kilo de plomo o un kilo de plumas?",
  left:  { label: "El plomo", pop: -7, result: "Incorrecto. Un kilo es un kilo. La corte se ríe de ti." },
  right: { label: "Pesan igual", money: 10, result: "¡Correcto! El Bufón te regala una bolsa de monedas." } },

{ id: "b_buf_silencio", char: "bufon",
  text: "Si me nombras, desaparezco. ¿Qué soy?",
  left:  { label: "El silencio", pop: 7, result: "¡Correcto! El pueblo aplaude tu ingenio." },
  right: { label: "Un secreto", money: -7, result: "Incorrecto. Era el silencio. Pagas la apuesta." } },

{ id: "b_buf_ovejas", char: "bufon",
  text: "Un granjero tiene 17 ovejas. Mueren todas menos 9. ¿Cuántas le quedan?",
  left:  { label: "Ocho", eco: -7, result: "Incorrecto. Quedan 9: 'todas menos 9'." },
  right: { label: "Nueve", eco: 7, result: "¡Correcto! El granjero te regala un cordero." } },

{ id: "b_buf_meses", char: "bufon",
  text: "¿Cuántos meses del año tienen 28 días?",
  left:  { label: "Todos", money: 10, result: "¡Correcto! Todos tienen al menos 28 días." },
  right: { label: "Solo febrero", pop: -7, result: "Incorrecto. Todos los meses tienen 28 días... y algunos más." } },

{ id: "b_buf_bate", char: "bufon",
  text: "Un bate y una pelota cuestan $1.10. El bate cuesta $1 más que la pelota. ¿Cuánto cuesta la pelota?",
  left:  { label: "5 centavos", money: 10, result: "¡Correcto! 0.05 + 1.05 = 1.10. Tu ministro de Hacienda llora de orgullo." },
  right: { label: "10 centavos", money: -7, result: "Incorrecto. Entonces el bate costaría 1.10 y el total 1.20." } },

{ id: "b_buf_agujero", char: "bufon",
  text: "Cuanto más le quitas, más grande se hace. ¿Qué es?",
  left:  { label: "Un agujero", def: 7, result: "¡Correcto! Los ingenieros militares aplauden." },
  right: { label: "Una deuda", money: -7, result: "Incorrecto. A las deudas, por desgracia, se les suma." } },

{ id: "b_buf_maquinas", char: "bufon",
  text: "Si 5 máquinas hacen 5 piezas en 5 minutos, ¿cuánto tardan 100 máquinas en hacer 100 piezas?",
  left:  { label: "100 minutos", money: -7, result: "Incorrecto. Cada máquina hace una pieza en 5 minutos." },
  right: { label: "5 minutos", money: 10, result: "¡Correcto! La industria nacional te nombra visionario." } },

{ id: "b_buf_lirios", char: "bufon",
  text: "Los lirios de un lago duplican su área cada día. Cubren el lago entero el día 48. ¿Qué día cubrían la mitad?",
  left:  { label: "El día 47", eco: 7, result: "¡Correcto! Un día antes del final, siempre la mitad." },
  right: { label: "El día 24", eco: -7, result: "Incorrecto. Si se duplica a diario, la mitad fue el día 47." } },

{ id: "b_buf_maria", char: "bufon",
  text: "El padre de María tiene cinco hijas: Lala, Lele, Lili y Lolo. ¿Cómo se llama la quinta?",
  left:  { label: "Lulú", pop: -7, result: "Incorrecto. Se llama María. Lo dije al principio." },
  right: { label: "María", pop: 7, result: "¡Correcto! El Bufón hace una reverencia." } },

{ id: "b_buf_carrera", char: "bufon",
  text: "En una carrera rebasas al que va en segundo lugar. ¿En qué lugar vas ahora?",
  left:  { label: "Segundo", def: 7, result: "¡Correcto! Tomaste su lugar, no el del primero." },
  right: { label: "Primero", def: -7, result: "Incorrecto. El primero sigue adelante, majestad." } },

{ id: "b_buf_toalla", char: "bufon",
  text: "¿Qué se moja mientras seca?",
  left:  { label: "El sol", eco: -7, result: "Incorrecto. El sol seca, pero nunca se moja." },
  right: { label: "Una toalla", pop: 7, result: "¡Correcto! Te regalan toallas bordadas con tu nombre." } },

{ id: "b_buf_avion", char: "bufon",
  text: "Un avión cae justo en la frontera entre dos países. ¿En cuál entierran a los sobrevivientes?",
  left:  { label: "En su país natal", money: -7, result: "Incorrecto. A los sobrevivientes no se les entierra." },
  right: { label: "En ninguno", money: 10, result: "¡Correcto! Los sobrevivientes siguen vivos. El Bufón paga." } },

/* ---------------------------------------------------------------
   4. FIRULAIS, LA MASCOTA (azar) + RARAS
   --------------------------------------------------------------- */

{ id: "b_mas_banda", char: "mascota",
  text: "¡Guau! Firulais robó la banda presidencial y corre por el jardín con ella en el hocico.",
  left:  { label: "Perseguirlo", gamble: { p: 0.5,
           win:  { pop: 5, result: "La foto persiguiéndolo se vuelve viral." },
           lose: { def: -5, result: "Tropiezas frente a la guardia de honor." } } },
  right: { label: "Dejarlo", gamble: { p: 0.6,
           win:  { pop: 4, result: "La prensa lo adora. A ti, un poco menos." },
           lose: { money: -4, result: "La banda costaba más que tu sueldo." } } } },

{ id: "b_mas_zapatos", char: "mascota",
  text: "Firulais orinó los zapatos del embajador visitante. El embajador te mira fijamente.",
  left:  { label: "Disculparse", gamble: { p: 0.6,
           win:  { money: 5, result: "El embajador ríe: tiene tres perros." },
           lose: { money: -6, result: "El acuerdo comercial se enfría." } } },
  right: { label: "Culpar al gato", gamble: { p: 0.5,
           win:  { pop: 5, result: "Nadie sabe que no tienes gato." },
           lose: { pop: -5, result: "Un periodista pregunta por el gato." } } } },

{ id: "b_mas_cofre", char: "mascota",
  text: "Firulais desenterró algo en el jardín del palacio. Parece un cofre oxidado.",
  left:  { label: "Abrirlo", gamble: { p: 0.55,
           win:  { money: 7, result: "Monedas de oro de otro siglo." },
           lose: { eco: -5, result: "Era el viejo depósito de pilas." } } },
  right: { label: "Volver a enterrarlo", gamble: { p: 0.5,
           win:  { eco: 4, result: "La tierra agradece el gesto." },
           lose: { money: -4, result: "El jardinero lo desenterró y se lo llevó." } } } },

{ id: "b_mas_discurso", char: "mascota",
  text: "Firulais se coló a tu discurso en cadena nacional y no deja de ladrarte.",
  left:  { label: "Seguir hablando", gamble: { p: 0.5,
           win:  { pop: 6, result: "Tu temple impresiona a la audiencia." },
           lose: { pop: -5, result: "Nadie escuchó nada. Solo ladridos." } } },
  right: { label: "Cargarlo en cámara", gamble: { p: 0.6,
           win:  { pop: 7, result: "Récord de audiencia." },
           lose: { def: -4, result: "Los generales te ven demasiado blando." } } } },

{ id: "b_mas_brilla", char: "mascota",
  text: "Firulais comió algo del laboratorio y ahora brilla un poquito en la oscuridad.",
  left:  { label: "Llamar al veterinario", gamble: { p: 0.6,
           win:  { eco: 4, result: "Solo era pintura fosforescente." },
           lose: { money: -5, result: "La consulta salió carísima." } } },
  right: { label: "Ya se le pasará", gamble: { p: 0.5,
           win:  { pop: 5, result: "Se vuelve atracción turística." },
           lose: { eco: -5, result: "No era pintura." } } } },

{ id: "b_mas_encuesta", char: "mascota",
  text: "Una encuesta dice que Firulais tiene más aprobación que tú. Él mueve la cola, satisfecho.",
  left:  { label: "Nombrarlo ministro", gamble: { p: 0.5,
           win:  { pop: 7, result: "El Ministro de Ternura arrasa en redes." },
           lose: { def: -5, result: "Los generales se niegan a saludar a un perro." } } },
  right: { label: "Ignorar la encuesta", gamble: { p: 0.55,
           win:  { money: 4, result: "Te concentras en lo importante." },
           lose: { pop: -4, result: "Te acusan de envidiar a tu perro." } } } },

{ id: "b_mas_ardilla", char: "mascota",
  text: "Firulais persigue una ardilla hasta la sala de guerra del Comandante.",
  left:  { label: "Ir por él", gamble: { p: 0.5,
           win:  { def: 5, result: "El Comandante resulta ser amante de los perros." },
           lose: { def: -5, result: "Firulais mordió el mapa de operaciones." } } },
  right: { label: "Que lo saque él", gamble: { p: 0.5,
           win:  { def: 4, result: "El Comandante y Firulais se hacen amigos." },
           lose: { pop: -4, result: "El Comandante lo saca de la oreja. Hay fotos." } } } },

{ id: "b_mas_cumple", char: "mascota",
  text: "Es el cumpleaños de Firulais. El pueblo pregunta si habrá pastel.",
  left:  { label: "Fiesta nacional", gamble: { p: 0.6,
           win:  { pop: 6, result: "Pastel para todos. Ladridos de alegría." },
           lose: { money: -6, result: "El pastel costó una fortuna." } } },
  right: { label: "Algo íntimo", gamble: { p: 0.5,
           win:  { money: 4, result: "Un hueso y una vela. Suficiente." },
           lose: { pop: -4, result: "Te acusan de tacaño con el perro." } } } },

// Raras
{ id: "b_mas_trebol", char: "mascota", weight: 0.3, once: true,
  text: "Firulais trajo en el hocico un trébol de cuatro hojas y lo dejó sobre tu escritorio.",
  left:  { label: "Guardarlo", def: -4, add: ["amuleto"], result: "Los generales te ven supersticioso. Tú te sientes con suerte." },
  right: { label: "Tirarlo", pop: 4, result: "Firulais te mira con decepción." } },

{ id: "b_mas_jade", char: "mascota", weight: 0.3, once: true,
  text: "Una anciana le regaló a Firulais un collar con un ojo de jade. Dice que trae suerte a su dueño.",
  left:  { label: "Ponérselo", money: -7, add: ["amuleto"], result: "La anciana te manda la factura al día siguiente." },
  right: { label: "Devolverlo", pop: 4, result: "La anciana se va murmurando algo." } },

{ id: "b_mas_lentes", char: "mascota", weight: 0.3, once: true,
  text: "Firulais encontró unos lentes extraños en el sótano. A través de ellos, los números del gabinete... brillan.",
  left:  { label: "Probártelos", money: -7, add: ["oraculo"], result: "El Director de Investigación te cobra su prototipo." },
  right: { label: "Venderlos", money: 4, result: "Chatarra para el mercado." } },

{ id: "b_mas_esfera", char: "mascota", weight: 0.3, once: true,
  text: "Firulais arrastró hasta tu cama una esfera azul que zumba. El Director de Investigación palidece: 'Eso no es de este siglo'.",
  left:  { label: "Implantártela", pop: -7, eco: -7, add: ["nucleo"], result: "Duele. Sientes que algo en ti ya no puede morir del todo." },
  right: { label: "Al laboratorio", money: 7, result: "La esfera desaparece del laboratorio esa misma noche." } }

);
