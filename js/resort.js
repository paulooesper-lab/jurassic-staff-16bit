// Resort alagado: o rio transbordou e os herbívoros passeiam entre os bangalôs. Microceratus, estegossauro, estiracossauro
// e as atrações que viraram caminho: pedalinho, vitórias-régias, bondinho, toboágua e canoa
"use strict";
const RASO = 10; // profundidade da água rasa, em pixels
Object.assign(CONSTRUIR, {
  resort() {
    const m = new Mapa(290, 42, "resort"); m.ini = [4, 30]; m.fim = [281, 30]; m.pocas = []; m.acesas = { 0: [[-52, -106, 16], [52, -106, 16], [0, -88, 26]], 3: [[7, -66, 21]], 7: [[-59, -138, 16], [59, -138, 16]] }; m.cor = ["#0c5057", "#34a490", "#aceace"];
    m.terreno([[0, 30], [71, 30], [72, 31], [98, 31], [99, 30], [153, 30]]).terreno([[153, 20], [162, 20], [182, 30], [185, 30], [186, 31], [206, 31], [207, 30], [235, 30], [236, 31], [270, 31], [271, 30], [290, 30]]);
    const lago = (x0, x1) => m.vazio(x0, 30, x1 - x0 + 1, 8).agua(x0, x1, 31), raso = (x0, x1) => { m.aguas.push({ x0: x0 - .6, x1: x1 - .4, y: 31 - (RASO + 5) / T, raso: RASO }); }, o = (n, x, y, k) => m.obj(n, x, y || 30, k), a = (n, x, y, k) => m.obj(n, x, y || 30, Object.assign({ f: "atracao" }, k));
    const bangalo = (x, y) => { o(0, x, y); m.plat(x - 5, y - 4, 10, "nada"); }; // a varanda fica 67 pixels acima do pé
    lago(34, 66); lago(110, 152); lago(211, 228); raso(72, 98); raso(186, 206); raso(236, 270);
    // passarelas e varandas
    m.plat(34, 30, 6).plat(49, 30, 4).plat(63, 30, 4); bangalo(41, 31); m.plat(75, 28, 4); bangalo(87, 31);
    m.plat(99, 27, 4).plat(104, 24, 7).plat(148, 20, 5).plat(186, 28, 3); bangalo(195, 31); m.plat(238, 28, 5).plat(244, 25, 5).plat(258, 28, 6);
    for (const [n, x, y] of [[3, 2], [6, 8], [4, 19], [3, 23.4], [7, 30], [3, 50, 30], [4, 58, 33], [3, 66], [6, 68.4], [4, 80, 31], [3, 95, 31], [7, 103], [4, 131, 35], [4, 144, 36], [5, 159, 20], [3, 156, 20], [3, 184], [4, 203, 31], [3, 208], [6, 206.5], [4, 220, 35], [3, 229.6], [7, 240, 31], [7, 249.6, 31], [7, 259.2, 31], [3, 272], [6, 276], [4, 287]]) o(n, x, y);
    for (const [n, x, y] of [[5, 14], [7, 108, 30], [7, 153.6, 25.6], [6, 54, 31.7], [6, 116, 31.7], [2, 122, 31.9], [6, 128, 31.7], [2, 139, 31.9], [6, 147, 31.7], [6, 213, 31.7], [2, 216, 31.9], [5, 233]]) a(n, x, y);
    for (const [x, y] of [[36.5, 31.9], [64, 31.9], [113, 31.9], [133, 31.9], [225, 31.9]]) a(6, x, y, { frente: true });
    m.ent("item", 10, 30, { q: 0 }).ent("micro", 22, 30).ent("micro", 23.5, 30).ent("micro", 25, 30).ent("micro", 26, 30).ent("item", 17, 30, { q: 6 }).ent("item", 41, 27, { q: 11 }).ent("vitoria", 45, 31).ent("vitoria", 47.8, 31).ent("libelula", 46, 25)
      .ent("pedalinho", 55.5, 31, { x0: 55.4, x1: 60.6 }).ent("espera2", 52, 30, { alvo: "pedalinho" }).ent("posto", 68, 30).ent("item", 77, 28, { q: 1 }).ent("estego", 82, 31).ent("item", 88, 27, { q: 7 }).ent("micro", 92, 31, { cor: "verm" }).ent("micro", 94, 31, { cor: "verm" }).ent("micro", 96, 31, { cor: "verm" })
      .ent("posto", 101, 30).ent("item", 105, 24, { q: 4 }).ent("espera2", 109, 24, { alvo: "bonde" }); for (let k = 0; k < 5; k++) m.ent("bonde", 113, 24, { x1: 151.5, y1: 20, fase: k / 5 });
    m.ent("cabo", 108, 24, { de: 113, x1: 151.5, y1: 20, fim: 153.6 }).ent("item", 131, 19.4, { q: 11 }).ent("libelula", 124, 17).ent("ptera", 141, 11)
      .ent("posto", 155, 20).ent("item", 158, 20, { q: 7 }).ent("toboagua", 162, 20, { x1: 182, y1: 30 }).ent("micro", 188, 31, { cor: "verm" }).ent("micro", 190, 31, { cor: "verm" }).ent("item", 187.5, 28, { q: 2 }).ent("item", 196, 27, { q: 1 }).ent("estego", 199, 31, { dir: -1 }).ent("micro", 203, 31).ent("micro", 204.5, 31)
      .ent("posto", 209, 30).ent("canoa", 213.5, 31, { x1: 223.4 }).ent("espera2", 210.4, 30, { alvo: "canoa" }).ent("libelula", 219, 25).ent("posto", 231, 30).ent("item", 234, 30, { q: 7 }).ent("item", 246, 25, { q: 11 }).ent("item", 240, 28, { q: 0 })
      .ent("grade", 266, 31, { id: "resort", h: 14 }).ent("estiraco", 256, 31, { x0: 240, x1: 270 }).ent("micro", 273, 30).ent("micro", 275, 30).ent("micro", 276.5, 30).ent("saida"); return m;
  }
});

// ------------------------------------------------------------------ microceratus: um metro de comprimento, sempre em bando
class Micro extends Bicho { // o azul é medroso e abre caminho; o vermelho é valente e dá cabeçada na canela
  constructor(x, y, o) { super(x, y, 9, 16, 1); this.verm = o && o.cor === "verm"; this.vel = sorte(2.3, 2.9); this.raioR = 46; this.semZ = true; this.raiva = 40 + Math.random() * 60; }
  corre(v) { // anda, pula degrau e buraco pequeno; não entra na água funda
    this.vx = this.dir * v; if (this.chao) { if (this.parede) this.vy = -4.8; else if (this.beira(this.dir)) { if (J.mapa.piso(this.x + this.dir * 58, this.y - 40, this.y + 40, true, true) != null && !J.mapa.celula(J.mapa.per, this.x + this.dir * 58, this.y + 6)) this.vy = -4.4; else { this.vx = 0; return false; } } else if (this.t % 26 === 0) this.vy = -2; } this.grav(); this.an += v * .1; return true;
  }
  susto(d) { this.est = "foge"; this.t = 0; this.dir = d; this.vy = -2.6; this.chao = false; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, d = Math.sign(dx) || 1; if (this.raiva > 0) this.raiva--;
    if (this.est === "foge") { if (!this.corre(this.vel)) { this.est = "encolhe"; this.t = 0; } else if (this.t > 100) this.est = "ronda"; return; }
    if (this.est === "encolhe") { this.vx = 0; this.encara(dx); this.grav(); if (this.t > 50) { this.est = "foge"; this.t = 60; this.dir = d; } return; }
    if (this.est === "mira") { this.vx = 0; this.encara(dx); this.grav(); if (this.t > 24) { this.est = "cabeca"; this.t = 0; Som.fx("micro", .15); } return; }
    if (this.est === "cabeca") { const foi = this.corre(this.vel * 1.12 * DIFI[J.dif].vel); if (Math.abs(dx) < 34 && this.chao && this.t > 4) { this.vy = -2.6; this.chao = false; } if (this.toca(5, 16) && j.est !== "morto") { if (j.ferir(7, this.x)) Som.fx("chute", .2); this.raiva = 110; this.dir = -d; this.est = "foge"; this.t = 50; this.vy = -3; return; } if (!foi || this.t > 90) { this.est = "ronda"; this.raiva = 60; } return; }
    this.comendo = Math.max(0, (this.comendo || 0) - 1); if (this.isca(200)) return;
    if (this.ve(this.verm ? 150 : 92, 60)) { if (!this.verm) { Som.fx("micro", .4); for (const e of J.ents) if (e instanceof Micro && !e.verm && !e.fora && e.est === "ronda" && Math.abs(e.x - this.x) < 130) e.susto(-d); return; } if (this.raiva <= 0) { this.est = "mira"; this.t = 0; Som.fx("micro", .3); return; } }
    this.ronda(.7);
  }
  desenhar(c) { let q; if (this.dorme > 0) q = 7; else if (this.tonto > 0 || this.est === "encolhe" || this.est === "mira") q = 6; else if (!this.chao) q = 5; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 1.7) & 3; else q = this.comendo ? 6 : 4; this.ponto(this.verm ? "micro2" : "micro", q, c); }
}

// ------------------------------------------------------------------ estegossauro: manso, mas ninguém chega por trás
class Estego extends Bicho {
  constructor(x, y, o) { super(x, y, 52, 78, 9); this.grande = true; this.dir = (o && o.dir) || 1; this.x0 = x; this.folga = 0; this.raioR = 40; }
  zangar() { this.folga = Math.min(this.folga, 20); }
  passo() {
    if (this.base()) return; const j = J.jog, tras = (this.x - j.x) * this.dir, perto = Math.abs(j.y - this.y) < 90, v = DIFI[J.dif].vel; if (this.folga > 0) this.folga--;
    if (this.est === "avisa") { this.vx = 0; this.grav(); if (this.t > 46 / v) { this.est = "rabo"; this.t = 0; Som.fx("chute"); } return; }
    if (this.est === "rabo") { this.vx = 0; this.grav(); if (this.t > 2 && this.t < 17) { if (tras > 24 && tras < 132 && j.y > this.y - 34 && j.y - j.alt < this.y && j.ferir(22, this.x, true)) Som.fx("pedra"); if (this.t === 5) { J.trem(4); for (const k of [70, 110]) if (J.raso(this.x - this.dir * k)) Pocas.jato(this.x - this.dir * k, this.y - RASO + 5, 0, 0, 1); } } if (this.t > 34) { this.est = "ronda"; this.folga = 84 / v; } return; }
    if (this.est === "berra") { this.vx = 0; this.grav(); if (this.t > 54) { this.est = "ronda"; this.berro = 400; } return; }
    if (this.berro > 0) this.berro--;
    if (tras > -10 && tras < 215 && perto && !J.avisoEstego) { J.avisoEstego = true; J.aviso(P("CUIDADO COM A CAUDA! PULE OU ESPERE ELE BATER E PASSE", "MIND THE TAIL! JUMP IT, OR WAIT FOR THE SWING AND GO")); }
    if (tras > 14 && tras < 150 && perto && this.folga <= 0 && j.est !== "morto") { this.est = "avisa"; this.t = 0; Som.fx("estego", .8); return; }
    if (tras < -60 && tras > -170 && perto && !(this.berro > 0)) { this.est = "berra"; this.t = 0; Som.fx("estego", 1); return; }
    const c = this.t % 620; if (c > 400 && c < 560 && this.folga <= 0) { const ida = Math.floor(this.t / 620) & 1; this.vx = this.dir * (ida ? -.22 : .22); this.grav(); this.an += .035; } else { this.vx = 0; this.grav(); }
  }
  desenhar(c) { let q; if (this.dorme > 0) q = 9; else if (this.tonto > 0) q = 8; else if (this.est === "avisa") q = 5; else if (this.est === "rabo") q = this.t < 18 ? 6 : 0; else if (this.est === "berra") q = 7; else if (Math.abs(this.vx) > .1) q = Math.floor(this.an * 2) & 3; else q = 4; this.ponto("estego", q, c); if (this.est === "avisa" && this.t & 8) txt("!", this.x - this.dir * 84 - c.x, this.y - c.y - 128, "verm", 1, "c"); }
}

// ------------------------------------------------------------------ estiracossauro: a cabeça dura abre o portão
class Estiraco extends Bicho {
  constructor(x, y, o) { super(x, y, 60, 62, 1e9); this.grande = true; this.dir = -1; this.x0 = o.x0 * T; this.x1 = o.x1 * T; this.est = "calmo"; this.raioR = 1e4; this.sempre = true; }
  get grade() { return J.ents.find(e => e instanceof Grade); }
  levar(t) { if (this.est === "calmo" || this.est === "livre") return false; this.pisca = 6; if (t === "flash" || t === "gas" || t === "granada") { if (this.est !== "tonto") { this.est = "tonto"; this.t = 60; } return true; } if (J.t % 40 < 8) J.aviso(P("DARDO NÃO FAZ EFEITO! FAÇA ELE BATER NO PORTÃO!", "DARTS DO NOTHING! MAKE IT HIT THE GATE!")); return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, d = Math.sign(dx) || 1, v = [.84, 1, 1.12][J.dif], G = this.grade, molha = (k, e) => { if (J.raso(this.x + k)) Pocas.jato(this.x + k, this.y - RASO + 5, 0, 0, e); };
    if (this.est === "calmo") { this.grav(); if (j.x > this.x0 + 30 && j.x < this.x1 && Math.abs(dx) < V.W * .55 + 60) { this.est = "ruge"; this.t = 0; Som.fx("estiraco"); J.aviso(P("SUBA NA PASSARELA DO PORTÃO E DEIXE ELE BATER!", "CLIMB THE WALKWAY BY THE GATE AND LET IT CRASH!")); } return; }
    if (this.est === "livre") { this.dir = 1; this.vx = 3.4; this.grav(); this.an += .2; if (this.t % 10 === 0) molha(-30, .7); if (this.x > J.cam.x + V.W + 220 || this.x > J.mapa.w * T - 60) this.morto = true; return; } // foi embora pelo portão, contente
    if (this.est === "ruge") { this.vx = 0; this.dir = d; this.grav(); if (this.t < 34 && this.t % 7 === 0) J.trem(4); if (this.t > 56) { this.est = "cisca"; this.t = 0; } return; }
    if (this.est === "cisca") { this.vx = 0; this.dir = d; this.grav(); if (this.t % 14 === 0) { molha(this.dir * 40, .5); J.fx(14, this.x + this.dir * 40, this.y - 2, { vx: -this.dir }); Som.fx("passo", .1); } if (this.t > 52 / v) { this.est = "carga"; this.t = 0; Som.fx("estiraco", 1); } return; }
    if (this.est === "carga") {
      this.vx = this.dir * Math.min(4.9, 1.4 + this.t * .14) * v; this.grav(); this.an += .26; if (this.t % 6 === 0) { molha(-this.dir * 20, .9); molha(this.dir * 40, .6); } if (this.t % 9 === 0) J.trem(2);
      if (Math.abs(j.x - this.x - this.dir * 26) < 52 && j.y > this.y - 40 && j.y - j.alt < this.y) j.ferir(20, this.x, true);
      if (this.parede && this.t > 5) { const g = G && !G.quebrada && this.dir > 0 && Math.abs(G.x - this.x) < 90; this.vx = 0; J.trem(g ? 12 : 7); Som.fx("pedra"); this.est = "tonto"; this.t = 0; if (g && G.bate()) { this.est = "livre"; this.t = 0; } return; }
      if (this.dir < 0 && this.x < this.x0 + 40 || this.t > 150 || (this.x - j.x) * this.dir > 190) { this.est = "freia"; this.t = 0; } return;
    }
    if (this.est === "freia") { this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > 30) { this.est = Math.abs(dx) > V.W * .8 || j.x < this.x0 - 40 ? "volta" : "cisca"; this.t = 0; } return; }
    if (this.est === "volta") { const a = (this.x0 + this.x1) / 2; this.dir = Math.sign(a - this.x) || 1; this.vx = this.dir * 1.3; this.grav(); this.an += .08; if (Math.abs(a - this.x) < 8) { this.vx = 0; this.dir = d; if (j.x > this.x0 && Math.abs(dx) < V.W * .7) { this.est = "cisca"; this.t = 0; } } return; }
    if (this.est === "tonto") { this.vx = this.t < 12 ? -this.dir * 1.2 : 0; this.grav(); if (this.t > [130, 112, 95][J.dif]) { this.est = "ruge"; this.t = 0; Som.fx("estiraco"); } }
  }
  desenhar(c) { const G = this.grade; if (G && G.golpes < 1 && this.est !== "calmo" && !J.fimT) J.seta(Math.round(lim(G.x - 72 - c.x, 20, V.W - 20)), Math.round(G.y - 114 - c.y), true); let q; if (this.est === "tonto") q = this.t < 12 ? 9 : 10; else if (this.est === "ruge") q = this.t < 40 ? 7 : 6; else if (this.est === "cisca") q = this.t % 14 < 8 ? 8 : 6; else if (this.est === "carga" || this.est === "livre") q = Math.floor(this.an * 1.7) % 6; else if (Math.abs(this.vx) > .1) q = Math.floor(this.an * 2) % 6; else q = 6; spr("estiraco", q, this.x - c.x, this.y - c.y + 2, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); if (this.est === "tonto") spr("fx", 5, this.x - c.x + this.dir * 40, this.y - c.y - 72, (J.t >> 3) & 1); if (this.est === "cisca" && this.t & 8) txt("!", this.x - c.x + this.dir * 50, this.y - c.y - 104, "verm", 1, "c"); }
}
class Grade extends Porta { // portão do cercado: três pancadas e ele abre
  constructor(x, y, o) { J.cen.pedaco(Math.floor(x / 256)); super(x, y, o); this.golpes = 0; // o cenário é desenhado antes: a tranca invisível não vira parede de terra
    this.treme = 0; }
  bate() { this.golpes++; this.treme = 24; for (let i = 0; i < 5; i++) J.fx(15, this.x - 10 + sorte(-14, 20), this.y - 12 - i * 20, { vx: sorte(-1, 1.4) }); if (this.golpes < 3) { const f = 3 - this.golpes; J.aviso(f === 2 ? P("ISSO! MAIS DUAS PANCADAS!", "YES! TWO MORE HITS!") : P("SÓ MAIS UMA!", "JUST ONE MORE!")); Som.fx("quebra"); return false; } this.quebrada = true; this.pôr(VAZIO); Som.fx("quebra"); Som.fx("porta"); J.trem(14); J.solto = true; for (let i = 0; i < 8; i++) J.fx(16, this.x + sorte(-20, 30), this.y - sorte(20, 100), { vx: sorte(.5, 4), vy: sorte(-4, -1), g: .2, vida: 50, esc: .5 }); J.aviso(P("O PORTÃO ABRIU! BOM TRABALHO, CABEÇUDO!", "THE GATE IS OPEN! GOOD JOB, HARD HEAD!")); return true; }
  passo() { if (this.treme > 0) this.treme--; }
  desenhar(c) { spr("obj_atracao", this.quebrada ? 4 : 3, this.x - c.x + (this.treme > 0 ? (this.treme & 2 ? 2 : -2) : 0), this.y - c.y + 3); if (!this.quebrada && this.golpes) spr("fx", 5, this.x - c.x, this.y - c.y - 60, (J.t >> 3) & 1, { esc: .5 + this.golpes * .2, alfa: .7 }); const p = (J.t >> 4) & 1; if (!this.quebrada) halo(this.x - c.x + (p ? 47 : -49), this.y - c.y - 116, 14, "#ff7434"); }
}

// ------------------------------------------------------------------ atrações
class Pedalinho { // vai e volta sozinho; sobe e desce com a marola
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y + 7, x0: o.x0 * T, x1: o.x1 * T, dir: 1, v: .75, pw: 34, pa: 15, dx: 0, dy: 0, t: 0, pausa: 0, per: 1, plataforma: true, n: "pedalinho" }); this.y = this.y0; }
  passo() { this.t++; const y = this.y0 + Math.sin(this.t * .05) * 1.5 + (J.jog.plat === this ? 2 : 0), x = this.x; if (this.pausa > 0) this.pausa--; else { this.x += this.dir * this.v; if (this.x <= this.x0 || this.x >= this.x1) { this.x = lim(this.x, this.x0, this.x1); this.dir *= -1; this.pausa = 50; } } this.dx = this.x - x; this.dy = lim(y - this.y, -.6, .6); this.y += this.dy; }
  desenhar(c) { spr("obj_resort", 2, this.x - c.x, this.y - c.y + 5, this.dir < 0); }
}
class Canoa { // só anda com alguém dentro; vazia, volta devagar
  constructor(x, y, o) { Object.assign(this, { x, y: y + 8, y0: y + 8, x0: x, x1: o.x1 * T, v: 0, pw: 54, pa: 12, dx: 0, dy: 0, t: 0, per: 1, plataforma: true, n: "canoa" }); }
  passo() { this.t++; const x = this.x, com = J.jog.plat === this, y = this.y0 + Math.sin(this.t * .045) * 1.4 + (com ? 2 : 0); this.v = aprox(this.v, com ? 1.5 : -.7, .05); this.x = lim(this.x + this.v, this.x0, this.x1); if (this.x === this.x0 || this.x === this.x1) this.v = 0; this.dx = this.x - x; this.dy = lim(y - this.y, -.6, .6); this.y += this.dy; if (com && Math.abs(this.dx) > .5 && this.t % 12 === 0) Pocas.jato(this.x - 54, this.y - 1, 4, -.3, .5); }
  desenhar(c) { spr("obj_atracao", 1, this.x - c.x, this.y - c.y + 6); }
}
class Vitoria { // a vitória-régia aguenta pouco: afunda com o peso e volta
  constructor(x, y) { Object.assign(this, { x, y: y + 5, y0: y + 5, pw: 24, pa: 2, dx: 0, dy: 0, fundo: 0, t: 0, per: 1, plataforma: true, n: "vitoria" }); }
  passo() { this.t++; const com = J.jog.plat === this; this.fundo = com ? this.fundo + .15 : Math.max(0, this.fundo - .6); this.atravessa = this.fundo > 17 || (this.atravessa && this.fundo > 4); const y = this.y0 + this.fundo + Math.sin(this.t * .05 + this.x) * .8; this.dy = y - this.y; this.y = y; if (com && this.fundo < .5) Som.fx("splash", .5); }
  desenhar(c) { spr("obj_atracao", 6, this.x - c.x, this.y - c.y + 9, false, { alfa: this.fundo > 14 ? .6 : 1 }); }
}
class Bonde { // vai pelo cabo da frente e volta pelo de trás, longe
  constructor(x, y, o) { const X1 = o.x1 * T, L = X1 - x; Object.assign(this, { xa: x, ya: y, xb: X1, yb: o.y1 * T, L, v: 1.15, d: o.fase * L * 2, pw: 42, pa: 0, dx: 0, dy: 0, per: 1, t: 0, plataforma: true, sempre: true, bonde: true, n: "bonde" }); this.pos(); }
  pos() { const k = this.d < this.L ? this.d / this.L : 2 - this.d / this.L; this.volta = this.d >= this.L; this.atravessa = this.volta; this.x = this.xa + (this.xb - this.xa) * k; this.y = this.ya + (this.yb - this.ya) * Math.min(1, k / .86); } // chega na estação já na altura do deque
  passo() { const x = this.x, y = this.y, b = this.volta; this.t++; this.d = (this.d + this.v) % (this.L * 2); this.pos(); this.dx = b === this.volta ? this.x - x : 0; this.dy = b === this.volta ? this.y - y : 0; if (J.jog.plat === this && this.t % 16 === 0) Som.fx("trilho", .3); }
  get longe() { return this.volta; }
  desenhar(c) { if (!this.volta) return spr("obj_atracao", 0, this.x - c.x, this.y - c.y + 6); const p = Math.min(1, (this.d - this.L) / 44, (this.L * 2 - this.d) / 44); V.sombra = true; spr("obj_atracao", 0, this.x - c.x, this.y - c.y + 6 - 48 * p, true, { esc: 1 - .38 * p }); V.sombra = false; } // na roda da torre ele vai diminuindo
}
class Cabo { // cabos do bondinho, de torre a torre
  constructor(x, y, o) { Object.assign(this, { x, y, de: o.de * T, x1: o.x1 * T, y1: o.y1 * T, fim: o.fim * T, sempre: true, largo: true }); }
  passo() {} get longe() { return true; }
  desenhar(c) { const k = V.c, L = this.x1 - this.de; for (const [dy, cor, h] of [[-109, "#2c4650", 1], [-101, "#0c1c24", 2]]) { k.fillStyle = cor; for (let x = Math.max(0, Math.round(this.x - c.x)); x < Math.min(V.W, this.fim - c.x); x += 2) k.fillRect(x, Math.round(this.y + (this.y1 - this.y) * lim((x + c.x - this.de) / L / .86, 0, 1) + dy - c.y), 2, h); } }
}
class Toboagua { // encosta escorregadia: desce sozinho e termina num espirro
  constructor(x, y, o) { Object.assign(this, { x, y, x1: o.x1 * T, y1: o.y1 * T, v: 0, sempre: true, largo: true }); }
  passo() {
    const j = J.jog, p = (j.x - this.x) / (this.x1 - this.x), y = this.y + (this.y1 - this.y) * lim(p, 0, 1), em = p > 0 && p < 1 && j.chao && Math.abs(j.y - y) < 12 && j.est === "livre"; if (!em) { if (this.v > 1.5 && p >= 1 && j.chao && p < 1.2) { Pocas.jato(j.x + 8, j.y - 3, 0, .6, 1.1); Som.fx("splash"); j.vx = Math.min(4, this.v + 1.6); } this.v = Math.max(0, this.v - .2); if (p >= 1) this.v = 0; return; }
    this.v = Math.min(2.6, this.v + .06); j.x += this.v; if (J.t % 7 === 0) { Pocas.jato(j.x - 6, j.y - 1, 4, .5, .5); Som.fx("nada", .25); }
  }
  desenhar(c) { const k = V.c, N = this.x1 - this.x, h = this.y1 - this.y; for (let i = Math.max(0, Math.floor(c.x - this.x)); i < N && this.x + i - c.x < V.W; i++) { const x = Math.round(this.x + i - c.x), y = Math.round(this.y + h * i / N - c.y); k.fillStyle = "#e8b428"; k.fillRect(x, y - 1, 1, 2); k.fillStyle = "#1c74ac"; k.fillRect(x, y + 1, 1, 7); k.fillStyle = "#57c4ea"; k.fillRect(x, y + 1 + ((i * 5 - J.t * 9) >> 4 & 3), 1, 2); if ((i - J.t * 3 & 31) < 3) { k.fillStyle = "#e8fcff"; k.fillRect(x, y + 1, 1, 2); } k.fillStyle = "#b07410"; k.fillRect(x, y + 8, 1, 2); k.fillStyle = "#0c1c14"; k.fillRect(x, y + 10, 1, 1); } }
}
class Espera2 { // mesma ideia da Espera, para as atrações
  constructor(x, y, o) { Object.assign(this, { x, y, alvo: o.alvo, t: 0, a: null, naFrente: true, sempre: true }); }
  passo() {
    const j = J.jog, perto = Math.abs(j.x - this.x) < 70 && Math.abs(j.y - this.y) < 30 && !j.plat && !J.fimT; this.a = null; if (!perto) { if (Math.abs(j.x - this.x) > 220) this.t = 0; return; } this.t++;
    this.a = J.ents.find(e => e.n === this.alvo && !e.atravessa && Math.abs(e.x - this.x) - e.pw < (this.alvo === "bonde" ? 56 : 40)) || null;
    if (this.alvo === "canoa") { if (this.t === 10) J.aviso(P("SUBA NA CANOA: ELA ANDA SOZINHA", "HOP IN THE CANOE: IT MOVES BY ITSELF")); return; }
    if (this.a) { if (!this.viu) { this.viu = true; J.aviso(this.alvo === "bonde" ? P("AGORA! PULE NO BONDINHO!", "NOW! JUMP IN THE CABLE CAR!") : P("AGORA! PULE NO PEDALINHO!", "NOW! JUMP ON THE PEDAL BOAT!")); } } else if (this.t > 12 && (this.t - 13) % 330 === 0) J.aviso(this.alvo === "bonde" ? P("ESPERE: JÁ VEM OUTRO BONDINHO", "WAIT: ANOTHER CABLE CAR IS COMING") : P("ESPERE: O PEDALINHO JÁ VOLTA", "WAIT: THE PEDAL BOAT IS COMING BACK"));
  }
  desenhar(c) { const a = this.a; if (a) J.seta(Math.round(lim(a.x - c.x, 20, V.W - 20)), Math.round(a.y - a.pa - c.y - (this.alvo === "bonde" ? 84 : 66)), true); }
}
Object.assign(CRIAR, {
  micro: e => new Micro(e.X, e.Y, e), estego: e => new Estego(e.X, e.Y, e), estiraco: e => new Estiraco(e.X, e.Y, e), grade: e => new Grade(e.X, e.Y, e), pedalinho: e => new Pedalinho(e.X, e.Y, e), canoa: e => new Canoa(e.X, e.Y, e), vitoria: e => new Vitoria(e.X, e.Y), bonde: e => new Bonde(e.X, e.Y, e), cabo: e => new Cabo(e.X, e.Y, e), toboagua: e => new Toboagua(e.X, e.Y, e), espera2: e => new Espera2(e.X, e.Y, e)
});
