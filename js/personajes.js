/* =====================================================================
   MANDATO 2075 — Personajes, estados y muertes
   ---------------------------------------------------------------------
   ESQUEMA DE CARTA (todos los archivos cartas-*.js lo usan):

   (window.CARTAS = window.CARTAS || []).push(
   {
     id: "h_2020_incendios",        // único. Prefijos: h_ historia, f_ futuro, b_ base, p_ trama
     char: "agricola",              // clave de PERSONAJES (abajo)
     text: "Diálogo en español…",   // máx ~220 caracteres
     date: [2020, 1],               // OPCIONAL. Evento programado: aparece a partir de [año, mes].
                                    //   Se juega UNA sola vez en toda la partida (no se repite tras morir).
     until: [2022, 12],             // OPCIONAL. Caduca si no se jugó antes (por defecto date + 3 años).
     window: [2027, 2060],          // OPCIONAL. Para cartas genéricas (sin date): rango de años en que pueden salir.
     weight: 1,                     // OPCIONAL. Peso de sorteo para genéricas (1 por defecto).
     once: true,                    // OPCIONAL. Genérica que sale como máximo 1 vez por mandato.
     req: {                         // OPCIONAL. Condiciones.
       flags: ["x"], noFlags: ["y"],        // banderas permanentes de trama
       status: ["guerra"], noStatus: ["epidemia"]  // estados activos del mandato actual
     },
     left:  {                       // deslizar a la IZQUIERDA
       label: "Enviar brigadas",    // 1–4 palabras, se muestra al inclinar la carta
       eco: 14, pop: -7, def: 0, money: -14,  // 🌱 👥 ⚔️ 💰  (omitir los ceros)
                                    //   + = 7, ++ = 14, - = -7, -- = -14 (excepcionalmente 4 o 20)
       add: ["cuarentena"],         // estados que se activan
       remove: ["epidemia"],        // estados que se eliminan
       setFlags: ["flag"],          // banderas permanentes (sobreviven a la muerte)
       next: "id_carta",            // encadena: esta carta sale a continuación
                                    //   o { id: "id_carta", delay: 3 } para que salga tras 3 cartas
       result: "Texto breve de consecuencia (opcional)",
       death: "Texto de muerte instantánea (opcional, ignora salvavidas)",
       gamble: {                    // OPCIONAL (azar: Bufón, Mascota). Reemplaza los números directos.
         p: 0.5,                    //   probabilidad de ganar (el Amuleto suma +0.2)
         win:  { money: 10, result: "¡Ganaste!" },
         lose: { pop: -10, result: "Mala suerte." }
       }
     },
     right: { … }                   // deslizar a la DERECHA
   });

   Estados válidos: ver ESTADOS más abajo.
   ===================================================================== */

window.PERSONAJES = {
  comandante:   { nombre: "Comandante Militar",        icono: "🎖️", color: "#5b6b3a" },
  salud:        { nombre: "Ministra de Salud",         icono: "🩺", color: "#2f7d78" },
  agricola:     { nombre: "Director Agrícola",         icono: "🌾", color: "#7a6a24" },
  gobernador:   { nombre: "Gobernador Interior",       icono: "🏛️", color: "#6b4f3a" },
  religioso:    { nombre: "Líder Religioso",           icono: "🕯️", color: "#7a3f5c" },
  inteligencia: { nombre: "Jefe de Inteligencia",      icono: "🕵️", color: "#33415c" },
  embajador:    { nombre: "Embajador",                 icono: "🤝", color: "#4a5e7a" },
  investigacion:{ nombre: "Director de Investigación", icono: "🔬", color: "#3d5a80" },
  ciudadana:    { nombre: "Vocera Ciudadana",          icono: "📣", color: "#9a4d2e" },
  magnate:      { nombre: "Magnate Tecnológico",       icono: "🚀", color: "#4b3f72" },
  ia:           { nombre: "ARIA, IA de Estado",        icono: "🤖", color: "#256d85" },
  oriental:     { nombre: "Líder de la Nación Oriental", icono: "🐉", color: "#8c2f2f" },
  cientifica:   { nombre: "Científica Principal",      icono: "🧪", color: "#2e6f5e" },
  conyuge:      { nombre: "Cónyuge Presidencial",      icono: "💍", color: "#8a5a7a" },
  hacker:       { nombre: "El Hacker Clandestino",     icono: "💻", color: "#1f4d3a" },
  alien:        { nombre: "Sujeto Extraterrestre",     icono: "👾", color: "#4d2f6b" },
  entidad:      { nombre: "La Entidad Temporal",       icono: "⏳", color: "#111111" },
  bufon:        { nombre: "El Bufón",                  icono: "🃏", color: "#8a6d1f" },
  mascota:      { nombre: "Firulais, la mascota",      icono: "🐕", color: "#9b6b3c" },
  sistema:      { nombre: "Archivo del Mandato",       icono: "📜", color: "#3a3a3a" }
};

/* tipo: crisis (drena por turno) | salvavidas (escudo de un uso) | buff */
window.ESTADOS = {
  guerra:          { nombre: "Guerra",           icono: "💥", tipo: "crisis", drena: { def: -2, money: -1 }, desc: "Drena Defensa y Economía cada turno." },
  epidemia:        { nombre: "Epidemia",         icono: "🦠", tipo: "crisis", drena: { pop: -2 }, desc: "Drena Población cada turno." },
  radiacion:       { nombre: "Radiación",        icono: "☢️", tipo: "crisis", drena: { eco: -2, pop: -1 }, desc: "Drena Ecología y Población." },
  cuarentena:      { nombre: "Cuarentena",       icono: "🚧", tipo: "crisis", drena: { money: -1 }, desc: "La economía se frena cada turno." },
  hambruna:        { nombre: "Hambruna",         icono: "🍂", tipo: "crisis", drena: { pop: -2, eco: -1 }, desc: "Drena Población y Ecología." },

  bunker:          { nombre: "Búnker Nuclear",   icono: "🛡️", tipo: "salvavidas", protege: "eco",   desc: "Evita la muerte si Ecología llega a 0%." },
  templos:         { nombre: "Templos",          icono: "⛪", tipo: "salvavidas", protege: "pop",   desc: "Evita el linchamiento si Población llega a 0%." },
  fuerza_especial: { nombre: "Fuerza Especial",  icono: "🦅", tipo: "salvavidas", protege: "pop",   desc: "Evita el linchamiento si Población llega a 0%." },
  romance:         { nombre: "Romance Secreto",  icono: "🌹", tipo: "salvavidas", protege: "pop",   desc: "Evita el linchamiento si Población llega a 0%." },
  ejercito_secreto:{ nombre: "Ejército Secreto", icono: "🪖", tipo: "salvavidas", protege: "def",   desc: "Repele una invasión si Defensa llega a 0%." },
  fondo_emergencia:{ nombre: "Fondo de Emergencia", icono: "🏦", tipo: "salvavidas", protege: "money", desc: "Salda la deuda si Economía llega a 0%." },

  amuleto:         { nombre: "Amuleto de Suerte", icono: "🍀", tipo: "buff", desc: "Mejora tus probabilidades en eventos de azar." },
  oraculo:         { nombre: "Visor Predictivo", icono: "👁️", tipo: "buff", turnos: 20, desc: "Los puntos de impacto muestran si suben (verde) o bajan (rojo)." },
  nucleo:          { nombre: "Núcleo de Resurrección", icono: "💠", tipo: "buff", desc: "Al morir, continúas en el mismo turno." },
  marca_temporal:  { nombre: "Marca Temporal",   icono: "⌛", tipo: "buff", desc: "La Entidad Temporal te observa." }
};

window.MEDIDORES = [
  { key: "eco",   nombre: "Ecología",  icono: "🌱" },
  { key: "pop",   nombre: "Población", icono: "👥" },
  { key: "def",   nombre: "Defensa",   icono: "⚔️" },
  { key: "money", nombre: "Economía",  icono: "💰" }
];

/* Muertes por medidor (0% / 100%) */
window.MUERTES = {
  eco_0:   { titulo: "Tierra Muerta",        texto: "La radiación y el colapso ambiental convierten el país en un desierto gris. Mueres tosiendo ceniza en el balcón del palacio." },
  eco_100: { titulo: "Dictadura Sanitaria",  texto: "El Ministerio de Salud toma el control total en nombre del planeta. Una inyección 'preventiva' termina tu mandato en silencio." },
  pop_0:   { titulo: "La Revolución",        texto: "La multitud derriba las rejas del palacio. Te sacan a la plaza y la historia no recuerda tu nombre." },
  pop_100: { titulo: "El Ídolo",             texto: "Te veneran como a un dios. Una fiebre desconocida, contraída entre millones de abrazos, te consume en tres días." },
  def_0:   { titulo: "Invasión",             texto: "Sin tropas en las fronteras, un ejército extranjero entra sin disparar. Tu gabinete es ejecutado al amanecer." },
  def_100: { titulo: "Golpe de Estado",      texto: "El Comandante decide que el país necesita mano firme. Mueres en una celda sin ventanas, olvidado." },
  money_0: { titulo: "Bancarrota",           texto: "La nación no puede pagar. Los acreedores venden tu cabeza a un grupo de mercenarios al mejor postor." },
  money_100:{ titulo: "La Oligarquía",       texto: "La banca compra el país entero, incluido tu cargo. Te exilian a las zonas radiactivas con una maleta." }
};

window.MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
