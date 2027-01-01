const store = {
  get(k) { try { return localStorage.getItem(k) } catch { return null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch {} }
};
const L = [["1", "#d9261c", "San Pablo@200,500;Neptuno;Pajaritos;Las Rejas;Ecuador;San Alberto Hurtado;Universidad de Santiago;Estación Central;Unión Latinoamericana;República;Los Héroes@600,500;La Moneda;Universidad de Chile@700,500;Santa Lucía;Universidad Católica;Baquedano@850,500;Salvador;Manuel Montt;Pedro de Valdivia;Los Leones@1050,500;Tobalaba@1110,500;El Golf;Alcántara;Escuela Militar;Manquehue;Hernando de Magallanes;Los Dominicos@1450,500"], ["2", "#f5b800", "Vespucio Norte@600,80;Zapadores;Dorsal;Einstein;Cementerios;Cerro Blanco;Patronato;Puente Cal y Canto@600,350;Santa Ana@600,430;Los Héroes;Toesca;Parque O'Higgins;Rondizzoni;Franklin@600,660;El Llano;San Miguel;Lo Vial;Departamental;Ciudad del Niño;Lo Ovalle;El Parrón;La Cisterna@600,980;El Bosque;Observatorio;Copa Lo Martínez;Hospital El Pino@600,1140"], ["3", "#8a5a33", "Plaza Quilicura@360,80;Lo Cruzat;Ferrocarril;Los Libertadores@480,140;Cardenal Caro;Vivaceta;Conchalí;Plaza Chacabuco;Hospitales;Puente Cal y Canto;Plaza de Armas@700,430;Universidad de Chile;Parque Almagro@700,545;Matta@750,600;Irarrázaval@850,600;Monseñor Eyzaguirre;Ñuñoa@950,600;Chile España;Villa Frei;Plaza Egaña@1160,660;Fernando Castillo Velasco@1270,660"], ["4", "#23408e", "Tobalaba;Cristóbal Colón;Francisco Bilbao;Príncipe de Gales;Simón Bolívar;Plaza Egaña;Los Orientales;Grecia;Los Presidentes;Quilín;Las Torres;Macul;Vicuña Mackenna@1160,900;Vicente Valdés@1160,950;Rojas Magallanes;Trinidad;San José de la Estrella;Los Quillayes;Elisa Correa;Hospital Sótero del Río;Protectora de la Infancia;Las Mercedes;Plaza de Puente Alto@1160,1310"], ["5", "#078a45", "Plaza de Maipú@80,860;Santiago Bueras;Del Sol;Monte Tabor;Las Parcelas;Laguna Sur;Barrancas;Pudahuel@80,580;San Pablo;Lo Prado@260,430;Blanqueado;Gruta de Lourdes;Quinta Normal;Cumming;Santa Ana;Plaza de Armas;Bellas Artes@775,430;Baquedano;Parque Bustamante;Santa Isabel;Irarrázaval;Ñuble@850,660;Rodrigo de Araya;Carlos Valdovinos;Camino Agrícola;San Joaquín;Pedrero;Mirador;Bellavista de La Florida;Vicente Valdés"], ["6", "#7b3f98", "Cerrillos@300,780;Lo Valledor@360,720;Presidente Pedro Aguirre Cerda@450,660;Franklin;Bío Bío;Ñuble;Estadio Nacional;Ñuñoa;Inés de Suárez;Los Leones"], ["4A", "#38a9dc", "La Cisterna;San Ramón;Santa Rosa;La Granja;Santa Julia@1040,980;Vicuña Mackenna"]];
const I18N = {
  en: {
    theme: "Theme", title: "Santiago Metro", sub: "Get to know the subway stations!", settings: "Settings", studyBtn: "Study mode", exitStudy: "Exit study", close: "Close", lang: "Language", lines: "Lines", allLines: "All lines", linePrefix: "Line", mode: "Mode", pick: "Multiple choice", type: "Type the name", study: "Study mode", qtypes: "Question types", mix: "Mix (next, previous & in-between)", nextOnly: "Next station only", prevOnly: "Previous station only", betweenOnly: "In-between station only", hintstyle: "Hint style", adjHint: "Surrounding stations", nearHint: "Nearby stations on map", stretchHint: "Wider line stretch (3 stops out)", letterHint: "First letter clue (text only)", placeholder: "Type station name…", check: "Check", hint: "Hint", skip: "I don’t know", nextQ: "Next question →", newRound: "New round", restart: "Start new round", pillNext: "Next station", pillPrev: "Previous station", pillBetween: "In-between", pillStudy: "Study map", pillDone: "Round complete", qNext: q => `Next station after ${q.ref}?`, qPrev: q => `Previous station before ${q.ref}?`, qBetween: q => `Which station is between ${q.a} and ${q.b}?`, qDir: q => `Line ${q.line} · heading toward ${q.dir}`, qLine: q => `Line ${q.line}`, studyHint: "Drag to pan, scroll to zoom, or tap any station to inspect.", correct: "Correct", notQuite: "Not quite", lineFmt: arr => `${arr.length > 1 ? "Lines" : "Line"} ${new Intl.ListFormat("en", { type: "conjunction" }).format(arr)}`, cardStatus: (c, t) => `Card ${c} / ${t}`, scoreStatus: (o, tr, q, t) => `${q}/${t}`, studyDone: t => `Finished all ${t} study cards.`, quizDone: (o, t) => `Round complete — ${o} of ${t} correct.`, doneSub: "Start a new round or switch lines in Settings.", perf: "Perfect run!", good: "Solid knowledge of the network.", retry: "Try another round or switch hint styles in Settings.", letterClue: (ch, len, line) => `Starts with "${ch}" · ${len} characters · Line ${line}`, targetColor: "Target color", pulse: "Pulse effect", pulseEnabled: "Enabled", pulseDisabled: "Disabled", repeat: "Repetition", fixed: "Fixed questions", once: "Repeat missed once", learn: "Repeat until learnt", amount: "Number of questions", all: "All available", sp_title: "Welcome to the Santiago Metro quiz", sp_intro: "Learn the order of Santiago Metro stations.", sp_lang: "Language", sp_theme: "Theme", sp_keys: "Keyboard keys", sp_start: "Start", sp_help: ["Choose an answer", "Next question"]
  },
  es: {
    theme: "Tema", title: "Metro de Santiago", sub: "¡Aprende las estaciones del metro!", settings: "Ajustes", studyBtn: "Estudio", exitStudy: "Salir estudio", close: "Cerrar", lang: "Idioma", lines: "Líneas", allLines: "Todas las líneas", linePrefix: "Línea", mode: "Modo", pick: "Alternativas", type: "Escribir nombre", study: "Modo estudio", qtypes: "Tipos de pregunta", mix: "Mezcla (siguiente, anterior e intermedia)", nextOnly: "Solo estación siguiente", prevOnly: "Solo estación anterior", betweenOnly: "Solo estación intermedia", hintstyle: "Tipo de pista", adjHint: "Estaciones alrededor", nearHint: "Estaciones cercanas en el mapa", stretchHint: "Tramo más amplio (3 paradas)", letterHint: "Letra inicial (solo texto)", placeholder: "Escribe el nombre de la estación…", check: "Comprobar", hint: "Pista", skip: "No lo sé", nextQ: "Siguiente pregunta →", newRound: "Nueva ronda", restart: "Iniciar nueva ronda", pillNext: "Siguiente", pillPrev: "Anterior", pillBetween: "Intermedia", pillStudy: "Mapa estudio", pillDone: "Ronda completa", qNext: q => `¿Siguiente estación después de ${q.ref}?`, qPrev: q => `¿Estación anterior a ${q.ref}?`, qBetween: q => `¿Qué estación está entre ${q.a} y ${q.b}?`, qDir: q => `Línea ${q.line} · hacia ${q.dir}`, qLine: q => `Línea ${q.line}`, studyHint: "Arrastra para mover, usa la rueda para zoom o toca una estación.", correct: "Correcto", notQuite: "Casi", lineFmt: arr => `${arr.length > 1 ? "Líneas" : "Línea"} ${new Intl.ListFormat("es", { type: "conjunction" }).format(arr)}`, cardStatus: (c, t) => `Tarjeta ${c} / ${t}`, scoreStatus: (o, tr, q, t) => `${q}/${t}`, studyDone: t => `Completaste las ${t} tarjetas de estudio.`, quizDone: (o, t) => `Ronda completa — ${o} de ${t} correctas.`, doneSub: "Inicia una nueva ronda o cambia de línea en Ajustes.", perf: "¡Ronda perfecta!", good: "Muy buen dominio de la red.", retry: "Prueba otra ronda o cambia las pistas en Ajustes.", letterClue: (ch, len, line) => `Empieza con "${ch}" · ${len} caracteres · Línea ${line}`, targetColor: "Color del objetivo", pulse: "Efecto de pulso", pulseEnabled: "Activado", pulseDisabled: "Desactivado", repeat: "Repetición", fixed: "Preguntas fijas", once: "Repetir falladas una vez", learn: "Repetir hasta aprender", amount: "Número de preguntas", all: "Todas las disponibles", sp_title: "Bienvenido al quiz del Metro de Santiago", sp_intro: "Aprende el orden de las estaciones del Metro de Santiago.", sp_lang: "Idioma", sp_theme: "Tema", sp_keys: "Teclas", sp_start: "Comenzar", sp_help: ["Elegir respuesta", "Siguiente pregunta"]
  },
  de: {
    theme: "Thema", title: "Metro Santiago", sub: "Lerne die U-Bahn-Stationen kennen!", settings: "Einstellungen", studyBtn: "Lernmodus", exitStudy: "Beenden", close: "Schließen", lang: "Sprache", lines: "Linien", allLines: "Alle Linien", linePrefix: "Linie", mode: "Modus", pick: "Multiple Choice", type: "Name eintippen", study: "Lernmodus", qtypes: "Fragetypen", mix: "Mix (nächste, vorherige & dazwischen)", nextOnly: "Nur nächste Station", prevOnly: "Nur vorherige Station", betweenOnly: "Nur Zwischenstation", hintstyle: "Hinweisstil", adjHint: "Umliegende Stationen", nearHint: "Nahe Stationen auf der Karte", stretchHint: "Breiterer Abschnitt (3 Halte)", letterHint: "Anfangsbuchstabe (nur Text)", placeholder: "Stationsnamen eingeben…", check: "Prüfen", hint: "Hinweis", skip: "Weiß nicht", nextQ: "Nächste Frage →", newRound: "Neue Runde", restart: "Neue Runde starten", pillNext: "Nächste", pillPrev: "Vorherige", pillBetween: "Dazwischen", pillStudy: "Lernkarte", pillDone: "Runde beendet", qNext: q => `Nächste Station nach ${q.ref}?`, qPrev: q => `Vorherige Station vor ${q.ref}?`, qBetween: q => `Welche Station liegt zwischen ${q.a} und ${q.b}?`, qDir: q => `Linie ${q.line} · Richtung ${q.dir}`, qLine: q => `Linie ${q.line}`, studyHint: "Ziehen zum Verschieben, scrollen zum Zoomen oder Station antippen.", correct: "Richtig", notQuite: "Nicht ganz", lineFmt: arr => `${arr.length > 1 ? "Linien" : "Linie"} ${new Intl.ListFormat("de", { type: "conjunction" }).format(arr)}`, cardStatus: (c, t) => `Karte ${c} / ${t}`, scoreStatus: (o, tr, q, t) => `${q}/${t}`, studyDone: t => `Alle ${t} Lernkarten abgeschlossen.`, quizDone: (o, t) => `Runde beendet — ${o} von ${t} richtig.`, doneSub: "Starte eine neue Runde oder wähle in den Einstellungen andere Linien.", perf: "Perfekte Runde!", good: "Gute Netzkenntnis.", retry: "Starte eine neue Runde oder ändere den Hinweisstil.", letterClue: (ch, len, line) => `Beginnt mit „${ch}“ · ${len} Zeichen · Linie ${line}`, targetColor: "Zielfarbe", pulse: "Pulseffekt", pulseEnabled: "Aktiviert", pulseDisabled: "Deaktiviert", repeat: "Wiederholung", fixed: "Feste Fragenzahl", once: "Fehler einmal wiederholen", learn: "Wiederholen bis gelernt", amount: "Anzahl der Fragen", all: "Alle verfügbaren", sp_title: "Willkommen zum Metro-Quiz von Santiago", sp_intro: "Lerne die Reihenfolge der Stationen der Metro Santiago.", sp_lang: "Sprache", sp_theme: "Thema", sp_keys: "Tasten", sp_start: "Starten", sp_help: ["Antwort wählen", "Nächste Frage"]
  }
};
const A11Y = {
  en: { map: "Metro map. The highlighted dot is the target station.", zoomIn: "Zoom in", zoomOut: "Zoom out", zoomReset: "Reset map view", station: "Station name", controls: "Quiz controls", panel: "Quiz settings", colors: ["White", "Orange", "Red", "Green", "Blue", "Purple", "Black"], themes: ["Default", "Indigo", "Midnight", "Forest", "Sunset", "Ocean", "Mono"], modes: { auto: "Color mode: automatic", light: "Color mode: light", dark: "Color mode: dark" } },
  es: { map: "Mapa del metro. El punto destacado es la estación buscada.", zoomIn: "Acercar", zoomOut: "Alejar", zoomReset: "Restablecer mapa", station: "Nombre de la estación", controls: "Controles", panel: "Ajustes", colors: ["Blanco", "Naranja", "Rojo", "Verde", "Azul", "Morado", "Negro"], themes: ["Predeterminado", "Índigo", "Medianoche", "Bosque", "Atardecer", "Océano", "Mono"], modes: { auto: "Modo de color: automático", light: "Modo de color: claro", dark: "Modo de color: oscuro" } },
  de: { map: "Metroplan. Der markierte Punkt ist die gesuchte Station.", zoomIn: "Vergrößern", zoomOut: "Verkleinern", zoomReset: "Ansicht zurücksetzen", station: "Stationsname", controls: "Quizsteuerung", panel: "Einstellungen", colors: ["Weiß", "Orange", "Rot", "Grün", "Blau", "Violett", "Schwarz"], themes: ["Standard", "Indigo", "Mitternacht", "Wald", "Sonnenuntergang", "Ozean", "Mono"], modes: { auto: "Farbmodus: automatisch", light: "Farbmodus: hell", dark: "Farbmodus: dunkel" } }
};

function applySplash() {
  const t = T();
  ["title", "intro", "lang", "theme", "keys", "start"].forEach(k => $("sp-" + k).textContent = t["sp_" + k]);
  document.querySelectorAll("#splash dd").forEach((d, i) => d.textContent = t.sp_help[i]);
}
function applyA11y() {
  const a = A11Y[lang], label = (el, text) => el.setAttribute("aria-label", text);
  label(svg, a.map);
  ["zoomIn", "zoomOut", "zoomReset"].forEach(id => label($(id), a[id]));
  label($("in"), a.station);
  label(document.querySelector(".dock"), a.controls);
  label($("drawer"), a.panel);
  label(document.querySelector(".lang-group"), T().lang);
  document.querySelectorAll("#colorChips .chip").forEach((b, i) => label(b, a.colors[i]));
  document.querySelectorAll(".theme-swatch").forEach((b, i) => label(b, a.themes[i % a.themes.length]));
  document.querySelectorAll('#chips .chip:not([data-v="all"])').forEach(b => label(b, `${T().linePrefix} ${b.dataset.v}`));
  applyColorMode();
}

const ROUND_SIZE = 10, FULL_VIEW = [0, 0, 1540, 1360];
const $ = id => document.getElementById(id), P = {}, S = {}, G = {}, svg = $("map");
let paths = "", dots = "";
let currentTheme = store.get('theme') || 'indigo';
let colorMode = store.get('colorMode') || 'auto';
let targetColor = store.get('targetColor') || '#ff7a00';
let pulseEnabled = store.get('pulseEnabled') !== 'false';

for (const l of L) {
  const a = l[2] = l[2].split(";").map(t => { const [n, c] = t.split("@"); if (c) P[n] = c.split(",").map(Number); return n });
  let i = 0;
  a.forEach((n, j) => {
    if (!j || !P[n]) return;
    for (let k = i + 1; k < j; k++) P[a[k]] = P[a[i]].map((v, d) => v + (P[n][d] - v) * (k - i) / (j - i));
    i = j
  });
  paths += `<path data-l="${l[0]}" stroke="${l[1]}" d="M${a.map(n => P[n]).join("L")}"/>`;
}
for (const [id, , a] of L) a.forEach((n, j) => {
  if (S[n]) return S[n].push(id); S[n] = [id];
  const p = P[a[j - 1] || n], q = P[a[j + 1] || n], h = Math.abs(q[0] - p[0]) > Math.abs(q[1] - p[1]);
  const t = h ? 'x="10" y="-5" transform="rotate(-45)"' : id == "2" ? 'x="-13" y="4" text-anchor="end"' : 'x="13" y="4"';
  dots += `<g data-n="${n}" transform="translate(${P[n]})"><circle r="6"/><text ${t}>${n}</text></g>`;
});

svg.innerHTML = paths + dots;
svg.querySelectorAll("g").forEach(g => G[g.dataset.n] = g);
let lang = store.get('lang') || "en", activeLine = "all", lastQuizMode = "pick";
let view = FULL_VIEW.slice(), raf, timer, hintTimer, queue = [], cur = null, answered = false, ok = 0, tries = 0, qIndex = 0, roundLen = ROUND_SIZE, lastRight = false, introTimers = [];
const T = () => I18N[lang];
const updateQuizState = () => {
  const active = !isStudy() && !!cur;
  document.body.classList.toggle('quiz-active', active);
};

function applyTargetSettings() {
  document.documentElement.style.setProperty('--target-color', targetColor);
  svg.classList.toggle('pulse', pulseEnabled);
  document.querySelectorAll('#colorChips .chip').forEach(c => {
    c.setAttribute('aria-pressed', String(c.dataset.v === targetColor));
  });
  $('pulseToggle').setAttribute('aria-pressed', String(pulseEnabled));
  $('pulseToggle').textContent = pulseEnabled ? T().pulseEnabled : T().pulseDisabled;
}
function applyTheme() {
  if (currentTheme === 'default') {
    document.documentElement.removeAttribute('data-theme-name');
  } else {
    document.documentElement.setAttribute('data-theme-name', currentTheme);
  }
  document.querySelectorAll('.theme-swatch').forEach(c => {
    c.setAttribute('aria-pressed', String(c.dataset.v === currentTheme));
  });
}
function applyColorMode() {
  if (colorMode === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else if (colorMode === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  $('iconAuto').classList.toggle('active', colorMode === 'auto');
  $('iconLight').classList.toggle('active', colorMode === 'light');
  $('iconDark').classList.toggle('active', colorMode === 'dark');
  $('themeMode').setAttribute('aria-label', A11Y[lang].modes[colorMode]);
  $("splashThemes").innerHTML = $("themeChips").innerHTML;
  $("splashThemes").querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
  $("splashThemes").onclick = $("themeChips").onclick;
  $("sp-start").onclick = () => $("splash").close();
  $("splash").onclose = () => start();
}

const isStudy = () => $("md").value === "study";
function setView(v) { view = v.slice(); svg.setAttribute("viewBox", view.join(" ")); }
function fly(n, instant) {
  if (!n) return; cancelAnimationFrame(raf);
  const r = svg.getBoundingClientRect(); if (!r.width || !r.height) return;
  const k = r.height / r.width, w = Math.max(360, r.width * .55), [x, y] = P[n];
  const from = view.slice(), to = [x - w / 2, y - w * k / 2, w, w * k], far = instant ? 0 : Math.min(600, Math.hypot(from[0] + from[2] / 2 - x, from[1] + from[3] / 2 - y));
  const dur = instant || matchMedia("(prefers-reduced-motion:reduce)").matches ? 1 : 950, t0 = performance.now();
  (function step(now) {
    const t = Math.min(1, Math.max(0, (now - t0) / dur)), e = t * t * (3 - 2 * t), b = Math.sin(Math.PI * e) * far;
    view = from.map((v, i) => v + (to[i] - v) * e);
    svg.setAttribute("viewBox", [view[0] - b / 2, view[1] - b * k / 2, view[2] + b, view[3] + b * k].join(" "));
    if (t < 1) raf = requestAnimationFrame(step);
  })(t0);
}
function resetStudyView() { cancelAnimationFrame(raf); setView(FULL_VIEW); }

let drag = null;
const toMap = (x, y, m) => new DOMPoint(x, y).matrixTransform(m);
svg.addEventListener("pointerdown", e => {
  if (!isStudy() || e.button !== 0) return;
  cancelAnimationFrame(raf);
  const m = svg.getScreenCTM().inverse();
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, m, from: toMap(e.clientX, e.clientY, m), vx: view[0], vy: view[1], moved: false, station: e.target.closest("g[data-n]") };
  svg.setPointerCapture(e.pointerId);
  svg.classList.add("dragging");
});
svg.addEventListener("pointermove", e => {
  if (!drag || drag.id !== e.pointerId) return;
  if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 4) drag.moved = true;
  const p = toMap(e.clientX, e.clientY, drag.m);
  setView([drag.vx - (p.x - drag.from.x), drag.vy - (p.y - drag.from.y), view[2], view[3]]);
});
function endDrag(e) {
  if (!drag || drag.id !== e.pointerId) return;
  const { moved, station } = drag;
  drag = null;
  svg.classList.remove("dragging");
  if (e.type !== "pointerup" || moved || !isStudy() || !station || station.classList.contains("dim")) return;
  const name = station.dataset.n;
  paintLine(S[name].includes(activeLine) ? activeLine : S[name][0]);
  clearMapClasses();
  station.classList.add("target");
  $("msg").innerHTML = `${name}<span class="detail">${T().lineFmt(S[name])}</span>`;
}
svg.addEventListener("pointerup", endDrag);
svg.addEventListener("pointercancel", endDrag);

function zoomAt(factor, clientX, clientY) {
  cancelAnimationFrame(raf);
  const r = svg.getBoundingClientRect();
  const p = toMap(clientX ?? r.left + r.width / 2, clientY ?? r.top + r.height / 2, svg.getScreenCTM().inverse());
  const w = Math.min(2600, Math.max(220, view[2] * factor)), k = w / view[2];
  setView([p.x - (p.x - view[0]) * k, p.y - (p.y - view[1]) * k, w, view[3] * k]);
}
svg.addEventListener("wheel", e => { if (!isStudy()) return; e.preventDefault(); zoomAt(e.deltaY > 0 ? 1.15 : 0.87, e.clientX, e.clientY); }, { passive: false });
$("zoomIn").onclick = () => zoomAt(0.75);
$("zoomOut").onclick = () => zoomAt(1.33);
$("zoomReset").onclick = resetStudyView;
window.addEventListener("resize", () => !isStudy() && cur && fly(cur.target, true));

const stops = id => L.find(l => l[0] === id)[2];
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const norm = t => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/universidad/g, "u").replace(/presidente |puente /g, "").replace(/[^a-z0-9]/g, "");

function applyLang() {
  const t = T(); document.documentElement.lang = lang;
  $("t-title").textContent = t.title; $("t-sub").textContent = t.sub; $("t-settings").textContent = t.settings;
  $("t-study-btn").textContent = isStudy() ? t.exitStudy : t.studyBtn; $("t-drawer-title").textContent = t.settings;
  $("closeSettings").textContent = t.close; $("closeSettings").setAttribute("aria-label", t.close);
  $("t-lang").textContent = t.lang; $("t-lines").textContent = t.lines;
  $("chips").querySelector('[data-v="all"]').textContent = t.allLines;
  $("t-mode").textContent = t.mode; $("md").options[0].textContent = t.pick; $("md").options[1].textContent = t.type; $("md").options[2].textContent = t.study;
  $("t-qtypes").textContent = t.qtypes; $("qt").options[0].textContent = t.mix; $("qt").options[1].textContent = t.nextOnly; $("qt").options[2].textContent = t.prevOnly; $("qt").options[3].textContent = t.betweenOnly;
  $("t-hintstyle").textContent = t.hintstyle; $("hs").options[0].textContent = t.adjHint; $("hs").options[1].textContent = t.nearHint; $("hs").options[2].textContent = t.stretchHint; $("hs").options[3].textContent = t.letterHint;
  $("t-targetcolor").textContent = t.targetColor; $("t-pulse").textContent = t.pulse;
  $("pulseToggle").textContent = pulseEnabled ? t.pulseEnabled : t.pulseDisabled;
  $("in").placeholder = t.placeholder; $("t-check").textContent = t.check; $("hint").textContent = t.hint; $("skip").textContent = t.skip;
  $("next").textContent = t.nextQ; $("newRound").textContent = t.newRound; $("restart").textContent = t.restart;
  document.querySelectorAll(".lang-btn").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  updateBadge(activeLine); status(); renderPromptText();
  $("t-theme").textContent = t.theme; applySplash();
  $("t-repeat").textContent = t.repeat; ["fixed", "once", "learn"].forEach((k, i) => $("rp").options[i].textContent = t[k]);
  $("t-amount").textContent = t.amount; $("qn").options[3].textContent = t.all;
  applyA11y();
}

function buildQuestions(lineFilter, qType) {
  const lines = lineFilter === "all" ? L : L.filter(l => l[0] === lineFilter);
  const types = qType === "mix" ? ["next", "prev", "between"] : [qType];
  const pool = [];
  for (const [id, , arr] of lines) {
    const first = arr[0], last = arr[arr.length - 1];
    for (let i = 0; i < arr.length; i++) {
      if (types.includes("next") && i < arr.length - 1) pool.push({ kind: "next", line: id, target: arr[i + 1], anchors: [arr[i]], ref: arr[i], dir: last });
      if (types.includes("prev") && i > 0) pool.push({ kind: "prev", line: id, target: arr[i - 1], anchors: [arr[i]], ref: arr[i], dir: first });
      if (types.includes("between") && i > 0 && i < arr.length - 1) pool.push({ kind: "between", line: id, target: arr[i], anchors: [arr[i - 1], arr[i + 1]], a: arr[i - 1], b: arr[i + 1] });
    }
  }
  const n = $("qn").value;
  return shuffle(pool).slice(0, n === "all" ? pool.length : +n);
}

function paintLine(id) {
  const line = L.find(l => l[0] === id), style = $("msg").style;
  style.setProperty("--line", line ? line[1] : "");
  style.setProperty("--line-text", line ? (id === "2" || id === "4A" ? "#17202d" : "#fff") : "");
}
function updateBadge(id) {
  const t = T();
  const effectiveId = (!isStudy() && cur) ? cur.line : id;
  const line = L.find(l => l[0] === effectiveId);
  paintLine(effectiveId);
  $("bdot").style.background = line ? line[1] : "var(--accent)";
  $("btext").textContent = line ? `${t.linePrefix} ${line[0]}` : t.allLines;
}
function status() {
  const t = T(), total = roundLen;
  $("pbar").style.width = `${Math.min(100, (qIndex / total) * 100)}%`;
  if (isStudy()) $("score").textContent = t.pillStudy;
  else $("score").textContent = t.scoreStatus(ok, tries, Math.min(qIndex + (cur && !answered ? 1 : 0), total), total);
}
function clearMapClasses() { for (const n in G) G[n].classList.remove("target", "anchor", "known", "hint") }
function questionText(q) {
  const t = T();
  if (q.kind === "next") return { pill: t.pillNext, title: t.qNext(q), sub: t.qDir(q) };
  if (q.kind === "prev") return { pill: t.pillPrev, title: t.qPrev(q), sub: t.qDir(q) };
  return { pill: t.pillBetween, title: t.qBetween(q), sub: t.qLine(q) };
}
function renderPromptText() {
  const t = T();
  if (isStudy()) { $("msg").innerHTML = `${t.studyBtn}<span class="detail">${t.studyHint}</span>`; return; }
  if (!cur) { $("msg").innerHTML = `${t.quizDone(ok, roundLen)}<span class="detail">${ok === roundLen ? t.perf : ok >= roundLen * .7 ? t.good : t.retry}</span>`; return; }
  const qt = questionText(cur);
  if (answered) {
    const right = lastRight;
    $("msg").innerHTML = `<span class="${right ? "ok-tag" : "no-tag"}">${right ? t.correct : t.notQuite}</span> — ${cur.target}<span class="detail">${t.lineFmt(S[cur.target])}</span>`;
  } else {
    $("msg").innerHTML = `${qt.title}<span class="detail">${qt.sub}</span>`;
  }
}

function start(showSplash = false) {
  if (showSplash === true) $("splash").showModal();
  const study = isStudy(); if (!study) lastQuizMode = $("md").value;
  $("studyToggle").setAttribute("aria-pressed", String(study));
  $("t-study-btn").textContent = study ? T().exitStudy : T().studyBtn;
  $("zoomControls").hidden = !study; svg.classList.toggle("study", study);
  updateBadge(activeLine);
  for (const n in S) G[n].classList.toggle("dim", activeLine !== "all" && !S[n].includes(activeLine));
  svg.querySelectorAll("path").forEach(p => p.classList.toggle("dim", activeLine !== "all" && p.dataset.l !== activeLine));
  clearTimeout(timer); hideHints(); clearMapClasses(); clearIntro();
  if (study) {
    cur = null; answered = false; $("opts").innerHTML = "";
    $("f").hidden = $("skip").hidden = $("hint").hidden = $("next").hidden = $("newRound").hidden = true;
    $("pbar").style.width = "100%"; status(); renderPromptText(); resetStudyView(); return;
  }
  queue = buildQuestions(activeLine, $("qt").value); roundLen = queue.length; ok = tries = qIndex = 0; cur = null; answered = false;
  $("newRound").hidden = true; updateQuizState(); ask();
}

function hideHints() { clearTimeout(hintTimer); for (const n in G) G[n].classList.remove("hint") }
function showHint() {
  if (!cur || answered || isStudy()) return; hideHints();
  const style = $("hs").value, arr = stops(cur.line), idx = arr.indexOf(cur.target);
  if (style === "letter") {
    const note = document.createElement("span"); note.className = "hint-note";
    note.textContent = T().letterClue(cur.target[0], cur.target.length, cur.line);
    const old = $("msg").querySelector(".hint-note"); if (old) old.remove();
    $("msg").append(note); return;
  }
  if (style === "adj") {
    const d = cur.kind === "between" ? 2 : 1;
    [arr[idx - d], arr[idx + d]].filter(Boolean).forEach(n => G[n].classList.add("hint"));
  } else if (style === "stretch") {
    for (let d = -3; d <= 3; d++) { const n = arr[idx + d]; if (n && n !== cur.target) G[n].classList.add("hint") }
  } else {
    for (const n in S) if (n !== cur.target && Math.hypot(P[n][0] - P[cur.target][0], P[n][1] - P[cur.target][1]) < 150) G[n].classList.add("hint");
  }
  hintTimer = setTimeout(hideHints, 6000);
}

function distractors(q) {
  const a = stops(q.line), i = a.indexOf(q.target), valid = n => n !== q.target && !q.anchors.includes(n);
  const near = a.filter((n, j) => valid(n) && Math.abs(j - i) >= 2 && Math.abs(j - i) <= 4);
  const rest = a.filter(n => valid(n) && !near.includes(n));
  return [...shuffle(near), ...shuffle(rest)].slice(0, 3);
}

function ask() {
  clearTimeout(timer); hideHints(); clearMapClasses();
  cur = queue.shift() || null; answered = false; $("opts").innerHTML = "";
  const typing = $("md").value === "type";
  $("f").hidden = !cur || !typing; $("skip").hidden = $("hint").hidden = !cur;
  $("next").hidden = true; $("newRound").hidden = !!cur; status(); updateBadge(activeLine); updateQuizState(); renderPromptText();
  if (!cur) { $("newRound").focus({ preventScroll: true }); return };
  G[cur.target].classList.add("target"); cur.anchors.forEach(a => G[a].classList.add("anchor"));
  if (typing) { $("in").value = ""; $("in").focus({ preventScroll: true }) }
  else {
    shuffle([cur.target, ...distractors(cur)]).forEach((n, i) => {
      const b = document.createElement("button");
      b.innerHTML = `<span class="key">${i + 1}</span><span>${n}</span>`;
      b.onclick = () => answer(n, b); $("opts").append(b);
    });
  }
  if ($("splash").open) return;
  if (qIndex === 0) {
    svg.classList.add('show-all');
    introTimers = [
      setTimeout(() => svg.classList.add('fading-out'), 400),
      setTimeout(() => { clearIntro(); fly(cur.target) }, 800)
    ];
  } else {
    fly(cur.target);
  }
}

function clearIntro() {
  introTimers.forEach(clearTimeout); introTimers = [];
  svg.classList.remove('show-all', 'fading-out');
}

function answer(text, btn) {
  if (answered || !cur || isStudy()) return;
  answered = true; tries++; qIndex++; hideHints();
  const right = norm(text) === norm(cur.target);
  if (right) ok++;
  lastRight = right;
  const rp = $("rp").value;
  if (!right && (rp === "learn" || (rp === "once" && !cur.retry))) { queue.push({ ...cur, retry: true }); roundLen++; }
  const t = T();
  $("msg").innerHTML = `<span class="${right ? "ok-tag" : "no-tag"}">${right ? t.correct : t.notQuite}</span> — ${cur.target}<span class="detail">${t.lineFmt(S[cur.target])}</span>`;
  G[cur.target].classList.add("known");
  for (const b of $("opts").children) { if (b.lastChild.textContent === cur.target) b.classList.add("ok"); b.disabled = true; }
  if (btn && !right) btn.classList.add("no");
  $("f").hidden = $("skip").hidden = $("hint").hidden = true;
  $("next").hidden = false; $("next").focus({ preventScroll: true });
  status();
  if (right) timer = setTimeout(ask, 1200);
}

function setDrawer(open) {
  $("drawer").classList.toggle("open", open);
  $("backdrop").classList.toggle("open", open);
  $("drawer").inert = !open;
  $("drawer").setAttribute("aria-hidden", String(!open));
  $("openSettings").setAttribute("aria-expanded", String(open));
  $(open ? "closeSettings" : "openSettings").focus({ preventScroll: true });
}

$('themeMode').onclick = () => {
  const order = ['auto', 'light', 'dark'];
  colorMode = order[(order.indexOf(colorMode) + 1) % 3];
  store.set('colorMode', colorMode);
  applyColorMode();
};
$("openSettings").onclick = () => setDrawer(true);
$("closeSettings").onclick = $("backdrop").onclick = () => setDrawer(false);
$("studyToggle").onclick = () => { $("md").value = isStudy() ? lastQuizMode : "study"; start(); };
document.querySelectorAll(".lang-btn").forEach(b => b.onclick = () => { lang = b.dataset.lang; store.set('lang', lang); applyLang() });
$("chips").onclick = e => {
  const btn = e.target.closest('button[data-act="chip"]'); if (!btn) return;
  activeLine = btn.dataset.v;
  $("chips").querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c === btn)));
  start();
};
document.addEventListener("keydown", e => {
  const open = $("drawer").classList.contains("open");
  if (e.key === "Escape" && open) { setDrawer(false); return }
  if (open || $("splash").open || e.ctrlKey || e.metaKey || e.altKey || ["INPUT", "SELECT"].includes(e.target.tagName)) return;
  const k = e.key.toLowerCase();
  if ((k === "enter" || k === " ") && e.target.closest("button")) return;
  if (["1", "2", "3", "4"].includes(k) && $("opts").children[k - 1] && !answered) $("opts").children[k - 1].click();
  else if (k === "h" && !$("hint").hidden) showHint();
  else if (k === "s" && !$("skip").hidden) answer("");
  else if ((k === "enter" || k === " ") && !$("next").hidden) { e.preventDefault(); ask() }
});
$("f").onsubmit = e => { e.preventDefault(); if ($("in").value.trim()) answer($("in").value) };
$("skip").onclick = () => answer("");
$("next").onclick = ask;
$("hint").onclick = showHint;
$("newRound").onclick = start;
$("restart").onclick = () => { setDrawer(false); start() };
$("md").onchange = $("qt").onchange = $("rp").onchange = $("qn").onchange = start;

$('colorChips').onclick = e => {
  const btn = e.target.closest('button[data-act="color"]'); if (!btn) return;
  targetColor = btn.dataset.v;
  store.set('targetColor', targetColor);
  applyTargetSettings();
};

$('pulseToggle').onclick = () => {
  pulseEnabled = !pulseEnabled;
  store.set('pulseEnabled', String(pulseEnabled));
  applyTargetSettings();
};

$('themeChips').onclick = e => {
  const btn = e.target.closest('button[data-act="theme"]'); if (!btn) return;
  currentTheme = btn.dataset.v;
  store.set('theme', currentTheme);
  applyTheme();
};

applyColorMode();
applyTheme();
applyLang();
applyTargetSettings();
setView(FULL_VIEW);
start(true);