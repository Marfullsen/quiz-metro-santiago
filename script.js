const store = {
  get(k) { try { return localStorage.getItem(k) } catch { return null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch {} }
};
const L = [["1", "#d9261c", "San Pablo@200,500;Neptuno;Pajaritos;Las Rejas;Ecuador;San Alberto Hurtado;Universidad de Santiago;Estación Central;Unión Latinoamericana;República;Los Héroes@600,500;La Moneda;Universidad de Chile@700,500;Santa Lucía;Universidad Católica;Baquedano@850,500;Salvador;Manuel Montt;Pedro de Valdivia;Los Leones@1050,500;Tobalaba@1110,500;El Golf;Alcántara;Escuela Militar;Manquehue;Hernando de Magallanes;Los Dominicos@1450,500"], ["2", "#f5b800", "Vespucio Norte@600,80;Zapadores;Dorsal;Einstein;Cementerios;Cerro Blanco;Patronato;Puente Cal y Canto@600,350;Santa Ana@600,430;Los Héroes;Toesca;Parque O'Higgins;Rondizzoni;Franklin@600,660;El Llano;San Miguel;Lo Vial;Departamental;Ciudad del Niño;Lo Ovalle;El Parrón;La Cisterna@600,980;El Bosque;Observatorio;Copa Lo Martínez;Hospital El Pino@600,1140"], ["3", "#8a5a33", "Plaza Quilicura@360,80;Lo Cruzat;Ferrocarril;Los Libertadores@480,140;Cardenal Caro;Vivaceta;Conchalí;Plaza Chacabuco;Hospitales;Puente Cal y Canto;Plaza de Armas@700,430;Universidad de Chile;Parque Almagro@700,545;Matta@750,600;Irarrázaval@850,600;Monseñor Eyzaguirre;Ñuñoa@950,600;Chile España;Villa Frei;Plaza Egaña@1160,660;Fernando Castillo Velasco@1270,660"], ["4", "#23408e", "Tobalaba;Cristóbal Colón;Francisco Bilbao;Príncipe de Gales;Simón Bolívar;Plaza Egaña;Los Orientales;Grecia;Los Presidentes;Quilín;Las Torres;Macul;Vicuña Mackenna@1160,900;Vicente Valdés@1160,950;Rojas Magallanes;Trinidad;San José de la Estrella;Los Quillayes;Elisa Correa;Hospital Sótero del Río;Protectora de la Infancia;Las Mercedes;Plaza de Puente Alto@1160,1310"], ["5", "#078a45", "Plaza de Maipú@80,860;Santiago Bueras;Del Sol;Monte Tabor;Las Parcelas;Laguna Sur;Barrancas;Pudahuel@80,580;San Pablo;Lo Prado@260,430;Blanqueado;Gruta de Lourdes;Quinta Normal;Cumming;Santa Ana;Plaza de Armas;Bellas Artes@775,430;Baquedano;Parque Bustamante;Santa Isabel;Irarrázaval;Ñuble@850,660;Rodrigo de Araya;Carlos Valdovinos;Camino Agrícola;San Joaquín;Pedrero;Mirador;Bellavista de La Florida;Vicente Valdés"], ["6", "#7b3f98", "Cerrillos@300,780;Lo Valledor@360,720;Presidente Pedro Aguirre Cerda@450,660;Franklin;Bío Bío;Ñuble;Estadio Nacional;Ñuñoa;Inés de Suárez;Los Leones"], ["4A", "#38a9dc", "La Cisterna;San Ramón;Santa Rosa;La Granja;Santa Julia@1040,980;Vicuña Mackenna"]];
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
  applyColorMode(); applySound();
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
let view = FULL_VIEW.slice(), raf, timer, hintTimer, queue = [], cur = null, answered = false, ok = 0, tries = 0, qIndex = 0, roundLen = ROUND_SIZE, lastRight=false,streak=0, introTimers = [];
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
  if(!cur&&reviewAt>=0){showReview(reviewAt);return}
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
  log=[];reviewAt=-1;streak=0;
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
  if (!cur) { $("newRound").focus({ preventScroll: true }); showResults(); return };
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
  streak=right?streak+1:0;
  playSound(right?"ok":"no");
  log.push({q:cur,given:text,right});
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
  if (open || $("results").open|| $("splash").open || e.ctrlKey || e.metaKey || e.altKey || ["INPUT", "SELECT"].includes(e.target.tagName)) return;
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

const R={
  en:{title:"Round complete",review:"Review questions",again:"Play again",yours:"Your answer",right:"Correct answer",prev:"← Previous",next:"Next →"},
  es:{title:"Ronda completa",review:"Revisar preguntas",again:"Jugar de nuevo",yours:"Tu respuesta",right:"Respuesta correcta",prev:"← Anterior",next:"Siguiente →"},
  de:{title:"Runde beendet",review:"Fragen ansehen",again:"Nochmal spielen",yours:"Deine Antwort",right:"Richtige Antwort",prev:"← Zurück",next:"Weiter →"}
};
let log=[],reviewAt=-1,spin;
function showResults(){
  const t=T(),r=R[lang];
  $("rs-title").textContent=r.title;
  $("rs-score").textContent=t.quizDone(ok,roundLen);
  $("rs-note").textContent=ok===roundLen?t.perf:ok>=roundLen*.7?t.good:t.retry;
  $("rs-review").textContent=r.review;
  $("rs-again").textContent=r.again;
  $("results").showModal();
  playSound("end");
  try{spin??=window.createSpinner?.($("rs-spin"));spin?.(true)}catch(e){console.warn(e)}
}
function showReview(i){
  reviewAt=i;
  const {q,given,right}=log[i],r=R[lang],text=questionText(q);
  const add=(parent,tag,content,cls="")=>{const el=document.createElement(tag);el.textContent=content;el.className=cls;parent.append(el);return el};
  const msg=$("msg");
  msg.textContent="";
  add(msg,"span",`${right?"✓":"✗"} ${i+1}/${log.length} `,right?"ok-tag":"no-tag");
  add(msg,"span",text.title);
  add(msg,"span",text.sub,"detail");
  add(msg,"div",`${r.yours}: ${given||"—"}`);
  add(msg,"div",`${r.right}: ${q.target}`);
  paintLine(q.line);
  $("opts").textContent="";
  [[r.prev,i-1],[r.next,i+1]].forEach(([label,j])=>{
    const b=add($("opts"),"button",label);
    b.type="button";
    b.disabled=!log[j];
    b.onclick=()=>showReview(j);
  });
  clearMapClasses();
  G[q.target].classList.add("target","known");
  q.anchors.forEach(a=>G[a].classList.add("anchor"));
  fly(q.target);
}
$("rs-review").onclick=()=>{$("results").close();showReview(0);$("msg").scrollIntoView({block:"nearest"})};
$("rs-again").onclick=()=>{$("results").close();start()};
$("results").onclose=()=>spin?.(false);

let soundOn=store.get('sound')!=='false',audio;
const SOUNDS={ok:[660,880],no:[220,165],end:[523,659,784,1047],spin:[330,440,550]};
let spinStreak=0,lastSpin=0;

function playSound(name){
  if(!soundOn)return;
  let steps=0; // semitones
  if(name==="ok")steps=Math.min(Math.max(streak-1,0),6)*2;
  if(name==="spin"){
    const now=performance.now();
    spinStreak=now-lastSpin<1500?Math.min(spinStreak+1,6):0;
    lastSpin=now;
    steps=spinStreak*2;
  }
  const rate=2**(steps/12);
  try{
    audio??=new AudioContext();
    audio.resume();
    SOUNDS[name].forEach((freq,i)=>{
      const t=audio.currentTime+i*.1,osc=audio.createOscillator(),gain=audio.createGain();
      osc.type="triangle";
      osc.frequency.value=freq*rate;
      gain.gain.setValueAtTime(.15,t);
      gain.gain.exponentialRampToValueAtTime(.001,t+.18);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t+.2);
    });
  }catch(e){console.warn(e)}
}

function applySound(){
  const [title,on,off]={en:["Sound","On","Off"],es:["Sonido","Activado","Desactivado"],de:["Ton","An","Aus"]}[lang];
  $("t-sound").textContent=title;
  $("soundToggle").textContent=soundOn?on:off;
  $("soundToggle").setAttribute("aria-pressed",String(soundOn));
}
$("soundToggle").onclick=()=>{
  soundOn=!soundOn;
  store.set('sound',String(soundOn));
  applySound();
  playSound("ok");
};

const startSound=new Audio("start.mp3");
startSound.preload="auto";
startSound.volume=0.4;

function playStart(){
  if(!soundOn)return;
  startSound.currentTime=0;
  startSound.play().catch(e=>console.warn(e));
}

$("splash").addEventListener("close",playStart);
["rs-again","newRound","restart"].forEach(id=>$(id).addEventListener("click",playStart));

applyColorMode();
applyTheme();
applyLang();
applyTargetSettings();
setView(FULL_VIEW);
start(true);