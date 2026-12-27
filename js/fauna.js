// Vida de enfeite: cardumes debaixo d'água, bolhas e garças. Não machuca, não leva tiro e não atrapalha o caminho
"use strict";
// q: primeiro quadro na folha "peixes"; n: quantos nadam juntos; v: velocidade; f: profundidade (pixels abaixo da superfície)
const PEIXES = [
  { q: 0, n: [5, 9], v: .55, f: [20, 50], abre: [34, 12] }, { q: 0, n: [4, 7], v: .7, f: [34, 66], abre: [28, 10] },
  { q: 2, n: [1, 3], v: .45, f: [30, 62], abre: [30, 12] }, { q: 4, n: [1, 1], v: .35, f: [44, 74], abre: [0, 0] }, { q: 6, n: [1, 1], v: .3, f: [56, 80], abre: [0, 0] }
];
const VOO = [0, 1, 2, 3], VOO_Y = { 0: 0, 1: 0, 2: 13, 3: 0, 8: 0, 9: 0, 10: 8, 11: 0 }; // quanto a asa passa abaixo do corpo em cada quadro (o corpo fica na mesma altura)
const Fauna = {
  car: [], gar: [], bol: [], t: 0, prox: 0,
  comecar() {
    const m = J.mapa; this.car = []; this.gar = []; this.bol = []; this.t = 0; this.prox = 90; this.rio = !!m.rio;
    this.pocas = m.rio || m.tema === "usina" ? [] : m.aguas.filter(a => a.x1 - a.x0 >= 7 && !a.cor && !a.raso); // no tanque do Mosassauro não sobra peixe
    for (const a of this.pocas) for (let i = 0, n = a.x1 - a.x0 > 12 ? 2 : 1; i < n; i++) this.cardume(sorte(a.x0 + 2, a.x1 - 1) * T, i ? 2 : 0, a);
    if (!m.rio) return;
    for (let i = 0; i < 4; i++) this.cardume(J.cam.x + V.W * (.15 + i * .3), i % PEIXES.length);
    let k = 0; for (const o of m.objs) if (o.t === "obj" && o.n === 4) this.gar.push({ x: o.x * T + (k++ % 2 ? 20 : -18), y: o.y * T - 86, est: "parada", t: k * 40, dir: k % 2 ? 1 : -1 }); // na copa do mangue
    k = 0; for (const e of J.ents) if (e instanceof Obst && !e.alto && e.n < 2 && k++ % 2 === 0) this.gar.push({ x: e.x, y: e.y, em: e, est: "parada", t: k * 25, dir: -1 }); // em cima de pedra e tronco
  },
  cardume(x, tipo, poca) {
    const p = PEIXES[tipo], n = Math.round(sorte(p.n[0], p.n[1])), dir = Math.random() < .5 ? -1 : 1, l = [];
    for (let i = 0; i < n; i++) l.push({ dx: sorte(-p.abre[0], p.abre[0]), dy: sorte(-p.abre[1], p.abre[1]), f: Math.random() * 60 | 0 });
    this.car.push({ x, p, dir, v: p.v * sorte(.8, 1.2), fu: poca ? sorte(16, 30) : sorte(p.f[0], p.f[1]), l, susto: 0, abre: 1, poca, t: Math.random() * 99 | 0 });
  },
  bolha(x, y) { if (this.bol.length < 50) this.bol.push({ x, y, v: sorte(.4, .9), t: Math.random() * 9 | 0, g: Math.random() < .3 }); },
  perigos() { const r = []; for (const e of J.ents) if (e.perigo) { const x = e.perigo(); if (x != null) r.push(x); } return r; },
  passo() {
    if (!this.rio && !this.pocas.length) return; this.t++; const cam = J.cam, per = this.t % 4 === 0 ? this.perigos() : null;
    for (const c of this.car) {
      c.t++; if (per) for (const x of per) if (Math.abs(c.x - x) < 120) { c.dir = Math.sign(c.x - x) || 1; c.susto = 70; } // fogem de quem vem caçar: também é um aviso
      if (c.susto > 0) c.susto--; c.abre = aprox(c.abre, c.susto ? 1.5 : 1, .04); c.x += c.dir * c.v * (c.susto ? 4.5 : 1);
      if (c.poca) { const a = c.poca, m = 26; if (c.x < a.x0 * T + m) { c.x = a.x0 * T + m; c.dir = 1; } else if (c.x > (a.x1 + 1) * T - m) { c.x = (a.x1 + 1) * T - m; c.dir = -1; } }
    }
    for (const b of this.bol) { b.t++; b.y -= b.v; b.x += Math.sin(b.t * .2) * .3; } this.bol = this.bol.filter(b => b.y > J.nivel(b.x) + 4);
    if (!this.rio) return;
    this.car = this.car.filter(c => c.x > cam.x - 90 && c.x < cam.x + V.W + 260); if (this.t % 20 === 0 && this.car.length < (V.W > 400 ? 6 : 4)) this.cardume(cam.x + V.W + sorte(50, 160), Math.random() * PEIXES.length | 0);
    // garças: as pousadas levantam voo quando o bote chega perto, e um bando cruza o céu de vez em quando
    const j = J.jog; for (const g of this.gar) {
      g.t++; if (g.est === "parada") { if (g.em) { g.x = g.em.x; if (g.em.feito) g.est = "sai", g.t = 0; } if (j.x > g.x - (g.em ? 112 : 96)) { g.est = "sai"; g.t = 0; g.dir = g.em ? 1 : g.dir; } }
      else if (g.est === "sai") { if (g.em) g.x = g.em.x; if (g.t > 18) { g.est = "voa"; g.t = 0; g.vx = g.em ? 2.5 : 1.3 * g.dir + 1; g.vy = -1.5; g.y = this.pouso(g) - 10; g.em = null; } }
      else if (g.est === "voa") { g.x += g.vx; g.y += g.vy; g.vy = aprox(g.vy, -.45, .012); }
      else g.x += g.vx;
    }
    this.gar = this.gar.filter(g => g.est === "ceu" ? g.x > -60 && g.x < V.W + 60 : g.x > cam.x - 90 && (g.est !== "voa" || (g.y > cam.y - 50 && g.x < cam.x + V.W + 90)));
    if (--this.prox <= 0) { this.prox = sorte(420, 760); const dir = Math.random() < .65 ? -1 : 1, n = 2 + (Math.random() * 4 | 0), y = sorte(44, 84); for (let i = 0; i < n; i++) this.gar.push({ est: "ceu", x: (dir < 0 ? V.W + 18 : -18) - dir * i * 19 * .9, y: y + (i & 1 ? i * 5 : -i * 4), dir, vx: dir * .62, t: i * 7 }); }
  },
  pouso(g) { const e = g.em; if (!e) return g.y; const f = window.ARTE.spr.obj_rio; return e.y - (f ? f[e.n][3] : 24) + Math.sin(e.t * .05 + e.x) * 1.5 + (e.n ? 11 : 9); },
  ceu() { for (const g of this.gar) if (g.est === "ceu") { const q = 8 + VOO[(g.t >> 3) & 3]; spr("garca", q, g.x, g.y + VOO_Y[q], g.dir < 0); } },
  garcas(cam) { for (const g of this.gar) { if (g.est === "ceu" || g.x < cam.x - 50 || g.x > cam.x + V.W + 50) continue; let q, y = this.pouso(g); if (g.est === "parada") q = g.em && g.t % 260 > 170 ? 5 : 4; else if (g.est === "sai") { q = g.t < 9 ? 6 : 7; y -= g.t < 9 ? 0 : 5; } else { q = VOO[(g.t >> 2) & 3]; y += VOO_Y[q]; } spr("garca", q, g.x - cam.x, y - cam.y, (g.est === "voa" ? Math.sign(g.vx) : g.dir) < 0); } },
  agua(cam, longe) { // cardumes: os do fundo mais escuros, desenhados antes; no leito do rio, plantas e pedras
    if (longe && this.rio) for (let k = Math.floor((cam.x - 60) / 74); k * 74 < cam.x + V.W + 60; k++) { const h = (k * 7919 % 97 + 97) % 97, x = k * 74 + h % 46; if (h % 5 === 0) continue; sprAgua("obj_rio", h % 4 === 1 ? 0 : 3, x - cam.x, J.leito(x) + 6 + h % 9 - cam.y, h & 1, 2); }
    for (const c of this.car) { const fundo = c.fu > 48; if (fundo !== longe || c.x < cam.x - 110 || c.x > cam.x + V.W + 110) continue; const s = c.poca ? c.poca.y * T + 5 : J.nivel(c.x, true); for (const p of c.l) sprAgua("peixes", c.p.q + (((c.t + p.f) >> (c.susto ? 2 : 3)) & 1), c.x + p.dx * c.abre - cam.x, Math.min(this.rio ? J.leito(c.x + p.dx) - 3 : 1e9, s + Math.max(16, c.fu + p.dy * c.abre + Math.sin((c.t + p.f) * .05) * 2)) - cam.y, c.dir < 0, fundo ? 4 : 3); }
  },
  bolhas(cam) { const c = V.c; for (const b of this.bol) { const x = Math.round(b.x - cam.x), y = Math.round(b.y - cam.y); c.fillStyle = "#aceaea"; if (b.g) { c.fillRect(x, y, 3, 1); c.fillRect(x, y + 2, 3, 1); c.fillRect(x, y, 1, 3); c.fillRect(x + 2, y, 1, 3); } else c.fillRect(x, y, 2, 2); } }
};
