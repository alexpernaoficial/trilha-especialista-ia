{
/* ---------- estado ---------- */
const KEY = "trilha-ia-v2:progresso";
const C = {};
TRILHA.forEach(t => t.c.forEach(c => { c.et = t; C[c.id] = c; }));
const S = { v: 1, done: {}, fim: {}, proj: {}, nome: AUTOR || "" };

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const hoje = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
const got = id => (S.done[id] || []).length;
const cPct = c => pct(got(c.id), c.l.length);
const etCount = t => { let a = 0, b = 0; t.c.forEach(c => { a += got(c.id); b += c.l.length; }); return [a + (S.proj[t.id] ? 1 : 0), b + 1]; };
const MES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const mesAno = s => { const [y, m] = s.split("-").map(Number); return MES[m - 1] + " " + y; };
const NIVEL = ["", "Iniciante", "Intermediário", "Avançado"];
const hh = h => (Math.round(h * 10) / 10).toLocaleString("pt-BR") + " h";
const est = h => Math.round(h * 2).toLocaleString("pt-BR") + " a " + Math.round(h * 3).toLocaleString("pt-BR") + " h";
const hEt = t => t.c.reduce((s, c) => s + (c.h || 0), 0);
const hTot = () => TRILHA.reduce((s, t) => s + hEt(t), 0);
const durC = h => h <= 5 ? 1 : h <= 20 ? 2 : 3;
const mesesEt = i => { const a = TRILHA[i].ini.split("-").map(Number); let b; if (TRILHA[i + 1]) b = TRILHA[i + 1].ini.split("-").map(Number); else { const m = PERIODO.match(/a (\S+) de (\d{4})$/); b = m ? [+m[2], MESES.indexOf(m[1]) + 2] : [a[0], a[1] + 3]; } return (b[0] - a[0]) * 12 + b[1] - a[1]; };
const botaoCurso = c => c.u ? `<a class="btn ir" href="${esc(c.u)}" target="_blank" rel="noopener"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6 4 L16 10 L6 16 Z" fill="currentColor"/></svg>${c.u.includes("youtu") ? "Assistir no YouTube" : "Abrir o curso"}</a>` : "";
const icoProj = n => `<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="10" fill="${FASE_COR(n)}" opacity=".16" stroke="${FASE_COR(n)}" stroke-width="2"/><path d="M15 17 l-6 7 6 7 M33 17 l6 7 -6 7 M27 13 l-6 22" fill="none" stroke="${FASE_COR(n)}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function clean(o) {
  const out = { v: 1, done: {}, fim: {}, proj: {}, nome: typeof o.nome === "string" ? o.nome.slice(0, 120) : S.nome };
  for (const id in (o.done || {})) if (C[id] && Array.isArray(o.done[id])) out.done[id] = [...new Set(o.done[id].filter(n => Number.isInteger(n) && n >= 0 && n < C[id].l.length))].sort((a, b) => a - b);
  for (const id in (o.fim || {})) if (C[id] && /^\d{4}-\d{2}-\d{2}$/.test(o.fim[id])) out.fim[id] = o.fim[id];
  for (const id in (o.proj || {})) if (TRILHA.some(t => t.id === id)) out.proj[id] = !!o.proj[id];
  return out;
}
function load() {
  try { const o = JSON.parse(localStorage.getItem(KEY) || "null"); if (o) Object.assign(S, clean(o)); } catch (e) {}
}
let salvoOk = true;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); salvoOk = true; } catch (e) { salvoOk = false; }
  $("bk").value = JSON.stringify(S);
}

/* ---------- desenho da lista ---------- */
function render() {
  $("lista").innerHTML = TRILHA.map(t => `
  <section class="etapa" id="etapa-${t.n}">
   <aside>
    <p class="etq">Etapa ${t.n} de ${TRILHA.length}</p>
    <h2>${esc(t.t)}</h2>
    <p class="quando">${esc(t.q)}</p>
    <span class="pct" data-tp="${t.n}">0%</span>
    <div class="bar" data-tb="${t.n}"><em style="width:0"></em></div>
    <p class="obj">${esc(t.g)}</p>
    <dl class="carga"><div><dt>Vídeo</dt><dd>${hh(hEt(t))}</dd></div><div><dt>Estudo estimado</dt><dd>${est(hEt(t))}</dd></div><div><dt>Período</dt><dd>${mesesEt(t.n - 1)} meses</dd></div></dl>
    ${t.pre ? `<p class="pre"><b>Antes desta etapa:</b> ${esc(t.pre)}</p>` : ""}
    ${t.ex ? `<div class="pre"><b>Extra opcional:</b><ul class="ex">${t.ex.map(e => `<li><a href="${esc(e.u)}" target="_blank" rel="noopener">${esc(e.t)}</a>: ${esc(e.d)}</li>`).join("")}</ul></div>` : ""}
   </aside>
   <div class="cursos">
    ${t.c.map((c, ci) => `
    <article class="curso" id="curso-${c.id}">
     ${c.u ? `<a class="capa-l" href="${esc(c.u)}" target="_blank" rel="noopener" tabindex="-1">${capa(c, t.n)}</a>` : capa(c, t.n)}
     <div class="cc">
     <p class="cn">Curso ${ci + 1} de ${t.c.length}${c.nv ? ` <span class="nv nv${c.nv}">${NIVEL[c.nv]}</span>` : ""}</p>
     <div class="ch"><h3>${esc(c.t)}</h3><span class="num" data-cp="${c.id}">0%</span></div>
     ${c.d ? `<p class="desc">${esc(c.d)}</p>` : ""}
     <ul class="fatos"><li>${esc(c.i)}</li><li>${c.l.length} ${c.l.length > 1 ? "aulas" : "aula"}</li>${c.h ? `<li>${hh(c.h)} de vídeo</li><li>${est(c.h)} de estudo</li>` : ""}</ul>
     <div class="bar" data-cb="${c.id}"><em style="width:0"></em></div>
     <div class="irl">${botaoCurso(c)}</div>
     <details data-d="${c.id}">
      <summary>Aulas</summary>
      <ul class="aulas">${c.l.map((l, k) => `<li><label class="chk" data-li="${c.id}:${k}"><input type="checkbox" data-c="${c.id}" data-k="${k}"><span>${esc(l)}</span></label></li>`).join("")}</ul>
      ${c.x ? `<p class="nota">${esc(c.x)}</p>` : ""}
     </details>
     <div class="acoes" data-ca="${c.id}"></div>
     <div class="cert" data-cx="${c.id}"></div>
     </div>
    </article>`).join("")}
    <div class="proj" style="--k:${FASE_COR(t.n)}">
     <div class="pj-top">${icoProj(t.n)}<div><p class="pj-etq">${t.id === "final" ? "Projeto final da trilha" : "Projeto da etapa " + t.n}</p><h3>${esc(t.pt || "Projeto")}</h3></div></div>
     <p class="pj-d">${esc(t.p)}</p>
     ${t.tags ? `<p class="pj-usa">Você vai usar</p><ul class="tags">${t.tags.map(g => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
     <label class="chk pj-chk"><input type="checkbox" data-p="${t.id}"><span>Projeto entregue e publicado no GitHub</span></label>${t.gh ? `<a class="ver" href="${esc(t.gh)}" target="_blank" rel="noopener">Ver meu projeto no GitHub</a>` : ""}
    </div>
   </div>
  </section>`).join("");
  $("certs").innerHTML = TRILHA.map(t => t.c.map(c => `<article data-cl="${c.id}" data-nv="${c.nv || ""}" data-dur="${c.h ? durC(c.h) : ""}">${capa(c, t.n)}<div class="cc"><p>Etapa ${t.n} · ${esc(c.i)}${c.nv ? ` · ${NIVEL[c.nv]}` : ""}${c.h ? ` · ${hh(c.h)}` : ""}</p><h3>${esc(c.t)}</h3><div class="bar" data-cbl="${c.id}"><em style="width:0"></em></div><p data-cst="${c.id}"></p><div data-cbt="${c.id}"></div></div></article>`).join("")).join("");
  const H = hTot(), mx = Math.max(...TRILHA.map(hEt)) * 3;
  $("carga").textContent = `Carga total: ${hh(H)} de vídeo e ${est(H)} de estudo com exercícios e projetos, uma estimativa.`;
  $("horas").innerHTML = TRILHA.map(t => { const v = hEt(t); return `<li><a href="#etapa-${t.n}"><span class="hn">${t.n}</span><span class="hs">${esc(t.s)}</span></a><div class="htr"><i class="hv" style="width:${v / mx * 100}%;background:${FASE_COR(t.n)}"></i><i class="he" style="width:${v * 2 / mx * 100}%;background:${FASE_COR(t.n)}"></i></div><span class="hl">${hh(v)} de vídeo · ${est(v)} de estudo</span></li>`; }).join("");
  const nc = TRILHA.reduce((s, t) => s + t.c.length, 0);
  $("autor").hidden = !AUTOR; if (AUTOR) $("autor").textContent = "Trilha de estudos de " + AUTOR;
  document.querySelector(".lead").textContent = `${TRILHA.length} etapas, ${nc} cursos e ${TRILHA.length} projetos práticos, ${PERIODO}. Aulas de universidades e canais de referência, marcadas uma a uma.`;
  update();
}

function update() {
  let A = 0, B = 0, L = 0, LT = 0, CC = 0, PP = 0;
  TRILHA.forEach(t => {
    const [a, b] = etCount(t); A += a; B += b; const p = pct(a, b);
    const tp = document.querySelector(`[data-tp="${t.n}"]`); tp.textContent = p + "%"; tp.classList.toggle("ok", p === 100);
    const tb = document.querySelector(`[data-tb="${t.n}"]`); tb.firstElementChild.style.width = p + "%"; tb.classList.toggle("ok", p === 100);
    document.querySelector(`[data-p="${t.id}"]`).checked = !!S.proj[t.id];
    if (S.proj[t.id]) PP++;
    t.c.forEach(c => {
      const p2 = cPct(c), set = new Set(S.done[c.id] || []);
      L += set.size; LT += c.l.length; if (p2 === 100) CC++;
      const cp = document.querySelector(`[data-cp="${c.id}"]`); cp.textContent = p2 + "%"; cp.classList.toggle("ok", p2 === 100);
      const cb = document.querySelector(`[data-cb="${c.id}"]`); cb.firstElementChild.style.width = p2 + "%"; cb.classList.toggle("ok", p2 === 100);
      c.l.forEach((_, k) => { const lab = document.querySelector(`[data-li="${c.id}:${k}"]`), on = set.has(k); lab.firstElementChild.checked = on; lab.classList.toggle("on", on); });
      const ac = document.querySelector(`[data-ca="${c.id}"]`);
      const want = set.size ? "" : "none";
      if (ac.dataset.st !== want) { ac.dataset.st = want; ac.innerHTML = want ? `<button class="btn linha" type="button" data-all="${c.id}">Marcar todas como assistidas</button>` : ""; }
      const falta = c.l.length - set.size, livre = falta === 0;
      const cx = document.querySelector(`[data-cx="${c.id}"]`);
      cx.classList.toggle("livre", livre);
      cx.innerHTML = SELO(livre) + `<div><b>${livre ? "Certificado liberado" : "Certificado do curso"}</b><small>${livre ? "Concluído em " + dataExt(S.fim[c.id]) + ". Gere a imagem e o texto para o LinkedIn." : "Libera ao concluir 100% do curso. " + (falta === 1 ? "Falta 1 aula." : "Faltam " + falta + " aulas.")}</small></div><button class="btn${livre ? "" : " linha"}" type="button" data-cert="${c.id}"${livre ? "" : " disabled"}>Gerar certificado</button>`;
      const cl = document.querySelector(`[data-cl="${c.id}"]`); cl.classList.toggle("livre", livre);
      const cbl = document.querySelector(`[data-cbl="${c.id}"]`); cbl.firstElementChild.style.width = p2 + "%"; cbl.classList.toggle("ok", livre);
      document.querySelector(`[data-cst="${c.id}"]`).textContent = livre ? "Concluído em " + dataExt(S.fim[c.id]) : p2 + "% · " + (falta === 1 ? "falta 1 aula" : "faltam " + falta + " aulas");
      const cbt = document.querySelector(`[data-cbt="${c.id}"]`), wb = livre ? "y" : "n";
      if (cbt.dataset.st !== wb) { cbt.dataset.st = wb; cbt.innerHTML = livre ? `<button class="btn" type="button" data-cert="${c.id}">Gerar certificado</button>` : `<a class="btn linha" style="display:inline-grid;place-items:center;text-decoration:none" href="#curso-${c.id}">Ver na trilha</a>`; }
    });
  });
  $("sTot").textContent = pct(A, B) + "%";
  $("sAulas").textContent = L; $("sAulasT").textContent = "de " + LT + " aulas assistidas";
  $("sCursos").textContent = CC + " de " + TRILHA.reduce((s, t) => s + t.c.length, 0);
  $("sProj").textContent = PP + " de " + TRILHA.length;
  const nT = todos().length, fz = fimTrilha(), fe = $("certFinal");
  fe.classList.toggle("livre", !!fz);
  const fst = fz ? "y" + fz : "n" + CC;
  if (fe.dataset.st !== fst) { fe.dataset.st = fst; fe.innerHTML = `<h3>Certificado final da trilha</h3><p>${fz ? "Trilha completa em " + dataExt(fz) + ". Gere a imagem com todos os cursos e a carga horária total." : "Libera quando os " + nT + " cursos chegarem a 100%. Você concluiu " + CC + " de " + nT + "."}</p>${fz ? `<button class="btn" type="button" data-cert="${FINAL.id}">Gerar certificado final</button>` : ""}`; }
  $("certN").textContent = CC === 0 ? "Nenhum certificado liberado ainda. Cada curso concluído libera o seu." : CC === 1 ? "1 certificado liberado." : CC + " certificados liberados.";
  const nx = proxima();
  if (nx) { $("proxT").textContent = nx.c.t + ": " + nx.c.l[nx.k]; $("proxB").hidden = false; }
  else { $("proxT").textContent = "Todas as aulas assistidas. Parabéns!"; $("proxB").hidden = true; }
  drawMap();
  filtrar();
}
const F = { nv: "", dur: "", st: "" };
function filtrar() {
  let n = 0;
  document.querySelectorAll("#certs article").forEach(a => {
    const c = C[a.dataset.cl], g = got(c.id), st = g === 0 ? "0" : g === c.l.length ? "2" : "1";
    const ok = (!F.nv || a.dataset.nv === F.nv) && (!F.dur || a.dataset.dur === F.dur) && (!F.st || st === F.st);
    a.hidden = !ok; if (ok) n++;
  });
  const tot = todos().length;
  $("fN").textContent = n === tot ? "Mostrando os " + tot + " cursos." : n === 0 ? "Nenhum curso com esses filtros." : "Mostrando " + n + " de " + tot + " cursos.";
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-f] button"); if (!b) return;
  const g = b.parentElement; F[g.dataset.f] = b.dataset.v;
  g.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  filtrar();
});
function proxima() { for (const t of TRILHA) for (const c of t.c) { const s = new Set(S.done[c.id] || []); for (let k = 0; k < c.l.length; k++) if (!s.has(k)) return { c, k }; } return null; }

const SELO = on => `<svg class="selo" viewBox="0 0 40 40" aria-hidden="true"><path d="M13 26 L9 38 L15 35 L18 39 L21 28 Z M27 26 L31 38 L25 35 L22 39 L19 28 Z" fill="${on ? "#2fa56c" : "#3a3f4c"}"/><circle cx="20" cy="17" r="13" fill="${on ? "#4fd894" : "#272b36"}"/><circle cx="20" cy="17" r="9" fill="none" stroke="${on ? "#06140c" : "#5b6170"}" stroke-width="2"/>${on ? '<path d="M15.5 17.2 L18.8 20.4 L24.8 13.8" fill="none" stroke="#06140c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' : '<rect x="16.5" y="16" width="7" height="6" rx="1" fill="#5b6170"/><path d="M17.8 16 V14 a2.2 2.2 0 0 1 4.4 0 V16" fill="none" stroke="#5b6170" stroke-width="1.6"/>'}</svg>`;

/* ---------- mapa da linha ---------- */
const NS = "http://www.w3.org/2000/svg";
const svg = $("mapa");
function drawMap() {
  const w = svg.clientWidth || 800;
  const n = TRILHA.length;
  const cols = w < 520 ? 3 : w < 900 ? 4 : 6;
  const rows = Math.ceil(n / cols);
  const cw = w / cols, rh = w < 520 ? 116 : 124, top = 34;
  const h = top + (rows - 1) * rh + 74;
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`); svg.setAttribute("height", h);
  const pts = TRILHA.map((t, i) => { const r = Math.floor(i / cols), c = i % cols, cc = r % 2 ? cols - 1 - c : c; return { x: cw * (cc + .5), y: top + r * rh }; });
  const segs = [`M${pts[0].x} ${pts[0].y}`];
  const off = Math.min(cw * .45, 46);
  for (let i = 1; i < n; i++) {
    const a = pts[i - 1], b = pts[i];
    if (a.y === b.y) segs.push(`L${b.x} ${b.y}`);
    else { const dir = a.x > w / 2 ? 1 : -1; segs.push(`C${a.x + dir * off} ${a.y} ${b.x + dir * off} ${b.y} ${b.x} ${b.y}`); }
  }
  const d = segs.join(" ");
  // comprimento até cada estação
  const tmp = document.createElementNS(NS, "path"); svg.innerHTML = ""; svg.appendChild(tmp);
  const lens = pts.map((_, i) => { tmp.setAttribute("d", segs.slice(0, i + 1).join(" ")); return i ? tmp.getTotalLength() : 0; });
  svg.removeChild(tmp);
  // até onde a linha acende
  const prog = TRILHA.map(t => { const [a, b] = etCount(t); return a / b; });
  let cur = prog.findIndex(p => p < 1); if (cur < 0) cur = n - 1;
  let fill;
  if (prog.every(p => p === 1)) fill = lens[n - 1];
  else fill = lens[cur] + (cur < n - 1 ? (lens[cur + 1] - lens[cur]) * prog[cur] : 0);
  const total = lens[n - 1];
  const R = w < 520 ? 17 : 20, circ = 2 * Math.PI * R;
  const fs = w < 520 ? 13 : 14;
  let html = `<path d="${d}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="6" stroke-linecap="round"/>`;
  html += `<path d="${d}" fill="none" stroke="#4fd894" stroke-width="6" stroke-linecap="round" stroke-dasharray="${fill} ${total + 10}"/>`;
  TRILHA.forEach((t, i) => {
    const p = pts[i], pr = prog[i], done = pr === 1, here = i === cur && !done;
    html += `<a href="#etapa-${t.n}" aria-label="Etapa ${t.n}, ${esc(t.t)}, ${Math.round(pr * 100)}% concluída">`;
    if (here) html += `<circle class="pulso" cx="${p.x}" cy="${p.y}" r="22" fill="none" stroke="#4fd894" stroke-width="2"/>`;
    html += `<circle class="base" cx="${p.x}" cy="${p.y}" r="${R}" fill="${done ? "#4fd894" : "#07080b"}" stroke="${done || here ? "#4fd894" : "rgba(255,255,255,.3)"}" stroke-width="2"/>`;
    if (!done && pr > 0) html += `<circle cx="${p.x}" cy="${p.y}" r="${R}" fill="none" stroke="#4fd894" stroke-width="4" stroke-dasharray="${circ * pr} ${circ}" transform="rotate(-90 ${p.x} ${p.y})"/>`;
    html += `<text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="${fs + 1}" font-weight="600" fill="${done ? "#06140c" : "#fff"}">${t.n}</text>`;
    html += `<text x="${p.x}" y="${p.y + R + 22}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="#fff">${esc(t.s)}</text>`;
    html += `<text x="${p.x}" y="${p.y + R + 40}" text-anchor="middle" font-size="13" fill="#9aa1b2">${mesAno(t.ini)}</text></a>`;
  });
  svg.innerHTML = html;
}
const ro = new ResizeObserver(() => drawMap()); ro.observe(svg);

/* ---------- eventos ---------- */
function saveCourse(id) {
  const c = C[id];
  if (got(id) === c.l.length) { if (!S.fim[id]) S.fim[id] = hoje(); } else delete S.fim[id];
  save();
}
document.addEventListener("change", e => {
  const el = e.target;
  if (el.dataset.c) {
    const id = el.dataset.c, k = +el.dataset.k, s = new Set(S.done[id] || []);
    el.checked ? s.add(k) : s.delete(k); S.done[id] = [...s].sort((a, b) => a - b); saveCourse(id); update();
  } else if (el.dataset.p) { S.proj[el.dataset.p] = el.checked; save(); update(); }
});
$("nome").addEventListener("input", e => { S.nome = e.target.value; save(); });
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.all) { const c = C[b.dataset.all]; S.done[c.id] = c.l.map((_, k) => k); saveCourse(c.id); update(); }
  else if (b.dataset.cert) abrirCert(b.dataset.cert);
  else if (b.id === "proxB") {
    const nx = proxima(); if (!nx) return;
    document.querySelector(`[data-d="${nx.c.id}"]`).open = true;
    const li = document.querySelector(`[data-li="${nx.c.id}:${nx.k}"]`);
    li.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    li.firstElementChild.focus({ preventScroll: true });
  }
});

/* backup */
$("bkCopiar").onclick = () => {
  const t = $("bk").value;
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { $("bkMsg").textContent = "Código copiado. Cole no outro aparelho e toque em Restaurar."; }, () => { $("bk").select(); $("bkMsg").textContent = "Selecione o código e copie."; });
};
$("bkRestaurar").onclick = () => {
  try { const o = JSON.parse($("bk").value); if (!o || typeof o !== "object" || !o.done) throw 0; Object.assign(S, clean(o)); $("nome").value = S.nome; save(); update(); $("bkMsg").textContent = "Progresso restaurado."; }
  catch (e) { $("bkMsg").textContent = "Esse código não parece um backup desta trilha."; }
};
let zerarArmado = false;
$("zerar").onclick = () => {
  if (!zerarArmado) { zerarArmado = true; $("zerar").textContent = "Toque de novo para zerar tudo"; $("bkMsg").textContent = "Isso apaga todas as marcações deste aparelho. Copie o código antes, se quiser guardar."; setTimeout(() => { zerarArmado = false; $("zerar").textContent = "Zerar progresso"; }, 5000); return; }
  zerarArmado = false; S.done = {}; S.fim = {}; S.proj = {}; save(); update(); $("zerar").textContent = "Zerar progresso"; $("bkMsg").textContent = "Progresso zerado.";
};

/* ---------- certificado ---------- */
const dataExt = s => { const [y, m, d] = (s || hoje()).split("-").map(Number); return d + " de " + MESES[m - 1] + " de " + y; };
function quebra(ctx, txt, max) { const w = txt.split(" "), out = []; let line = ""; for (const x of w) { const t = line ? line + " " + x : x; if (ctx.measureText(t).width > max && line) { out.push(line); line = x; } else line = t; } if (line) out.push(line); return out; }
const ESCOLAS = {"Harvard (CS50)": "Harvard University (CS50)", "MIT": "MIT, Massachusetts Institute of Technology", "Stanford Online": "Stanford University (Stanford Online)", "Berkeley RDI": "UC Berkeley (Berkeley RDI)", "3Blue1Brown": "3Blue1Brown, canal de Grant Sanderson", "Andrej Karpathy": "Andrej Karpathy, canal no YouTube", "DataTalksClub": "DataTalksClub", "Hamel Husain": "Hamel Husain", "Data Science Academy": "Data Science Academy (DSA)"};
const escola = c => ESCOLAS[c.i] || c.i;
let cur = null, curCv = null;
async function desenhar(c) {
  try { await Promise.all([document.fonts.load("600 40px 'Space Grotesk'"), document.fonts.load("400 20px Inter"), document.fonts.load("600 20px Inter")]); } catch (e) {}
  const W = 1600, H = 1130, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const G = "'Space Grotesk', Inter, sans-serif", F = "Inter, system-ui, sans-serif", ink = "#0c0d11", soft = "#4d5566", cob = "#0c0d11", vd = "#4fd894";
  x.fillStyle = "#fff"; x.fillRect(0, 0, W, H);
  // faixa cobalto com a linha da trilha
  x.fillStyle = cob; x.fillRect(0, 0, W, 210);
  x.fillStyle = "#fff"; x.font = "600 44px " + G; x.fillText(c.final ? "Certificado final da trilha" : "Certificado de conclusão", 90, 92);
  x.font = "400 24px " + F; x.fillStyle = "#9aa1b2"; x.fillText("Estudo autodirigido · Trilha para ser especialista em IA", 90, 132);
  x.fillStyle = vd; x.fillRect(0, 202, W, 8);
  x.lineWidth = 2; x.strokeStyle = "#d9dfef"; x.strokeRect(40, 250, W - 80, H - 290);
  let y = 330; x.fillStyle = soft; x.font = "400 28px " + F; x.fillText("Este certificado registra que", 90, y);
  y += 84; x.fillStyle = ink; const nm = ($("cNome").value || "Seu nome").trim();
  let fs = 72; x.font = "600 " + fs + "px " + G; while (x.measureText(nm).width > W - 180 && fs > 40) { fs -= 4; x.font = "600 " + fs + "px " + G; } x.fillText(nm, 90, y);
  if (c.final) return corpoFinal(x, y, W, H, F, G, ink, soft, cv);
  y += 58; x.fillStyle = soft; x.font = "400 28px " + F; x.fillText("concluiu, por conta própria, o estudo de", 90, y);
  y += 58; x.fillStyle = ink; x.font = "600 44px " + G; for (const l of quebra(x, c.full, W - 180).slice(0, 2)) { x.fillText(l, 90, y); y += 54; }
  if (c.ci) { y += 2; x.fillStyle = soft; x.font = "400 24px " + F; x.fillText(c.ci, 90, y); }
  else { y += 4; x.fillStyle = ink; x.font = "600 28px " + F; x.fillText("Escola: " + escola(c), 90, y); y += 36; x.fillStyle = soft; x.font = "400 22px " + F; x.fillText("Aulas gratuitas publicadas no YouTube. Certificado de progresso pessoal, não emitido pela escola.", 90, y); }
  y += 46;
  const box = (lbl, val, bx, bw) => { x.fillStyle = "#eef0f5"; x.fillRect(bx, y, bw, 100); x.fillStyle = "#2fa56c"; x.fillRect(bx, y, 6, 100); x.fillStyle = soft; x.font = "600 20px " + F; x.fillText(lbl, bx + 24, y + 38); x.fillStyle = ink; x.font = "600 32px " + G; x.fillText(val, bx + 24, y + 80); };
  const hv = c.h ? String(c.h).replace(".", ",") : ""; const bs = [];
  if (hv) bs.push(["Horas de vídeo, aproximadas", hv + (c.h > 1 ? " horas" : " hora"), 420]);
  bs.push(["Concluído em", dataExt(S.fim[c.id]), 520]);
  let bx = 90; for (const [a, b, w] of bs) { box(a, b, bx, w); bx += w + 20; }
  y += 150; x.fillStyle = ink; x.font = "600 24px " + G; x.fillText("Conteúdos estudados", 90, y); y += 10;
  const items = (c.k || c.l).map(s => s.replace(/^(Aula|Parte|Módulo|Disciplina) \d+: /, ""));
  x.font = "400 22px " + F; const colW = (W - 200) / 2, maxRows = Math.floor((H - 120 - y) / 32), per = Math.min(Math.ceil(items.length / 2), maxRows);
  items.slice(0, maxRows * 2).forEach((s, i) => { const col = i < per ? 0 : 1, row = i < per ? i : i - per; if (row >= maxRows) return; let t = "· " + s; while (x.measureText(t).width > colW - 20 && t.length > 4) t = t.slice(0, -2); if (t !== "· " + s) t = t.trimEnd() + "..."; x.fillStyle = "#2a3140"; x.fillText(t, 90 + col * (colW + 20), y + 32 + row * 32); });
  x.fillStyle = soft; x.font = "400 18px " + F; x.fillText(c.ci ? "Registro pessoal de estudo, sem vínculo com a instituição que publicou as aulas." : "Gerado pelo site Trilha de IA como registro pessoal. Não é emitido nem reconhecido por " + escola(c) + ".", 90, H - 66);
  return cv;
}

const todos = () => TRILHA.flatMap(t => t.c);
const fimTrilha = () => { const cs = todos(); if (!cs.every(c => cPct(c) === 100)) return ""; return cs.map(c => S.fim[c.id] || "").sort().pop() || hoje(); };
const FINAL = { id: "trilha-v2-completa", final: true, t: "Trilha completa", full: "Trilha para ser especialista em IA" };
function corpoFinal(x, y, W, H, F, G, ink, soft, cv) {
  const cs = todos(), horas = cs.reduce((s, c) => s + (c.h || 0), 0);
  y += 58; x.fillStyle = soft; x.font = "400 28px " + F; x.fillText("concluiu, por conta própria, todos os cursos da", 90, y);
  y += 58; x.fillStyle = ink; x.font = "600 44px " + G; x.fillText(FINAL.full, 90, y);
  y += 44; x.fillStyle = soft; x.font = "400 22px " + F; x.fillText("Cursos de Harvard, MIT, Stanford, UC Berkeley e outras fontes. Certificado de progresso pessoal, não emitido pelas escolas.", 90, y);
  y += 36;
  const box = (lbl, val, bx, bw) => { x.fillStyle = "#eef0f5"; x.fillRect(bx, y, bw, 100); x.fillStyle = "#2fa56c"; x.fillRect(bx, y, 6, 100); x.fillStyle = soft; x.font = "600 20px " + F; x.fillText(lbl, bx + 24, y + 38); x.fillStyle = ink; x.font = "600 32px " + G; x.fillText(val, bx + 24, y + 80); };
  let bx = 90; for (const [a, b, w] of [["Horas de vídeo, aproximadas", String(Math.round(horas)) + " horas", 420], ["Concluída em", dataExt(fimTrilha()), 520]]) { box(a, b, bx, w); bx += w + 20; }
  y += 150; x.fillStyle = ink; x.font = "600 24px " + G; x.fillText("Cursos concluídos", 90, y); y += 10;
  const items = cs.map(c => c.ci ? c.t : c.t + " · " + c.i);
  const colW = (W - 200) / 2, per = Math.ceil(items.length / 2), rowH = Math.min(30, Math.floor((H - 110 - y) / per)), fz = Math.min(20, rowH - 6);
  x.font = "400 " + fz + "px " + F;
  items.forEach((s, i) => { const col = i < per ? 0 : 1, row = i < per ? i : i - per; let t = "· " + s; while (x.measureText(t).width > colW - 20 && t.length > 4) t = t.slice(0, -2); if (t !== "· " + s) t = t.trimEnd() + "..."; x.fillStyle = "#2a3140"; x.fillText(t, 90 + col * (colW + 20), y + rowH + row * rowH); });
  x.fillStyle = soft; x.font = "400 18px " + F; x.fillText("Gerado pelo site Trilha de IA como registro pessoal. Não é emitido nem reconhecido pelas escolas que publicaram as aulas.", 90, H - 66);
  return cv;
}
function legenda(c) {
  if (c.final) { const cs = todos(); return `Concluí todos os ${cs.length} cursos da minha Trilha para ser especialista em IA, com cerca de ${Math.round(cs.reduce((s, c) => s + (c.h || 0), 0))} horas de aulas de Harvard, MIT, Stanford, UC Berkeley e outras fontes.\n\nForam ${TRILHA.length} etapas, da computação e matemática até machine learning, deep learning, LLMs e agentes, cada uma com um projeto prático.\n\n#InteligenciaArtificial #MachineLearning #AprendizadoContinuo`; }
  const ks = (c.k || c.l).map(s => s.replace(/^(Aula|Parte|Módulo|Disciplina) \d+: /, "")).slice(0, 5);
  const tags = { "Harvard (CS50)": "#CS50 #Programacao", "MIT": "#MIT #DeepLearning", "3Blue1Brown": "#Matematica #MachineLearning", "Stanford Online": "#Stanford #MachineLearning", "Andrej Karpathy": "#LLM #IAGenerativa", "Berkeley RDI": "#AgentesDeIA #IAGenerativa", "DataTalksClub": "#MachineLearning #DataTalksClub", "Hamel Husain": "#LLMOps #IAGenerativa" }[c.i] || "";
  return `Concluí o estudo de ${c.full}, ${c.cap ? "com base " + c.cap : "com as aulas públicas de " + c.i}.\n\nOs principais temas foram: ${ks.join(", ")}.\n\nÉ mais uma etapa da minha trilha de estudos em inteligência artificial, um curso por vez.\n\n#InteligenciaArtificial ${tags} #AprendizadoContinuo`;
}
async function atualizarCert() { curCv = await desenhar(cur); $("cImg").src = curCv.toDataURL("image/png"); }
let ultimoFoco = null;
async function abrirCert(id) {
  cur = id === FINAL.id ? FINAL : C[id]; ultimoFoco = document.activeElement;
  $("cTit").textContent = "Certificado: " + cur.t; $("cNome").value = S.nome || AUTOR || "";
  $("cTxt").value = legenda(cur); $("cMsg2").textContent = ""; $("cMsg").textContent = "No celular, você também pode tocar e segurar a imagem para salvar.";
  $("ov").classList.add("show"); await atualizarCert(); $("cFechar").focus();
}
const fechar = () => { $("ov").classList.remove("show"); if (ultimoFoco) ultimoFoco.focus(); };
let rt; for (const i of ["cNome"]) $(i).addEventListener("input", () => { clearTimeout(rt); rt = setTimeout(atualizarCert, 250); });
$("cFechar").onclick = fechar;
$("ov").addEventListener("click", e => { if (e.target.id === "ov") fechar(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("ov").classList.contains("show")) fechar(); });
let dl = null;
Promise.resolve(window.claude?.use?.("downloads")).then(d => { dl = d || null; }, () => {});
$("cBaixar").onclick = () => {
  if (!curCv) return;
  const nome = "certificado-" + cur.id + ".png";
  curCv.toBlob(blob => {
    if (dl) {
      dl.save({ filename: nome, data: blob }).then(() => { $("cMsg").textContent = "Imagem salva."; }, e => { $("cMsg").textContent = e && e.code === "declined" ? "Download cancelado." : "Não deu para baixar aqui. Toque e segure a imagem para salvar."; });
    } else {
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      $("cMsg").textContent = "Se o download não começar, toque e segure a imagem para salvar.";
    }
  }, "image/png");
};
$("cCopiar").onclick = () => { const t = $("cTxt").value; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { $("cMsg2").textContent = "Texto copiado."; }, () => { $("cTxt").select(); $("cMsg2").textContent = "Selecione o texto e copie."; }); };

/* ---------- início ---------- */
load();
$("nome").value = S.nome;
render();
$("bk").value = JSON.stringify(S);
if (!salvoOk) $("bkMsg").textContent = "Este navegador não deixa salvar o progresso.";
TRILHA.forEach(t => t.c.forEach(c => { const g = got(c.id); if (g && g < c.l.length) document.querySelector(`[data-d="${c.id}"]`).open = true; }));
}
