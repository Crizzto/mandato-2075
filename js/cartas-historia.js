/* =====================================================================
   MANDATO 2075 — Cartas históricas (enero 2020 – noviembre 2026)
   Eventos reales adaptados + cartas genéricas de la época.
   ===================================================================== */
(window.CARTAS = window.CARTAS || []).push(

/* ---------------- TEMPORADA 1: 2020 (El Colapso Sanitario) ---------------- */
{
  id: "h_2020_brexit", char: "embajador", date: [2020, 1],
  text: "El Reino Unido abandona oficialmente la Unión Europea tras cuatro años de caos. Ambos bloques quieren firmar acuerdos bilaterales con nosotros.",
  left:  { label: "Pactar con Londres", money: 7, pop: -7, result: "Firmas un tratado rápido con los británicos; Bruselas te mira con recelo." },
  right: { label: "Pactar con Bruselas", money: -7, def: 7, result: "Priorizas al bloque europeo y su paraguas de seguridad, a costa de aranceles." }
},
{
  id: "h_2020_incendios", char: "agricola", date: [2020, 1],
  text: "Incendios masivos en el hemisferio sur están devorando millones de hectáreas y cubriendo el cielo de humo tóxico.",
  left:  { label: "Enviar brigadas", eco: 14, money: -14, result: "Despliegas aviones cisterna y fondos de emergencia." },
  right: { label: "Ignorar crisis", eco: -14, money: 7, result: "Priorizas el presupuesto industrial sobre el desastre climático." }
},
{
  id: "h_2020_drones", char: "comandante", date: [2020, 1],
  text: "Un alto general extranjero fue abatido en un ataque aéreo selectivo; el riesgo de una tercera guerra mundial se dispara.",
  left:  { label: "Desescalar", pop: 7, def: -14, result: "Retiras tropas de la región para evitar represalias." },
  right: { label: "Alerta máxima", pop: -7, def: 14, money: -7, result: "Movilizas la flota y amenazas con fuego total." }
},
{
  id: "h_2020_pandemia", char: "salud", date: [2020, 3],
  text: "Un nuevo virus respiratorio colapsa las terapias intensivas del mundo y acaba de cruzar nuestras fronteras.",
  left:  { label: "Confinamiento total", eco: 7, pop: -7, money: -14, add: ["cuarentena"], result: "Paralizas el país para salvar vidas." },
  right: { label: "Inmunidad de rebaño", pop: -14, money: 7, add: ["epidemia"], result: "Mantienes los comercios abiertos a cualquier costo." }
},
{
  id: "h_2020_petroleo", char: "gobernador", date: [2020, 4],
  text: "Nadie viaja ni consume combustible; los barriles de crudo valen menos que cero y las petroleras exigen rescate.",
  left:  { label: "Subsidiar crudo", eco: -14, money: -7, result: "Compras el excedente para salvar la industria energética." },
  right: { label: "Dejar caer", eco: 14, pop: -7, money: -14, result: "Permites la quiebra de refinerías e impulsas energías limpias." }
},
{
  id: "h_2020_protestas", char: "gobernador", date: [2020, 5],
  text: "Abusos policiales desatan protestas masivas en las principales avenidas; exigen reformar las fuerzas del orden.",
  left:  { label: "Reforma policial", pop: 14, def: -14, result: "Recortas fondos tácticos y procesas a los oficiales implicados." },
  right: { label: "Toque de queda", pop: -14, def: 7, result: "Despliegas a la guardia nacional para disolver las marchas." }
},
{
  id: "h_2020_puerto", char: "inteligencia", date: [2020, 8],
  text: "Miles de toneladas de nitrato de amonio mal almacenadas volaron nuestro puerto comercial principal.",
  left:  { label: "Reconstrucción transparente", pop: 7, def: -7, money: -14, result: "Purgas a los funcionarios corruptos y reconstruyes." },
  right: { label: "Encubrir negligencia", pop: -14, def: 7, result: "Culpas a un sabotaje externo para proteger al gabinete." }
},
{
  id: "h_2020_vacunas", char: "salud", date: [2020, 12],
  text: "Los laboratorios lograron desarrollar una vacuna en tiempo récord, pero los lotes iniciales cuestan una fortuna.",
  left:  { label: "Compra masiva", pop: 14, money: -14, remove: ["epidemia"], result: "Endeudas al Estado para vacunar a toda la población." },
  right: { label: "Venta privada", pop: -14, money: 7, result: "Solo quienes pueden pagarla acceden primero." }
},

/* ---------------- TEMPORADA 2: 2021 (Fracturas en la Red Global) ---------------- */
{
  id: "h_2021_asalto", char: "inteligencia", date: [2021, 1],
  text: "Simpatizantes radicalizados cuestionan el recuento electoral y están irrumpiendo por la fuerza en el Parlamento.",
  left:  { label: "Evacuar y juzgar", pop: 7, def: -7, result: "Aseguras a los legisladores y procesas a los cabecillas." },
  right: { label: "Ley marcial", pop: -14, def: 14, result: "Autorizas el uso de fuerza letal inmediata en el recinto." }
},
{
  id: "h_2021_texas", char: "gobernador", date: [2021, 2],
  text: "Una tormenta invernal histórica congeló la red eléctrica del norte. Millones están sin luz ni calefacción y las tuberías revientan.",
  left:  { label: "Interconectar la red", pop: 7, money: -14, eco: 7, result: "Unes la red nacional y la preparas para el clima extremo." },
  right: { label: "Precios libres", pop: -14, money: 7, result: "Dejas que el mercado fije la tarifa; algunas facturas llegan a miles." }
},
{
  id: "h_2021_marte", char: "investigacion", date: [2021, 2],
  text: "Un rover aterrizó en Marte con un pequeño helicóptero a bordo. Nuestros científicos quieren entrar a la carrera espacial.",
  left:  { label: "Agencia espacial", pop: 7, money: -14, def: 7, result: "Fundas una agencia espacial nacional con ambición marciana." },
  right: { label: "Primero la Tierra", pop: -7, eco: 7, result: "Declaras que no hay dinero para cohetes mientras haya hambre." }
},
{
  id: "h_2021_canal", char: "gobernador", date: [2021, 3],
  text: "Un portacontenedores gigante encalló de lado en el canal marítimo más importante, congelando el comercio mundial.",
  left:  { label: "Operativo multinacional", pop: 7, money: -7, result: "Pagas dragas de emergencia y remolcadores pesados." },
  right: { label: "Desviar rutas", eco: -7, money: -14, def: 7, result: "Ordenas rodear el continente africano, encareciendo los fletes." }
},
{
  id: "h_2021_kabul", char: "comandante", date: [2021, 8],
  text: "Tras veinte años de ocupación, los insurgentes tomaron la capital aliada mientras nuestras tropas evacúan el aeropuerto.",
  left:  { label: "Puente aéreo humanitario", pop: 7, def: -7, money: -7, result: "Priorizas evacuar a civiles y colaboradores locales." },
  right: { label: "Evacuación táctica", pop: -7, def: -14, money: 7, result: "Retiras solo a tu personal militar y abandonas el equipo." }
},
{
  id: "h_2021_chips", char: "investigacion", date: [2021, 10],
  text: "La escasez global de semiconductores detuvo las fábricas de autos, consolas y armamento guiado.",
  left:  { label: "Fábricas locales", def: 7, money: -14, result: "Inviertes miles de millones en fundiciones nacionales de silicio." },
  right: { label: "Racionar chips", pop: -7, def: 14, money: -7, result: "Destinas los pocos chips disponibles al sector militar." }
},
{
  id: "h_2021_cop26", char: "agricola", date: [2021, 11],
  text: "En la cumbre climática de Glasgow nos piden comprometernos a frenar la deforestación y reducir el carbón.",
  left:  { label: "Firmar compromiso", eco: 14, money: -14, result: "Prometes deforestación cero y cierre gradual de carboeléctricas." },
  right: { label: "Promesas vagas", eco: -7, money: 7, pop: -7, result: "Firmas un texto ambiguo; los activistas te abuchean afuera." }
},
{
  id: "h_2021_telescopio", char: "investigacion", date: [2021, 12],
  text: "El observatorio infrarrojo más avanzado de la historia está listo para despegar y observar el origen del cosmos.",
  left:  { label: "Transmitir lanzamiento", pop: 14, money: -7, result: "Celebras el hito científico para inspirar a la nación." },
  right: { label: "Uso militarizado", def: 14, money: -7, pop: -7, result: "Infiltras sensores de reconocimiento orbital en el cohete." }
},

/* ---------------- TEMPORADA 3: 2022 (Guerra e Inflación) ---------------- */
{
  id: "h_2022_volcan", char: "agricola", date: [2022, 1],
  text: "Un volcán submarino explotó con la fuerza de cien bombas atómicas, cortando cables submarinos y generando tsunamis.",
  left:  { label: "Ayuda insular", eco: 7, pop: 7, money: -7, result: "Envías buques hospital y reparas las telecomunicaciones." },
  right: { label: "Ahorrar recursos", pop: -7, money: 7, result: "Limitas la respuesta a alertas costeras nacionales." }
},
{
  id: "h_2022_invasion", char: "comandante", date: [2022, 2],
  text: "Columnas de tanques cruzaron la frontera de una nación soberana europea; el orden internacional se tambalea.",
  left:  { label: "Sanciones y armamento", pop: -7, def: 7, money: -14, add: ["guerra"], result: "Envías misiles antitanque y cortas la compra de gas enemigo." },
  right: { label: "Neutralidad comercial", pop: -7, def: -14, money: 14, result: "Sigues comprando energía barata sin intervenir." }
},
{
  id: "h_2022_monarquia", char: "embajador", date: [2022, 9],
  text: "Fallece la monarca más longeva del mundo mientras los precios de la electricidad y los alimentos alcanzan máximos históricos.",
  left:  { label: "Tope al precio del gas", pop: 14, money: -14, result: "Subsidias los recibos de luz y decretas luto diplomático." },
  right: { label: "Reabrir minas de carbón", eco: -14, pop: 7, money: 7, result: "Quemas combustibles fósiles baratos para evitar apagones." }
},
{
  id: "h_2022_ia", char: "hacker", date: [2022, 11],
  text: "La humanidad supera los 8 mil millones mientras una IA conversacional revoluciona la red y el mercado cripto colapsa.",
  left:  { label: "Acelerar la IA", pop: -7, def: 7, money: 14, result: "Integras algoritmos generativos en toda la administración." },
  right: { label: "Regular y auditar", pop: 7, money: -7, result: "Impones controles estrictos a la IA y a las divisas digitales." }
},
{
  id: "h_2022_mundial", char: "gobernador", date: [2022, 12],
  text: "El torneo de fútbol más dramático de la historia paraliza al planeta en estadios climatizados en medio del desierto.",
  left:  { label: "Feriado nacional", pop: 14, money: -7, result: "Aprovechas la euforia deportiva para calmar el descontento." },
  right: { label: "Boicot mediático", eco: 7, pop: -14, result: "Denuncias el gasto ecológico y laboral del evento." }
},

/* ---------------- TEMPORADA 4: 2023 (Fallas Sísmicas y Bancarias) ---------------- */
{
  id: "h_2023_sismo_globos", char: "inteligencia", date: [2023, 2],
  text: "Un sismo de magnitud 7.8 destruye ciudades en Oriente Próximo al mismo tiempo que detectamos globos estratosféricos espiando nuestras bases.",
  left:  { label: "Derribar y asistir", pop: 7, def: 7, money: -7, result: "Cazas el globo y envías rescatistas al sismo." },
  right: { label: "Capturar tecnología", pop: -7, def: 14, result: "Dejas que el globo cruce para estudiar sus sensores en secreto." }
},
{
  id: "h_2023_banco", char: "gobernador", date: [2023, 3],
  text: "El banco principal de las empresas tecnológicas colapsó por una corrida bancaria digital en menos de 48 horas.",
  left:  { label: "Garantizar depósitos", pop: -7, money: -14, add: ["fondo_emergencia"], result: "Usas el tesoro para evitar el contagio financiero y creas un fondo de reserva." },
  right: { label: "Liquidación libre", pop: 7, money: -14, result: "Dejas que los inversionistas asuman sus pérdidas." }
},
{
  id: "h_2023_fin_emergencia", char: "salud", date: [2023, 5],
  text: "La Organización Mundial declara el fin oficial de la emergencia global tras más de tres años de pandemia.",
  left:  { label: "Desmantelar controles", pop: 7, money: 14, eco: -7, remove: ["cuarentena"], result: "Eliminas los últimos protocolos y reabres el turismo al 100%." },
  right: { label: "Mantener vigilancia", pop: -7, money: -7, add: ["bunker"], result: "Conservas laboratorios centinela y refugios por si surge otra amenaza." }
},
{
  id: "h_2023_mercenarios", char: "comandante", date: [2023, 6],
  text: "Un ejército privado marcha hacia la capital de una potencia nuclear mientras un sumergible turístico desaparece en el Atlántico.",
  left:  { label: "Prohibir contratistas", pop: 7, def: -14, result: "Disuelves las compañías militares privadas en tu territorio." },
  right: { label: "Contratar desertores", pop: -7, def: 14, money: -7, add: ["ejercito_secreto"], result: "Absorbes a los mercenarios exiliados en tus filas secretas." }
},
{
  id: "h_2023_verano", char: "agricola", date: [2023, 7],
  text: "Los océanos hierven, los glaciares retroceden a ritmo récord y los incendios arrasan islas enteras.",
  left:  { label: "Impuesto al carbono", eco: 14, money: -14, result: "Multas severamente a las industrias contaminantes." },
  right: { label: "Geoingeniería solar", eco: 7, pop: -14, money: -7, result: "Rocías aerosoles reflectantes en la atmósfera sin consenso." }
},
{
  id: "h_2023_levante", char: "comandante", date: [2023, 10],
  text: "Un ataque masivo contra poblaciones fronterizas desata un asedio militar devastador en el Mediterráneo oriental.",
  left:  { label: "Enviar portaaviones", def: 14, money: -14, result: "Despliegas disuasión naval para contener el conflicto." },
  right: { label: "Corredor humanitario", pop: 7, def: -7, result: "Enfocas la diplomacia en evacuar civiles y pedir alto al fuego." }
},
{
  id: "h_2023_otis", char: "gobernador", date: [2023, 10],
  text: "Un huracán se intensificó de tormenta tropical a categoría 5 en apenas un día y destrozó el puerto turístico de Acapulco.",
  left:  { label: "Reconstrucción total", pop: 14, money: -14, result: "Envías al ejército, víveres y créditos para levantar la ciudad." },
  right: { label: "Apoyo mínimo", pop: -14, money: 7, def: 7, result: "Despliegas tropas para contener saqueos y poco más." }
},

/* ---------------- TEMPORADA 5: 2024 (Superciclo Electoral y Guerra Híbrida) ---------------- */
{
  id: "h_2024_mar_rojo", char: "comandante", date: [2024, 1],
  text: "Milicias armadas con drones y misiles atacan buques mercantes en el estrecho marítimo, disparando la inflación.",
  left:  { label: "Bombardear radares", def: 14, money: -7, pop: -7, result: "Lanzas ataques aéreos contra las plataformas de lanzamiento." },
  right: { label: "Pagar seguros", def: -7, money: -14, result: "Asumes el sobrecosto de las navieras para evitar otra guerra." }
},
{
  id: "h_2024_mexico", char: "gobernador", date: [2024, 6],
  text: "Por primera vez en la historia, una mujer científica asume la presidencia en México durante el año con más elecciones de la historia humana.",
  left:  { label: "Alianza científica", eco: 7, pop: 7, money: 7, def: -7, result: "Firmas tratados de cooperación tecnológica y transición energética." },
  right: { label: "Blindar fronteras", pop: -7, def: 7, money: 7, result: "Priorizas el proteccionismo industrial y las tarifas comerciales." }
},
{
  id: "h_2024_apagon", char: "hacker", date: [2024, 7],
  text: "Una actualización defectuosa de ciberseguridad dejó en pantalla azul a millones de servidores en aeropuertos, bancos y hospitales.",
  left:  { label: "Soberanía de código abierto", def: 7, money: -14, result: "Migras la infraestructura estatal a sistemas locales independientes." },
  right: { label: "Exigir indemnización", pop: -7, money: 7, result: "Demandas al proveedor monopólico pero mantienes su software." }
},
{
  id: "h_2024_dana", char: "agricola", date: [2024, 10],
  text: "Tormentas torrenciales equivalentes a un año de lluvia en pocas horas arrasan poblaciones enteras en la costa mediterránea.",
  left:  { label: "Rediseño hidrológico", eco: 14, pop: 7, money: -14, result: "Demueles construcciones en cauces y creas alarmas tempranas." },
  right: { label: "Reconstruir igual", eco: -7, pop: -14, money: 7, result: "Levantas los mismos puentes rápido para reactivar el comercio." }
},
{
  id: "h_2024_damasco", char: "inteligencia", date: [2024, 11],
  text: "El nacionalismo triunfa en las urnas de Washington mientras en Siria colapsa una dictadura de medio siglo en solo once días.",
  left:  { label: "Reconocer nuevo gobierno", pop: 7, def: 7, money: -7, result: "Abres embajadas rápidas para asegurar influencia regional." },
  right: { label: "Aislamiento defensivo", pop: -7, def: 7, money: 7, result: "Cierras fronteras y te preparas para una guerra comercial." }
},
{
  id: "h_2024_notre_dame", char: "religioso", date: [2024, 12],
  text: "La catedral de Notre Dame reabre en París cinco años después del incendio. Nuestros fieles piden restaurar también los templos nacionales.",
  left:  { label: "Restaurar templos", pop: 7, money: -14, add: ["templos"], result: "Financias la restauración de iglesias históricas; la fe se fortalece." },
  right: { label: "Estado laico", pop: -7, money: 7, result: "Declaras que el dinero público no es para templos." }
},

/* ---------------- TEMPORADA 6: 2025 (Tierras Raras y Fuego Nuclear) ---------------- */
{
  id: "h_2025_california", char: "agricola", date: [2025, 1],
  text: "Vientos huracanados alimentan los incendios urbanos más destructivos de Los Ángeles mientras un sismo de 7.1 sacude la meseta tibetana.",
  left:  { label: "Fondo climático global", eco: 7, pop: 7, money: -14, result: "Destinas reservas a reconstrucción e infraestructura ignífuga." },
  right: { label: "Privatizar seguros", pop: -14, money: 7, result: "Dejas que las aseguradoras cancelen pólizas en zonas de desastre." }
},
{
  id: "h_2025_deepseek", char: "investigacion", date: [2025, 1],
  text: "Un laboratorio chino lanzó un modelo de IA abierto y barato que rivaliza con los gigantes; las bolsas tecnológicas se desploman en un día.",
  left:  { label: "Adoptar IA abierta", money: 7, def: -7, pop: 7, result: "Instalas el modelo abierto en universidades y oficinas públicas." },
  right: { label: "Vetar por seguridad", def: 7, money: -7, pop: -7, result: "Prohíbes la app en dispositivos de gobierno por riesgo de espionaje." }
},
{
  id: "h_2025_myanmar", char: "embajador", date: [2025, 3],
  text: "Un terremoto de magnitud 7.7 devastó Myanmar; la junta militar que gobierna el país restringe la entrada de ayuda.",
  left:  { label: "Ayuda condicionada", pop: 7, money: -7, def: -7, result: "Exiges acceso libre a cambio de rescatistas y suministros." },
  right: { label: "Pactar con la junta", money: 7, pop: -7, def: 7, result: "Entregas la ayuda vía los militares a cambio de contratos." }
},
{
  id: "h_2025_aranceles", char: "gobernador", date: [2025, 4],
  text: "Washington impone aranceles globales masivos y Pekín responde cortando el suministro de tierras raras e imanes vitales para el ejército.",
  left:  { label: "Tregua comercial", def: 7, money: 7, pop: -7, result: "Reduces aranceles para recuperar minerales críticos; te acusan de ceder." },
  right: { label: "Minería extrema", eco: -14, def: 7, money: -7, result: "Abres reservas ecológicas protegidas para extraer tierras raras." }
},
{
  id: "h_2025_papa_francisco", char: "religioso", date: [2025, 4],
  text: "Ha muerto el papa Francisco, el primer pontífice latinoamericano. Millones de fieles piden duelo nacional y que asistas al funeral en Roma.",
  left:  { label: "Duelo nacional", pop: 7, money: -7, add: ["templos"], result: "Decretas tres días de luto y viajas al Vaticano." },
  right: { label: "Mensaje discreto", pop: -7, money: 7, result: "Envías un comunicado y te quedas a atender la agenda económica." }
},
{
  id: "h_2025_cachemira", char: "religioso", date: [2025, 5],
  text: "India y Pakistán intercambian misiles tras un atentado en Pahalgam, mientras en Roma eligen a León XIV, el primer Papa estadounidense.",
  left:  { label: "Mediación vaticana", pop: 14, def: -7, add: ["templos"], result: "Apoyas el llamado diplomático urgente al cese al fuego." },
  right: { label: "Vender defensas aéreas", pop: -7, def: 7, money: 14, result: "Aprovechas el pánico nuclear para vender radares." }
},
{
  id: "h_2025_doce_dias", char: "comandante", date: [2025, 6],
  text: "Bombarderos furtivos atacan las instalaciones de enriquecimiento nuclear de Irán; Teherán responde con oleadas de misiles balísticos.",
  left:  { label: "Escudo antimisiles", pop: 7, def: -7, money: -14, result: "Gastas el arsenal de interceptores para forzar una tregua." },
  right: { label: "Ataque total", eco: -7, pop: -14, def: 14, result: "Presionas para destruir la red eléctrica del adversario." }
},
{
  id: "h_2025_gpt5", char: "investigacion", date: [2025, 8],
  text: "La nueva generación de IA alcanza razonamiento experto mientras los líderes de EE. UU. y Rusia se reúnen cara a cara en Anchorage.",
  left:  { label: "Automatización estatal", pop: -14, money: 14, result: "Reemplazas burócratas por agentes autónomos de IA." },
  right: { label: "Pacto de seguridad", pop: 7, def: -7, result: "Limitas la IA en sistemas de mando nuclear." }
},
{
  id: "h_2025_louvre", char: "inteligencia", date: [2025, 10],
  text: "En menos de diez minutos, un comando con escaleras eléctricas y motos robó las joyas históricas de la Galería de Apolo en París.",
  left:  { label: "Redada internacional", pop: -7, def: 7, money: -7, result: "Despliegas Interpol y vigilancia biométrica para capturar a la banda." },
  right: { label: "Mercado negro", pop: -7, money: 14, result: "Compras las joyas en secreto mediante agentes encubiertos." }
},

/* ---------------- TEMPORADA 7: 2026 (hasta el 17 de noviembre) ---------------- */
{
  id: "h_2026_caracas", char: "inteligencia", date: [2026, 1],
  text: "Fuerzas estadounidenses capturan a Nicolás Maduro en una incursión aérea en Venezuela, mientras se publican tres millones de páginas del caso Epstein.",
  left:  { label: "Transparencia radical", pop: 14, money: -7, result: "Publicas los expedientes sin censura; caen élites políticas." },
  right: { label: "Control geopolítico", eco: -7, pop: -14, def: 7, money: 14, result: "Aseguras petróleo caribeño y clasificas los archivos sensibles." }
},
{
  id: "h_2026_jalisco", char: "comandante", date: [2026, 2],
  text: "Fuerzas federales abaten al líder del CJNG en México mientras un ataque conjunto en Teherán elimina al líder supremo Alí Jamenei.",
  left:  { label: "Blindaje interno", pop: 7, def: 7, money: -7, result: "Despliegas al ejército en carreteras y puertos contra narcobloqueos." },
  right: { label: "Intervención en el Golfo", pop: -7, def: 14, money: -14, add: ["guerra"], result: "Envías tu flota a Ormuz para escoltar petroleros." }
},
{
  id: "h_2026_artemis", char: "investigacion", date: [2026, 4],
  text: "Por primera vez desde 1972, una tripulación humana orbita la Luna y rompe el récord histórico de distancia desde la Tierra.",
  left:  { label: "Programa espacial civil", pop: 14, money: -14, result: "Financias la futura base lunar internacional con transmisión abierta." },
  right: { label: "Satélites de vigilancia", def: 14, money: -7, pop: -7, result: "Colocas repetidores militares en el espacio profundo." }
},
{
  id: "h_2026_opep_ebola", char: "salud", date: [2026, 5],
  text: "Emiratos abandona la OPEP, una ola de calor letal azota Europa y la OMS declara emergencia internacional por ébola en África Central.",
  left:  { label: "Cordón sanitario y climático", eco: 7, pop: 14, money: -14, result: "Envías vacunas experimentales al Congo y habilitas refugios climáticos." },
  right: { label: "Comprar crudo barato", eco: -14, pop: -7, money: 14, result: "Aprovechas la fractura de la OPEP para llenar tus reservas." }
},
{
  id: "h_2026_megamundial", char: "gobernador", date: [2026, 6],
  text: "México, EE. UU. y Canadá celebran el Mundial de 48 selecciones, donde España se corona ante Argentina, mientras se firma la reapertura del Estrecho de Ormuz.",
  left:  { label: "Subvencionar entradas", pop: 14, money: -7, remove: ["guerra"], result: "Regalas accesos populares y celebras la tregua energética." },
  right: { label: "Recaudación máxima", pop: -14, money: 14, result: "Mantienes boletos de hasta 10,000 dólares para maximizar la derrama." }
},
{
  id: "h_2026_roman", char: "investigacion", date: [2026, 8],
  text: "La NASA lanza el telescopio Nancy Grace Roman para estudiar la materia oscura mientras Brasil define su rumbo presidencial en segunda vuelta.",
  left:  { label: "Pacto Amazónico", eco: 14, pop: 7, money: -7, result: "Firmas acuerdos de preservación selvática con Brasilia." },
  right: { label: "Ciberespionaje orbital", eco: -7, def: 7, money: 7, result: "Usas la red aeroespacial para rastrear minerales del hemisferio sur." }
},
{
  id: "h_2026_noviembre", char: "embajador", date: [2026, 11],
  text: "Las elecciones intermedias en EE. UU. cambian el control de ambas cámaras mientras crecen las alertas de seguridad para delegaciones en Catar.",
  left:  { label: "Retirar delegaciones", pop: 7, def: -7, result: "Evacúas a tus representantes del Golfo Pérsico por precaución." },
  right: { label: "Renegociar tratados", def: 7, money: 14, pop: -7, result: "Aprovechas el nuevo Congreso para destrabar acuerdos comerciales." }
},

/* ---------------- CARTAS GENÉRICAS DE LA ÉPOCA (2020–2026) ---------------- */
{
  id: "h_gen_teletrabajo", char: "gobernador", window: [2020, 2023], weight: 1, once: true,
  text: "Las oficinas están vacías. Las empresas preguntan si el teletrabajo debe ser ley permanente.",
  left:  { label: "Ley de teletrabajo", pop: 7, eco: 7, money: -7, result: "Menos tráfico y contaminación, pero los centros urbanos se vacían." },
  right: { label: "Regreso obligatorio", pop: -7, money: 7, eco: -7, result: "Los comercios del centro reviven; los trabajadores protestan." }
},
{
  id: "h_gen_cripto", char: "investigacion", window: [2020, 2026], weight: 1, once: true,
  text: "Un país vecino declaró una criptomoneda como moneda de curso legal. Los jóvenes inversores exigen que hagamos lo mismo.",
  left:  { label: "Adoptar cripto", money: 14, pop: 7, def: -14, result: "Los mercados se entusiasman; el sistema financiero queda expuesto." },
  right: { label: "Prohibir cripto", money: -7, def: 7, pop: -7, result: "Proteges la moneda nacional; los entusiastas se mudan al extranjero." }
},
{
  id: "h_gen_inflacion", char: "gobernador", window: [2021, 2024], weight: 1.2, once: true,
  text: "La inflación supera el 8%. El banco central propone subir las tasas de interés de golpe.",
  left:  { label: "Subir tasas", money: 7, pop: -14, result: "Los precios se estabilizan, pero los créditos se vuelven impagables." },
  right: { label: "Controlar precios", pop: 7, money: -14, result: "La canasta básica baja por decreto; aparece el desabasto." }
},
{
  id: "h_gen_nearshoring", char: "embajador", window: [2022, 2026], weight: 1, once: true,
  text: "Las fábricas abandonan Asia y buscan relocalizarse cerca de los grandes mercados. Tres gigantes quieren instalarse aquí.",
  left:  { label: "Exenciones fiscales", money: 14, eco: -14, result: "Llegan las plantas y el empleo; también el consumo masivo de agua." },
  right: { label: "Condiciones verdes", money: -7, eco: 7, pop: 7, result: "Solo aceptas plantas con energía limpia; dos de tres se van." }
},
{
  id: "h_gen_apagones", char: "agricola", window: [2020, 2026], weight: 1, once: true,
  text: "La ola de calor dispara el consumo y la red eléctrica está al límite. Hay que decidir quién se queda sin luz.",
  left:  { label: "Cortar a la industria", pop: 7, money: -14, result: "Los hogares conservan el aire acondicionado; las fábricas paran." },
  right: { label: "Cortes por colonias", pop: -14, money: 7, result: "La producción sigue; los barrios populares sufren noches de 40 °C." }
},
{
  id: "h_gen_influencer", char: "ciudadana", window: [2020, 2026], weight: 1, once: true,
  text: "Un influencer con 30 millones de seguidores ofrece promocionar tu gobierno… a cambio de un cargo en el gabinete.",
  left:  { label: "Darle el cargo", pop: 14, money: -7, def: -7, result: "Tu popularidad sube entre los jóvenes; el gabinete pierde seriedad." },
  right: { label: "Rechazarlo", pop: -7, def: 7, result: "Te dedica tres videos virales burlándose de ti." }
},
{
  id: "h_gen_agua", char: "agricola", window: [2020, 2026], weight: 1, once: true,
  text: "La sequía vació las presas del norte. Las embotelladoras siguen extrayendo millones de litros mientras la gente hace filas por pipas.",
  left:  { label: "Expropiar pozos", pop: 14, eco: 7, money: -14, result: "El agua vuelve a las casas; los inversionistas huyen." },
  right: { label: "Tandeo de agua", pop: -7, money: 7, eco: -7, result: "Racionas por horarios; las empresas siguen operando." }
},
{
  id: "h_gen_medicinas", char: "salud", window: [2020, 2025], weight: 1, once: true,
  text: "Faltan medicamentos oncológicos en los hospitales públicos. Las madres de niños con cáncer protestan frente al palacio.",
  left:  { label: "Compra de urgencia", pop: 14, money: -14, result: "Importas lotes al precio que sea; los fármacos llegan en semanas." },
  right: { label: "Culpar a farmacéuticas", pop: -7, money: 7, def: -7, result: "Acusas a un cártel de laboratorios; las protestas siguen." }
},
{
  id: "h_gen_tiktok", char: "inteligencia", window: [2020, 2026], weight: 1, once: true,
  text: "Una red social de videos cortos podría estar enviando datos de nuestros ciudadanos a un gobierno extranjero.",
  left:  { label: "Prohibir la app", def: 14, pop: -14, result: "La seguridad nacional gana; millones de jóvenes se indignan." },
  right: { label: "Auditoría de datos", def: -7, pop: 7, money: -7, result: "Exiges servidores locales y auditorías; la app sigue viva." }
},
{
  id: "h_gen_migracion", char: "embajador", window: [2020, 2026], weight: 1, once: true,
  text: "Una caravana de miles de migrantes llega a nuestra frontera huyendo de la violencia y el clima extremo.",
  left:  { label: "Visas humanitarias", pop: 7, money: -7, def: -7, result: "Abres albergues y permisos de trabajo temporales." },
  right: { label: "Contención militar", pop: -7, def: 7, money: 7, result: "La potencia vecina te recompensa con acuerdos comerciales." }
},
{
  id: "h_gen_escuelas", char: "salud", window: [2020, 2022], weight: 1, once: true, req: { status: ["cuarentena"] },
  text: "Los niños llevan un año sin pisar un aula. Los maestros temen contagios; los padres temen una generación perdida.",
  left:  { label: "Reabrir escuelas", pop: 7, money: 7, add: ["epidemia"], result: "Las aulas vuelven a llenarse y el virus también circula." },
  right: { label: "Clases por TV", pop: -7, money: -7, result: "Transmites clases por televisión; el rezago educativo crece." }
}

);
