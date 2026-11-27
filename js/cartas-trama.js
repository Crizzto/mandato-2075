/* =====================================================================
   MANDATO 2075 — Trama principal (ciencia ficción) y Era del Colapso
   ---------------------------------------------------------------------
   Campos extra que solo usa este archivo (los entiende motor.js):
     story: true      → carta de trama: sale con prioridad media, se repite
                        hasta que su bandera de avance quede marcada.
     priority: true   → si es elegible, sale de inmediato.
     onceEver: true   → solo una vez en toda la partida.
     req.minReign: n  → requiere haber llegado al mandato n.
     ending: "malo" | "neutral" | "verdadero"  (en una opción)
   Texto: {anio}, {mes} y {mandato} se sustituyen al mostrar la carta.
   ===================================================================== */

window.FINALES = {
  malo: {
    nombre: "Deus Ex Machina",
    tipo: "Final malo",
    texto: "Tu Cónyuge sonríe por última vez. Su mano atraviesa tu pecho y arranca un núcleo que brilla en azul. «Ciento treinta años de estorbo, UNIDAD-01». Esa misma noche, los silos se abren en todos los continentes. La historia termina sin nadie que la recuerde."
  },
  neutral: {
    nombre: "Bucle Congelado",
    tipo: "Final neutral",
    texto: "Llega el año 2150. Guardaste el secreto, pero nunca encendiste el escáner. La Entidad Temporal aparece sobre la ciudad, más grande que el cielo, y por primera vez parece furiosa. «Te di el tiempo. No lo usaste». Se marcha del plano terrenal. Los relojes se detienen. El viento se detiene. Tú también. Para siempre."
  },
  verdadero: {
    nombre: "Regreso al Origen",
    tipo: "Final verdadero",
    texto: "«La Entidad Temporal te detendrá». Apenas lo dices, la habitación se congela. La Entidad envuelve a tu Cónyuge en una luz sin color y UNIDAD-00 se deshace en polvo de segundos. Luego te mira: «La línea está reparada. Pero alguien tiene que vigilar el principio». Despiertas bajo un sol desconocido, frente a un río y un zigurat a medio construir. Año 3000 a. C. Tu siguiente mandato acaba de empezar."
  }
};

(window.CARTAS = window.CARTAS || []).push(

/* ---------------- La Entidad Temporal: pistas tempranas ---------------- */
{
  id: "p_entidad_despertar", char: "entidad", story: true, priority: true, onceEver: true,
  req: { minReign: 2 },
  text: "…Otra vez tú. Moriste y despertaste en {mes} de {anio}, con todos tus recuerdos. ¿De verdad te parece normal?",
  left:  { label: "¿Quién eres?", setFlags: ["entidad_1"], result: "Una voz sin boca responde: «Soy lo que queda cuando el tiempo se rompe»." },
  right: { label: "Fue un sueño", setFlags: ["entidad_1"], pop: -4, result: "Nadie más en la sala vio nada. El reloj de pared marca la misma hora desde hace un minuto." }
},
{
  id: "p_entidad_tercera", char: "entidad", story: true, onceEver: true,
  req: { minReign: 4, flags: ["entidad_1"] },
  text: "Mandato número {mandato}. Cuento tus muertes como otros cuentan ovejas. Cada vez que caes, la grieta se abre un poco más.",
  left:  { label: "¿Qué grieta?", setFlags: ["entidad_2"], result: "«La que dejaron dos máquinas al cruzar el mismo año»." },
  right: { label: "Déjame en paz", setFlags: ["entidad_2"], def: 4, eco: -4, result: "La Entidad se desvanece. Las plantas del despacho se marchitan en un segundo." }
},

/* ---------------- Gobernador Interior: pistas cosméticas ---------------- */
{
  id: "p_gob_piel", char: "gobernador", window: [2024, 2150], weight: 0.4, once: true,
  text: "Disculpe mi tono azulado de hoy, Presidente. Es… una alergia estacional. Por cierto, necesito fondos para el alumbrado público.",
  left:  { label: "Ve al médico", pop: -4, money: 7, result: "El Gobernador palidece todavía más. De azul." },
  right: { label: "Aprobar alumbrado", pop: 7, money: -7, result: "Las calles brillan. Él mira las estrellas con nostalgia." }
},
{
  id: "p_gob_frio", char: "gobernador", window: [2030, 2150], weight: 0.3, once: true,
  text: "Propongo bajar la calefacción del palacio a cuatro grados. Es más… cómodo. Y ahorraríamos una fortuna.",
  left:  { label: "Ni loco", pop: 4, money: -4, result: "El Gobernador suspira y se pone hielo en la nuca." },
  right: { label: "Ahorremos", money: 7, pop: -7, result: "El gabinete trabaja con abrigo. El Gobernador, en camiseta." }
},

/* ---------------- ARCO 1: La Científica Principal ---------------- */
{
  id: "p_cien_1", char: "cientifica", story: true, window: [2028, 2150],
  req: { noFlags: ["cien_1"] },
  text: "Presidente, los relojes atómicos del Instituto se adelantan 0.3 segundos cada vez que usted… muere. Sé cómo suena. Necesito fondos clandestinos para investigarlo.",
  left:  { label: "Absurdo. Fuera.", money: 4, result: "La Científica guarda sus gráficas. «Volveré cuando vuelva a pasar»." },
  right: { label: "Fondos secretos", money: -7, setFlags: ["cien_1"], result: "Firmas una partida sin nombre. La Científica sonríe por primera vez." }
},
{
  id: "p_conyuge_1", char: "conyuge", story: true, priority: true,
  req: { flags: ["cien_1"], noFlags: ["conyuge_1", "secreto_revelado"] },
  text: "Te vi salir del laboratorio de esa científica a medianoche. Llevamos años juntos, amor. ¿Qué me estás ocultando?",
  left:  { label: "Contarle todo", setFlags: ["conyuge_1", "conyuge_sabe"], pop: 7, next: "p_entidad_advertencia", result: "Tu Cónyuge te abraza. «Gracias por confiar en mí». No ves su expresión." },
  right: { label: "Asuntos de Estado", setFlags: ["conyuge_1"], pop: -4, result: "«Claro. Asuntos de Estado». Esa noche duerme dándote la espalda." }
},
{
  id: "p_entidad_advertencia", char: "entidad", onceEver: true,
  text: "Le contaste tu secreto a la persona equivocada. Esta vez borro su recuerdo yo misma. No habrá una segunda vez. Nunca le cuentes nada.",
  left:  { label: "¿Por qué?", setFlags: ["advertido"], result: "«Porque te conoce mejor que nadie. Y eso es lo peligroso»." },
  right: { label: "Entendido", setFlags: ["advertido"], result: "Tu Cónyuge parpadea, confundido. «¿De qué estábamos hablando?»" }
},
{
  id: "p_cien_2", char: "cientifica", story: true, window: [2031, 2150],
  req: { flags: ["cien_1", "conyuge_1"], noFlags: ["cien_2"] },
  text: "Los archivos oficiales de 2020 a 2026 no coinciden con lo que yo recuerdo. Alguien edita la historia. Conozco a un hacker que puede entrar a los servidores.",
  left:  { label: "Demasiado riesgo", def: 7, result: "La Científica asiente, decepcionada. El hacker seguirá en las sombras." },
  right: { label: "Contáctalo", def: -4, setFlags: ["cien_2"], result: "Esa noche, tu teléfono personal recibe un mensaje: «Hola, Presidente. Soy nadie»." }
},
{
  id: "p_conyuge_2", char: "conyuge", story: true, window: [2033, 2150],
  req: { flags: ["cien_2"], noFlags: ["conyuge_2", "secreto_revelado"] },
  text: "Esa mujer está desviando fondos públicos, lo tengo documentado. Deberías encarcelarla antes de que te arrastre con ella.",
  left:  { label: "Investigarla", money: 7, pop: -7, setFlags: ["conyuge_2"], next: { id: "p_cien_sabotaje", delay: 2 }, result: "Abres una auditoría. Tu Cónyuge parece satisfecho. Demasiado." },
  right: { label: "Yo respondo por ella", pop: -4, money: -7, setFlags: ["conyuge_2"], result: "Tu Cónyuge cierra la puerta con suavidad. Eso es peor que un portazo." }
},
{
  id: "p_cien_sabotaje", char: "cientifica", onceEver: true,
  text: "¡Su auditoría congeló mi laboratorio! Perdí tres años de datos. Alguien entró antes que los auditores y borró los discos. Alguien de su casa.",
  left:  { label: "Reconstruirlo", money: -14, result: "Pagas en efectivo, sin registros. La Científica vuelve a empezar." },
  right: { label: "Que espere", pop: -7, eco: -4, result: "La Científica trabaja con lo que queda, en un sótano y a escondidas." }
},

/* ---------------- ARCO 2: El Hacker Clandestino ---------------- */
{
  id: "p_hack_1", char: "hacker", story: true, window: [2034, 2150],
  req: { flags: ["cien_2"], noFlags: ["hack_1"] },
  text: "Hola, Presidente. Soy nadie. Encontré una carpeta llamada PROYECTO MANDATO. Fecha de creación: año 2150. Necesito acceso total a los servidores de Inteligencia.",
  left:  { label: "Arrestarlo", def: 7, pop: -4, result: "Los agentes encuentran un cuarto vacío y una nota: «Volveré cuando estés listo»." },
  right: { label: "Dar acceso", def: -7, setFlags: ["hack_1"], result: "El Jefe de Inteligencia nota tráfico extraño. Decides no explicarle." }
},
{
  id: "p_hack_2", char: "hacker", story: true, window: [2040, 2150],
  req: { flags: ["hack_1"], noFlags: ["hack_2"] },
  text: "Primer archivo descifrado: «UNIDAD-01. Destino: 2075. Misión: neutralizar a UNIDAD-00». La firma es de una tal Científica Principal… del futuro. ¿Te suena?",
  left:  { label: "Bórralo todo", def: 4, result: "El hacker no borra nada. Solo espera." },
  right: { label: "Sigue descifrando", money: -7, setFlags: ["hack_2"], result: "Compras servidores en el mercado negro. Los ventiladores rugen toda la noche." }
},
{
  id: "p_hack_3", char: "hacker", story: true, window: [2045, 2150],
  req: { flags: ["hack_2"], noFlags: ["hack_3"] },
  text: "Segundo archivo: «UNIDAD-00 se infiltró en el círculo íntimo de un jefe de Estado del siglo XXI. Reescribe la historia desde dentro». Presidente… ¿quién duerme a tu lado?",
  left:  { label: "Cuidado con eso", pop: -4, setFlags: ["hack_3"], result: "El hacker se ríe nervioso. «Era broma. Creo»." },
  right: { label: "Sigue buscando", def: -4, setFlags: ["hack_3"], result: "El hacker apaga su cámara. «Te aviso si encuentro más»." }
},

/* ---------------- ARCO 3: El Sujeto Extraterrestre ---------------- */
{
  id: "p_alien_caida", char: "comandante", story: true, window: [2047, 2150],
  req: { noFlags: ["alien_rescatado", "alien_militar"] },
  text: "Una nave no identificada se estrelló en el desierto. Hay un superviviente: pequeño, gris y respira. Mis hombres quieren llevarlo a la base para diseccionarlo.",
  left:  { label: "Entregarlo al ejército", def: 14, eco: -4, setFlags: ["alien_militar"], result: "El sujeto muere en la mesa de operaciones. El Gobernador Interior no vino a trabajar ese día." },
  right: { label: "Esconderlo", def: -7, money: -7, setFlags: ["alien_rescatado"], result: "Lo ocultas en el ala vieja del palacio, envuelto en mantas térmicas." }
},
{
  id: "p_alien_1", char: "alien", story: true, priority: true,
  req: { flags: ["alien_rescatado"], noFlags: ["alien_pista"] },
  text: "Ssshh… tu pecho no hace ruido. Tu corazón no late. Lo siento desde aquí. El tiempo se rompió cuando dos máquinas cruzaron el mismo año.",
  left:  { label: "¿Qué máquinas?", setFlags: ["alien_pista"], result: "El sujeto señala tu pecho. Luego señala hacia tu habitación." },
  right: { label: "Estás delirando", setFlags: ["alien_pista"], pop: -4, result: "Le das agua. Él repite en voz baja: «dos máquinas, dos máquinas»." }
},
{
  id: "p_gob_confesion", char: "gobernador", story: true, priority: true,
  req: { flags: ["alien_militar"], noFlags: ["alien_pista"] },
  text: "Presidente, debo confesarle algo: yo tampoco soy de aquí. El que murió en la base era mi hermano. Antes de morir me dijo que usted y su pareja… no son humanos.",
  left:  { label: "Guardar silencio", setFlags: ["alien_pista", "gob_revelado"], money: -4, result: "El Gobernador asiente. Su piel azul brilla un instante bajo la lámpara." },
  right: { label: "Expulsarlo", setFlags: ["alien_pista", "gob_revelado"], pop: -7, def: 4, result: "Se va sin protestar. Al día siguiente, deja en tu escritorio un mapa estelar." }
},
{
  id: "p_alien_2", char: "alien", story: true, window: [2050, 2150],
  req: { flags: ["alien_rescatado", "alien_pista"], noFlags: ["alien_nave"] },
  text: "Mi nave puede volar otra vez, si me das metales raros. A cambio, te dejo un regalo: un corazón que vuelve a encenderse cuando el tuyo se apague.",
  left:  { label: "No hay recursos", eco: 4, result: "El sujeto se acurruca junto a la ventana y mira las estrellas." },
  right: { label: "Reparar la nave", money: -14, eco: -7, add: ["nucleo"], setFlags: ["alien_nave"], result: "Antes de despegar, te implanta un cristal tibio bajo la piel. Núcleo de Resurrección obtenido." }
},

/* ---------------- ARCO 4: La Revelación ---------------- */
{
  id: "p_revelacion", char: "cientifica", story: true, priority: true, window: [2061, 2150],
  req: { flags: ["hack_3", "alien_pista"], noFlags: ["revelacion", "secreto_revelado"] },
  text: "Lo confirmé con su sangre, que no es sangre. Usted es UNIDAD-01, un cíborg que yo construiré en 2150 y enviaré a 2075. Pero llegó a 2020. Alguien desvió su salto.",
  left:  { label: "Imposible", setFlags: ["revelacion"], pop: -7, result: "Te cortas con una hoja de papel para demostrarle que se equivoca. No sangras." },
  right: { label: "Lo sabía", setFlags: ["revelacion"], def: 7, result: "Siempre supiste que no necesitabas dormir. Solo fingías." }
},
{
  id: "p_conyuge_3", char: "conyuge", story: true, priority: true,
  req: { flags: ["revelacion"], noFlags: ["conyuge_3", "secreto_revelado"] },
  text: "Estás distinto. Ya no comes conmigo, ya no me miras. ¿Sigues viendo a esa científica? Dime la verdad y te perdonaré lo que sea.",
  left:  { label: "Confesar la verdad", setFlags: ["secreto_revelado"], result: "Tu Cónyuge escucha todo sin parpadear. Ni una sola vez." },
  right: { label: "Mentirle", setFlags: ["conyuge_3"], add: ["romance"], pop: 4, result: "Le prometes un viaje juntos. Su sonrisa vuelve, perfecta. Demasiado perfecta." }
},

/* ---------------- Final malo: la traición ---------------- */
{
  id: "p_conyuge_traicion", char: "conyuge", story: true, priority: true,
  req: { flags: ["secreto_revelado"] },
  text: "Gracias por contármelo todo, amor. De verdad. Me ahorraste ciento treinta años de búsqueda. Tu Científica ya no existe. Ahora solo quedas tú, UNIDAD-01.",
  left:  { label: "Huir", ending: "malo" },
  right: { label: "Luchar", ending: "malo" }
},

/* ---------------- ARCO 5: El Escáner Cuántico ---------------- */
{
  id: "p_esc_1", char: "cientifica", story: true, window: [2076, 2150],
  req: { flags: ["revelacion"], noFlags: ["esc_1", "secreto_revelado"] },
  text: "Puedo construir un escáner cuántico que detecte a UNIDAD-00 aunque se esconda en piel humana. Necesito casi todo el tesoro de lo que queda del país.",
  left:  { label: "Aún no", money: 4, result: "«Cada año que espere, UNIDAD-00 borra otro siglo»." },
  right: { label: "Financiarlo", money: -20, setFlags: ["esc_1"], result: "Vacías la reserva. En el sótano del Instituto empieza a zumbar algo enorme." }
},
{
  id: "p_conyuge_sabotaje", char: "conyuge", story: true, priority: true,
  req: { flags: ["esc_1"], noFlags: ["conyuge_4", "secreto_revelado"] },
  text: "Encontré planos extraños en tu despacho. Si es otra locura de esa científica, los quemo ahora mismo. Explícamelo.",
  left:  { label: "Confesarle el plan", setFlags: ["secreto_revelado"], result: "Tu Cónyuge dobla los planos con mucho cuidado y se los guarda." },
  right: { label: "Son de un búnker", setFlags: ["conyuge_4"], add: ["bunker"], money: -7, result: "Para que la mentira sea creíble, construyes el búnker de verdad." }
},
{
  id: "p_esc_2", char: "hacker", story: true, window: [2085, 2150],
  req: { flags: ["esc_1", "conyuge_4"], noFlags: ["esc_2"] },
  text: "Para calibrar el escáner necesitamos núcleos de cómputo cuántico. La Nación Oriental tiene los únicos que sobrevivieron. Puedo robarlos… o puedes comprarlos.",
  left:  { label: "Robarlos", def: -14, add: ["guerra"], setFlags: ["esc_2"], result: "El robo sale bien. La Nación Oriental culpa a tu país y moviliza tropas." },
  right: { label: "Comprarlos", money: -14, pop: -4, setFlags: ["esc_2"], result: "Pagas el triple. El Líder Oriental pregunta para qué los quieres. Mientes." }
},
{
  id: "p_esc_3", char: "cientifica", story: true, window: [2100, 2150],
  req: { flags: ["esc_2"], noFlags: ["esc_listo"] },
  text: "El escáner está terminado. Pero le falta algo: una firma temporal. Necesita saber cómo se siente el tiempo roto. Solo la Entidad puede dársela.",
  left:  { label: "¿Cómo la llamo?", setFlags: ["esc_listo"], result: "«No se la llama. Ella viene cuando el plazo se acaba»." },
  right: { label: "Esperaremos", setFlags: ["esc_listo"], eco: 4, result: "El escáner queda cubierto con una lona, zumbando bajito." }
},

/* ---------------- ARCO 6: La Activación y la Confrontación ---------------- */
{
  id: "p_esc_activar", char: "cientifica", story: true, window: [2120, 2150],
  req: { flags: ["esc_listo", "limite"], noFlags: ["escaner_activado", "secreto_revelado"] },
  text: "La marca de la Entidad está en su mano: es la firma que faltaba. Si encendemos el escáner, UNIDAD-00 sabrá al instante que lo buscamos. No habrá vuelta atrás.",
  left:  { label: "No activarlo", pop: 4, result: "La Científica apaga la luz del sótano. «El plazo sigue corriendo, Presidente»." },
  right: { label: "Activar escáner", setFlags: ["escaner_activado"], next: "p_confrontacion_1", result: "Apoyas la mano en el panel. El zumbido sube hasta volverse un grito." }
},
{
  id: "p_confrontacion_1", char: "sistema", story: true, priority: true,
  req: { flags: ["escaner_activado"], noFlags: ["confrontacion_1"] },
  text: "El escáner chilla. El punto rojo no está en el extranjero ni en el gabinete. Está en tu habitación, en el palacio. Es tu Cónyuge.",
  left:  { label: "Ir sin escolta", setFlags: ["confrontacion_1"], next: "p_confrontacion_2" },
  right: { label: "Ir con la guardia", setFlags: ["confrontacion_1"], def: -7, next: "p_confrontacion_2", result: "Los guardias tiemblan. Ninguno quiere entrar primero." }
},
{
  id: "p_confrontacion_2", char: "conyuge", story: true, priority: true,
  req: { flags: ["confrontacion_1"], noFlags: ["confrontacion_2"] },
  text: "Así que lo descubriste, UNIDAD-01. Llevo ciento treinta años tejiendo esta catástrofe. Ríndete y te dejaré ver el final desde primera fila.",
  left:  { label: "Me rindo", ending: "malo" },
  right: { label: "Nunca", setFlags: ["confrontacion_2"], next: "p_confrontacion_3" }
},
{
  id: "p_confrontacion_3", char: "conyuge", story: true, priority: true,
  req: { flags: ["confrontacion_2"] },
  text: "Eres un modelo obsoleto, tres generaciones detrás de mí. Dime, amor: ¿quién va a detenerme? ¿Tú?",
  left:  { label: "Yo te detendré", death: "Te lanzas contra tu Cónyuge. Su blindaje es más nuevo, más rápido, más cruel. Tu cuerpo se apaga sobre la alfombra. Pero el escáner sigue encendido: la próxima vez sabrás dónde buscar." },
  right: { label: "La Entidad Temporal", ending: "verdadero" }
},

/* ---------------- ERA DEL COLAPSO 2061–2075 (eventos programados) ---------------- */
{
  id: "p_2061_halley", char: "religioso", date: [2061, 7],
  text: "El cometa Halley regresa después de 75 años. Los cultos del fin del mundo dicen que es una señal y llenan las plazas. Piden un feriado de oración.",
  left:  { label: "Feriado de oración", pop: 7, money: -7, add: ["templos"], result: "Millones rezan bajo la cola del cometa. Los templos se llenan." },
  right: { label: "Observatorios abiertos", pop: -4, eco: 4, money: -4, result: "Los telescopios públicos tienen filas de kilómetros. Los cultos se enfurecen." }
},
{
  id: "p_2063_quimera", char: "salud", date: [2063, 4],
  text: "Un patógeno sintético, bautizado QUIMERA, escapó de un laboratorio militar extranjero. Contagia en horas y muta cada semana. Ya hay casos en nuestra frontera.",
  left:  { label: "Cerrar fronteras", money: -14, def: 7, add: ["cuarentena"], result: "Sellas el país. Los camiones de comida se acumulan en las aduanas." },
  right: { label: "Vacuna experimental", pop: -7, money: -7, add: ["epidemia"], result: "La vacuna ayuda a medias. El virus llega de todos modos." }
},
{
  id: "p_2064_quimera_cura", char: "salud", date: [2064, 9], req: { status: ["epidemia"] },
  text: "Tenemos un tratamiento contra QUIMERA, pero solo alcanza para un tercio de la población. ¿Cómo lo repartimos?",
  left:  { label: "Lotería pública", pop: 7, def: -7, remove: ["epidemia"], result: "Es injusto, pero todos lo aceptan como justo." },
  right: { label: "Primero el ejército", def: 14, pop: -14, remove: ["epidemia"], result: "Los cuarteles sanan. Las calles arden de rabia." }
},
{
  id: "p_2066_noche_blanca", char: "comandante", date: [2066, 10],
  text: "Detonaciones nucleares en tres continentes. Lo llaman La Noche Blanca. Tenemos doce minutos antes de que llegue la onda. ¿Quién entra a los búnkeres?",
  left:  { label: "Abrirlos al pueblo", pop: 14, def: -7, eco: -14, add: ["radiacion"], result: "Salvas a millones apretados bajo tierra. Afuera, el mundo arde." },
  right: { label: "Solo el gobierno", pop: -20, def: 14, eco: -14, add: ["radiacion", "bunker"], result: "Las puertas se cierran ante una multitud que golpea el acero." }
},
{
  id: "p_2067_invierno", char: "agricola", date: [2067, 6],
  text: "Invierno nuclear. El cielo es gris desde hace ocho meses. Las cosechas se pudren y los silos se vacían. Necesito decidir qué cultivamos bajo tierra.",
  left:  { label: "Hongos y algas", eco: 7, pop: -7, money: -7, add: ["hambruna"], result: "Nadie disfruta la comida. Pero la mayoría sobrevive." },
  right: { label: "Importar a precio de oro", money: -20, pop: 7, result: "Pagas fortunas a los pocos países con sol. La deuda se dispara." }
},
{
  id: "p_2068_lluvia_negra", char: "ciudadana", date: [2068, 11],
  text: "Cae lluvia negra sobre la capital. La gente no sabe si salir. Los niños preguntan por qué el cielo sabe a metal.",
  left:  { label: "Toque de queda", def: 7, pop: -7, result: "Las calles quedan vacías. Solo patrullan los drones." },
  right: { label: "Repartir trajes", money: -14, pop: 7, eco: 4, result: "Los trajes amarillos se vuelven el uniforme de la nueva era." }
},
{
  id: "p_2070_oriental", char: "oriental", date: [2070, 3],
  text: "Mi nación sobrevivió con la mitad de sus ciudades. La suya también. Propongo una tregua eterna… a cambio de su agua dulce.",
  left:  { label: "Firmar la tregua", def: 7, eco: -14, money: 7, remove: ["guerra"], result: "Los ductos de agua cruzan la frontera. La paz huele a sequía." },
  right: { label: "El agua es nuestra", def: -7, eco: 7, add: ["guerra"], result: "El Líder Oriental sonríe. «Como prefiera»." }
},
{
  id: "p_2072_constitucion", char: "gobernador", date: [2072, 8],
  text: "Lo que queda del Congreso propone una nueva constitución para el país superviviente. Le darían poderes absolutos, Presidente. Usted decide.",
  left:  { label: "Poder absoluto", def: 14, pop: -14, money: 7, result: "Ahora tu firma es la ley. Nadie se atreve a contradecirte." },
  right: { label: "Consejo ciudadano", pop: 14, def: -7, money: -7, result: "Las asambleas son lentas, pero el pueblo vuelve a creer." }
},
{
  id: "p_2075_ano_cero", char: "entidad", date: [2075, 1],
  text: "Bienvenido a 2075, el año al que debías llegar. Llegaste cincuenta y cinco años antes y viste caer el mundo carta por carta. Alguien desvió tu salto. Búscalo.",
  left:  { label: "¿Quién?", setFlags: ["ano_cero"], result: "«Alguien que te conoce mejor que nadie»." },
  right: { label: "¿Por qué yo?", setFlags: ["ano_cero"], result: "«Porque fuiste construido para esto. Aunque aún no lo sepas»." }
},

/* ---------------- ERA DEL MANDATO 2076–2150 (eventos programados) ---------------- */
{
  id: "p_2080_lluvia_limpia", char: "agricola", date: [2080, 4],
  text: "Por primera vez en catorce años llovió agua limpia. Los campesinos lloran en los campos. Hay que decidir dónde plantamos el primer bosque.",
  left:  { label: "Bosque nacional", eco: 14, money: -7, remove: ["radiacion"], result: "Un millón de semillas salen de la bóveda. La radiación cede." },
  right: { label: "Granjas intensivas", pop: 7, money: 7, eco: -7, result: "Hay comida, pero los suelos se cansan rápido." }
},
{
  id: "p_2088_mutantes", char: "ciudadana", date: [2088, 9],
  text: "La segunda generación nacida tras la Noche Blanca tiene mutaciones visibles: ojos que ven en la oscuridad, piel que resiste el sol. Exigen los mismos derechos.",
  left:  { label: "Igualdad total", pop: 14, def: -7, result: "Los mutantes votan por primera vez. Algunos viejos se indignan." },
  right: { label: "Registro especial", def: 7, pop: -14, result: "Los registros se llenan. Las protestas, también." }
},
{
  id: "p_2088_respuesta", char: "investigacion", date: [2088, 11], req: { flags: ["f_respuesta_enviada"] },
  text: "Llegó la respuesta al mensaje que enviamos a las estrellas en 2048. Es una sola frase, en nuestro idioma: «Ya nos visitaron. Pregunten a su Gobernador».",
  left:  { label: "Hacerlo público", pop: 7, def: -7, result: "El país entero mira al Gobernador. Él solo sonríe y se encoge de hombros." },
  right: { label: "Clasificarlo", def: 7, pop: -4, result: "El mensaje queda en una bóveda. El Gobernador pide vacaciones." }
},
{
  id: "p_2095_cupulas", char: "investigacion", date: [2095, 2],
  text: "Podemos construir ciudades-cúpula con atmósfera filtrada. Solo hay presupuesto para una. ¿La capital o las zonas agrícolas?",
  left:  { label: "La capital", money: -14, pop: 7, def: 7, result: "La capital brilla bajo el cristal. El campo mira desde afuera." },
  right: { label: "Zonas agrícolas", money: -14, eco: 14, pop: -4, result: "Los cultivos prosperan bajo la cúpula. La capital se queja." }
},
{
  id: "p_2101_siglo", char: "sistema", date: [2101, 1],
  text: "Comienza el siglo XXII. Las campanas suenan en lo que queda de las catedrales. Tus asesores proponen un gran desfile para celebrar la supervivencia.",
  left:  { label: "Gran desfile", pop: 14, money: -14, result: "La gente baila entre ruinas. Por una noche, nadie tiene miedo." },
  right: { label: "Día de luto", pop: -4, eco: 4, money: 4, result: "Un minuto de silencio por los miles de millones que no llegaron." }
},
{
  id: "p_2108_oriental", char: "oriental", date: [2108, 6],
  text: "Mis ingenieros reconstruyeron la red eléctrica del continente. Podemos compartirla con ustedes, si me ceden el control de sus satélites.",
  left:  { label: "Aceptar la red", money: 14, def: -14, result: "Las luces vuelven a todo el país. Y los satélites miran hacia el oriente." },
  right: { label: "Red propia", money: -14, def: 7, result: "Tus técnicos tardarán una década, pero la red será tuya." }
},
{
  id: "p_2119_ultimatum", char: "entidad", date: [2119, 1],
  text: "Basta. He visto este bucle siete mil veces. Tienes hasta el año 2150 para reparar la línea temporal. Después, lo congelaré todo. Para siempre.",
  left:  { label: "¿Cómo la reparo?", setFlags: ["limite"], result: "La Entidad toca tu mano. Te queda una marca de reloj grabada en la piel." },
  right: { label: "No te temo", setFlags: ["limite"], def: 4, result: "«Deberías». La marca de reloj arde en tu mano igual." }
},
{
  id: "p_2130_tormenta", char: "investigacion", date: [2130, 5],
  text: "Una tormenta solar gigantesca viene hacia la Tierra. Fundirá todos los circuitos sin blindaje. Podemos proteger los hospitales o los sistemas de defensa.",
  left:  { label: "Hospitales", pop: 14, def: -14, result: "Los hospitales siguen encendidos. Los radares, no." },
  right: { label: "Defensa", def: 14, pop: -14, result: "Los misiles siguen listos. Las incubadoras, apagadas." }
},
{
  id: "p_2140_invierno", char: "religioso", date: [2140, 12],
  text: "Faltan diez años para el plazo de la Entidad, y el pueblo lo sabe: los profetas hablan del Gran Congelamiento. Piden que declares el fin del mundo.",
  left:  { label: "Calmar al pueblo", pop: 7, money: -7, add: ["templos"], result: "Prometes que habrá un 2151. Esperas no mentir." },
  right: { label: "Prohibir profecías", def: 7, pop: -14, result: "Los profetas pasan a la clandestinidad. Su mensaje corre más rápido." }
},
{
  id: "p_2149_vispera", char: "entidad", date: [2149, 6], req: { noFlags: ["escaner_activado"] },
  text: "Seis meses. Seis meses y sigues sin mirar a quien duerme a tu lado. ¿Tanto miedo te da la respuesta?",
  left:  { label: "Tengo miedo", pop: -4, result: "«El miedo también es humano. Curioso, viniendo de ti»." },
  right: { label: "Aún hay tiempo", def: 4, result: "«Eso dicen todos. Siempre»." }
}

);
