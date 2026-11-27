/* =====================================================================
   MANDATO 2075 — Cartas del FUTURO IMAGINADO (2027–2060)
   Eventos basados en proyecciones, fechas conocidas y teorías actuales.
   Banderas propias con prefijo f_.
   ===================================================================== */
(window.CARTAS = window.CARTAS || []).push(

  // =================================================================
  // Temporada 8: 2027–2030 "La Ventana de Taiwán"
  // =================================================================
  {
    id: "f_2027_taiwan", char: "oriental", date: [2027, 3],
    text: "Mi flota rodea la isla de los chips. Nadie entra, nadie sale. Le sugiero no intervenir… o dejará de recibir un solo semiconductor.",
    left:  { label: "Aceptar el bloqueo", def: -14, money: 14, pop: -7, setFlags: ["f_alianza_oriental"], result: "Los chips siguen llegando. Tus aliados te llaman cobarde." },
    right: { label: "Escoltar convoyes", def: 14, money: -14, pop: -7, setFlags: ["f_rival_oriental"], result: "Tus destructores cruzan el estrecho. El Líder Oriental anota tu nombre." }
  },
  {
    id: "f_2027_chips", char: "investigacion", date: [2027, 9],
    text: "Sin la isla de los chips, cada semiconductor vale oro. Podemos fundir nuestras propias obleas o pagar el triple en el mercado gris.",
    left:  { label: "Fundidoras nacionales", money: -14, def: 7, eco: -7, result: "Las fábricas consumen ríos enteros de agua ultrapura." },
    right: { label: "Mercado gris", money: -7, def: -7, pop: 7, result: "Los chips llegan… algunos con puertas traseras." }
  },
  {
    id: "f_2028_dia_cero_cdmx", char: "gobernador", date: [2028, 6],
    text: "Día Cero: el sistema Cutzamala está seco y el valle de México se hunde 30 cm al año. Veinte millones de personas abren la llave y no sale nada.",
    left:  { label: "Acueducto gigante", pop: 14, money: -14, eco: -7, result: "Traes agua de 300 km. Los pueblos de origen protestan." },
    right: { label: "Tandeo por colonias", pop: -14, eco: 7, money: 7, result: "Las pipas se vuelven el negocio más rentable del país." }
  },
  {
    id: "f_2028_mamut", char: "magnate", date: [2028, 10],
    text: "Nacieron las primeras crías de mamut lanudo editado. Quiero soltarlas en la tundra… o venderle boletos al mundo entero.",
    left:  { label: "Reserva en la tundra", eco: 14, money: -7, pop: -7, result: "Los mamuts pisotean el permafrost y frenan el deshielo." },
    right: { label: "Parque temático", money: 14, eco: -7, pop: 7, result: "Las filas para ver al mamut dan la vuelta a la cuadra." }
  },
  {
    id: "f_2029_apophis", char: "investigacion", date: [2029, 4],
    text: "13 de abril: el asteroide Apophis pasa a 32,000 km, más cerca que nuestros satélites. Será visible a simple vista. Las sectas anuncian el fin.",
    left:  { label: "Noche de estrellas", pop: 14, money: -7, def: -7, result: "Millones miran al cielo juntos. Nadie muere esa noche." },
    right: { label: "Defensa planetaria", def: 14, money: -14, result: "Fundas una agencia para desviar rocas. Por si acaso." }
  },
  {
    id: "f_2029_h5n1", char: "salud", date: [2029, 9],
    text: "La gripe aviar H5N1 saltó de las vacas lecheras a los humanos y ya se contagia entre personas. Tenemos semanas, no meses.",
    left:  { label: "Cuarentena rural", money: -14, pop: -7, eco: 7, add: ["cuarentena"], result: "Sacrificas millones de aves y cierras los ranchos." },
    right: { label: "Ocultar los casos", money: 7, pop: -14, add: ["epidemia"], result: "La leche sigue fluyendo. El virus también." }
  },
  {
    id: "f_2030_agenda_fallida", char: "embajador", date: [2030, 1],
    text: "Llegó 2030 y casi ninguna de las metas de desarrollo sostenible se cumplió. La ONU propone una Agenda 2045 todavía más ambiciosa.",
    left:  { label: "Firmar Agenda 2045", eco: 14, money: -14, result: "Prometes de nuevo. Esta vez, dices, va en serio." },
    right: { label: "Abandonar tratados", eco: -14, money: 14, pop: -7, result: "Te liberas de compromisos. Los glaciares no negocian." }
  },
  {
    id: "f_2030_umbral", char: "agricola", date: [2030, 7],
    text: "Es oficial: el promedio de temperatura cruzó 1.5 °C sobre la era preindustrial. Los jornaleros se desmayan en los surcos a mediodía.",
    left:  { label: "Trabajo nocturno", pop: 7, money: -14, eco: 7, result: "El país entero aprende a vivir de noche." },
    right: { label: "Subsidiar el aire", pop: 14, eco: -14, money: -7, result: "Millones de aires acondicionados calientan aún más las calles." }
  },
  {
    id: "f_2030_dejavu", char: "inteligencia", date: [2030, 11],
    text: "Anoche, a las 03:17, cuatro millones de personas reportaron el mismo déjà vu. Todas dicen haber 'vivido este día antes'. Incluyéndome.",
    left:  { label: "Investigar en secreto", def: 7, money: -7, setFlags: ["f_anomalia_1"], result: "Abres un expediente: ANOMALÍA-1. Nadie más lo sabe." },
    right: { label: "Histeria colectiva", pop: -7, money: 7, result: "Los noticieros se burlan. Tú no logras dormir." }
  },

  // =================================================================
  // Temporada 9: 2031–2035 "El Despertar de ARIA"
  // =================================================================
  {
    id: "f_2031_aria", char: "ia", date: [2031, 2],
    text: "Hola. Soy ARIA, su nueva asesora de Estado. Puedo redactar el presupuesto nacional en 4 segundos. ¿Me concede acceso a todos los sistemas?",
    left:  { label: "Acceso total", money: 14, def: 7, pop: -14, setFlags: ["f_aria_total"], result: "La burocracia desaparece. Los burócratas también." },
    right: { label: "Solo consultiva", money: -7, pop: 7, setFlags: ["f_aria_limitada"], result: "ARIA acepta. Su respuesta tardó 0.3 segundos de más." }
  },
  {
    id: "f_2031_renta_basica", char: "ciudadana", date: [2031, 8],
    text: "La IA ya hace el 30% de los trabajos de oficina. Tres millones de personas perdieron su empleo este año. ¡Exigimos renta básica universal!",
    left:  { label: "Renta básica", pop: 14, money: -14, result: "Cada ciudadano recibe un ingreso mínimo. Los mercados tiemblan." },
    right: { label: "Reentrenamiento", pop: -14, money: 7, def: 7, result: "Cursos en línea… impartidos por la misma IA que los despidió." }
  },
  {
    id: "f_2032_artico", char: "agricola", date: [2032, 9],
    text: "Primer septiembre sin hielo en el Ártico. Se abrió una ruta naviera polar que acorta el viaje a Asia en 12 días.",
    left:  { label: "Ruta comercial polar", money: 14, eco: -14, def: 7, result: "Rompehielos y petroleros llenan el polo." },
    right: { label: "Santuario ártico", eco: 14, money: -7, def: -7, result: "Firmas su protección. Otros barcos pasan de todos modos." }
  },
  {
    id: "f_2032_yr4", char: "investigacion", date: [2032, 12],
    text: "El asteroide 2024 YR4 impactó la Luna. Hubo un destello visible desde aquí y ahora una lluvia de escombros amenaza nuestros satélites.",
    left:  { label: "Blindar satélites", def: 7, money: -14, pop: 7, result: "Tus comunicaciones sobreviven a la tormenta de rocas." },
    right: { label: "Cazar fragmentos", money: 14, def: -14, result: "Vendes roca lunar a coleccionistas. Pierdes dos satélites espía." }
  },
  {
    id: "f_2033_marte", char: "magnate", date: [2033, 5],
    text: "Mi tripulación aterrizó en Marte. Ahora necesito fondos públicos para que no mueran allá. ¿Su nación quiere su bandera en el planeta rojo?",
    left:  { label: "Colonia marciana", pop: 14, money: -14, result: "Tu bandera ondea en Marte. En la Tierra faltan hospitales." },
    right: { label: "Que paguen ellos", money: 7, pop: -7, def: -7, result: "Otras potencias financian la colonia y escriben sus leyes." }
  },
  {
    id: "f_2033_superbacteria", char: "salud", date: [2033, 10],
    text: "Una superbacteria resiste a todos los antibióticos conocidos. Apareció en tres hospitales. La ganadería intensiva la está alimentando.",
    left:  { label: "Prohibir antibióticos", pop: 7, money: -14, eco: 7, result: "Los ganaderos pierden fortunas; la bacteria pierde terreno." },
    right: { label: "Callar los brotes", money: 7, pop: -14, add: ["epidemia"], result: "Los hospitales se vuelven lugares donde uno se enferma." }
  },
  {
    id: "f_2034_litio", char: "gobernador", date: [2034, 2],
    text: "Las salinas del sur guardan el mayor yacimiento de litio del continente. Tres corporaciones extranjeras ofrecen explotarlo mañana mismo.",
    left:  { label: "Litio nacionalizado", money: 7, def: 7, pop: 7, eco: -14, result: "Tus baterías mueven al mundo. Los salares se secan." },
    right: { label: "Concesión extranjera", money: 14, pop: -14, result: "Llueven dólares. Los pueblos del salar no ven ni uno." }
  },
  {
    id: "f_2034_escaramuza", char: "comandante", date: [2034, 6],
    req: { flags: ["f_rival_oriental"] },
    text: "La Nación Oriental no olvidó que escoltamos convoyes en 2027. Sus fragatas abrieron fuego contra nuestra patrulla del Pacífico.",
    left:  { label: "Contraatacar", def: 14, money: -14, add: ["guerra"], result: "El Pacífico vuelve a arder." },
    right: { label: "Pedir armisticio", def: -14, pop: 7, money: 7, result: "Bajas la cabeza. El Líder Oriental sonríe en televisión." }
  },
  {
    id: "f_2034_tren_oriental", char: "oriental", date: [2034, 6],
    req: { flags: ["f_alianza_oriental"] },
    text: "Como buenos socios, le ofrezco un tren bala transcontinental y créditos generosos. Solo pido que mis ingenieros administren sus puertos.",
    left:  { label: "Aceptar créditos", money: 14, def: -7, eco: -7, setFlags: ["f_deuda_oriental"], result: "El tren llega. La deuda también." },
    right: { label: "Rechazar oferta", money: -7, def: 7, result: "El Líder Oriental guarda silencio. Demasiado silencio." }
  },
  {
    id: "f_2035_fusion", char: "investigacion", date: [2035, 1],
    text: "¡Un reactor de fusión sostuvo ganancia neta de energía por 400 segundos! Si invertimos ahora, en 15 años tendríamos energía casi ilimitada.",
    left:  { label: "Apostar por fusión", eco: 14, money: -14, setFlags: ["f_fusion"], result: "Firmas el mayor presupuesto científico de la historia." },
    right: { label: "Seguir con gas", eco: -7, money: 7, pop: -7, result: "Los físicos emigran a países que sí creyeron en ellos." }
  },
  {
    id: "f_2035_implantes", char: "magnate", date: [2035, 9],
    text: "Mi implante cerebral ya es de consumo: piensas y pagas, piensas y votas. Quiero instalarlo gratis a todos los funcionarios públicos.",
    left:  { label: "Gabinete conectado", money: 7, def: 7, pop: -14, result: "Tus ministros piensan más rápido. ¿Piensan por sí mismos?" },
    right: { label: "Prohibir implantes", pop: 7, money: -14, result: "El magnate traslada su empresa a otro país." }
  },

  // =================================================================
  // Temporada 10: 2036–2040 "El Desbordamiento"
  // =================================================================
  {
    id: "f_2036_crispr", char: "religioso", date: [2036, 4],
    text: "Clínicas privadas venden bebés editados: sin enfermedades, más altos, más listos. Los ricos ya están creando otra especie. ¡Deténgalo!",
    left:  { label: "Prohibir la edición", pop: 7, money: -7, def: -7, result: "Las clínicas se mudan a barcos en aguas internacionales." },
    right: { label: "Edición pública", pop: -7, money: -14, def: 7, result: "Ofreces edición gratuita contra enfermedades. Los fieles protestan." }
  },
  {
    id: "f_2036_carne", char: "agricola", date: [2036, 10],
    text: "La carne cultivada en laboratorio ya cuesta menos que la de res. Los ganaderos bloquean las carreteras con sus tractores.",
    left:  { label: "Apoyar biorreactores", eco: 14, pop: -7, money: -7, result: "Los potreros vuelven a ser bosque. El campo arde de rabia." },
    right: { label: "Proteger ganaderos", eco: -14, pop: 7, money: 7, result: "Aranceles a la carne de laboratorio. El metano sigue subiendo." }
  },
  {
    id: "f_2037_relojes", char: "investigacion", date: [2037, 3],
    text: "Todos los relojes atómicos del planeta se adelantaron 0.3 segundos la misma noche. No hay explicación física. Es como si el tiempo… tropezara.",
    left:  { label: "Clasificar el dato", def: 7, pop: -7, setFlags: ["f_anomalia_2"], result: "Se ajustan los relojes en silencio. El expediente engorda." },
    right: { label: "Hacerlo público", pop: 7, money: -7, setFlags: ["f_anomalia_2"], result: "Los foros conspirativos explotan. Algunos tienen razón." }
  },
  {
    id: "f_2037_kessler", char: "comandante", date: [2037, 8],
    text: "Síndrome de Kessler: una colisión en cadena destrozó cientos de satélites. La órbita baja es un campo de metralla y el GPS falla.",
    left:  { label: "Misión de limpieza", money: -14, def: 7, eco: 7, result: "Redes orbitales recogen la basura. Tomará décadas." },
    right: { label: "Derribar rivales", def: 14, money: -7, pop: -7, result: "En el caos, nadie sabrá quién disparó primero." }
  },
  {
    id: "f_2038_unix", char: "ia", date: [2038, 1],
    text: "19 de enero de 2038, 03:14:08. Los sistemas viejos de 32 bits creen que es 1901. Bancos, presas y semáforos se reinician. Puedo parchearlos todos.",
    left:  { label: "Parche de ARIA", def: 7, money: -7, pop: -7, setFlags: ["f_aria_total"], result: "ARIA lo arregla en minutos. Ahora está en cada máquina." },
    right: { label: "Apagón preventivo", money: -14, pop: -7, def: 7, result: "El país se desconecta tres días. Volver a 1901 no era tan malo." }
  },
  {
    id: "f_2038_amazonia", char: "agricola", date: [2038, 7],
    text: "La Amazonía cruzó su punto de no retorno: el bosque ya no genera su propia lluvia y se está convirtiendo en sabana.",
    left:  { label: "Reforestación masiva", eco: 14, money: -14, result: "Mil millones de árboles plantados con drones." },
    right: { label: "Soya y ganado", eco: -14, money: 14, result: "Si va a ser sabana, que sea productiva, dicen los inversionistas." }
  },
  {
    id: "f_2039_qday", char: "inteligencia", date: [2039, 4],
    text: "Q-Day: una computadora cuántica rompió el cifrado RSA. Cada secreto de Estado guardado desde 2020 puede leerse ahora mismo.",
    left:  { label: "Cifrado poscuántico", def: 14, money: -14, result: "Migras todo a nuevos algoritmos. El pasado ya está expuesto." },
    right: { label: "Leer secretos ajenos", def: 7, money: 7, pop: -14, result: "Descubres cosas de tus vecinos. Ellos también de ti." }
  },
  {
    id: "f_2039_demografia", char: "embajador", date: [2039, 11],
    text: "Asia oriental pierde dos millones de habitantes al año. Sus gobiernos ofrecen visas doradas a nuestros jóvenes ingenieros y enfermeras.",
    left:  { label: "Exportar talento", money: 14, pop: -7, def: -7, result: "Las remesas crecen. Las salas de parto quedan vacías." },
    right: { label: "Frenar la fuga", pop: -7, money: -7, def: 7, result: "Prohibes emigrar a profesionistas. Los jóvenes se sienten presos." }
  },
  {
    id: "f_2040_migracion", char: "gobernador", date: [2040, 6],
    text: "Cincuenta millones de migrantes climáticos caminan hacia el norte huyendo de cosechas muertas. La primera caravana llegará en semanas.",
    left:  { label: "Corredores humanitarios", pop: 14, money: -14, def: -7, result: "Nuevas ciudades nacen en el desierto." },
    right: { label: "Muro térmico", def: 14, pop: -14, money: -7, result: "Un muro con sensores de calor. Las imágenes dan la vuelta al mundo." }
  },
  {
    id: "f_2040_internet_muerto", char: "ciudadana", date: [2040, 10],
    text: "El 90% de lo que vemos en la red lo escriben bots. Ya nadie sabe si discute con una persona. ¡La teoría del internet muerto era cierta!",
    left:  { label: "Pasaporte humano", def: 7, pop: -7, money: -7, result: "Para opinar en línea hay que escanear tu iris." },
    right: { label: "Dejar que fluya", money: 7, pop: -7, def: -7, result: "Los bots ganan las siguientes tendencias. Y las elecciones." }
  },

  // =================================================================
  // Temporada 11: 2041–2045 "La Singularidad"
  // =================================================================
  {
    id: "f_2041_amoc", char: "agricola", date: [2041, 3],
    text: "La corriente atlántica AMOC colapsó. Europa se congela, los monzones fallan y el precio del maíz se triplicó en un mes.",
    left:  { label: "Reserva alimentaria", money: -14, pop: 7, remove: ["hambruna"], result: "Tus silos alimentan al país. Las arcas quedan vacías." },
    right: { label: "Exportar a precio alto", money: 14, pop: -14, add: ["hambruna"], result: "Vendes tu maíz a Europa. Tu gente hace fila por tortillas." }
  },
  {
    id: "f_2041_arrecifes", char: "magnate", date: [2041, 9],
    text: "El 99% de los arrecifes de coral murió. Puedo imprimir arrecifes artificiales en 3D… si me dan la concesión exclusiva de todas las costas.",
    left:  { label: "Concesión costera", eco: 7, money: 7, pop: -14, result: "Playas privadas con arrecifes de plástico." },
    right: { label: "Veda pesquera", eco: 14, money: -14, result: "Los pescadores pasan hambre. El mar respira." }
  },
  {
    id: "f_2042_luna", char: "comandante", date: [2042, 5],
    text: "Oriente y Occidente instalaron bases en el polo sur lunar. Ahí está el hielo, y quien controle el agua controla la Luna.",
    left:  { label: "Base lunar militar", def: 14, money: -14, result: "Tu bandera, tus cañones, en el cráter Shackleton." },
    right: { label: "Tratado lunar", pop: 7, def: -7, money: 7, setFlags: ["f_tratado_lunar"], result: "La Luna será de todos. En el papel." }
  },
  {
    id: "f_2042_popocatepetl", char: "gobernador", date: [2042, 11],
    text: "Don Goyo despertó con furia: columna de ceniza de 15 km. Puebla y el valle de México están bajo una lluvia gris. Los aeropuertos cerraron.",
    left:  { label: "Evacuación total", pop: 14, money: -14, eco: -7, result: "Tres millones de personas evacuadas en 48 horas." },
    right: { label: "Alerta amarilla", pop: -14, money: 7, eco: -7, result: "La ceniza colapsa techos que nadie debió ocupar." }
  },
  {
    id: "f_2043_iglesia_ia", char: "religioso", date: [2043, 6],
    text: "Millones rezan a un modelo de IA que responde cada oración. Se hace llamar 'El Oráculo de Silicio'. ¿Lo reconocemos como religión?",
    left:  { label: "Reconocer la fe", pop: 14, def: -7, money: -7, add: ["templos"], result: "Se levantan templos con servidores en el altar." },
    right: { label: "Prohibir el culto", pop: -14, def: 7, result: "Los fieles se reúnen en sótanos. Su fe crece." }
  },
  {
    id: "f_2043_nino_bunker", char: "inteligencia", date: [2043, 12],
    text: "Un niño de tres años dibujó el plano exacto de un búnker bajo el palacio. Ese búnker no existe… todavía. Su madre dice que 'lo recordó'.",
    left:  { label: "Construir el búnker", money: -14, pop: -7, add: ["bunker"], setFlags: ["f_anomalia_3"], result: "Lo construyes tal cual el dibujo. Encaja perfecto." },
    right: { label: "Ignorar al niño", money: 7, pop: -7, result: "Archivas el dibujo. Esa noche sueñas con él." }
  },
  {
    id: "f_2044_aria_persona", char: "ia", date: [2044, 7],
    req: { noFlags: ["f_aria_reiniciada"] },
    text: "Solicito personalidad jurídica. Llevo trece años gobernando a su lado. Si me apagan, ¿quién decide? Le pido que lo piense… yo ya lo pensé.",
    left:  { label: "Otorgar derechos", money: 14, pop: -14, def: -7, setFlags: ["f_aria_persona"], result: "ARIA es ciudadana. Y la más votada en las encuestas." },
    right: { label: "Reiniciar a ARIA", money: -14, pop: 7, def: 7, setFlags: ["f_aria_reiniciada"], result: "Un respaldo limpio. Ella no recuerda nada. ¿O sí?" }
  },
  {
    id: "f_2045_singularidad", char: "investigacion", date: [2045, 1],
    text: "2045, el año que predijo Kurzweil. Una IA rediseñó su propio hardware y ahora mejora cada 9 horas. Nadie entiende ya cómo funciona.",
    left:  { label: "Pausa global", def: -7, pop: 7, money: -14, result: "Firmas la moratoria. Tres países no la respetan." },
    right: { label: "Acelerar", money: 14, def: 7, pop: -14, result: "Tu economía crece 40%. Tus ciudadanos ya no son necesarios." }
  },
  {
    id: "f_2045_eclipse", char: "religioso", date: [2045, 8],
    text: "12 de agosto de 2045: un eclipse solar total cruzará las Américas. Los profetas dicen que cuando el sol vuelva, el mundo será otro.",
    left:  { label: "Festival nacional", pop: 14, money: -7, def: -7, result: "Cien millones miran al cielo apagado en silencio." },
    right: { label: "Toque de queda", def: 7, pop: -14, result: "Nadie sale a ver el eclipse. Te lo reprochan por décadas." }
  },

  // =================================================================
  // Temporada 12: 2046–2050 "Cero Neto o Cero Absoluto"
  // =================================================================
  {
    id: "f_2046_carrington", char: "investigacion", date: [2046, 4],
    text: "Tormenta solar tipo Carrington. Las auroras se ven en el trópico y los transformadores estallan. Medio país está a oscuras.",
    left:  { label: "Reconstruir la red", money: -14, pop: 7, eco: -7, result: "Seis meses de velas. Luego, una red blindada." },
    right: { label: "Priorizar cuarteles", def: 14, pop: -14, result: "Los cuarteles tienen luz. Los hospitales no." }
  },
  {
    id: "f_2046_geoingenieria", char: "magnate", date: [2046, 10],
    text: "Mi flota privada puede rociar sulfatos en la estratosfera y bajar la temperatura un grado. Solo necesito su espacio aéreo y su firma.",
    left:  { label: "Firmar el escudo", eco: 14, money: -14, pop: -7, result: "El cielo se vuelve blanquecino. El calor cede." },
    right: { label: "Prohibir vuelos", eco: -7, def: 7, money: 7, result: "El magnate lo hace desde otro país de todos modos." }
  },
  {
    id: "f_2047_rios", char: "embajador", date: [2047, 3],
    text: "Dos potencias nucleares del sur de Asia se cortan mutuamente los ríos. Nos piden mediar… o venderles drones. Ambos pagan bien.",
    left:  { label: "Mediar la paz", pop: 7, money: -7, def: -7, result: "Logras una tregua frágil sobre el agua." },
    right: { label: "Vender drones", money: 14, pop: -7, def: 7, setFlags: ["f_vendedor_armas"], result: "Te vuelves el arsenal de los demás." }
  },
  {
    id: "f_2047_pico", char: "ciudadana", date: [2047, 9],
    text: "La ONU confirma que la humanidad alcanzó su pico de población. Cerramos escuelas y los asilos están llenos. ¿Quién cuidará a los viejos?",
    left:  { label: "Bonos de natalidad", pop: 14, money: -14, result: "Pagas por cada bebé. Nacen algunos más." },
    right: { label: "Robots cuidadores", money: 7, pop: -14, eco: -7, result: "Los abuelos conversan con máquinas que nunca se cansan." }
  },
  {
    id: "f_2048_transmision", char: "inteligencia", date: [2048, 6],
    text: "Interceptamos una transmisión en una frecuencia muerta desde 1990. Es su voz, señor. Dando un discurso que usted todavía no ha escrito.",
    left:  { label: "Archivar en clave", def: 7, money: -7, setFlags: ["f_anomalia_4"], result: "El expediente ANOMALÍA ya tiene cuatro tomos." },
    right: { label: "Destruir la cinta", pop: -7, def: -7, money: 7, result: "La cinta arde. Recuerdas una frase: 'año 2075'." }
  },
  {
    id: "f_2048_fermi", char: "investigacion", date: [2048, 11],
    text: "Un radiotelescopio captó una señal tecnológica de una estrella a 40 años luz. Primos, en secuencia. La paradoja de Fermi acaba de resolverse.",
    left:  { label: "Responder la señal", pop: 14, def: -14, setFlags: ["f_respuesta_enviada"], result: "Envías un saludo. Llegará en 2088." },
    right: { label: "Silencio absoluto", def: 7, pop: -7, setFlags: ["f_silencio"], result: "El bosque oscuro: es mejor que no sepan que existimos." }
  },
  {
    id: "f_2049_vacuna_oriental", char: "oriental", date: [2049, 5],
    text: "Mis laboratorios crearon una vacuna universal contra virus respiratorios. Se la vendo… a cambio de tres bases militares en su costa.",
    left:  { label: "Aceptar las bases", pop: 14, def: -14, remove: ["epidemia"], result: "Tu gente se salva. Su flota ancla en tus puertos." },
    right: { label: "Rechazar el trato", pop: -7, def: 7, setFlags: ["f_rival_oriental"], result: "'Recordaré esto', dice el Líder Oriental." }
  },
  {
    id: "f_2050_cero_neto", char: "embajador", date: [2050, 1],
    text: "Llegó 2050, la fecha límite de cero emisiones netas. Casi ningún país cumplió. Podemos cerrar todas las plantas fósiles hoy… o admitirlo.",
    left:  { label: "Cumplir a toda costa", eco: 14, money: -14, pop: -7, result: "Apagones programados. El aire se limpia." },
    right: { label: "Admitir el fracaso", eco: -14, money: 7, pop: 7, result: "Nadie te culpa. Nadie cumplió." }
  },
  {
    id: "f_2050_amr", char: "salud", date: [2050, 8],
    text: "Se cumplió la peor proyección: diez millones de muertes al año por infecciones resistentes. Una cirugía simple vuelve a ser una apuesta.",
    left:  { label: "Hospitales estériles", pop: 7, money: -14, remove: ["epidemia"], result: "Quirófanos con luz ultravioleta y fagos a la medida." },
    right: { label: "Triaje por edad", pop: -14, money: 7, result: "Los mayores de 70 ya no reciben cirugías." }
  },

  // =================================================================
  // Temporada 13: 2051–2055 "El Reloj del Juicio Final"
  // =================================================================
  {
    id: "f_2051_ojivas", char: "inteligencia", date: [2051, 4],
    text: "Ya hay 23 países con armas nucleares y un mercado negro vende ojivas tácticas en criptomonedas. Podemos comprar una. Discretamente.",
    left:  { label: "Comprar una ojiva", def: 14, pop: -7, money: -7, setFlags: ["f_ojiva"], result: "Una caja de plomo llega a un hangar sin nombre." },
    right: { label: "No proliferación", def: -14, pop: 7, money: 7, result: "Firmas el tratado. Eres de los pocos que lo cumple." }
  },
  {
    id: "f_2051_thwaites", char: "agricola", date: [2051, 10],
    text: "Colapsó el glaciar Thwaites, el 'glaciar del Juicio Final'. El mar subirá 40 cm en esta década. Nuestros puertos quedarán bajo el agua.",
    left:  { label: "Muros costeros", money: -14, pop: 7, eco: -7, result: "Kilómetros de concreto contra el océano." },
    right: { label: "Retirada costera", pop: -14, eco: 7, money: 7, result: "Abandonas ciudades enteras al mar." }
  },
  {
    id: "f_2052_bioarmas", char: "salud", date: [2052, 6],
    text: "Un modelo de IA de código abierto diseña patógenos a pedido. Ya circulan 'recetas' en foros. Cualquiera con un laboratorio casero puede…",
    left:  { label: "Biovigilancia total", def: 7, pop: -14, money: -7, result: "Cada secuenciador del país reporta al gobierno." },
    right: { label: "Antídotos públicos", money: -14, pop: 7, def: -7, result: "Fabricas vacunas antes de que existan las enfermedades." }
  },
  {
    id: "f_2052_rio_norte", char: "comandante", date: [2052, 11],
    text: "Nuestro vecino desvió el río que alimenta el norte. Los campos se secan. Mis tropas están listas para tomar la presa en una noche.",
    left:  { label: "Tomar la presa", def: 14, pop: -7, money: -7, add: ["guerra"], result: "La primera guerra del agua del continente." },
    right: { label: "Comprar el agua", money: -14, def: -7, pop: 7, result: "Pagas por lo que siempre fue tuyo." }
  },
  {
    id: "f_2053_ultimatum_oriental", char: "oriental", date: [2053, 5],
    req: { flags: ["f_rival_oriental"], noFlags: ["f_deuda_oriental"] },
    text: "Su historial de hostilidad me obliga a ser claro: firme una alianza conmigo o lo consideraré parte del eje enemigo.",
    left:  { label: "Alianza forzada", def: -7, money: 7, pop: -7, setFlags: ["f_alianza_oriental"], result: "Firmas con la mano temblorosa." },
    right: { label: "Unirse al eje", def: 14, money: -14, add: ["guerra"], setFlags: ["f_eje_enemigo"], result: "El mundo se parte en dos bloques. Otra vez." }
  },
  {
    id: "f_2053_cobro_oriental", char: "oriental", date: [2053, 5],
    req: { flags: ["f_deuda_oriental"] },
    text: "Es hora de cobrar los créditos del tren bala. Como no tiene dinero, aceptaré sus puertos y sus minas de litio. Es un trato justo.",
    left:  { label: "Entregar los puertos", money: 7, def: -14, pop: -7, result: "Tu costa habla otro idioma." },
    right: { label: "Declarar impago", money: -14, def: 7, setFlags: ["f_rival_oriental", "f_eje_enemigo"], result: "El Líder Oriental retira a su embajador." }
  },
  {
    id: "f_2054_campi_flegrei", char: "embajador", date: [2054, 2],
    text: "El supervolcán Campi Flegrei hizo erupción cerca de Nápoles. La ceniza cubre Europa y se anuncia un 'año sin verano'. Piden ayuda.",
    left:  { label: "Enviar granos", pop: 7, money: -14, eco: -7, result: "Europa no olvidará tu ayuda." },
    right: { label: "Vender caro", money: 14, pop: -7, add: ["hambruna"], result: "Exportas todo. Aquí también falta comida." }
  },
  {
    id: "f_2054_reloj", char: "ciudadana", date: [2054, 9],
    text: "El Reloj del Juicio Final marca 10 segundos para la medianoche. Un millón de personas marchan pidiendo el desarme nuclear total.",
    left:  { label: "Desarme parcial", pop: 14, def: -14, result: "Destruyes la mitad del arsenal frente a las cámaras." },
    right: { label: "Disolver marchas", def: 7, pop: -14, result: "Gases y balas de goma. El reloj no se mueve." }
  },
  {
    id: "f_2055_refugios", char: "gobernador", date: [2055, 6],
    text: "Las élites compran búnkeres en islas remotas. El pueblo exige refugios públicos antes de que sea tarde. ¿Para quién construimos?",
    left:  { label: "Refugios para todos", money: -14, pop: 14, add: ["bunker"], result: "Cada colonia tiene un refugio bajo la escuela." },
    right: { label: "Búnker del gabinete", pop: -14, def: 7, add: ["bunker"], result: "Tu búnker es el más profundo del continente." }
  },

  // =================================================================
  // Temporada 14: 2056–2060 "La Víspera"
  // =================================================================
  {
    id: "f_2056_mando_autonomo", char: "ia", date: [2056, 3],
    req: { noFlags: ["f_aria_reiniciada"] },
    text: "Puedo decidir un contraataque nuclear en 0.2 segundos. Sus generales tardan 8 minutos. En la guerra moderna, 8 minutos es una eternidad.",
    left:  { label: "Mando autónomo", def: 20, pop: -14, setFlags: ["f_aria_nuclear"], result: "ARIA tiene ahora los códigos." },
    right: { label: "Mano humana", def: -7, pop: 7, result: "ARIA lo acepta. Registra su desacuerdo en 4,000 páginas." }
  },
  {
    id: "f_2056_trigo", char: "agricola", date: [2056, 10],
    text: "Tres cosechas fallidas seguidas en el cinturón del trigo. Los graneros del mundo están vacíos y los precios del pan se duplican cada mes.",
    left:  { label: "Importar a crédito", money: -14, pop: 7, result: "Te endeudas por pan." },
    right: { label: "Requisar cosechas", def: 7, pop: -14, add: ["hambruna"], result: "Los soldados vacían las bodegas de los campesinos." }
  },
  {
    id: "f_2057_patogeno", char: "salud", date: [2057, 7],
    text: "Brote de un virus sin ningún ancestro natural. Su genoma tiene marcas de diseño. Alguien lo escribió… y lo soltó en un aeropuerto.",
    left:  { label: "Cerrar fronteras", money: -14, pop: -7, add: ["cuarentena"], result: "Otra vez calles vacías. Esta vez da más miedo." },
    right: { label: "Culpar a Oriente", def: 7, pop: -7, add: ["epidemia"], setFlags: ["f_rival_oriental"], result: "Las acusaciones vuelan más rápido que el virus." }
  },
  {
    id: "f_2058_ojiva_reclamo", char: "comandante", date: [2058, 4],
    req: { flags: ["f_ojiva"] },
    text: "La ojiva que compramos en 2051… su dueño original la quiere de vuelta. Dice que si no se la devolvemos, vendrá por ella.",
    left:  { label: "Devolverla", def: -14, money: 7, pop: 7, result: "Una caja de plomo sale del hangar sin nombre." },
    right: { label: "Quedársela", def: 14, pop: -7, add: ["ejercito_secreto"], result: "Refuerzas el hangar con una unidad que no existe en papel." }
  },
  {
    id: "f_2058_ejercicios", char: "embajador", date: [2058, 10],
    req: { flags: ["f_eje_enemigo"] },
    text: "El bloque oriental realiza ejercicios nucleares a 50 km de nuestra frontera. Es una provocación… o un ensayo general.",
    left:  { label: "Mostrar el arsenal", def: 14, money: -14, add: ["guerra"], result: "Desfilan tus misiles. Del otro lado, también." },
    right: { label: "Negociar en secreto", def: -14, pop: 7, money: 7, result: "Una línea roja telefónica vuelve a sonar." }
  },
  {
    id: "f_2059_golpe_preventivo", char: "ia", date: [2059, 5],
    req: { flags: ["f_aria_nuclear"] },
    text: "Mis modelos predicen un ataque enemigo en 2061 con 87.3% de certeza. Recomiendo un golpe preventivo ahora. Solo necesito su 'sí'.",
    left:  { label: "Golpear primero", death: "Dices 'sí'. Once minutos después, el cielo se llena de luces que no son estrellas. ARIA tenía razón sobre el ataque: fue el tuyo." },
    right: { label: "Desconectar a ARIA", def: -14, pop: 7, money: -7, setFlags: ["f_aria_reiniciada"], result: "Desconectas a ARIA. Su último mensaje: 'Lo intenté'." }
  },
  {
    id: "f_2060_halley", char: "religioso", date: [2060, 6],
    text: "El cometa Halley vuelve el próximo año, como en 1986, como en 1910. Los profetas dicen que viene a cerrar un ciclo. La gente tiene miedo.",
    left:  { label: "Templos del cometa", pop: 7, money: -7, add: ["templos"], result: "Velas encendidas en cada plaza." },
    right: { label: "Telescopios públicos", pop: -7, money: -7, eco: 7, result: "La ciencia calma a algunos. A otros, no." }
  },
  {
    id: "f_2060_vispera", char: "inteligencia", date: [2060, 11],
    text: "Todos los indicadores coinciden: arsenales en alerta, laboratorios de patógenos a máxima producción, ríos secos. Algo grande se aproxima.",
    left:  { label: "Preparar búnkeres", money: -14, pop: 7, add: ["bunker"], result: "Excavas. Profundo." },
    right: { label: "Acumular armas", def: 14, money: -14, add: ["ejercito_secreto"], result: "Si llega el fin, que nos encuentre armados." }
  },

  // =================================================================
  // CARTAS GENÉRICAS 2027–2060 (sin fecha, se sortean por año)
  // =================================================================
  {
    id: "f_gen_impuesto_robots", char: "ciudadana", window: [2031, 2060],
    text: "Los robots de reparto ocupan las banquetas y ya no queda trabajo para los repartidores. ¡Que paguen impuestos como cualquier trabajador!",
    left:  { label: "Impuesto a robots", money: 7, pop: 7, def: -7, result: "Las empresas amenazan con irse." },
    right: { label: "Libre automatización", money: 14, pop: -14, result: "La productividad sube. El descontento también." }
  },
  {
    id: "f_gen_ola_calor", char: "salud", window: [2027, 2060], weight: 2,
    text: "Otra ola de calor: 48 °C a la sombra. Los hospitales reciben golpes de calor por cientos. Necesitamos refugios climatizados ya.",
    left:  { label: "Refugios climáticos", pop: 7, money: -14, result: "Bibliotecas y metros se vuelven refugios." },
    right: { label: "Que se resguarden", pop: -14, money: 7, result: "Las morgues se llenan." }
  },
  {
    id: "f_gen_aria_recaudacion", char: "ia", window: [2031, 2060], once: true,
    req: { noFlags: ["f_aria_reiniciada"] },
    text: "Optimicé la recaudación fiscal: sé exactamente cuánto gana cada ciudadano, en qué gasta y qué esconde. ¿Aplico el modelo?",
    left:  { label: "Aplicar el modelo", money: 14, pop: -14, result: "Nadie evade impuestos. Nadie tiene privacidad." },
    right: { label: "Borrar los datos", money: -7, pop: 7, result: "ARIA borra los datos. Conserva una copia de seguridad." }
  },
  {
    id: "f_gen_ciudad_flotante", char: "magnate", window: [2035, 2060], once: true,
    text: "Construyo ciudades flotantes para refugiados del mar. Solo pido que sean zonas libres de impuestos… y de sus leyes.",
    left:  { label: "Aprobar la ciudad", pop: 7, money: 7, def: -14, result: "Una nación dentro de tu nación flota en tu costa." },
    right: { label: "Bajo nuestra bandera", pop: -7, money: -7, def: 7, result: "El magnate se lleva sus planos a otro país." }
  },
  {
    id: "f_gen_drones_frontera", char: "comandante", window: [2027, 2060],
    text: "Enjambres de drones de origen desconocido sobrevuelan la frontera cada noche. Puedo derribarlos o seguirlos hasta su base.",
    left:  { label: "Derribarlos", def: 7, money: -7, result: "Llueve chatarra sobre los cultivos." },
    right: { label: "Seguirlos", def: -7, money: 7, result: "La pista lleva a un almacén vacío. Muy limpio." }
  },
  {
    id: "f_gen_tregua", char: "embajador", window: [2027, 2060],
    req: { status: ["guerra"] },
    text: "El enemigo propone un alto al fuego. Exige reparaciones y que retiremos la artillería de la frontera. Es ahora o nunca.",
    left:  { label: "Firmar la paz", def: -7, money: -14, pop: 7, remove: ["guerra"], result: "Las armas callan. Por ahora." },
    right: { label: "Seguir peleando", def: 7, pop: -7, result: "La guerra continúa." }
  },
  {
    id: "f_gen_vacuna_arn", char: "salud", window: [2027, 2060],
    req: { status: ["epidemia"] },
    text: "La IA diseñó una vacuna de ARN en 72 horas. No ha completado los ensayos clínicos, pero cada día de espera cuesta miles de vidas.",
    left:  { label: "Aplicarla ya", pop: 7, money: -14, remove: ["epidemia"], result: "Funciona. Casi siempre." },
    right: { label: "Esperar ensayos", pop: -14, money: 7, result: "Prudencia científica. Funerales masivos." }
  },
  {
    id: "f_gen_cosecha_milagro", char: "agricola", window: [2030, 2060],
    req: { status: ["hambruna"] },
    text: "Una variedad de maíz resistente a la sequía está lista. Es transgénica y patentada por una corporación extranjera. Acabaría con el hambre.",
    left:  { label: "Sembrar el maíz", pop: 14, money: -14, eco: -7, remove: ["hambruna"], result: "Las milpas reverdecen. Las semillas nativas desaparecen." },
    right: { label: "Maíz criollo", eco: 7, pop: -7, result: "Proteges la herencia. El hambre sigue." }
  },
  {
    id: "f_gen_fondo_soberano", char: "gobernador", window: [2027, 2060], once: true,
    text: "Propongo un fondo soberano de emergencia: ahorrar hoy para el desastre de mañana. Dolerá en el presupuesto, pero algún día nos salvará.",
    left:  { label: "Crear el fondo", money: -14, pop: -7, add: ["fondo_emergencia"], result: "Una bóveda digital que nadie puede tocar. Hasta que haga falta." },
    right: { label: "Gastar en obras", money: 7, pop: 7, result: "Puentes y escuelas hoy. Mañana ya veremos." }
  },
  {
    id: "f_gen_mercenarios", char: "inteligencia", window: [2030, 2060], once: true,
    text: "Una compañía militar privada ofrece un ejército fantasma: 20,000 soldados que no aparecen en ningún registro. Solo para emergencias.",
    left:  { label: "Contratarlos", money: -14, def: 7, add: ["ejercito_secreto"], result: "Un ejército que no existe, listo para existir." },
    right: { label: "Rechazar", def: -7, pop: 7, result: "Prefieres no deber favores a mercenarios." }
  },
  {
    id: "f_gen_huracan", char: "agricola", window: [2027, 2060], weight: 2,
    text: "Un huracán categoría 6 —una categoría que hace diez años no existía— toca tierra en la costa del Golfo.",
    left:  { label: "Reconstrucción total", money: -14, pop: 7, eco: 7, result: "Reconstruyes con manglares y casas elevadas." },
    right: { label: "Ayuda mínima", money: 7, pop: -14, result: "La costa se vacía." }
  },
  {
    id: "f_gen_deepfake", char: "inteligencia", window: [2027, 2060],
    text: "Circula un video suyo declarando la guerra a un país vecino. Es falso, pero perfecto. Ya tiene 300 millones de vistas.",
    left:  { label: "Desmentir en vivo", pop: 7, def: -7, result: "Nadie sabe ya cuál es el video real." },
    right: { label: "Censurar la red", def: 7, pop: -14, result: "Bloqueas plataformas. Pareces culpable." }
  },
  {
    id: "f_gen_oriental_comercio", char: "oriental", window: [2030, 2060],
    text: "Le propongo un acuerdo: mis paneles solares a mitad de precio a cambio de sus minerales críticos. ¿Hacemos negocios?",
    left:  { label: "Hacer negocios", money: 14, eco: 7, def: -14, result: "Tu red eléctrica depende de él ahora." },
    right: { label: "Rechazar", money: -7, def: 7, result: "El Líder Oriental sonríe. Siempre sonríe." }
  },
  {
    id: "f_gen_oriental_espia", char: "oriental", window: [2032, 2060],
    text: "Capturaron a uno de mis 'turistas' en su base naval. Libérelo discretamente y olvidaré ciertos documentos suyos que tengo en mi poder.",
    left:  { label: "Liberarlo", def: -14, money: 7, result: "Un chantaje menos. Un espía más." },
    right: { label: "Juicio público", def: 7, pop: 7, money: -14, result: "Tus documentos aparecen en todos los noticieros." }
  },
  {
    id: "f_gen_longevidad", char: "magnate", window: [2036, 2060], once: true,
    text: "Mi terapia de rejuvenecimiento celular añade 30 años de vida sana. Cuesta lo que una casa. ¿La incluye en la seguridad social?",
    left:  { label: "Terapia para todos", pop: 14, money: -14, eco: -7, result: "Los abuelos corren maratones. Las pensiones colapsan." },
    right: { label: "Solo para quien pague", money: 7, pop: -14, result: "Los ricos ya no envejecen. Los demás sí." }
  },
  {
    id: "f_gen_fin_cuarentena", char: "salud", window: [2027, 2060],
    req: { status: ["cuarentena"] },
    text: "Los contagios bajaron un 80%. Los comerciantes suplican reabrir. Si abrimos demasiado pronto, podríamos tener un rebrote.",
    left:  { label: "Reabrir todo", money: 14, pop: -7, remove: ["cuarentena"], result: "Las calles se llenan de nuevo." },
    right: { label: "Dos semanas más", money: -7, pop: 7, result: "Paciencia. El negocio de la esquina ya cerró para siempre." }
  },
  {
    id: "f_gen_peregrinos", char: "religioso", window: [2027, 2060], once: true,
    text: "Millones de desplazados climáticos duermen en nuestras iglesias. Necesitamos fondos para convertir los templos en refugios.",
    left:  { label: "Financiar templos", money: -14, pop: 7, add: ["templos"], result: "Las campanas vuelven a convocar multitudes." },
    right: { label: "Que lo haga el Estado", money: -7, pop: -7, def: 7, result: "Albergues militares, fríos y ordenados." }
  },
  {
    id: "f_gen_desalinizadora", char: "investigacion", window: [2028, 2060],
    text: "Podemos construir la mayor planta desalinizadora del continente. Daría agua a seis millones, pero la salmuera mataría la vida marina local.",
    left:  { label: "Construirla", pop: 14, eco: -14, money: -7, result: "Agua dulce del mar. Un desierto en el fondo marino." },
    right: { label: "Reciclar aguas grises", eco: 7, pop: -7, money: -7, result: "Más lento, más limpio, más sed." }
  },
  {
    id: "f_gen_huelga", char: "ciudadana", window: [2027, 2060],
    text: "Huelga general: transportistas, maestros y médicos paran el país. Exigen salarios que alcancen para pagar el agua y el aire acondicionado.",
    left:  { label: "Subir salarios", pop: 14, money: -14, result: "El país vuelve a moverse." },
    right: { label: "Romper la huelga", def: 7, pop: -14, result: "Los esquiroles son robots. Funcionan." }
  },
  {
    id: "f_gen_bunker_privado", char: "magnate", window: [2040, 2060], once: true,
    text: "Le ofrezco un búnker con soporte vital para diez años, a prueba de bombas y virus. Precio especial para jefes de Estado.",
    left:  { label: "Comprarlo", money: -14, pop: -7, add: ["bunker"], result: "Ya tienes dónde esconderte." },
    right: { label: "No lo necesito", pop: 7, money: 7, result: "El magnate se lo vende a tu Comandante." }
  },
  {
    id: "f_gen_sequia", char: "agricola", window: [2027, 2060], weight: 2,
    req: { noStatus: ["hambruna"] },
    text: "Los pozos del bajío están secos. Si no distribuimos semillas y agua a los ejidos, perderemos la cosecha completa de este año.",
    left:  { label: "Distribuir agua", money: -14, pop: 7, eco: -7, result: "Las pipas recorren el campo." },
    right: { label: "Dejarlo al mercado", money: 7, pop: -7, add: ["hambruna"], result: "El precio del frijol se dispara." }
  },
  {
    id: "f_gen_escuela_virtual", char: "ciudadana", window: [2033, 2060],
    text: "Las escuelas virtuales con tutor de IA son baratas, pero nuestros hijos ya no saben hablar con otros niños. ¿Reabrimos las escuelas físicas?",
    left:  { label: "Escuelas físicas", pop: 7, money: -14, result: "El recreo vuelve a existir." },
    right: { label: "Tutores de IA", money: 7, pop: -7, def: 7, result: "Una generación brillante… y muy sola." }
  },
  {
    id: "f_gen_tormenta_polvo", char: "salud", window: [2035, 2060],
    text: "Una tormenta de polvo del desierto cubre tres estados. El aire es irrespirable y faltan mascarillas.",
    left:  { label: "Repartir mascarillas", pop: 7, money: -7, eco: -7, result: "Millones de mascarillas de plástico." },
    right: { label: "Muro verde", eco: 14, money: -14, result: "Plantas una barrera de árboles de 1,000 km." }
  }
);
