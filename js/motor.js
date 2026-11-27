/* =====================================================================
   MANDATO 2075 — Motor del juego
   ===================================================================== */
(function () {
  "use strict";

  const P = window.PERSONAJES, E = window.ESTADOS, M = window.MEDIDORES,
        D = window.MUERTES, MESES = window.MESES, F = window.FINALES;
  const CARTAS = window.CARTAS || [];
  const POR_ID = {};
  CARTAS.forEach(c => { POR_ID[c.id] = c; });

  const SAVE_KEY = "mandato2075_partida_v1";
  const META_KEY = "mandato2075_meta_v1";
  const STATS = ["eco", "pop", "def", "money"];
  const FIN_T = (2150 - 2020) * 12;

  /* ---------- utilidades de tiempo ---------- */
  const aT = (d) => (d[0] - 2020) * 12 + ((d[1] || 1) - 1);
  const anio = (t) => 2020 + Math.floor(t / 12);
  const mes = (t) => MESES[((t % 12) + 12) % 12];
  const fechaTxt = (t) => `${mes(t)} ${anio(t)}`;
  function paso(t) {
    const y = anio(t);
    if (y < 2027) return 2;
    if (y < 2061) return 4;
    if (y < 2076) return 6;
    return 12;
  }
  function era(t) {
    const y = anio(t);
    if (y < 2027) return { key: "historia", nombre: "Crónica real" };
    if (y < 2061) return { key: "futuro", nombre: "Proyecciones" };
    if (y < 2076) return { key: "colapso", nombre: "El Colapso" };
    return { key: "mandato", nombre: "Mandato 2075" };
  }

  /* ---------- clasificación de cartas ---------- */
  const PROGRAMADAS = CARTAS.filter(c => c.date).sort((a, b) => aT(a.date) - aT(b.date));
  const TRAMA = CARTAS.filter(c => !c.date && c.story);
  const GENERICAS = CARTAS.filter(c => !c.date && !c.story && !esSoloEncadenada(c));
  // Cartas que solo existen como destino de "next" (sin window ni story) no entran al sorteo
  function esSoloEncadenada(c) {
    if (c.window || c.weight || c.once === true && c.req) return false;
    return CARTAS.some(o => [o.left, o.right].some(op => op && op.next && (op.next === c.id || op.next.id === c.id))) && !c.window;
  }

  /* ---------- estado ---------- */
  let S = null;
  let META = cargar(META_KEY) || { finales: {}, mejorAnio: 2020, mandatosTotales: 0 };

  function nuevoEstado() {
    return {
      v: 1, t: 0, reign: 1, reignStartT: 0, cards: 0,
      stats: { eco: 50, pop: 50, def: 50, money: 50 },
      status: {}, flags: {}, played: {}, reignOnce: {},
      recent: [], queue: [], current: null, cooldown: 2,
      chronicle: [], dead: null, ended: null, pendingResult: null
    };
  }
  function cargar(k) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function guardar() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); localStorage.setItem(META_KEY, JSON.stringify(META)); } catch (e) { /* sin almacenamiento */ }
  }

  /* ---------- condiciones ---------- */
  function reqOk(c) {
    const r = c.req;
    if (r) {
      if (r.flags && !r.flags.every(f => S.flags[f])) return false;
      if (r.noFlags && r.noFlags.some(f => S.flags[f])) return false;
      if (r.status && !r.status.every(s => S.status[s])) return false;
      if (r.noStatus && r.noStatus.some(s => S.status[s])) return false;
      if (r.minReign && S.reign < r.minReign) return false;
    }
    if (c.onceEver && S.played[c.id]) return false;
    return true;
  }
  function ventanaOk(c) {
    if (!c.window) return true;
    const y = anio(S.t);
    return y >= c.window[0] && y <= c.window[1];
  }
  const untilT = (c) => c.until ? aT(c.until) : aT(c.date) + 36;

  function pendientes() {
    return PROGRAMADAS.filter(c => !S.played[c.id] && aT(c.date) <= S.t && S.t <= untilT(c) && reqOk(c));
  }
  function proximaProgramadaT() {
    for (const c of PROGRAMADAS) {
      if (!S.played[c.id] && aT(c.date) > S.t) return aT(c.date);
    }
    return null;
  }
  function sorteo(lista) {
    const tot = lista.reduce((a, c) => a + (c.weight || 1), 0);
    let r = Math.random() * tot;
    for (const c of lista) { r -= (c.weight || 1); if (r <= 0) return c; }
    return lista[lista.length - 1];
  }

  /* ---------- elegir la siguiente carta ---------- */
  function siguienteCarta() {
    // 1. cadena encolada
    const qi = S.queue.findIndex(q => q.delay <= 0);
    if (qi >= 0) {
      const q = S.queue.splice(qi, 1)[0];
      if (POR_ID[q.id]) return POR_ID[q.id];
    }
    // 2. trama prioritaria
    const tramaOk = TRAMA.filter(c => ventanaOk(c) && reqOk(c));
    const prio = tramaOk.filter(c => c.priority);
    if (prio.length) return prio[0];
    // 3. evento programado vencido
    const due = pendientes();
    const priosDue = due.filter(c => c.char === "entidad");
    if (priosDue.length) return priosDue[0];
    if (due.length && (Math.random() < 0.72 || S.t - aT(due[0].date) >= 6)) return due[0];
    // 4. trama normal
    if (S.cooldown <= 0 && tramaOk.length && Math.random() < 0.45) return sorteo(tramaOk);
    // 5. genérica
    const recientes = new Set(S.recent);
    let gen = GENERICAS.filter(c => ventanaOk(c) && reqOk(c) && !(c.once && S.reignOnce[c.id]) && !recientes.has(c.id));
    if (!gen.length) gen = GENERICAS.filter(c => ventanaOk(c) && reqOk(c) && !(c.once && S.reignOnce[c.id]) && c.id !== S.recent[S.recent.length - 1]);
    if (gen.length) return sorteo(gen);
    if (due.length) return due[0];
    if (tramaOk.length) return sorteo(tramaOk);
    return RELLENO;
  }
  const RELLENO = {
    id: "z_relleno", char: "sistema",
    text: "Un día tranquilo en el palacio. Nadie pide nada. Es sospechoso.",
    left: { label: "Descansar", pop: 4, money: -4 },
    right: { label: "Revisar informes", money: 4, pop: -4 }
  };

  /* ---------- texto con plantillas ---------- */
  const tpl = (s) => (s || "").replace(/\{anio\}/g, anio(S.t)).replace(/\{mes\}/g, mes(S.t).toLowerCase()).replace(/\{mandato\}/g, S.reign);

  /* ---------- aplicar decisión ---------- */
  function decidir(lado) {
    const c = POR_ID[S.current] || RELLENO;
    const op = c[lado];
    if (!op) return;
    const antes = Object.assign({}, S.stats);
    let ef = op, resultado = op.result || "";
    if (op.gamble) {
      const p = op.gamble.p + (S.status.amuleto ? 0.2 : 0);
      const gana = Math.random() < p;
      ef = gana ? op.gamble.win : op.gamble.lose;
      resultado = ef.result || "";
    }
    // medidores
    STATS.forEach(k => { if (ef[k]) S.stats[k] += ef[k]; });
    // estados
    const avisos = [];
    [op, ef].forEach(o => {
      if (o === ef && o === op) { /* evitar duplicar */ }
    });
    const add = [].concat(op.add || [], ef !== op ? (ef.add || []) : []);
    const rem = [].concat(op.remove || [], ef !== op ? (ef.remove || []) : []);
    const flg = [].concat(op.setFlags || [], ef !== op ? (ef.setFlags || []) : []);
    rem.forEach(s => { if (S.status[s]) { delete S.status[s]; if (E[s]) avisos.push(`${E[s].icono} ${E[s].nombre} terminó`); } });
    add.forEach(s => {
      if (!E[s]) return;
      S.status[s] = { turnos: E[s].turnos || null };
      avisos.push(`${E[s].icono} ${E[s].nombre}`);
    });
    flg.forEach(f => { S.flags[f] = true; });
    if (c.char === "entidad") S.status.marca_temporal = { turnos: null };
    // registro
    if (c.date || c.story || c.onceEver) {
      if (c.date || c.onceEver) S.played[c.id] = true;
      if (c.date || c.story) S.chronicle.push({ t: S.t, id: c.id, char: c.char, txt: titular(c), op: op.label, real: c.id.startsWith("h_") });
      if (S.chronicle.length > 400) S.chronicle.shift();
    }
    if (c.once) S.reignOnce[c.id] = true;
    S.recent.push(c.id); if (S.recent.length > 12) S.recent.shift();
    S.cooldown = c.story ? 4 : S.cooldown - 1;
    S.queue.forEach(q => q.delay--);
    if (op.next) {
      const n = typeof op.next === "string" ? { id: op.next, delay: 0 } : { id: op.next.id, delay: op.next.delay || 0 };
      S.queue.push(n);
    }
    S.cards++;

    // final
    if (op.ending) { return terminar(op.ending); }
    // muerte instantánea
    if (op.death) { return morir({ titulo: "Muerte súbita", texto: op.death }); }

    // drenaje de crisis y caducidad de buffs
    Object.keys(S.status).forEach(s => {
      const def = E[s]; if (!def) return;
      if (def.drena) STATS.forEach(k => { if (def.drena[k]) S.stats[k] += def.drena[k]; });
      if (S.status[s] && S.status[s].turnos) {
        S.status[s].turnos--;
        if (S.status[s].turnos <= 0) { delete S.status[s]; avisos.push(`${def.icono} ${def.nombre} se agotó`); }
      }
    });

    // comprobar muerte por medidores
    for (const k of STATS) {
      if (S.stats[k] <= 0) {
        const salv = Object.keys(S.status).find(s => E[s] && E[s].tipo === "salvavidas" && E[s].protege === k);
        if (salv) {
          delete S.status[salv];
          S.stats[k] = 25;
          avisos.push(`${E[salv].icono} ${E[salv].nombre} consumido: te salvó`);
          continue;
        }
        if (S.status.nucleo) { delete S.status.nucleo; S.stats[k] = 20; avisos.push("💠 Núcleo de Resurrección: sigues en pie"); continue; }
        S.stats[k] = 0;
        return morir(D[k + "_0"], k + "_0");
      }
      if (S.stats[k] >= 100) {
        if (S.status.nucleo) { delete S.status.nucleo; S.stats[k] = 80; avisos.push("💠 Núcleo de Resurrección: sigues en pie"); continue; }
        S.stats[k] = 100;
        return morir(D[k + "_100"], k + "_100");
      }
    }

    // avanzar el tiempo
    let st = paso(S.t);
    if (pendientes().filter(x => x.id !== c.id).length) st = 1;
    else {
      const n = proximaProgramadaT();
      if (n !== null) st = Math.max(1, Math.min(st, n - S.t));
    }
    S.t += st;
    if (anio(S.t) > META.mejorAnio) META.mejorAnio = anio(S.t);

    const cambios = {};
    STATS.forEach(k => { const d = Math.round(S.stats[k] - antes[k]); if (d) cambios[k] = d; });
    S.resultado = (resultado || avisos.length)
      ? { decision: op.label, texto: resultado, azar: !!op.gamble, avisos, cambios, char: c.char }
      : null;
    if (S.t >= FIN_T) { S.resultado = null; return terminar("neutral"); }
    S.current = siguienteCarta().id;
    guardar();
    UI.render(true);
  }

  function titular(c) {
    const t = tpl(c.text);
    const corte = t.split(/(?<=[.!?…])\s/)[0];
    return corte.length > 120 ? corte.slice(0, 117) + "…" : corte;
  }

  function morir(m, key) {
    S.dead = { titulo: m.titulo, texto: m.texto, key: key || "subita", t: S.t, reign: S.reign, anios: Math.floor((S.t - S.reignStartT) / 12), cards: S.cards };
    S.chronicle.push({ t: S.t, id: "muerte", char: "sistema", txt: `Fin del mandato #${S.reign}: ${m.titulo}`, op: "", muerte: true });
    META.mandatosTotales++;
    guardar();
    UI.render(false);
  }

  function reencarnar() {
    S.reign++;
    S.reignStartT = S.t;
    S.cards = 0;
    S.stats = { eco: 50, pop: 50, def: 50, money: 50 };
    const marca = S.status.marca_temporal;
    S.status = {};
    if (marca) S.status.marca_temporal = marca;
    S.reignOnce = {};
    S.queue = [];
    S.dead = null;
    S.cooldown = 1;
    S.resultado = { titulo: `Mandato #${S.reign}`, texto: `Despiertas en ${fechaTxt(S.t)}, en otro cuerpo y con otro cargo, pero recuerdas todo. El país te espera.`, avisos: [], cambios: {}, char: "sistema" };
    S.current = siguienteCarta().id;
    guardar();
    UI.render(true);
  }

  function continuar() {
    S.resultado = null;
    guardar();
    UI.render(true);
  }

  function terminar(tipo) {
    S.ended = tipo;
    META.finales[tipo] = true;
    S.chronicle.push({ t: S.t, id: "final", char: "entidad", txt: `${F[tipo].tipo}: ${F[tipo].nombre}`, op: "" });
    guardar();
    UI.render(false);
  }

  function nuevaPartida() {
    S = nuevoEstado();
    S.current = siguienteCarta().id;
    S.resultado = { titulo: "Mandato #1", texto: "Enero de 2020. Juras el cargo ante un Congreso que no sabe lo que viene. Tú tampoco. Todavía.", avisos: [], cambios: {}, char: "sistema" };
    guardar();
  }

  /* ======================================================================
     INTERFAZ
     ====================================================================== */
  const $ = (s) => document.querySelector(s);
  const UI = {};
  let inclinado = null; // "left" | "right" | null
  let animando = false;

  UI.init = function () {
    // medidores
    const cont = $("#medidores");
    cont.innerHTML = M.map(m => `
      <div class="medidor" id="m-${m.key}" title="${m.nombre}">
        <span class="punto" id="p-${m.key}"></span>
        <div class="tubo"><div class="relleno" id="r-${m.key}"></div><span class="ico" aria-hidden="true">${m.icono}</span></div>
        <span class="mnombre">${m.nombre}</span>
      </div>`).join("");

    const carta = $("#carta");
    let x0 = 0, y0 = 0, dx = 0, arrastrando = false, pid = null;
    carta.addEventListener("pointerdown", e => {
      if (animando || S.dead || S.ended) return;
      arrastrando = true; pid = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = 0;
      carta.setPointerCapture(pid); carta.classList.add("arrastrando");
      Audio.iniciar();
    });
    carta.addEventListener("pointermove", e => {
      if (!arrastrando || e.pointerId !== pid) return;
      dx = e.clientX - x0;
      const dy = (e.clientY - y0) * 0.15;
      UI.mover(dx, dy);
    });
    const soltar = e => {
      if (!arrastrando || e.pointerId !== pid) return;
      arrastrando = false; carta.classList.remove("arrastrando");
      const umbral = Math.min(110, window.innerWidth * 0.22);
      if (Math.abs(dx) > umbral) UI.lanzar(dx < 0 ? "left" : "right");
      else if (S.resultado && Math.abs(dx) < 10) UI.lanzar("right"); // un toque basta en la carta de resultado
      else UI.mover(0, 0);
    };
    carta.addEventListener("pointerup", soltar);
    carta.addEventListener("pointercancel", soltar);

    $("#btn-izq").addEventListener("click", () => UI.tecla("left"));
    $("#btn-der").addEventListener("click", () => UI.tecla("right"));
    document.addEventListener("keydown", e => {
      if (!$("#juego").hidden && !S.dead && !S.ended) {
        if (e.key === "ArrowLeft") { e.preventDefault(); UI.tecla("left"); }
        if (e.key === "ArrowRight") { e.preventDefault(); UI.tecla("right"); }
        if (e.key === "Escape") { inclinado = null; UI.mover(0, 0); }
        if ((e.key === "Enter" || e.key === " ") && S.resultado && document.activeElement && document.activeElement.tagName !== "BUTTON") { e.preventDefault(); UI.lanzar("right"); }
      }
    });

    $("#btn-jugar").addEventListener("click", () => { Audio.iniciar(); if (!S) nuevaPartida(); UI.mostrar("juego"); UI.render(true); });
    $("#btn-nueva").addEventListener("click", () => { $("#confirmar").hidden = false; });
    $("#btn-confirmar-si").addEventListener("click", () => { $("#confirmar").hidden = true; Audio.iniciar(); nuevaPartida(); UI.mostrar("juego"); UI.render(true); });
    $("#btn-confirmar-no").addEventListener("click", () => { $("#confirmar").hidden = true; });
    $("#btn-reencarnar").addEventListener("click", () => { reencarnar(); });
    $("#btn-final-titulo").addEventListener("click", () => { S = null; try { localStorage.removeItem(SAVE_KEY); } catch (e) {} UI.mostrar("titulo"); UI.titulo(); });
    $("#btn-menu").addEventListener("click", () => { UI.mostrar("titulo"); UI.titulo(); });
    $("#btn-cronica").addEventListener("click", () => UI.cronica(true));
    $("#btn-cerrar-cronica").addEventListener("click", () => UI.cronica(false));
    $("#btn-sonido").addEventListener("click", () => { Audio.alternar(); $("#btn-sonido").textContent = Audio.mudo ? "🔇" : "🔊"; });
    $("#estados").addEventListener("click", e => {
      const b = e.target.closest("[data-estado]"); if (!b) return;
      const d = E[b.dataset.estado]; const st = S.status[b.dataset.estado];
      UI.aviso(`${d.icono} ${d.nombre}: ${d.desc}${st && st.turnos ? ` (${st.turnos} turnos)` : ""}`);
    });

    const guardado = cargar(SAVE_KEY);
    if (guardado && guardado.v === 1 && !guardado.ended) { S = guardado; if (!POR_ID[S.current]) S.current = siguienteCarta().id; }
    UI.titulo();
    UI.mostrar("titulo");
  };

  UI.mostrar = function (id) {
    ["titulo", "juego"].forEach(s => { $("#" + s).hidden = s !== id; });
  };

  UI.titulo = function () {
    const hay = !!S && !S.ended;
    $("#btn-jugar").textContent = hay ? `Continuar · ${fechaTxt(S.t)}` : "Asumir el mando";
    $("#btn-nueva").hidden = !hay;
    const tipos = ["malo", "neutral", "verdadero"];
    $("#finales").innerHTML = tipos.map(k => {
      const ok = META.finales[k];
      return `<li class="${ok ? "ok" : ""}"><span>${F[k].tipo}</span><b>${ok ? F[k].nombre : "Sin descubrir"}</b></li>`;
    }).join("");
    $("#record").textContent = META.mandatosTotales ? `Año más lejano alcanzado: ${META.mejorAnio} · Mandatos caídos: ${META.mandatosTotales}` : "";
  };

  UI.tecla = function (lado) {
    if (animando || S.dead || S.ended) return;
    Audio.iniciar();
    if (S.resultado || inclinado === lado) { UI.lanzar(lado); return; }
    inclinado = lado;
    UI.mover(lado === "left" ? -70 : 70, 0);
  };

  UI.mover = function (dx, dy) {
    const carta = $("#carta");
    const rot = dx / 14;
    carta.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
    if (S.resultado) { $("#sello").style.opacity = 0; UI.puntos(null); return; }
    const lado = dx < -25 ? "left" : dx > 25 ? "right" : null;
    if (!lado) inclinado = null;
    const c = POR_ID[S.current] || RELLENO;
    const sello = $("#sello");
    if (lado) {
      sello.textContent = c[lado].label;
      sello.className = "sello " + lado;
      sello.style.opacity = Math.min(1, (Math.abs(dx) - 25) / 50);
    } else sello.style.opacity = 0;
    UI.puntos(lado ? c[lado] : null);
  };

  UI.puntos = function (op) {
    const verOraculo = !!S.status.oraculo;
    STATS.forEach(k => {
      const p = $("#p-" + k);
      let v = 0, azar = false;
      if (op) {
        if (op.gamble) { v = (op.gamble.win[k] || 0) || (op.gamble.lose[k] || 0); azar = !!v; }
        else v = op[k] || 0;
      }
      p.className = "punto" + (v ? (Math.abs(v) >= 10 ? " grande" : " chico") : "") +
        (v && verOraculo && !azar ? (v > 0 ? " sube" : " baja") : "") + (azar ? " azar" : "");
    });
  };

  UI.lanzar = function (lado) {
    if (animando) return;
    animando = true; inclinado = null;
    const carta = $("#carta");
    carta.classList.add("vuela");
    const dir = lado === "left" ? -1 : 1;
    carta.style.transform = `translate(${dir * window.innerWidth}px, 60px) rotate(${dir * 30}deg)`;
    Audio.swipe();
    UI.puntos(null);
    const eraResultado = !!S.resultado;
    setTimeout(() => {
      carta.classList.remove("vuela");
      animando = false;
      if (eraResultado) continuar(); else decidir(lado);
    }, 260);
  };

  UI.render = function (animar) {
    if (!S) return;
    const c = POR_ID[S.current] || RELLENO;
    const per = P[c.char] || P.sistema;
    const e = era(S.t);
    document.body.dataset.era = e.key;
    const res = (!S.dead && !S.ended) ? S.resultado : null;
    const charVisible = res ? res.char : c.char;
    document.body.classList.toggle("congelado", charVisible === "entidad" && !S.dead && !S.ended);
    Audio.congelar(charVisible === "entidad" && !S.dead && !S.ended);

    // medidores
    STATS.forEach(k => {
      const v = Math.max(0, Math.min(100, S.stats[k]));
      const r = $("#r-" + k);
      r.style.height = v + "%";
      $("#m-" + k).classList.toggle("peligro", v <= 15 || v >= 85);
    });

    // fecha y mandato
    $("#fecha").textContent = fechaTxt(S.t);
    $("#era").textContent = e.nombre;
    $("#mandato").textContent = `Mandato #${S.reign}`;
    const anios = Math.floor((S.t - S.reignStartT) / 12);
    $("#duracion").textContent = anios === 1 ? "1 año en el poder" : `${anios} años en el poder`;

    // carta
    const etiqueta = c.date ? (c.id.startsWith("h_") ? "Evento real" : c.id.startsWith("f_") ? "Proyección" : "Archivo") : (c.story ? "Anomalía" : "");
    $("#etiqueta").textContent = etiqueta ? `${etiqueta}${c.date ? " · " + fechaTxt(aT(c.date)) : ""}` : "";
    $("#etiqueta").hidden = !etiqueta;
    $("#texto").textContent = tpl(c.text);
    $("#retrato").textContent = per.icono;
    $("#retrato").style.setProperty("--tinte", per.color);
    $("#nombre").textContent = per.nombre;
    const carta = $("#carta");
    carta.classList.toggle("modo-resultado", !!res);
    $("#ayuda").textContent = res ? "Toca para seguir" : "Desliza";
    if (res) {
      const rp = P[res.char] || P.sistema;
      $("#etiqueta").hidden = false;
      $("#etiqueta").textContent = res.azar ? "Resultado · azar" : "Resultado";
      $("#texto").textContent = res.decision ? `Decidiste: «${res.decision}»` : (res.titulo || "");
      $("#res-marca").textContent = `${rp.icono}  ${res.decision ? "Informe" : (res.titulo || "Informe")}`;
      $("#res-texto").textContent = res.texto || "Sin novedades.";
      const nombresM = {}; M.forEach(m => { nombresM[m.key] = m; });
      const chips = Object.keys(res.cambios || {}).map(k => {
        const d = res.cambios[k];
        const flechas = (d > 0 ? "▲" : "▼").repeat(Math.abs(d) >= 10 ? 2 : 1);
        return `<span class="chip ${d > 0 ? "sube" : "baja"}" title="${nombresM[k].nombre} ${d > 0 ? "+" : ""}${d}">${nombresM[k].icono}<b>${flechas}</b></span>`;
      }).concat((res.avisos || []).map(a => `<span class="chip aviso-chip">${escapar(a)}</span>`));
      $("#res-cambios").innerHTML = chips.join("");
      $("#res-cambios").hidden = !chips.length;
      $("#nombre").textContent = rp.nombre;
    }
    carta.style.transform = "";
    $("#sello").style.opacity = 0;
    if (animar) { carta.classList.remove("entra"); void carta.offsetWidth; carta.classList.add("entra"); }

    // estados
    const ks = Object.keys(S.status).filter(k => E[k]);
    $("#estados").innerHTML = ks.length ? ks.map(k => {
      const d = E[k], st = S.status[k];
      return `<button class="estado ${d.tipo}" data-estado="${k}" title="${d.nombre}: ${d.desc}"><span>${d.icono}</span>${st.turnos ? `<i>${st.turnos}</i>` : ""}</button>`;
    }).join("") : `<span class="vacio">Sin efectos activos</span>`;


    // muerte / final
    const muerte = $("#muerte");
    if (S.dead) {
      muerte.hidden = false;
      $("#muerte-titulo").textContent = S.dead.titulo;
      $("#muerte-texto").textContent = S.dead.texto;
      $("#muerte-datos").textContent = `Mandato #${S.dead.reign} · cayó en ${fechaTxt(S.dead.t)} · ${S.dead.anios} años · ${S.dead.cards} decretos`;
      Audio.muerte();
    } else muerte.hidden = true;

    const fin = $("#final");
    if (S.ended) {
      const f = F[S.ended];
      fin.hidden = false;
      fin.dataset.tipo = S.ended;
      $("#final-tipo").textContent = f.tipo;
      $("#final-nombre").textContent = f.nombre;
      $("#final-texto").textContent = f.texto;
      $("#final-datos").textContent = `${fechaTxt(S.t)} · ${S.reign} mandatos · ${S.chronicle.filter(x => x.real).length} eventos reales vividos`;
      Audio.congelar(true);
    } else fin.hidden = true;
  };

  let avisoTimer = null;
  UI.aviso = function (txt) {
    const a = $("#aviso");
    a.textContent = txt;
    a.classList.add("visible");
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => a.classList.remove("visible"), Math.min(6000, 2200 + txt.length * 30));
  };

  UI.cronica = function (abrir) {
    const panel = $("#cronica");
    panel.hidden = !abrir;
    if (!abrir) return;
    const lista = S.chronicle.slice().reverse();
    $("#cronica-lista").innerHTML = lista.length ? lista.map(x => `
      <li class="${x.real ? "real" : ""} ${x.muerte ? "muerte" : ""}">
        <time>${fechaTxt(x.t)}</time>
        <p>${escapar(x.txt)}</p>
        ${x.op ? `<span class="decision">${escapar(x.op)}</span>` : ""}
      </li>`).join("") : `<li><p>Aún no hay eventos registrados.</p></li>`;
  };
  const escapar = (s) => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

  /* ======================================================================
     AUDIO procedural (WebAudio): dron ambiental + efectos
     ====================================================================== */
  const Audio = {
    ctx: null, master: null, dron: null, mudo: false, congelado: false,
    iniciar() {
      if (this.ctx) { if (this.ctx.state === "suspended") this.ctx.resume(); return; }
      try {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        this.ctx = new AC();
        this.master = this.ctx.createGain(); this.master.gain.value = this.mudo ? 0 : 0.5;
        this.master.connect(this.ctx.destination);
        this.dron = this.ctx.createGain(); this.dron.gain.value = 0.0;
        const filtro = this.ctx.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.value = 420; filtro.Q.value = 3;
        this.dron.connect(filtro); filtro.connect(this.master);
        [55, 55.4, 82.4, 110.3].forEach((f, i) => {
          const o = this.ctx.createOscillator(); o.type = i % 2 ? "sawtooth" : "triangle"; o.frequency.value = f;
          const g = this.ctx.createGain(); g.gain.value = i > 1 ? 0.05 : 0.12;
          o.connect(g); g.connect(this.dron); o.start();
        });
        const lfo = this.ctx.createOscillator(); lfo.frequency.value = 0.07;
        const lg = this.ctx.createGain(); lg.gain.value = 220; lfo.connect(lg); lg.connect(filtro.frequency); lfo.start();
        this.dron.gain.linearRampToValueAtTime(0.35, this.ctx.currentTime + 3);
      } catch (e) { this.ctx = null; }
    },
    alternar() {
      this.mudo = !this.mudo;
      if (this.master) this.master.gain.setTargetAtTime(this.mudo ? 0 : 0.5, this.ctx.currentTime, 0.1);
    },
    congelar(si) {
      if (!this.ctx || this.congelado === si) return;
      this.congelado = si;
      this.dron.gain.cancelScheduledValues(this.ctx.currentTime);
      if (si) { this.dron.gain.setValueAtTime(0, this.ctx.currentTime); this.tono(1760, 0.6, "sine", 0.05); }
      else this.dron.gain.setTargetAtTime(0.35, this.ctx.currentTime, 0.8);
    },
    tono(f, dur, tipo, vol) {
      if (!this.ctx) return;
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = tipo || "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(vol || 0.1, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + dur);
      o.connect(g); g.connect(this.master); o.start(); o.stop(this.ctx.currentTime + dur);
    },
    swipe() {
      if (!this.ctx) return;
      const n = this.ctx.sampleRate * 0.18, buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
      const s = this.ctx.createBufferSource(); s.buffer = buf;
      const f = this.ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1800;
      const g = this.ctx.createGain(); g.gain.value = 0.25;
      s.connect(f); f.connect(g); g.connect(this.master); s.start();
    },
    muerte() { this.tono(110, 1.6, "sawtooth", 0.12); this.tono(73.4, 2.2, "sine", 0.15); }
  };

  /* ---------- arranque ---------- */
  window.MANDATO = { estado: () => S, cartas: CARTAS, porId: POR_ID, decidir, nuevaPartida, reencarnar };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", UI.init);
  else UI.init();
})();
