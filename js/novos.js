// Bichos e veículos das fases novas: braquiossauros, troodontes, dodôs, Ceratops Híbrido, 6x6, girosfera e monotrilho
"use strict";
// altura das costas em função da distância até o centro do desenho: dá para andar na curva do lombo
const perfil = (t, x) => { if (x <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const [a, b] = t[i - 1], [c, d] = t[i]; return b + (d - b) * (x - a) / (c - a); } return t[t.length - 1][1]; };
const LOMBO = {
  braqui: [[-128, 157], [-89, 174], [-50, 180], [-11, 185], [28, 189], [67, 200]],
  pescoco: [[-60, 64], [1, 67], [39, 73], [77, 81], [115, 89]],
  nodo: [[-60, 34], [-33, 43], [-13, 51], [7, 53], [27, 47], [50, 39]], amarga: [[-60, 58], [-20, 68], [30, 66], [60, 60]]
};

// ------------------------------------------------------------------ braquiossauros
class Braqui { // a manada atravessa o vale sempre no mesmo rumo; some atrás do morro e volta pelo outro lado
  constructor(x, y, o) { Object.assign(this, { y, x0: o.x0 * T, x1: o.x1 * T, v: o.v || 1, d: (o.fase || 0) * (o.x1 - o.x0) * T, vis0: (o.a == null ? o.x0 : o.a) * T, vis1: (o.b == null ? o.x1 : o.b) * T, enfeite: !!o.enfeite, pw: 92, pa: 180, dx: 0, dy: 0, an: (o.fase || 0) * 9, dir: o.dir || 1, plataforma: !o.enfeite, longe: true, sempre: true }); this.pos(); }
  pos() { this.x = this.dir > 0 ? this.x0 + this.d : this.x1 - this.d; } // x = meio do lombo
  naTela(x) { return Math.abs(x - J.cam.x - V.W / 2) < V.W / 2 + 240; }
  passo() {
    const L = this.x1 - this.x0; this.d += this.v; this.dx = this.v * this.dir; this.an += this.v * .022; if (this.d >= L && !this.naTela(this.x)) { this.d -= L; this.dx = 0; this.pos(); this.oculto = this.naTela(this.x); } this.pos();
    if (this.oculto && !this.naTela(this.x)) this.oculto = false; const j = J.jog, a = Math.floor(this.an * 2); if (a !== this.pa0) { this.pa0 = a; if (Math.abs(j.x - this.x) < 300 && !this.oculto) { Som.fx("passo", .5); if (a % 6 === 0) Som.fx("braq", 6); } }
    this.pa = perfil(LOMBO.braqui, (j.x - this.x) * this.dir - 24); this.atravessa = this.oculto || this.x < this.vis0 || this.x > this.vis1;
  }
  desenhar(c) { if (this.oculto) return; spr("braqanda", Math.floor(this.an * 2) & 3, this.x + 24 * this.dir - c.x, this.y - c.y + 4, this.dir < 0); }
}
Pescoco.prototype.passo = function () { this.t++; const k = (1 - Math.cos(this.t * .012)) / 2, y = this.y0 + (this.y1 - this.y0) * k; this.dy = y - this.y; this.y = y; this.pa = perfil(LOMBO.pescoco, (J.jog.x - this.x) * this.dir + 27) - 70; if (this.t % 520 === 200 && Math.abs(J.jog.x - this.x) < 220) Som.fx("braq", 6); };
Pescoco.prototype.desenhar = function (c) { spr("braquio", 1, this.x - 27 * this.dir - c.x, this.y - c.y + 70, this.dir < 0); };
Object.defineProperty(Pescoco.prototype, "longe", { get: () => true }); Object.defineProperty(Pescoco.prototype, "pw", { get: () => 86, set() {} }); // a base do pescoço fica escondida atrás do barranco

class Montado extends Montaria { // anda devagar e leva quem subir; as costas têm curva
  passo() { super.passo(); this.pa = perfil(LOMBO[this.n], (J.jog.x - this.x) * this.dir); }
}

// ------------------------------------------------------------------ troodonte e dodô
class Troodon extends RaptorN { // menor e mais rápido que o raptor; apanhou um, o bando inteiro vem
  constructor(x, y, o) { super(x, y, o); this.mw = 11; this.alt = 28; this.res = 2; this.calma = o && o.fraco ? .8 : 1.1; this.raioR = 70; }
  get fo() { return .62; } get v1() { return "troodon"; } get v2() { return "troodon2"; }
  zangar() { for (const e of J.ents) if (e instanceof Troodon && Math.abs(e.x - this.x) < 190) e.bravo = 300; }
  desenhar(c) { let q; if (this.dorme > 0) q = 7; else if (this.tonto > 0) q = 6; else if (this.est === "prepara" || this.ruge > 0) q = 4; else if (this.est === "salta" || !this.chao) q = 5; else if (this.est === "morde") q = this.t < 10 ? 4 : 5; else if (Math.abs(this.vx) > .25) q = Math.floor(this.an * 1.6) & 3; else q = 4; this.ponto("troodon", q, c); }
}
class Dodo extends Corpo { // perdido no parque: encoste nele para mandar de volta ao viveiro
  constructor(x, y) { super(x, y, 8, 26); this.t = Math.random() * 200 | 0; this.ini = x; this.an = 0; this.dir = Math.random() < .5 ? 1 : -1; }
  passo() {
    this.t++; const j = J.jog; if (this.salvo) { this.salvo++; this.vx = this.dir * 1.9; this.an += .2; if (this.chao && this.salvo % 26 === 0) { this.vy = -3; this.chao = false; } this.vy += .28; this.mover(J.mapa, null); if (this.salvo > 110) this.morto = true; return; }
    if (this.t % 260 < 110) { if (Math.abs(this.x + this.dir * 4 - this.ini) > 26 || this.parede) this.dir *= -1; this.vx = this.dir * .4; } else this.vx = 0; this.an += Math.abs(this.vx) * .16; this.vy += .28; this.mover(J.mapa, null);
    if (Math.abs(j.x - this.x) < 14 + j.mw && Math.abs(j.y - this.y) < 34 && j.est !== "morto") { this.salvo = 1; this.dir = -(Math.sign(j.x - this.x) || 1); this.vy = -3.4; this.chao = false; J.dodos++; J.pontos++; j.curar(8); Som.fx("dodo"); Som.fx("item"); J.fx(9, this.x, this.y - 16, { vida: 10 }); const f = J.dodosTot - J.dodos; if (f > 0) J.aviso(P(`DODÔ SALVO! FALTAM ${f}`, `DODO SAVED! ${f} TO GO`)); else { J.vidas++; Som.fx("vida"); J.aviso(P("TODOS OS DODÔS SALVOS! VIDA EXTRA!", "ALL DODOS SAVED! EXTRA LIFE!")); } }
  }
  desenhar(c) { const q = this.salvo ? (this.chao ? Math.floor(this.an) & 3 : 6) : Math.abs(this.vx) > .1 ? Math.floor(this.an * 1.4) & 3 : this.t % 260 > 180 && this.t & 16 ? 5 : 4; spr("dodo", q, this.x - c.x, this.y - c.y + 1, this.dir < 0); }
}

// ------------------------------------------------------------------ Ceratops Híbrido
class Cerato extends Bicho { // chefe do raptor: só sente o chute quando bate na cerca e fica tonto
  constructor(x, y) { super(x, y, 58, 96, 1e9); this.chefe = true; this.grande = true; this.vidaMax = [28, 38, 48][J.dif]; this.vd = this.vidaMax; this.est = "espera"; this.dir = -1; this.nome = P("CERATOPS HÍBRIDO", "HYBRID CERATOPS"); this.golpes = 0; }
  acorda() { this.est = "ruge"; this.t = 0; }
  partes() { return [[this.x, this.y, 62, 100], [this.x + this.dir * 88, this.y - 14, 30, 74]]; }
  levar(t, f) {
    if (this.est === "espera" || this.vd <= 0) return false; const bom = this.est === "tonto"; this.vd -= bom ? f * 1.6 : f * .2; this.pisca = bom ? 8 : 3; Som.fx("acerto"); if (bom) this.golpes++; else if (J.t % 30 < 6) J.aviso(P("O COURO É DURO! FAÇA ELE BATER NA CERCA!", "TOUGH HIDE! MAKE IT HIT THE FENCE!"));
    if (this.vd <= 0) { this.est = "dormindo"; this.t = 0; J.solto = true; J.nocautes++; Som.fx("cerato"); J.chefeCaiu(); } else if (bom && this.golpes >= 4) { this.golpes = 0; this.est = "ruge"; this.t = 0; J.novo(new Item(this.x - this.dir * 100, this.y - 120, 9, { cai: 1 })); } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, v = [.82, 1, 1.12][J.dif] * (1 + (1 - this.vd / this.vidaMax) * .25);
    if (this.vd <= 0) { this.vx = 0; this.grav(); if (this.t % 60 === 30) J.zzz(this.x + this.dir * 80, this.y - 30); return; } if (this.est === "espera") { this.grav(); return; }
    if (this.est === "ruge") { this.vx = 0; this.grav(); if (this.t === 6) Som.fx("cerato"); if (this.t > 6 && this.t < 44 && this.t % 6 === 0) J.trem(5); if (this.t > 60) { this.est = "anda"; this.t = 0; } return; }
    if (this.est === "cisca") { this.vx = 0; this.grav(); if (this.t % 14 === 0) { J.fx(14, this.x + this.dir * 50, this.y - 2, { vx: -this.dir }); Som.fx("passo", .1); } if (this.t > 48 / v) { this.est = "carga"; this.t = 0; Som.fx("cerato", 1); } return; }
    if (this.est === "carga") { this.vx = this.dir * Math.min(5.6, 1.5 + this.t * .16) * v; this.grav(); this.an += .26; if (this.t % 7 === 0) { J.fx(14, this.x - this.dir * 60, this.y - 3); J.trem(2); } if (this.pega(j)) j.ferir(26, this.x, true); if (this.parede && this.t > 6) { this.est = "tonto"; this.t = 0; this.golpes = 0; this.vx = 0; J.trem(11); Som.fx("pedra"); Som.fx("quebra"); for (let i = 0; i < 4; i++) J.fx(15, this.x + this.dir * 100, this.y - 20 - i * 18); } else if (this.t > 170) { this.est = "anda"; this.t = 0; } return; }
    if (this.est === "tonto") { this.vx = 0; this.grav(); if (this.t > [190, 160, 135][J.dif]) { this.est = "anda"; this.t = 20; } return; }
    if (this.est === "rabo") { this.vx = 0; this.grav(); if (this.t === 16) Som.fx("chute"); if (this.t > 15 && this.t < 28 && (j.x - this.x) * -this.dir > 20 && Math.abs(dx) < 142 && j.y > this.y - 96) j.ferir(16, this.x, true); if (this.t > 44) { this.est = "anda"; this.t = 0; } return; }
    const atras = Math.sign(dx) !== this.dir; if (atras && Math.abs(dx) < 136 && this.t > 24 / v) { this.est = "rabo"; this.t = 0; return; } if (atras && this.t > 40) { this.dir = Math.sign(dx) || 1; this.t = 12; }
    this.vx = Math.abs(dx) > 130 ? this.dir * 1.2 * v : 0; this.grav(); this.an += Math.abs(this.vx) * .05; if (this.t > 74 / v && !atras) { this.est = "cisca"; this.t = 0; }
  }
  pega(j) { return Math.abs(j.x - this.x - this.dir * 24) < 78 + j.mw * .5 && j.y > this.y - 60 && j.y - j.alt < this.y; }
  desenhar(c) { let q; if (this.vd <= 0) q = 11; else if (this.est === "tonto") q = 10; else if (this.est === "ruge") q = this.t < 48 ? 7 : 6; else if (this.est === "cisca") q = this.t % 14 < 8 ? 8 : 6; else if (this.est === "rabo") q = this.t < 34 ? 9 : 6; else if (this.est === "carga") q = Math.floor(this.an * 1.7) % 6; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 1.6) % 6 : 6; spr("cerato", q, this.x - c.x, this.y - c.y + 2, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); if (this.est === "tonto") spr("fx", 5, this.x - c.x + this.dir * 72, this.y - c.y - 96, (J.t >> 3) & 1); }
}
class CeratoFuga extends RexFuga { // corre atrás da girosfera
  get voz() { return "cerato"; } get gana() { return .1; } get longe() { return false; }
  entrada() { const t = this.t; if (t < 60 && t % 16 === 4) { J.fx(14, this.x + 40, this.y - 2, { vx: -1 }); Som.fx("passo", .1); } if (t === 62) { Som.fx("cerato"); Ctl.vibra(140); J.aviso(P("O CERATOPS HÍBRIDO VEM AÍ!", "HERE COMES THE HYBRID CERATOPS!")); } if (t > 62 && t < 100 && t % 6 === 0) J.trem(5); if (t < REX_ENTRA) return false; J.rexVisto = J.id; return true; }
  desenhar(c) { let q = Math.floor(this.an * 1.9) % 6; if (this.est === "entra") q = this.t < 60 ? (this.t % 16 < 8 ? 8 : 6) : this.t < 110 ? 7 : 6; else if (this.est === "cego") q = 10; else if (this.est === "morde") q = this.t < 16 ? q : 8; spr("cerato", q, this.x - c.x, this.y - c.y + 3, false, this.pisca & 1 ? { tinta: "#fff" } : null); if (this.est === "cego") spr("fx", 5, this.x - c.x + 72, this.y - c.y - 92, (J.t >> 3) & 1); }
}

// ------------------------------------------------------------------ girosfera
Piloto.prototype.esfera = function (c) { // quem dirige fica em pé; só o aro gira
  const f = window.ARTE.spr.giro && window.ARTE.spr.giro[Math.max(0, RANGERS.indexOf(this.quem))]; if (!f) return; const k = V.c, r = f[3] / 2, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y + 1 - r), im = V.tinta ? tinta("giro", V.tinta) : IM.giro;
  k.save(); k.translate(x, y); if (this.est === "morto") k.rotate(.6); else k.rotate(lim(this.vy * .02, -.12, .12)); k.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -Math.round(r), f[2], f[3]);
  if (!V.tinta) for (let i = 0; i < 6; i++) { const a = this.roda / r + i * Math.PI / 3, p = r - 5; k.fillStyle = i & 1 ? "#082c34" : "#ffce34"; k.fillRect(Math.round(Math.cos(a) * p) - 1, Math.round(Math.sin(a) * p) - 1, 3, 3); } k.restore();
};
class NodoO extends Obst { // nodossauro no caminho: de lado machuca, por cima a esfera quica no casco
  constructor(x, y) { super(x, y, { n: 0, w: 34, h: 30, dano: 16 }); this.an = 0; this.susto = 0; }
  passo() { this.t++; const j = J.jog; if (this.susto > 0) this.susto--; else { this.x -= .3; this.an += .05; const p = J.mapa.piso(this.x, this.y - 20, this.y + 20, false, true); if (p != null) this.y = p; } if (this.feito || Math.abs(j.x - this.x) > this.w + j.mw + 14) return; const alto = this.y - j.y; if (j.vy > 0 && alto > 18 && alto < 52) { this.feito = true; this.susto = 90; j.vy = -5.8; j.y = this.y - 46; j.chao = false; j.vel = Math.min(6, j.vel + .7); Som.fx("nodo"); Som.fx("pulo"); J.fx(9, this.x, this.y - 44, { vida: 8 }); } else if (Math.abs(j.x - this.x) < this.w + j.mw - 6 && alto < 20) { this.feito = true; this.susto = 90; Som.fx("nodo"); if (j.ferir(this.dano, this.x + 20, true)) J.trem(6); } }
  desenhar(c) { spr("nodo", this.susto > 0 ? 4 : Math.floor(this.an) & 3, this.x - c.x, this.y - c.y + 2, true); }
}

// ------------------------------------------------------------------ 6x6 com canhão de rede
class Cam { // persegue o raptor até o fim do trecho; não pula barranco
  constructor(x, y, o) { Object.assign(this, { x, y, x1: o.x1 * T, liga: o.liga * T, v: 0, t: 0, est: "espera", mw: 74, alt: 66, sempre: true, giro: 0, tiro: 0, dir: 1 }); }
  levar(t) { if (this.est !== "segue") return false; this.v = Math.max(1, this.v - 1.2); this.x -= 10; Som.fx("acerto"); return true; }
  passo() {
    const j = J.jog, m = J.mapa; this.t++; if (this.tiro > 0) this.tiro--; if (this.est === "espera") { if (j.x > this.liga) { this.est = "segue"; this.t = 0; this.x = Math.max(this.x, j.x - V.W * .5 - 130); J.aviso(P("O 6X6! CORRA!", "THE 6X6! RUN!")); Som.fx("guarda"); Som.fx("motor"); } return; }
    if (this.est === "fim") { this.v = aprox(this.v, 0, .12); this.x += this.v; return; } let d = j.x - this.x; if (d < -30) { this.x = j.x - V.W * .5 - 90; d = j.x - this.x; this.v = 1; this.t = 0; } // o raptor caiu e voltou para a borda
    const g = [2.1, 2.5, 2.8][J.dif]; let alvo = d > 330 ? 3.7 : d > 220 ? g + .35 : d < 130 ? g * .86 : g; if (j.preso > 0) alvo = Math.min(alvo, 1.2); if (this.freia > 0) { this.freia--; alvo = 1; } if (J.fimT || j.est === "morto") alvo = 0; this.v = aprox(this.v, alvo, .07); this.x += this.v;
    if (this.x > this.x1) { this.est = "fim"; J.fx(15, this.x + 60, this.y - 4); J.trem(4); J.aviso(P("VOCÊ DESPISTOU O 6X6!", "YOU LOST THE 6X6!")); return; }
    const p = m.piso(this.x, Math.max(0, this.y - 60), this.y + 70, false, true); if (p != null) this.y += lim(p - this.y, -4, 5); const a = m.piso(this.x - 44, this.y - 40, this.y + 40, false, true), b = m.piso(this.x + 44, this.y - 40, this.y + 40, false, true); this.giro = aprox(this.giro, a != null && b != null ? Math.atan2(b - a, 88) : 0, .03);
    if (this.t % 10 === 0) { Som.fx("motor", .12); J.fx(14, this.x - 82, this.y - 4, { vx: -.6 }); } if (d < 84 && Math.abs(j.y - this.y) < 60 && !(this.freia > 0)) { this.freia = 90; if (j.ferir(18, this.x, true)) { j.vx = 5; j.vy = -4; } }
    const per = [220, 160, 120][J.dif]; if (this.t % per === per - 30 && d > 120 && d < 360) Som.fx("guarda"); if (this.t % per === 0 && d > 110 && d < 360 && j.preso <= 0 !== false && !(j.preso > 0)) { const n = 46, X = this.x + 58, Y = this.y - 88; J.novo(new RedeV(X, Y, lim((j.x + j.vx * n * .9 - X) / n, 3, 8), (j.y - 16 - Y) / n - .03 * n, false)); Som.fx("rede"); this.tiro = 8; this.v *= .9; }
  }
  desenhar(c) { if (this.est === "espera") return; const f = window.ARTE.spr.cam; if (!f) return; const q = f[this.tiro > 0 ? 1 : 0], k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y + 2 - ((this.t >> 2) & 1)); k.save(); k.translate(x, y); k.rotate(this.giro); k.drawImage(IMT("cam"), q[0], q[1], q[2], q[3], -q[4], -q[3], q[2], q[3]); k.restore(); if (this.est === "segue" && this.t % [170, 135, 108][J.dif] > [140, 105, 78][J.dif] && this.t & 4) txt("!", x + 40, y - 112, "verm", 1, "c"); }
}
class Parado { // veículo de enfeite
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n, q: o.q || 0, vira: o.dir < 0 }); }
  passo() {} desenhar(c) { V.tom = J.mapa.tom; spr(this.n, this.q, this.x - c.x, this.y - c.y + 2, this.vira); V.tom = null; }
}
class Trilho { // viga do monotrilho, com pilares
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, base: (o.base || J.mapa.h) * T }); }
  passo() {} get longe() { return true; }
  desenhar(c) { const k = V.c, a = Math.max(-4, Math.round(this.x0 - c.x)), b = Math.min(V.W + 4, Math.round(this.x1 - c.x)), y = Math.round(this.y - c.y), n = !!J.mapa.noite; if (b < a) return; for (let x = this.x0 + 40; x < this.x1; x += 176) { const p = Math.round(x - c.x); if (p < -20 || p > V.W + 20) continue; k.fillStyle = n ? "#2a3050" : "#74787f"; k.fillRect(p - 7, y + 8, 14, 400); k.fillStyle = n ? "#444c78" : "#acb0b4"; k.fillRect(p - 7, y + 8, 4, 400); k.fillStyle = n ? "#1c2038" : "#57575f"; k.fillRect(p + 4, y + 8, 3, 400); k.fillRect(p - 12, y + 10, 24, 3); } k.fillStyle = n ? "#444c78" : "#acb0b4"; k.fillRect(a, y, b - a, 10); k.fillStyle = n ? "#747cb4" : "#e4e8ea"; k.fillRect(a, y, b - a, 2); k.fillStyle = n ? "#1c2038" : "#74787f"; k.fillRect(a, y + 7, b - a, 3); }
}

// ------------------------------------------------------------------ o raptor preto do fim da caverna
class RaptorNegro extends RaptorN { // maior, mais rápido e emenda um salto no outro; espera escondido no teto e cai na frente do ranger
  constructor(x, y, o) { super(x, y, { ...o, forte: 1, cor: "raptor4" }); this.res = 8; this.mw = 17; this.alt = 40; this.calma = 1.14; this.y0 = y; this.est = "teto"; this.y = y - 118; this.emenda = 0; }
  get fo() { return 1.15; }
  passo() {
    if (this.est === "teto") { if (J.jog.x > this.x - 118 && Math.abs(J.jog.y - this.y0) < 60) { this.est = "cai"; this.t = 0; this.dir = -1; this.vy = 0; Som.fx("raptor2"); } return; }
    if (this.est === "cai") { this.t++; this.vx = 0; this.grav(); if (this.chao) { J.trem(6); Som.fx("passo"); J.fx(15, this.x - 14, this.y - 2); J.fx(15, this.x + 14, this.y - 2); this.est = "ronda"; this.viu = true; this.ruge = 46; Som.fx("raptor"); J.aviso(P("O RAPTOR PRETO!", "THE BLACK RAPTOR!")); } return; }
    const antes = this.est; super.passo(); if (antes === "salta" && this.est === "volta" && !this.dorme && (this.emenda = !this.emenda)) { this.est = "prepara"; this.t = 8; } // de dois em dois saltos ele não descansa
  }
  levar(...a) { return this.est === "teto" || this.est === "cai" ? false : super.levar(...a); }
  desenhar(c) { if (this.est === "teto") return; if (this.est === "cai") return this.ponto(this.pele, 14, c); super.desenhar(c); }
}

// ------------------------------------------------------------------ Estrada: poças d'água e a manada que foge no fundo
const Pocas = { // a água reflete o que está em cima dela, faz anéis com a chuva e espirra quando a roda passa
  l: [], t: 0,
  comecar() { this.l = []; this.t = 0; },
  em(x, y) { return J.mapa.pocas.find(p => x > p[0] + 4 && x < p[1] - 4 && Math.abs(y - p[2]) < 6); },
  jato(x, y, q, vx, esc, dy) { if (this.l.length < 26) this.l.push({ x, y, q, vx, esc, t: 0, dy: dy || 0 }); },
  pisa(x, y, esc) { const a = this.em(x, y) || this.em(x + 14, y) || this.em(x - 14, y); this.jato(x, y, 4, 0, a ? esc : esc * .55); if (a) Som.fx("splash", .25); },
  roda(v) { // pneu na poça levanta um leque de água; na estrada molhada, só respingos de lama
    const a = this.em(v.x - 18, v.y), b = this.em(v.x + 18, v.y), lama = J.lama > 0; if ((a || b || lama) && v.t % 4 === 0) { this.jato(v.x - 24, v.y, 0, .6, .8 + Math.random() * .35); if (b) this.jato(v.x + 12, v.y, 0, 1.2, .5 + Math.random() * .2); if (!v.molhou) { v.molhou = true; Som.fx("splash", .2); } } else if (!a && !b && !lama) { v.molhou = false; if (v.vel > .3 && v.t % 7 === 0) this.jato(v.x - 28, v.y, 0, .4, .34 + Math.random() * .14); }
  },
  passo() { this.t++; for (const r of this.l) { r.t++; r.x += r.vx; } this.l = this.l.filter(r => r.t < 20); },
  desenhar(cam) {
    const c = V.c, cv = c.canvas, r = J.relamp, luz = r > 0 ? Math.min(1, r / 14) : 0; for (const [a, b, y0] of J.mapa.pocas) {
      const x0 = a - cam.x, x1 = b - cam.x, y = y0 - cam.y + 1, H = 9; if (x1 < 0 || x0 > V.W || y < 24 || y > V.H - 4) continue;
      for (let k = 0; k < H; k++) { // fatias de 1 pixel: a poça é mais larga em cima e o reflexo ondula
        const cur = Math.round(Math.pow(k / H, 2.2) * (b - a) * .32) + (k === 0 ? 3 : 0), e = Math.max(0, x0 + cur), d = Math.min(V.W, x1 - cur), w = d - e; if (w <= 2) continue;
        c.fillStyle = k < 2 ? "#5774ac" : k < 5 ? "#344c84" : "#1f2c57"; c.fillRect(e, y + k, w, 1); const ys = Math.round(y - 3 - k * 3.4), o = Math.round(Math.sin(this.t * .11 + k * 1.3) * 1.4); if (ys > 0) { c.globalAlpha = .5; c.drawImage(cv, Math.max(0, e + o), ys, w - Math.abs(o), 1, e, y + k, w - Math.abs(o), 1); c.globalAlpha = 1; }
        if (luz && k < 6) { c.globalAlpha = luz * .5; c.fillStyle = "#cee8ff"; c.fillRect(e, y + k, w, 1); c.globalAlpha = 1; }
      }
      c.fillStyle = "#aceaff"; for (let i = 0; i < 4; i++) { const g = (this.t + i * 13 + (a >> 4) * 7) % 34, s = Math.floor((this.t + i * 13 + (a >> 4) * 7) / 34) * 37 + i * 61 + a, px = Math.round(x0 + 10 + (s * 29 % 97) / 97 * (b - a - 20)), py = y + 1 + s % 4; if (g > 15) continue; const L = 1 + (g >> 2); c.fillRect(px - L - 1, py, 2, 1); c.fillRect(px + L, py, 2, 1); if (g < 4) c.fillRect(px, py - 3 + (g >> 1), 1, 2); else c.fillRect(px - L + 1, py - 1, L * 2 - 1, 1); } // pingos de chuva
      c.fillStyle = "#86a4dc"; const f = Math.round(Math.sin(this.t * .04 + a) * 8); c.fillRect(Math.max(0, x0 + 16 + f), y, 12, 1); c.fillRect(Math.max(0, x1 - 34 - f), y + 1, 9, 1);
    }
    for (const g of this.l) spr("resp", g.q + Math.min(3, g.t / 5 | 0), g.x - cam.x, g.y - cam.y + 4, false, { esc: g.esc });
  }
};
const Manada2 = { // parassaurolofos fugindo do T. rex, em duas distâncias. São enfeite: não encostam em ninguém
  l: [], t: 0, prox: 0, base: null, V: [[.44, "para2", 4.5, "#54649c"], [.66, "para", 4.3, "#8494c4"]],
  comecar() { this.l = []; this.t = 0; this.prox = 40; this.base = null; this.k = 0; },
  grupo() { const pl = this.k++ % 3 === 1 ? 0 : 1, n = pl ? 3 + (Math.random() * 2 | 0) : 4 + (Math.random() * 3 | 0), [v] = this.V[pl]; let x = J.cam.x * v - 90; for (let i = 0; i < n; i++) { this.l.push({ pl, x, dy: Math.random() * (pl ? 9 : 5) | 0, an: Math.random() * 8, v: 1 + Math.random() * .05 }); x -= (pl ? 74 : 50) + Math.random() * 40; } },
  passo() {
    this.t++; const j = J.jog, anda = !J.rex || J.rex.est !== "entra"; for (const p of this.l) { const [v, , vel] = this.V[p.pl]; p.x += vel * v * p.v * (p.pl ? 1 : 1.02); p.an += .2 * p.v; }
    this.l = this.l.filter(p => { const s = p.x - J.cam.x * this.V[p.pl][0]; return s < V.W + 110 && s > -760; }); if (anda && !J.fimT && --this.prox <= 0) { this.grupo(); this.prox = 330 + Math.random() * 240; if (this.l.some(p => p.pl)) Som.fx("para", 3); }
    const g = J.mapa.piso(j.x, j.y - 60, j.y + 120, false, true), a = g == null ? this.base : g; if (a != null) this.base = this.base == null ? a : this.base + (a - this.base) * .04;
  },
  desenhar(cam) { if (this.base == null) return; const luz = J.relamp > 6, tom = V.tom; for (const pl of [0, 1]) { const [v, n, , cor] = this.V[pl]; V.tom = luz ? null : cor; for (const p of this.l) { if (p.pl !== pl) continue; const x = p.x - cam.x * v; if (x > -90 && x < V.W + 90) spr(n, (p.an | 0) & 7, x, this.base - cam.y - (pl ? 7 : 24) - p.dy, false); } } V.tom = tom; }
};
