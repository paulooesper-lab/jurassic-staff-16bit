// Fase submarina: água, luz, mergulhador, oxigênio, correnteza, Archelon, dunkleosteus e o mosassauro
"use strict";
const Mar = {
  bol: [], car: [], t: 0,
  comecar(m) {
    this.m = m; this.bol = []; this.t = 0; this.sup = m.nivel * T; this.car = []; let s = 7; const r = () => (s = (s * 73 + 41) % 997) / 997;
    for (let x = 14; x < m.w - 10; x += 11 + r() * 8) { const [q, n] = [[0, 8], [0, 6], [2, 6], [2, 5], [4, 3], [6, 3], [8, 2], [10, 2]][Math.floor(r() * 8)], /* peixes de água salgada: cirurgião, borboleta, anjo, papagaio, barracuda e atum */ y = m.nivel + 5 + r() * (m.h - m.nivel - 14); if (m.cheio(x * T, y * T)) continue; const l = []; for (let i = 0; i < n; i++) l.push([(r() - .5) * 60, (r() - .5) * 26, r() * 60 | 0]); this.car.push({ x: x * T, ini: x * T, y: y * T, q, l, dir: r() < .5 ? -1 : 1, v: .4 + r() * .4, susto: 0 }); }
  },
  bolha(x, y, g) { if (this.bol.length < 90) this.bol.push({ x, y, v: sorte(.5, 1.1), t: Math.random() * 9 | 0, g: g == null ? Math.random() < .3 : g }); },
  passo() {
    this.t++; const m = this.m, j = J.jog; for (const b of this.bol) { b.t++; b.y -= b.v; b.x += Math.sin(b.t * .2) * .35; for (const z of m.correntes) if (this.em(z, b.x, b.y)) b.x += z.vx * .7; } this.bol = this.bol.filter(b => b.y > this.sup + 3 && b.t < 420 && !m.cheio(b.x, b.y));
    const mo = J.mosa; for (const c of this.car) { if (Math.abs(c.x - J.cam.x - V.W / 2) > V.W) continue; const a = mo && mo.est === "bote" && Math.abs(mo.x - c.x) < 260 ? mo : Math.hypot(j.x - c.x, j.y - c.y) < 46 ? j : null; if (a) { c.susto = 60; c.dir = Math.sign(c.x - a.x) || 1; } if (c.susto > 0) c.susto--; const nx = c.x + c.dir * c.v * (c.susto ? 4 : 1); if (m.cheio(nx + c.dir * 34, c.y) || (!c.susto && Math.abs(nx - c.ini) > 110 && Math.sign(nx - c.ini) === c.dir)) c.dir *= -1; else c.x = nx; }
    for (const z of m.correntes) if (this.t % 2 === 0 && Math.abs((z.x0 + z.x1) / 2 * T - j.x) < V.W + (z.x1 - z.x0) * 8) this.bolha(sorte(Math.max(z.x0 * T, J.cam.x - 60), Math.min(z.x1 * T, J.cam.x + V.W + 60)), sorte(z.y0 * T, z.y1 * T), false);
  },
  em: (z, x, y) => x >= z.x0 * T && x < z.x1 * T && y >= z.y0 * T && y < z.y1 * T,
  fundo(cam, t) {
    const c = V.c, s = Math.round(this.sup - cam.y), rep = (im, v, y) => { if (!im) return; const w = im.width; let x = -((cam.x * v) % w); if (x > 0) x -= w; for (; x < V.W; x += w) c.drawImage(im, Math.round(x), Math.round(y)); };
    if (s > 0) rep(IM.fundo_estadio, .22, s - 226); if (s >= V.H) return; const p = lim(-s / Math.max(1, this.m.h * T - V.H - this.sup), 0, 1);
    c.save(); c.beginPath(); c.rect(0, Math.max(0, s), V.W, V.H); c.clip(); rep(IM.fundo_lagoa, .2, s > 0 ? s : -p * 32); if (p > .3) { c.fillStyle = "rgba(0,12,40," + ((p - .3) * .5).toFixed(2) + ")"; c.fillRect(0, 0, V.W, V.H); } rep(IM.meio_lagoa, .5, (s > 0 ? s * .4 : 0) + 8 - p * 30);
    for (const k of this.car) { if (Math.abs(k.x - cam.x - V.W / 2) > V.W / 2 + 60) continue; for (const [dx, dy, f] of k.l) sprAgua("peixes_mar", k.q + (((t + f) >> (k.susto ? 2 : 3)) & 1), k.x + dx - cam.x, k.y + dy + Math.sin((t + f) * .05) * 2 - cam.y, k.dir < 0, 3); } c.restore();
  },
  frente(cam, t) { // filtro da água, fachos de luz, correnteza, bolhas e superfície
    const c = V.c, s = Math.round(this.sup - cam.y), y0 = Math.max(0, s), m = this.m; if (y0 < V.H) {
      c.fillStyle = "rgba(6,74,120,.2)"; c.fillRect(0, y0, V.W, V.H - y0);
      if (s > -300) { c.save(); c.beginPath(); c.rect(0, y0, V.W, V.H - y0); c.clip(); c.fillStyle = "rgba(190,244,255," + lim(.1 + s / 4000, .03, .1).toFixed(3) + ")"; for (let i = 0; i < 6; i++) { const x = ((i * 97 - cam.x * .35 + Math.sin(t * .008 + i) * 16) % (V.W + 160) + V.W + 160) % (V.W + 160) - 80, w = 14 + i % 3 * 9; c.beginPath(); c.moveTo(x, s); c.lineTo(x + w, s); c.lineTo(x + w - 70, s + 330); c.lineTo(x - 90, s + 330); c.fill(); } c.restore(); }
      for (const z of m.correntes) { const a = Math.max(0, z.x0 * T - cam.x), b = Math.min(V.W, z.x1 * T - cam.x); if (b <= a) continue; c.save(); c.beginPath(); c.rect(a, z.y0 * T - cam.y, b - a, (z.y1 - z.y0) * T); c.clip(); for (let i = 0; i < 34; i++) { const L = V.W + 80, x = ((i * 131 + t * z.vx * 2.6 - cam.x) % L + L) % L - 40, y = z.y0 * T + 8 + (i * 47) % ((z.y1 - z.y0) * T - 12) - cam.y; c.fillStyle = i % 3 ? "rgba(172,234,255,.4)" : "rgba(235,252,255,.65)"; c.fillRect(Math.round(x), Math.round(y), 12 + i % 4 * 6, 1); } c.restore(); }
      for (const b of this.bol) { const x = Math.round(b.x - cam.x), y = Math.round(b.y - cam.y); c.fillStyle = "#ceeeff"; if (b.g) { c.fillRect(x + 1, y, 3, 1); c.fillRect(x + 1, y + 4, 3, 1); c.fillRect(x, y + 1, 1, 3); c.fillRect(x + 4, y + 1, 1, 3); } else c.fillRect(x, y, 2, 2); }
    }
    if (s > -6 && s < V.H) for (let x = 0; x < V.W; x += 2) { const w = x + cam.x, y = s + Math.round(Math.sin(w * .08 + t * .07) * 1.3 + Math.sin(w * .023 - t * .04) * 1.4); c.fillStyle = "#ceeeff"; c.fillRect(x, y, 2, 1); c.fillStyle = "#57aace"; c.fillRect(x, y + 1, 2, 2); }
  }
};

// caixa que anda dentro d'água: testa a parede em volta e escorrega nas pedras
function livreEm(m, x, y, mw, alt) { for (const a of [-mw, 0, mw]) for (const b of [0, -alt / 2, -alt]) if (m.cheio(x + a, y + b)) return false; return y < m.h * T; }
function nadarPara(e, dx, dy) { // devolve true se bateu de frente
  const m = J.mapa; let bateu = false; if (dx) { if (livreEm(m, e.x + dx, e.y, e.mw, e.alt)) e.x += dx; else if (livreEm(m, e.x + dx, e.y - 2, e.mw, e.alt)) { e.x += dx; e.y -= 2; } else if (livreEm(m, e.x + dx, e.y + 2, e.mw, e.alt)) { e.x += dx; e.y += 2; } else bateu = true; }
  if (dy && livreEm(m, e.x, e.y + dy, e.mw, e.alt)) e.y += dy; return bateu;
}

class Mergulhador extends Ranger { // 8 direções; C dá um impulso; o ar acaba
  constructor(q, x, y) { super(q, x, y); this.nada = true; this.mw = 13; this.alt = 19; this.ar = 100; this.imp = 0; this.carona = null; this.boca = 0; this.chao = false; if (!livreEm(J.mapa, x, y, 13, 19)) this.y -= 10; }
  ferir(d, deX, f) { if (this.carona && !this.carona.livre) return false; const r = super.ferir(d, deX, f); if (r && this.est === "dor") { this.vy *= .5; if (this.carona) { this.est = "livre"; this.vx = this.vy = 0; } } return r; }
  passo(k, ap) {
    const m = J.mapa, sup = m.nivel * T; this.t++; if (this.inv > 0) this.inv--; if (this.rec > 0) this.rec--; if (this.miraT > 0) this.miraT--; if (this.imp > 0) this.imp--; this.muni[2] = Math.min(99, this.muni[2] + .045);
    if (this.est === "morto") { this.y = Math.max(sup + 8, this.y - .5); return; } if (J.fimT) { this.carona = null; this.sai = (this.sai || 0) + 1; if (this.sai === 24) Som.fx("pouso"); return; }
    if (this.est === "dor") { this.vx *= .94; this.vy *= .94; nadarPara(this, this.vx, this.vy); if (this.t > 18) this.est = "livre"; this.respira(m, sup); return; }
    if (ap.a) this.trocar(); this.rodinha(); const dx = k.dir - k.esq, dy = k.baixo - k.cima;
    if (this.carona) { if (dx && !this.carona.livre) this.dir = this.carona.dir; this.atirar(k, ap); this.respira(m, sup); if (ap.c && this.carona.t > 20) this.carona.soltar(); return; }
    const vm = 1.75 * this.p.vel * (dx && dy ? .8 : 1); if (dx) this.dir = dx; if (ap.c && this.imp <= 0) { const a = dx || dy ? Math.atan2(dy, dx) : this.dir > 0 ? 0 : Math.PI; this.vx = Math.cos(a) * 4.3; this.vy = Math.sin(a) * 3.8; this.imp = 34; this.ar = Math.max(0, this.ar - 1.2); Som.fx("nada"); for (let i = 0; i < 5; i++) Mar.bolha(this.x - this.dir * 18 + sorte(-6, 6), this.y - 8 + sorte(-5, 5)); }
    const fr = this.imp > 14 ? .06 : .13; this.vx = aprox(this.vx, dx * vm, fr); this.vy = aprox(this.vy, dy * vm * .92 + (dx || dy ? 0 : Math.sin(this.t * .05) * .12), fr);
    let ex = 0, ey = 0; for (const z of m.correntes) if (Mar.em(z, this.x, this.y - 9)) { ex += z.vx || 0; ey += z.vy || 0; } if (nadarPara(this, this.vx + ex, this.vy + ey)) this.vx *= .4; if (ex && J.t % 200 === 1) J.aviso(P("CORRENTE FORTE! PROCURE O ARCHELON!", "STRONG CURRENT! LOOK FOR THE ARCHELON!"));
    if (this.y - this.alt < sup - 7) { this.y = sup - 7 + this.alt; if (this.vy < 0) this.vy = 0; } this.an += (Math.abs(this.vx) + Math.abs(this.vy)) * .055;
    for (const e of J.ents) if (e.usar && !e.feito && Math.abs(e.x - this.x) < 26 && Math.abs(e.y - 12 - this.y) < 30) e.usar(this); this.olhar = 0; this.atirar(k, ap); this.respira(m, sup);
  }
  respira(m, sup) {
    const fora = this.y - this.alt < sup + 2; if (fora) { if (this.ar < 60 && !this.fora0) Som.fx("splash"); this.ar = Math.min(100, this.ar + 1.8); } else { this.ar = Math.max(0, this.ar - [.026, .034, .042][J.dif]); if (this.t % 46 < 12 && this.t % 4 === 0) Mar.bolha(this.x + this.dir * 14, this.y - 16); } this.fora0 = fora;
    if (this.ar <= 0) { this.drenar(.13); if (this.t % 50 === 0) Som.fx("nao"); } else if (this.ar < 30 && this.t % 70 === 0) Som.fx("menu");
  }
  desenhar(cam) {
    const n = "nado_" + this.quem, x = this.x - cam.x, y = this.y - cam.y; if (this.sai) { const s = this.sai, a = Math.min(1, s / 22), an = Math.min(70, Math.max(0, s - 30) * 1.2), S = J.saida; spr(this.quem, s < 22 ? 9 : an > 0 && an < 70 ? Math.floor(s * .145) % 8 : 8, x + (S ? (S.x + 26 - this.x) * a : 30 * a) + an, (S ? (y + (S.y - 23 - this.y) * a) : y - 20 * a) - Math.sin(a * Math.PI) * 18, false); return; }
    if (this.inv > 0 && this.est !== "dor" && this.est !== "morto" && (this.inv >> 1) & 1) return; if (!window.ARTE.spr[n]) return; if (this.est === "morto") return spr(n, 6, x, y, this.dir < 0, { giro: -this.dir * 1.2 });
    let q, gi = 0; const v = Math.abs(this.vx) + Math.abs(this.vy); if (this.est === "dor") q = 6; else if (this.carona) q = this.miraT > 0 ? 4 : 7; else if (this.miraT > 0) q = 4; else if (v > .45) { q = Math.floor(this.an) & 3; gi = lim(Math.atan2(this.vy, Math.abs(this.vx) + .6), -.95, .95) * .75 * this.dir; } else q = 5;
    spr(n, q, x, y + (q === 5 ? 20 : q === 6 ? 16 : 3), this.dir < 0, gi ? { giro: gi } : null);
  }
}

class Ar { // bolhas que saem do fundo: ficar no meio enche o tanque
  constructor(x, y, o) { Object.assign(this, { x, y, h: ((o && o.h) || 7) * T, t: Math.random() * 40 | 0 }); }
  passo() { this.t++; const j = J.jog; if (this.t % 4 === 0) Mar.bolha(this.x + sorte(-7, 7), this.y - 26, this.t % 12 === 0); if (Math.abs(j.x - this.x) < 22 && j.y < this.y + 4 && j.y > this.y - this.h && j.nada && j.est !== "morto") { if (j.ar < 96) Som.fx("bolha", .2); j.ar = Math.min(100, j.ar + 1.3); } }
  desenhar(c) { spr("obj_lagoa", 4, this.x - c.x, this.y - c.y + 3); if (J.jog.ar < 45 && J.t & 16) J.seta(Math.round(this.x - c.x), Math.round(this.y - c.y - 58), true); }
}
class Dunk extends Bicho { // dunkleosteus de guarda: patrulha e arranca quando vê alguém
  constructor(x, y, o) { super(x, y, 40, 30, 4); this.x0 = ((o && o.x0) || x / T - 6) * T; this.x1 = ((o && o.x1) || x / T + 6) * T; this.y0 = y; this.semZ = false; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, dy = j.y - 6 - this.y, v = DIFI[J.dif].vel; if (this.dorme > 0 || this.tonto > 0) { if (this.dorme > 0) this.dorme--; else this.tonto--; nadarPara(this, 0, .35); if (this.dorme % 50 === 25) J.zzz(this.x, this.y - 34); this.est = "ronda"; return; }
    if (this.est === "bote") { this.vx *= .985; nadarPara(this, this.vx, this.vy); this.an += .2; if (Math.abs(j.x - this.x - this.dir * 26) < 34 && Math.abs(j.y - 6 - this.y + 12) < 28) { if (j.ferir(20, this.x, true)) { this.est = "volta"; this.t = 0; } } if (this.t > 42) { this.est = "volta"; this.t = 0; } return; }
    if (this.est === "mira") { this.dir = Math.sign(dx) || 1; if (this.t % 5 === 0) Mar.bolha(this.x + this.dir * 46, this.y - 14); if (this.t > 30 / v) { this.est = "bote"; this.t = 0; const L = Math.hypot(dx, dy) || 1; this.vx = dx / L * 4.6 * v; this.vy = dy / L * 3 * v; Som.fx("dunkle", 1); } return; }
    if (this.est === "volta") { const k = this.y0 - this.y; nadarPara(this, this.dir * (this.t < 60 ? 1.7 : .7), lim(k * .03, -1, 1)); this.an += .08; if (this.t > 130 / v) { this.est = "ronda"; this.t = 0; } return; }
    if (this.x < this.x0) this.dir = 1; else if (this.x > this.x1) this.dir = -1; if (nadarPara(this, this.dir * .8, lim((this.y0 - this.y) * .03, -.8, .8))) this.dir *= -1; this.an += .05; if (this.t > 50 && Math.abs(dx) < 175 && Math.abs(dy) < 80 && !j.carona && j.est !== "morto" && !J.mapa.cheio((j.x + this.x) / 2, (j.y + this.y) / 2 - 10)) { this.est = "mira"; this.t = 0; }
  }
  desenhar(c) { const q = this.dorme > 0 ? 4 : this.est === "bote" ? 5 : 4 + (Math.floor(this.an * 2) & 1); this.ponto("aqua", q, { x: c.x, y: c.y - 4 + (this.dorme > 0 ? 0 : Math.sin(this.t * .05) * 2) }); }
}
class Archelon { // tartaruga gigante mansa. rota: leva pelo caminho certo. livre: segue em frente e você escolhe a altura
  constructor(x, y, o) { Object.assign(this, { x, y, ini: [x, y], rota: (o.rota || []).map(([a, b]) => [a * T, b * T]), livre: !!o.livre, x1: (o.x1 || 0) * T, t: 0, an: 0, est: "espera", dir: 1, mw: 42, alt: 30, k: 0, v: 0, sempre: true }); }
  soltar() { const j = J.jog; if (j.carona === this) { j.carona = null; j.vy = -1; j.vx = this.dir * 2; } this.est = "folga"; this.t = 0; }
  passo() {
    this.t++; const j = J.jog, m = J.mapa; this.an += this.est === "leva" ? .1 : .04; if (this.est === "espera") { this.y = this.ini[1] + Math.sin(this.t * .03) * 3; if (Math.abs(j.x - this.x) < 52 && Math.abs(j.y + 6 - this.y) < 34 && !j.carona && j.est !== "morto") { j.carona = this; j.est = "livre"; this.est = "leva"; this.t = 0; this.k = 0; this.v = .5; Som.fx("archelon"); J.aviso(this.livre ? P("SEGURE FIRME! SUBA E DESÇA PARA DESVIAR!", "HOLD ON! GO UP AND DOWN TO DODGE!") : P("CARONA! O ARCHELON CONHECE O CAMINHO.", "FREE RIDE! THE ARCHELON KNOWS THE WAY.")); } return; }
    if (this.est === "folga") { if (Math.abs(j.x - this.ini[0]) < 420 && Math.abs(this.x - J.cam.x - V.W / 2) > V.W / 2 + 90 && Math.abs(this.ini[0] - J.cam.x - V.W / 2) > V.W / 2 + 70 || this.t > 70 && Math.abs(j.x - this.x) < 40 && Math.abs(j.y + 6 - this.y) < 26 && j.imp < 4 && (this.livre ? this.x < this.x1 : this.k < this.rota.length)) { if (Math.abs(j.x - this.x) < 60) { j.carona = this; this.est = "leva"; this.t = 0; Som.fx("archelon"); } else { [this.x, this.y] = this.ini; this.est = "espera"; this.dir = 1; } } else { this.x += this.dir * .25; if (m.cheio(this.x + this.dir * 50, this.y - 14)) this.x -= this.dir * .25; } return; }
    if (j.est === "morto") return; if (this.livre) { this.v = aprox(this.v, [2.35, 2.55, 2.75][J.dif], .03); const b = nadarPara(this, this.v, J.fimT ? 0 : (Ctl.k.baixo - Ctl.k.cima) * 1.9); if (b) { this.v = .6; if (this.t % 20 === 0) Som.fx("caixa"); } if (this.y - this.alt < m.nivel * T + 14) this.y = m.nivel * T + 14 + this.alt; if (this.x >= this.x1) return this.soltar(); }
    else { const p = this.rota[this.k]; if (!p) return this.soltar(); const dx = p[0] - this.x, dy = p[1] - this.y, L = Math.hypot(dx, dy); this.v = aprox(this.v, 2.3, .04); if (L < 4) this.k++; else { this.x += dx / L * this.v; this.y += dy / L * this.v; if (Math.abs(dx) > 6) this.dir = Math.sign(dx); } }
    if (this.t % 7 === 0) Mar.bolha(this.x - this.dir * 60, this.y - 12); j.x = this.x + this.dir * 4; j.y = this.y - 25; j.dir = j.miraT > 0 ? j.dir : this.dir; j.vx = j.vy = 0;
  }
  desenhar(c) { const q = this.est === "espera" ? (Math.floor(this.an) & 3) : Math.floor(this.an * 1.3) & 3; spr("archelon", q, this.x - c.x, this.y - c.y + ARCH_PE[q], this.dir < 0); if (this.est === "espera" && !J.jog.carona && J.t & 16) J.seta(Math.round(this.x - c.x), Math.round(this.y - c.y - 66), true); }
}
const ARCH_PE = [6, 6, 26, 10]; // a nadadeira passa por baixo do casco em alguns quadros

class Mosa { // 14 metros: avisa de que lado vem, atravessa a tela e volta. Fresta na pedra é abrigo
  constructor(x, y, o) { Object.assign(this, { x: -9999, y: 0, zonas: o.zonas, t: 0, est: "longe", dir: 1, an: 0, ac: 0, pisca: 0, sempre: true, grande: true }); J.mosa = this; }
  get longe() { return true; }
  zona() { const j = J.jog; return this.zonas.find(z => Mar.em({ x0: z[0], x1: z[1], y0: z[2], y1: z[3] }, j.x, j.y - 8)); }
  partes() { return this.est === "bote" ? [[this.x, this.y + 26, 150, 60], [this.x + this.dir * 150, this.y + 22, 44, 60]] : []; }
  levar(t, f) { if (this.est !== "bote") return false; this.pisca = 8; Som.fx("acerto"); this.ac += t === "flash" ? 9 : f; if (this.ac >= [3, 5, 7][J.dif] && !this.foge) { this.foge = true; Som.fx("mosa"); J.aviso(P("O MOSASSAURO RECUOU!", "THE MOSASAUR BACKED OFF!")); } return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, z = this.zona(), cx = J.cam.x + V.W / 2, morto = j.est === "morto" || J.fimT;
    if (this.est === "longe") { if (z && !morto) { this.est = "ronda"; this.t = this.visto ? 40 : 0; if (!this.visto) J.aviso(P("TEM ALGO ENORME NA LAGOA...", "THERE IS SOMETHING HUGE IN THE LAGOON...")); } return; }
    if (this.est === "ronda") { if (!z || morto) { this.est = "longe"; return; } const esp = this.foge ? 420 : this.visto ? [190, 150, 112][J.dif] : 150; if (this.t > esp) { this.foge = false; this.ac = 0; this.est = "mira"; this.t = 0; this.dir = j.carona ? 1 : this.visto ? (Math.random() < .5 ? 1 : -1) : -j.dir; this.alvo = z; this.y = j.y; Som.fx("mosa", 1); Ctl.vibra(90); } return; }
    if (this.est === "mira") { if (this.t < 40) this.y = lim(j.y + 2, (this.alvo[2] + 2) * T, (this.alvo[3] - 1) * T); const b = this.dir > 0 ? J.cam.x + 6 : J.cam.x + V.W - 6; if (this.t % 3 === 0) Mar.bolha(b + sorte(-4, 4), this.y - 10 + sorte(-24, 24)); if (this.t % 12 === 0) J.trem(2); if (this.t > [66, 58, 50][J.dif]) { this.est = "bote"; this.t = 0; this.x = cx - this.dir * (V.W / 2 + 215); this.fechou = 0; this.visto = true; Som.fx("deino", 1); } return; }
    if (this.est === "bote") { this.x += this.dir * ([5.4, 6.1, 6.8][J.dif] + (j.carona ? j.carona.v : 0)); this.an += .16; const hx = this.x + this.dir * 160, m = J.mapa, perto = (j.x - hx) * this.dir; if (!this.fechou && perto < 30) { this.fechou = this.t; Som.fx("morde"); }
      if (!m.cheio(j.x, this.y - 8) || !m.cheio(j.x, this.y - 30)) { if (Math.abs(j.x - hx) < 42 && Math.abs(j.y - 8 - this.y + 8) < 38) j.ferir(28, this.x, true); else if (Math.abs(j.x - this.x) < 140 && Math.abs(j.y - 8 - this.y + 6) < 28) j.ferir(14, this.x, true); }
      if (this.t % 4 === 0) Mar.bolha(this.x + sorte(-120, 160), this.y + sorte(-20, 26)); if ((this.x - cx) * this.dir > V.W / 2 + 230) { this.est = "ronda"; this.t = 0; if (this.foge) this.x = -9999; } }
  }
  desenhar(c) {
    if (this.est === "ronda" && !this.foge) { const k = (this.t % 260) / 260, d = J.t % 520 < 260 ? 1 : -1, x = d > 0 ? -160 + k * (V.W + 320) : V.W + 160 - k * (V.W + 320); c = V.c; V.tinta = "#0a3a58"; spr("mosa", (this.t >> 4) & 1, x, 96 + Math.sin(this.t * .02) * 14, d < 0, { esc: .5, alfa: .55 }); V.tinta = null; return; } // vulto passando ao longe
    if (this.est === "mira" && J.t & 8) { const x = this.dir > 0 ? 14 : V.W - 14, y = Math.round(this.y - 14 - c.y); txt("!", x, y - 4, "verm", 1, "c"); const k = V.c; k.fillStyle = "#ff5734"; for (let i = 0; i < 6; i++) k.fillRect(x + this.dir * (8 + 6 - i) - (this.dir > 0 ? 0 : 1), y + 3 - i, 1, i * 2 + 1); } if (this.est !== "bote") return;
    const q = this.fechou ? (this.t - this.fechou < 16 ? 3 : (Math.floor(this.an) & 1)) : 2; spr("mosa", q, this.x - c.x, this.y - c.y + 40, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null);
  }
}
