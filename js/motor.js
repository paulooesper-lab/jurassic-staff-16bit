// Motor: tela, sprites, letras, controles, câmera e desenho da fase
"use strict";
const V = { W: 400, H: 224, cv: null, c: null, q: 0, escala: 1 };
const IM = {}; // imagens carregadas
const lim = (v, a, b) => v < a ? a : v > b ? b : v, sorte = (a, b) => a + Math.random() * (b - a), escolha = a => a[Math.random() * a.length | 0], aprox = (v, a, p) => v < a ? Math.min(a, v + p) : Math.max(a, v - p);
// tom: a fase inteira muda de paleta (noite, pôr do sol) sem precisar de outra arte
const TINGIDAS = {}; function tingida(nome, cor) { const id = nome + cor; if (TINGIDAS[id]) return TINGIDAS[id]; const i = IM[nome]; if (!i) return null; const [c, x] = novaTela(i.width, i.height); x.drawImage(i, 0, 0); x.globalCompositeOperation = "multiply"; x.fillStyle = cor; x.fillRect(0, 0, i.width, i.height); x.globalCompositeOperation = "destination-in"; x.drawImage(i, 0, 0); return TINGIDAS[id] = c; }
const IMT = n => V.tom ? tingida(n, V.tom) : IM[n];
const novaTela = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, w); c.height = Math.max(1, h); const x = c.getContext("2d", { willReadFrequently: false }); x.imageSmoothingEnabled = false; return [c, x]; };

// ---------------------------------------------------------------- carregar
function carregar(nome, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IM[nome] = i; r(true); }; i.onerror = () => { console.warn("sem arte:", src); r(false); }; i.src = src; }); }
async function carregarTudo(prog) {
  const L = []; const s = window.ARTE;
  for (const n in s.spr) L.push([n, n.startsWith("obj_") ? `img/cen/${n}.png` : `img/spr/${n}.png`]);
  for (const n in s.terra) L.push(["terra_" + n, `img/cen/terra_${n}.png`]);
  for (const n in s.cen) L.push([n, /^(fundo|meio|cenario|raio)/.test(n) ? `img/cen/${n}.png` : `img/tela/${n}.png`]);
  L.push(["retratos", "img/tela/retratos.png"]);
  let f = 0; await Promise.all(L.map(([n, a]) => carregar(n, a + "?v=" + (window.VERSAO || 1)).then(() => { f++; prog && prog(f / L.length); })));
}

// ---------------------------------------------------------------- letras 5x7 (maiúsculas + acentos)
const Letra = (() => {
  const F = "0000000000|00005F0000|0007000700|147F147F14|242A7F2A12|2313086462|3649562050|0008070300|001C224100|0041221C00|2A1C7F1C2A|08083E0808|0080703000|0808080808|0000606000|2010080402|3E5149453E|00427F4000|7249494946|2141494D33|1814127F10|2745454539|3C4A494931|4121110907|3649494936|464949291E|0000140000|0040340000|0008142241|1414141414|0041221408|0201590906|3E415D594E|7C1211127C|7F49494936|3E41414122|7F4141413E|7F49494941|7F09090901|3E41415173|7F0808087F|00417F4100|2040413F01|7F08142241|7F40404040|7F021C027F|7F0408107F|3E4141413E|7F09090906|3E4151215E|7F09192946|2649494932|03017F0103|3F4040403F|1F2040201F|3F4038403F|6314081463|0304780403|6159494D43".split("|");
  const AC = { "\u0301": [[3, -2], [2, -1]], "\u0300": [[1, -2], [2, -1]], "\u0302": [[2, -2], [1, -1], [3, -1]], "\u0303": [[1, -1], [2, -2], [3, -1], [4, -2]], "\u0327": [[2, 7], [3, 8]] };
  const cache = new Map();
  const COR = { branco: ["#ffffff", "#acacce"], ouro: ["#ffeea8", "#ffac34", "#ce7400"], azul: ["#cef0ff", "#74ace8"], verm: ["#ffce90", "#ff5734", "#ac1f1f"], verde: ["#eaffac", "#74ce57", "#349034"], cinza: ["#90909c", "#74747f"], preto: ["#000", "#000"] };
  function fazer(s, cor, grosso) {
    const cs = [...s.toUpperCase().normalize("NFD")], pt = []; let x = 1, av = grosso ? 8 : 6, base = 1;
    for (const ch of cs) {
      if (AC[ch]) { for (const [a, b] of AC[ch]) { pt.push([base + a, b]); if (grosso) pt.push([base + a + 1, b]); } continue; }
      if (ch.charCodeAt(0) >= 0x300 && ch.charCodeAt(0) < 0x370) continue;
      const g = F[ch.charCodeAt(0) - 32]; base = x; if (g) for (let i = 0; i < 5; i++) { const b = parseInt(g.substr(i * 2, 2), 16); for (let y = 0; y < 8; y++) if (b >> y & 1) { pt.push([x + i, y]); if (grosso) pt.push([x + i + 1, y]); } } x += av;
    }
    const [c, k] = novaTela(x + 1, 13), C = COR[cor] || COR.branco; k.fillStyle = "#000010";
    for (const [a, b] of pt) { k.fillRect(a - 1, b + 2, 3, 3); }
    for (const [a, b] of pt) { k.fillStyle = C[lim(Math.floor((b + 1) / 8 * C.length), 0, C.length - 1)]; k.fillRect(a, b + 3, 1, 1); }
    return c;
  }
  return {
    larg: (s, g) => [...s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")].length * (g ? 8 : 6) + 2,
    pôr(s, x, y, cor, g, alinha) { s = String(s); const id = s + "|" + cor + "|" + (g ? 1 : 0); let c = cache.get(id); if (!c) { if (cache.size > 400) cache.clear(); c = fazer(s, cor || "branco", g); cache.set(id, c); } if (alinha === "c") x -= c.width / 2; else if (alinha === "d") x -= c.width; V.c.drawImage(c, Math.round(x), Math.round(y) - 3); return c.width; },
    quebra(s, n) { const r = []; let l = ""; for (const p of s.split(" ")) { if ((l + " " + p).trim().length > n) { r.push(l); l = p; } else l = (l + " " + p).trim(); } if (l) r.push(l); return r; }
  };
})();
const txt = (s, x, y, cor, g, a) => Letra.pôr(T_(s), x, y, cor, g, a);

// ---------------------------------------------------------------- sprites
const tintas = {};
function sombra(nome) { const id = nome + "_s" + (V.tom || ""); if (tintas[id]) return tintas[id]; const i = IMT(nome); if (!i) return null; const [c, x] = novaTela(i.width, i.height); x.drawImage(i, 0, 0); x.globalCompositeOperation = "source-atop"; x.fillStyle = "rgba(2,8,28,.34)"; x.fillRect(0, 0, i.width, i.height); return tintas[id] = c; } // enfeites de trás mais escuros que o caminho
function tinta(nome, cor) { const id = nome + cor; if (tintas[id]) return tintas[id]; const i = IM[nome]; if (!i) return null; const [c, x] = novaTela(i.width, i.height); x.drawImage(i, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = cor; x.fillRect(0, 0, i.width, i.height); return tintas[id] = c; }
// x,y = pés. o: {tinta, alfa, giro, topo (y é o topo), esc}
function spr(nome, q, x, y, vira, o) {
  const A = window.ARTE.spr[nome], im = V.tinta ? tinta(nome, V.tinta) : V.sombra ? sombra(nome) : o && o.tinta ? tinta(nome, o.tinta) : IMT(nome); if (!A || !im) return; const f = A[q]; if (!f) return;
  const c = V.c; x = Math.round(x); y = Math.round(y); const oy = o && o.topo ? 0 : f[5];
  if (!vira && !(o && (o.giro || o.alfa != null || o.esc))) { c.drawImage(im, f[0], f[1], f[2], f[3], x - f[4], y - oy, f[2], f[3]); return; }
  c.save(); if (o && o.alfa != null) c.globalAlpha = o.alfa; c.translate(x, y);
  if (o && o.giro) { c.translate(0, -f[3] / 2); c.rotate(o.giro); c.translate(0, f[3] / 2); } if (o && o.esc) c.scale(o.esc, o.esc); if (vira) c.scale(-1, 1);
  c.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -oy, f[2], f[3]); c.restore();
}
// debaixo d'água: a mesma arte com filtro azul (mais forte no fundo), ondulando em faixas como nos jogos de 16 bits
const FILTRO = [null, "rgba(18,92,116,.42)", "rgba(12,62,84,.62)", "rgba(20,104,128,.24)", "rgba(14,72,94,.44)"]; // bicho grande, planta do fundo, peixe perto, peixe fundo
function submersa(nome, n) { const id = nome + "_a" + n; if (tintas[id]) return tintas[id]; const i = IM[nome]; if (!i) return null; const [c, x] = novaTela(i.width, i.height); x.drawImage(i, 0, 0); x.globalCompositeOperation = "source-atop"; x.fillStyle = FILTRO[n]; x.fillRect(0, 0, i.width, i.height); return tintas[id] = c; }
function sprAgua(nome, q, x, y, vira, n, branco) {
  const A = window.ARTE.spr[nome], im = branco ? tinta(nome, "#fff") : submersa(nome, n || 1); if (!A || !im || !A[q]) return; const f = A[q], c = V.c, F = 3; x = Math.round(x); y = Math.round(y) - f[5]; if (y > V.H || x < -f[2] - 8 || x > V.W + f[2] + 8) return;
  c.save(); c.translate(x, y); if (vira) c.scale(-1, 1); for (let k = 0; k < f[3] && y + k < V.H; k += F) { const h = Math.min(F, f[3] - k); c.drawImage(im, f[0], f[1] + k, f[2], h, -f[4] + Math.round(Math.sin((y + k) * .13 + J.t * .09) * 1.3), k, f[2], h); } c.restore();
}
const HALO = { cor: window.CELULAR ? "#a8dcf0" : "#0c1020" };
function realce(e, cam) { V.tinta = HALO.cor; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) e.desenhar({ x: cam.x + a, y: cam.y + b }); V.tinta = null; e.desenhar(cam); } // contorno de 1 pixel para o jogador não sumir no cenário
const tam = (nome, q) => { const f = window.ARTE.spr[nome] && window.ARTE.spr[nome][q]; return f ? [f[2], f[3]] : [16, 16]; };
function caixa(x, y, w, h, cor, borda) { const c = V.c; c.fillStyle = cor || "#000820"; c.fillRect(x, y, w, h); c.fillStyle = borda || "#ce9034"; c.fillRect(x, y, w, 1); c.fillRect(x, y + h - 1, w, 1); c.fillRect(x, y, 1, h); c.fillRect(x + w - 1, y, 1, h); }
let XADREZ = {};
function xadrez(n, cor) { const id = n + cor; if (XADREZ[id]) return XADREZ[id]; const [c, x] = novaTela(4, 4), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; x.fillStyle = cor; for (let i = 0; i < 16; i++) if (B[i] < n) x.fillRect(i % 4, i >> 2, 1, 1); return XADREZ[id] = V.c.createPattern(c, "repeat"); }

// ---------------------------------------------------------------- controles
const Ctl = {
  k: { esq: 0, dir: 0, cima: 0, baixo: 0, a: 0, b: 0, c: 0, st: 0 }, ant: {}, ap: {}, tec: {}, toque: {}, pulso: {}, pad: {}, mouse: { x: 0, y: 0, visto: 0, esq: 0, dir: 0, pe: 0, pd: 0, roda: 0 }, // pulso: toque tão rápido que começou e acabou entre dois quadros
  robo: null, ultimo: "tec",
  MAPA: { ArrowLeft: "esq", ArrowRight: "dir", ArrowUp: "cima", ArrowDown: "baixo", KeyA: "esq", KeyD: "dir", KeyW: "cima", KeyS: "baixo", KeyZ: "a", KeyX: "b", KeyC: "c", KeyJ: "a", KeyK: "b", KeyL: "c", Space: "c", Enter: "st", Escape: "st", KeyP: "st", ShiftLeft: "a", ShiftRight: "a" },
  iniciar() {
    addEventListener("keydown", e => { const k = this.MAPA[e.code]; if (e.ctrlKey || e.metaKey || e.altKey) return; if (k) { this.tec[e.code] = 1; if (!e.repeat) this.pulso[k] = 1; this.ultimo = "tec"; e.preventDefault(); Som.iniciar(); } });
    addEventListener("keyup", e => { delete this.tec[e.code]; }); addEventListener("blur", () => { this.tec = {}; this.toque = {}; });
  },
  ler() {
    const n = { esq: 0, dir: 0, cima: 0, baixo: 0, a: 0, b: 0, c: 0, st: 0 };
    for (const t in this.tec) n[this.MAPA[t]] = 1; for (const t in this.toque) if (this.toque[t]) n[t] = 1; for (const t in this.pulso) n[t] = 1; this.pulso = {};
    let gp = null; if (!this.semPad) try { gp = navigator.getGamepads ? [...navigator.getGamepads()].find(p => p) : null; } catch (e) { this.semPad = 1; }
    if (gp) { const b = i => gp.buttons[i] && gp.buttons[i].pressed, x = gp.axes[0] || 0, y = gp.axes[1] || 0; if (b(14) || x < -.4) n.esq = 1; if (b(15) || x > .4) n.dir = 1; if (b(12) || y < -.5) n.cima = 1; if (b(13) || y > .5) n.baixo = 1; if (b(2) || b(4)) n.a = 1; if (b(3) || b(5) || b(1)) n.b = 1; if (b(0)) n.c = 1; if (b(9)) n.st = 1; }
    const M = this.mouse; if (M.visto > 0) M.visto--; if (J.ativo && (M.esq || M.pe || M.dir || M.pd)) { const rap = J.camp === "raptor"; n.mouse = 1; if (M.esq || M.pe) n[rap ? "a" : "b"] = 1; if (M.dir || M.pd) n[rap ? "b" : "a"] = 1; } M.pe = M.pd = 0; // esquerdo: atira ou morde; direito: troca a arma ou chuta
    if (this.robo) Object.assign(n, this.robo);
    if (n.esq && n.dir) n.esq = n.dir = 0;
    for (const t in n) this.ap[t] = n[t] && !this.k[t] ? 1 : 0; this.k = n; return n;
  },
  miraMouse(x, y) { return [this.mouse.x + J.cam.x - x, this.mouse.y + J.cam.y - y]; }, // do ponto dado até o cursor, em pixels da fase
  ligarMouse(cv, jogando) { // cv: tela do jogo; jogando(): true só durante a fase
    const M = this.mouse, onde = e => { const r = cv.getBoundingClientRect(); M.x = (e.clientX - r.left) / r.width * V.W; M.y = (e.clientY - r.top) / r.height * V.H; M.visto = 600; }; let soma = 0, ult = -999, ant = 0;
    addEventListener("pointermove", e => { if (e.pointerType !== "touch") onde(e); });
    cv.addEventListener("pointerdown", e => { if (e.pointerType === "touch" || !jogando()) return; onde(e); this.ultimo = "tec"; if (e.button === 0) M.esq = M.pe = 1; else if (e.button === 2) M.dir = M.pd = 1; });
    const solta = e => { if (!e || e.type !== "pointerup") M.esq = M.dir = 0; else if (e.button === 0) M.esq = 0; else if (e.button === 2) M.dir = 0; }; addEventListener("pointerup", solta); addEventListener("pointercancel", solta); addEventListener("blur", solta);
    // com um botão já apertado, o segundo só aparece em mousedown/mouseup
    cv.addEventListener("mousedown", e => { if (jogando() && e.buttons === 3) { if (e.button === 0) M.esq = M.pe = 1; else if (e.button === 2) M.dir = M.pd = 1; } }); addEventListener("mouseup", e => { if (e.button === 0) M.esq = 0; else if (e.button === 2) M.dir = 0; });
    cv.addEventListener("contextmenu", e => e.preventDefault());
    cv.addEventListener("wheel", e => { if (!jogando()) return; e.preventDefault(); const n = e.timeStamp; if (n - ult < 140) return; if (n - ant > 300) soma = 0; ant = n; soma += e.deltaMode ? e.deltaY * 40 : e.deltaY; if (Math.abs(soma) >= 50) { M.roda = Math.sign(soma); soma = 0; ult = n; } }, { passive: false });
  },
  qualquer() { const a = this.ap; return a.a || a.b || a.c || a.st; },
  vibra(ms) { if (OPC.vibrar && this.ultimo === "toque" && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }
};

// ---------------------------------------------------------------- tela
function ajustar() {
  const cx = V.caixa, w = cx.clientWidth || innerWidth, h = cx.clientHeight || innerHeight; let W = 320;
  if (!OPC.tela) W = lim(Math.round(224 * w / h / 2) * 2, 320, 480);
  V.W = W; V.cv.width = W; V.cv.height = V.H; V.c.imageSmoothingEnabled = false;
  let e = Math.min(w / W, h / V.H); if (!window.CELULAR && e >= 2 && Math.floor(e) / e > .93) e = Math.floor(e); V.escala = e;
  V.cv.style.width = Math.round(W * e) + "px"; V.cv.style.height = Math.round(V.H * e) + "px"; V.caixa.classList.toggle("crt", !!OPC.crt); V.caixa.style.setProperty("--px", e + "px");
}

// ---------------------------------------------------------------- cenário pré-desenhado
const ruido1 = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
class Cenario {
  constructor(m) {
    this.m = m; this.t = m.tema; this.ch = []; this.L = 256; this.tr = window.ARTE.terra[this.t]; this.im = m.tom ? tingida("terra_" + this.t, m.tom) : IM["terra_" + this.t]; this.f1 = m.f1 || null; this.barco = 0;
    const n = m.w * m.h, d = this.d = new Uint8Array(n).fill(9), f = [];
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.g[m.i(x, y)] !== CHEIO) { d[m.i(x, y)] = 0; f.push(x, y); }
    for (let k = 0; k < f.length; k += 2) { const x = f[k], y = f[k + 1], v = d[m.i(x, y)]; if (v > 6) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (m.em(x + a, y + b) && d[m.i(x + a, y + b)] > v + 1) { d[m.i(x + a, y + b)] = v + 1; f.push(x + a, y + b); } }
    const pat = (im, tr) => { if (!im) return null; const [c, x] = novaTela(tr.w, tr.h); x.drawImage(im, 0, 0); return c; }; this.pat = pat(this.im, this.tr);
    if (m.fora) { const F = m.fora, tr = window.ARTE.terra[F.terra], im = tingida("terra_" + F.terra, F.tom); this.fora = { tr, im, pat: pat(im, tr) }; } // área externa: outro piso, outro fundo
  }
  pedaco(i) {
    if (this.ch[i]) return this.ch[i];
    const m = this.m, L = this.L, [cv, c] = novaTela(L, m.h * T), x0 = i * L / T, F = m.fora && x0 >= m.fora.x0 ? this.fora : this, tr = F.tr, cheio = (x, y) => x < 0 || x >= m.w || y >= m.h || (y >= 0 && m.g[m.i(x, y)] === CHEIO), sol = (x, y) => cheio(x, y) || (m.em(x, y) && m.g[m.i(x, y)] === RAMPA);
    // miolo
    c.save(); c.translate(-i * L, 0); c.beginPath();
    for (let y = 0; y < m.h; y++) for (let x = x0; x < x0 + 16 && x < m.w; x++) { const g = m.g[m.i(x, y)]; if (g === CHEIO) c.rect(x * T, y * T, T, T); else if (g === RAMPA) { const k = m.i(x, y); c.moveTo(x * T, (y + 1) * T); c.lineTo(x * T, (y + 1) * T - m.hl[k]); c.lineTo((x + 1) * T, (y + 1) * T - m.hr[k]); c.lineTo((x + 1) * T, (y + 1) * T); c.closePath(); } }
    c.fillStyle = F.pat ? c.createPattern(F.pat, "repeat") : "#555"; c.fill();
    // sombra por profundidade
    for (let y = 0; y < m.h; y++) for (let x = x0; x < x0 + 16 && x < m.w; x++) { const v = this.d[m.i(x, y)]; if (m.g[m.i(x, y)] === CHEIO && v >= 2) { const s = [0, 0, 4, 8, 12, 16][Math.min(5, v)]; c.fillStyle = xadrez(s, "#05060c"); c.fillRect(x * T, y * T, T, T); } }
    // bordas laterais e de baixo
    for (let y = 0; y < m.h; y++) for (let x = x0; x < x0 + 16 && x < m.w; x++) {
      if (m.g[m.i(x, y)] !== CHEIO) continue; const X = x * T, Y = y * T;
      if (m.duro) { if (!sol(x - 1, y)) { c.fillStyle = "rgba(255,255,255,.22)"; c.fillRect(X, Y, 1, T); } if (!sol(x + 1, y)) { c.fillStyle = "rgba(0,0,0,.5)"; c.fillRect(X + T - 2, Y, 2, T); } if (!sol(x, y + 1)) { c.fillStyle = "rgba(0,0,0,.55)"; c.fillRect(X, Y + T - 3, T, 3); } continue; }
      for (let k = 0; k < T; k += 2) {
        if (!sol(x - 1, y)) { const e = Math.floor(ruido1(x * 31 + (Y + k) * 7) * 3.4); c.clearRect(X, Y + k, e, 2); c.fillStyle = "rgba(255,240,200,.16)"; c.fillRect(X + e, Y + k, 1, 2); }
        if (!sol(x + 1, y)) { const e = Math.floor(ruido1(x * 17 + (Y + k) * 5) * 3.4); c.clearRect(X + T - e, Y + k, e, 2); c.fillStyle = "rgba(0,0,0,.45)"; c.fillRect(X + T - e - 2, Y + k, 2, 2); }
        if (!sol(x, y + 1)) { const e = Math.floor(ruido1((X + k) * 13 + y * 3) * 5); c.clearRect(X + k, Y + T - e, 2, e); c.fillStyle = "rgba(0,0,0,.5)"; c.fillRect(X + k, Y + T - e - 3, 2, 3); }
      }
    }
    // faixa de cima (grama, piso, lama...)
    if (F.im) for (let y = 0; y < m.h; y++) for (let x = Math.max(0, x0 - 0); x < x0 + 16 && x < m.w; x++) {
      const k = m.i(x, y), g = m.g[k]; if (!(g === RAMPA || (g === CHEIO && !sol(x, y - 1)))) continue;
      if (g === RAMPA && y > 0 && m.g[k - m.w] === CHEIO) continue;
      for (let p = 0; p < T; p++) { const wx = x * T + p, s = g === CHEIO ? y * T : Math.round(m.topo(x, y, wx)); c.drawImage(F.im, wx % tr.w, tr.ty, 1, tr.th, wx, s - tr.sobe, 1, tr.th); }
    }
    c.restore(); return this.ch[i] = cv;
  }
  objeto(o, cam) { const n = "obj_" + (o.f || this.t), f = window.ARTE.spr[n]; if (!f || !f[o.n]) return; const x = o.x * T - cam.x, w = f[o.n][2]; if (x + w < -20 || x - w > V.W + 20) return; if (o.topo) spr(n, o.n, x, o.y * T - cam.y, o.vira, { topo: true }); else spr(n, o.n, x, o.y * T - cam.y + 3, o.vira); }
  fundo(cam, t) {
    if (this.m.nado) return Mar.fundo(cam, t); V.tom = this.m.tom; const F = this.m.fora, X = F ? Math.round(F.x0 * T - cam.x) : 1e9;
    if (X >= V.W) this.fundo0(cam, t); else if (X <= 0) this.fundo0(cam, t, F.fundo); else { const c = V.c; c.save(); c.beginPath(); c.rect(0, 0, X, V.H); c.clip(); this.fundo0(cam, t); c.restore(); c.save(); c.beginPath(); c.rect(X, 0, V.W - X, V.H); c.clip(); this.fundo0(cam, t, F.fundo); c.restore(); } V.tom = null;
  }
  fundo0(cam, t, fora) {
    const c = V.c, m = this.m, fx = (im, v, dy, H) => { if (!im) return; const w = im.width; let x = -((cam.x * v) % w); if (x > 0) x -= w; for (; x < V.W; x += w) c.drawImage(im, Math.round(x), Math.round(dy)); };
    const mv = Math.max(1, m.h * T - V.H), p = lim(cam.y / mv, 0, 1); const n = fora || this.f1 || "fundo_" + this.t, ar = this.t === "estrada" || !!fora, r = J.relamp, dy = -p * 32 - (fora ? 6 : 0); fx(IMT(n), .22, dy); if (r > 0 && IM["raio_" + n]) { c.globalAlpha = ar ? Math.min(.75, r / 22) : r > 17 ? 1 : r > 14 ? .2 : r > 8 ? .85 : r / 14; fx(IM["raio_" + n], .22, dy); c.globalAlpha = 1; if (ar && r > 6) { const f = window.ARTE.spr.raios[J.raioQ], x = Math.round((.08 + J.raioX * .84) * V.W); c.save(); c.beginPath(); c.rect(0, 0, V.W, (fora ? 78 : 104) - p * 32); c.clip(); c.globalAlpha = r > 14 ? 1 : r / 14; spr("raios", J.raioQ, x, -p * 32 - 6, J.raioX > .5, { topo: true, alfa: c.globalAlpha }); c.restore(); } } if (!this.f1 && !fora) fx(IMT("meio_" + this.t), .5, 6 - p * 26);
  }
  fosso(o, cam) { const c = V.c, x = o.x0 * T - cam.x, w = (o.x1 + 1 - o.x0) * T, y = o.y * T - cam.y; if (x > V.W || x + w < 0) return; const dx = cam.x & 3, dy = cam.y & 3; c.save(); c.translate(-dx, -dy); for (let k = 0; y + k * 8 < V.H; k++) { c.fillStyle = k > 9 ? "#05060c" : xadrez(5 + k, "#05060c"); c.fillRect(x + dx, y + k * 8 + dy, w, 8); } c.restore(); }
  atras(cam) { V.tom = this.m.tom; for (const o of this.m.objs) if (o.t === "fosso") this.fosso(o, cam); V.sombra = true; for (const o of this.m.objs) if (o.t === "obj" && !o.frente) this.objeto(o, cam); V.sombra = false; V.tom = null; }
  frente(cam) { V.tom = this.m.tom; for (const o of this.m.objs) if (o.t === "obj" && o.frente) this.objeto(o, cam); V.tom = null; }
  luzes(cam) { // à noite, os postes acendem
    if (this.m.fora) { const f = window.ARTE.spr.obj_cais; if (f) for (const o of this.m.objs) { if (o.f !== "cais" || o.n !== 3 && o.n !== 7) continue; const x = o.x * T - cam.x, y = o.y * T - cam.y - f[o.n][3] + 12; if (x < -60 || x > V.W + 60) continue; if (o.n === 3) { halo(x - 12, y, 30, "#ffd078"); halo(x + 12, y, 30, "#ffd078"); } else { const g = (J.t + o.x * 9) % 48; if (g < 30) halo(x + Math.round(Math.cos(g * .21) * 10), y, 14 + (g < 15 ? g : 30 - g), "#ff8a34"); } } return; }
    const f = window.ARTE.spr["obj_" + this.t]; if (!f) return; if (this.m.acesas) { for (const o of this.m.objs) { const L = o.t === "obj" && !o.f && this.m.acesas[o.n]; if (!L || Math.abs(o.x * T - cam.x - V.W / 2) > V.W / 2 + 110) continue; for (const [dx, dy, r] of L) halo(o.x * T - cam.x + dx, o.y * T - cam.y + 3 + dy, r, "#ffc857"); } return; } if (!this.m.noite) return; for (const o of this.m.objs) { if (o.t !== "obj" || o.n !== 3) continue; const x = o.x * T - cam.x, y = o.y * T - cam.y - f[3][3] + 8; if (x < -60 || x > V.W + 60) continue; halo(x, y, 34); }
  }
  repete(n, f, x0, x1, y, cam, alt) { const A = window.ARTE.spr[n], im = IMT(n); if (!A || !im) return; const q = A[f], c = V.c, m2 = 3; let x = Math.max(x0, x0 + Math.floor((cam.x - x0) / (q[2] - m2 * 2)) * (q[2] - m2 * 2)); for (; x < x1 && x - cam.x < V.W; x += q[2] - m2 * 2) { const w = Math.min(q[2] - m2 * 2, x1 - x); c.drawImage(im, q[0] + m2, q[1], w, q[3], Math.round(x - cam.x), Math.round(y - cam.y - (alt || 0)), w, q[3]); } }
  chao(cam) {
    const c = V.c, a = Math.floor(cam.x / this.L), b = Math.floor((cam.x + V.W) / this.L), m = this.m, sy = Math.round(cam.y);
    for (const o of m.objs) {
      if (o.t === "escada") { if (o.x * T - cam.x < -20 || o.x * T - cam.x > V.W) continue; const f = window.ARTE.spr.extra, q = f && f[m.duro ? 5 : 4]; if (!q) continue; for (let y = o.y0 * T; y < (o.y1 + 1) * T; y += q[3]) { const h = Math.min(q[3], (o.y1 + 1) * T - y); c.drawImage(IM.extra, q[0], q[1], q[2], h, Math.round(o.x * T + 8 - q[2] / 2 - cam.x), Math.round(y - cam.y), q[2], h); } }
      else if (o.t === "cipo") { this.repete("extra", m.duro ? 3 : 2, o.x0 * T, (o.x1 + 1) * T, o.y * T + 2, cam); if (m.duro) { const c = V.c, x = o.x0 * T - cam.x, w = (o.x1 + 1 - o.x0) * T, y = o.y * T + 3 - cam.y; c.fillStyle = "#1a1408"; c.fillRect(x, y - 1, w, 4); c.fillStyle = "#ffce34"; c.fillRect(x, y, w, 2); } }
      else if (o.t === "espinho") { const q = window.ARTE.spr.extra; if (q) this.repete("extra", o.osso ? 1 : 0, o.x0 * T, (o.x1 + 1) * T, (o.y + 1) * T + 2, cam, q[o.osso ? 1 : 0][3]); }
    }
    for (let i = Math.max(0, a); i <= b && i * this.L < m.w * T; i++) c.drawImage(this.pedaco(i), Math.round(i * this.L - cam.x), -sy);
    V.tom = m.tom; for (const p of m.plats) this.plataforma(p, cam); V.tom = null;
  }
  plataforma(p, cam) {
    if (p.arte === "nada") return; const X = p.x * T - cam.x, W = p.w * T; if (X + W < -8 || X > V.W + 8) return;
    const tm = p.arte || this.t, q = PLAT_Q[tm], n = "obj_" + tm, A = window.ARTE.spr[n], im = IMT(n); if (!A || !im || !A[q]) { V.c.fillStyle = "#765"; V.c.fillRect(X, p.y * T - cam.y, W, 6); return; }
    if (p.ate == null) { let y = p.y + 1; const cx = Math.floor(p.x + p.w / 2); while (y < this.m.h && this.m.g[this.m.i(cx, y)] !== CHEIO) y++; p.ate = (y - p.y) * T + (SOBRA[tm] || 0) + 2; }
    this.tira(im, A[q], X, p.y * T - cam.y - (SOBRA[tm] || 0), W, p.ate);
  }
  tira(im, f, X, Y, W, ate) { // peça esticada em 3 partes, com o meio repetido e espelhado
    if (ate && ate < f[3]) f = [f[0], f[1], f[2], ate]; const c = V.c, b = Math.min(Math.floor(f[2] * .28), W >> 1), mi = f[2] - b * 2; X = Math.round(X); Y = Math.round(Y); c.drawImage(im, f[0], f[1], b, f[3], X, Y, b, f[3]);
    let x = X + b, r = W - b * 2, i = 0; while (r > 0) { const w = Math.min(mi, r); c.drawImage(im, f[0] + b, f[1], w, f[3], x, Y, w, f[3]); x += w; r -= w; i++; } c.drawImage(im, f[0] + f[2] - b, f[1], b, f[3], X + W - b, Y, b, f[3]);
  }
  agua(cam, t) {
    const c = V.c, base = { caverna: ["#0c2a5a", "#34acce", "#74e8ff"], usina: ["#1f3a1f", "#57ac34", "#ceff57"], rio: ["#0c3444", "#347490", "#aceaea"], vale: ["#24381c", "#577a34", "#a8ce74"], figueira: ["#3a2412", "#74522a", "#ac8a57"] }[this.t] || ["#0c3444", "#347490", "#aceaea"];
    for (const a of this.m.aguas) { const cor = a.cor || this.m.cor || base, x0 = Math.max(0, Math.round(a.x0 * T - cam.x)), x1 = Math.min(V.W, Math.round((a.x1 + 1) * T - cam.x)), y = Math.round(a.y * T - cam.y) + 5; if (x1 <= x0 || y > V.H) continue; c.globalAlpha = a.raso ? .6 : .72; c.fillStyle = cor[0]; c.fillRect(x0, y + 2, x1 - x0, a.raso ? a.raso - 2 : V.H - y); c.globalAlpha = 1; for (let x = x0; x < x1; x += 2) { const wx = x + Math.round(cam.x), o = Math.round(Math.sin(wx * .09 + t * .06) * 1.4 + Math.sin(wx * .031 - t * .035) * 1.2); c.fillStyle = cor[2]; c.fillRect(x, y + o, 2, 1); c.fillStyle = cor[1]; c.fillRect(x, y + o + 1, 2, 2); if (!a.raso && ((wx >> 1) * 7 + (t >> 4) * 3) % 23 === 0) { c.fillStyle = cor[1]; c.fillRect(x, y + 9 + (wx * 5 % 17), 4, 1); } } }
  }
}
const HALOS = {}; function halo(x, y, r, cor) { // luz em pontilhado, como no console
  const id = r + (cor || ""); let h = HALOS[id]; if (!h) { const [c, k] = novaTela(r * 2, r * 2), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; k.fillStyle = cor || "#ffee90"; for (let b = 0; b < r * 2; b++) for (let a = 0; a < r * 2; a++) { const d = 1 - Math.hypot(a - r, b - r) / r; if (d > 0 && B[(a & 3) + (b & 3) * 4] < d * d * 13) k.fillRect(a, b, 1, 1); } h = HALOS[id] = c; } V.c.drawImage(h, Math.round(x - r), Math.round(y - r));
}
const PLAT_Q = { selva: 3, usina: 2, rio: 2, caverna: 3, canion: 1, estrada: 3, centro: 0, vale: 1, avenida: 1, figueira: 1, lagoa: 1, cais: 2, resort: 1 }; // peça da folha de objetos usada como plataforma
// quantos pixels da arte da plataforma ficam acima da linha de pisar
const SOBRA = { cais: 1, resort: 1, vale: 19, avenida: 3, figueira: 4, lagoa: 4, selva: 4, usina: 2, rio: 2, caverna: 2, canion: 2, centro: 2, estrada: 3 };
