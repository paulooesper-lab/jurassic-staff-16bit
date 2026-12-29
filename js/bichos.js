// Dinossauros, guardas, projéteis e peças do cenário. Ninguém morre: os bichos dormem, os guardas ficam tontos.
"use strict";
class Dardo {
  constructor(x, y, vx, vy, tipo) { Object.assign(this, { x, y, vx, vy, tipo, t: 0, proj: true }); }
  passo() { this.t++; this.x += this.vx; this.y += this.vy; if (J.mapa.cheio(this.x, this.y)) { this.morto = true; J.fx(2, this.x, this.y, { vida: 4 }); return; } if (this.t > 70) this.morto = true; if (J.golpe(this.x, this.y, 5, 4, "dardo", this.tipo ? 2.5 : 1, Math.sign(this.vx), true)) { this.morto = true; Som.fx("acerto"); } }
  desenhar(c) { spr("fx", this.tipo ? 1 : 0, this.x - c.x, this.y - c.y + 4, this.vx < 0, this.vy ? { giro: Math.atan2(this.vy, Math.abs(this.vx)) * (this.vx < 0 ? -1 : 1), esc: .55 } : { esc: .55 }); }
}
class Granada {
  constructor(x, y, vx, vy, id) { Object.assign(this, { x, y, vx, vy, id, t: 0, proj: true }); }
  passo() {
    this.t++; this.vy += .24; const m = J.mapa; let nx = this.x + this.vx, ny = this.y + this.vy; if (m.cheio(nx, this.y)) { this.vx *= -.45; nx = this.x; }
    const p = this.vy > 0 ? m.piso(nx, this.y - 1, ny, true, true) : null; if (p != null) { ny = p; if (this.id === "sorvete") { this.vx = this.vy = 0; if (!this.pousou) { this.pousou = this.t; J.isca = this; Som.fx("pouso"); } } else { this.vy *= -.4; this.vx *= .6; if (Math.abs(this.vy) < .8) this.vy = 0; } } this.x = nx; this.y = ny;
    if (this.id === "gas" && this.t > 42) { this.morto = true; J.novo(new Nuvem(this.x, this.y - 8)); Som.fx("gas"); }
    if (this.id === "flash" && this.t > 38) { this.morto = true; J.fx(10, this.x, this.y - 6, { vida: 16 }); J.brilho = { x: this.x, y: this.y - 14, t: 22 }; Som.fx("luz"); J.trem(4); for (const e of J.ents) if (e.levar && Math.abs(e.x - this.x) < V.W * .7 && Math.abs(e.y - this.y) < 170) e.levar("flash", 2, Math.sign(e.x - this.x) || 1); }
    if (this.id === "sorvete" && (this.t > 620 || this.mordidas > 200)) { this.morto = true; if (J.isca === this) J.isca = null; }
    if (this.y > m.h * T + 40) this.morto = true;
  }
  desenhar(c) { const i = { gas: 3, flash: 4, sorvete: 6 }[this.id]; spr("itens", i, this.x - c.x, this.y - c.y + 1, false, this.id === "sorvete" ? null : { giro: this.t * .2, esc: .7 }); }
}
class Nuvem {
  constructor(x, y) { Object.assign(this, { x, y, t: 0, proj: true }); }
  passo() { this.t++; if (this.t > 200) this.morto = true; if (this.t % 12 === 0) J.golpe(this.x, this.y - 6, 34, 26, "gas", .75, 0); }
  desenhar(c) { const q = this.t < 8 ? 6 : this.t < 16 || this.t > 180 ? 7 : 8; if (this.t > 170 && this.t & 1) return; for (const [a, b, f] of [[-14, 0, 0], [13, 3, 1.4], [0, -12, 2.6]]) spr("fx", q, this.x - c.x + a + Math.sin(this.t * .05 + f) * 4, this.y - c.y + 14 + b, f === 1.4, { alfa: .8 }); }
}
class RedeV {
  constructor(x, y, vx, vy, minha) { Object.assign(this, { x, y, vx, vy, minha, t: 0, proj: true }); }
  passo() {
    this.t++; this.vy += .06; this.x += this.vx; this.y += this.vy; if (J.mapa.cheio(this.x, this.y) || this.t > 80) { this.morto = true; return; }
    if (this.minha) { if (J.golpe(this.x, this.y, 13, 13, "rede", 9, Math.sign(this.vx), true)) { this.morto = true; Som.fx("rede"); } }
    else { const j = J.jog; if (Math.abs(j.x - this.x) < j.mw + 8 && this.y > j.y - j.alt - 4 && this.y < j.y + 4 && j.est !== "morto" && j.inv <= 0) { this.morto = true; Som.fx("rede"); if (j.est === "chute") return; j.preso = 150; j.vx = 0; j.est = "livre"; j.drenar(9); j.inv = 0; J.aviso(P("APERTE TUDO PARA SE SOLTAR!", "MASH BUTTONS TO BREAK FREE!")); } }
  }
  desenhar(c) { spr("fx", 11, this.x - c.x, this.y - c.y + 14, this.vx < 0, { esc: lim(.35 + this.t * .05, 0, .9), giro: this.t * .05 }); }
}

// ------------------------------------------------------------------ base dos bichos
class Bicho extends Corpo {
  constructor(x, y, mw, alt, res) { super(x, y, mw, alt); this.res = res; this.acum = 0; this.dorme = 0; this.tonto = 0; this.t = 0; this.an = Math.random() * 4; this.est = "ronda"; this.ini = x; this.raioR = 70; this.pisca = 0; this.dir = Math.random() < .5 ? 1 : -1; this.inimigo = true; }
  get fora() { return this.dorme > 0 || this.tonto > 0 || this.caido; }
  levar(tipo, f, dir) {
    if (this.dorme > 0 || this.caido || this.invulneravel) return false; const raptor = J.camp === "raptor";
    if (tipo === "flash") { if (this.semFlash) return false; this.tonto = 170; this.est = "ronda"; this.pisca = 8; return true; }
    if (tipo === "rugido") { if (this.grande) return false; this.tonto = 110; this.pisca = 6; return true; }
    if (tipo === "rede" && !this.grande) { this.redeT = 420; this.adormecer(420, true); return true; }
    this.pisca = 6; this.acum += f; if (dir && !this.grande) { this.vx = dir * 1.6; if (tipo === "chute" || tipo === "mordida") { this.vy = -2; this.chao = false; this.tonto = Math.max(this.tonto, 26); } } if (tipo === "choque") this.tonto = Math.max(this.tonto, 30 + f * 12);
    if (this.zangar) this.zangar(tipo); if (this.acum >= this.res) { if (raptor) { this.caido = true; J.nocautes++; this.adormecer(1e9, true); } else this.adormecer(420); } return true;
  }
  adormecer(n) { this.dorme = Math.round(n * (n > 1e6 ? 1 : J.jog.p.sono)); this.acum = 0; this.tonto = 0; this.est = "ronda"; if (!this.jaDormiu) { this.jaDormiu = true; J.dormiram++; } Som.fx("dorme"); this.voz && 0; }
  base() { // cuida de sono, tontura e gravidade; devolve true se está fora de ação
    this.t++; if (this.pisca > 0) this.pisca--; if (this.acum > 0 && this.t % 60 === 0) this.acum = Math.max(0, this.acum - .12); if (this.redeT > 0) this.redeT--;
    if (this.dorme > 0) { this.dorme--; this.vx = aprox(this.vx, 0, .15); this.grav(); if (this.dorme % 50 === 25 && !this.semZ) J.zzz(this.x + this.dir * 10, this.y - this.alt * .6); if (this.dorme === 0) { this.vigia = 30; } return true; }
    if (this.tonto > 0) { this.tonto--; this.vx = aprox(this.vx, 0, .12); this.grav(); return true; } return false;
  }
  grav() { this.vy += .28; this.mover(J.mapa, null); }
  ve(d, dy) { const j = J.jog; return j.est !== "morto" && Math.abs(j.x - this.x) < d && Math.abs(j.y - this.y) < (dy || 60) && !(j.quem === "raptor" && j.agachado && Math.abs(j.x - this.x) > 60 && this.humano); }
  toca(mx, topo, fundo) { const j = J.jog; return Math.abs(j.x - this.x) < mx + j.mw && j.y > this.y - topo && j.y - j.alt < this.y - (fundo || 0); }
  beira(d, dist) { const m = J.mapa, x = this.x + d * (this.mw + (dist || 4)); return m.piso(x, this.y - 12, this.y + 22, true, true) == null || m.celula(m.per, x, this.y - 2) || m.celula(m.per, x, this.y + 6) === 2; }
  // olha para o alvo sem tremer: só vira quando ele passou mesmo para o outro lado e se já faz um tempinho da última virada
  encara(dx, folga) { const d = Math.sign(dx), q = J.t - this.virou; if (d && d !== this.dir && Math.abs(dx) >= (folga == null ? Math.min(16, 4 + this.mw * .4) : folga) && !(q >= 0 && q < 24)) { this.dir = d; this.virou = J.t; } return this.dir; }
  meiaVolta() { const q = J.t - this.virou; if (q >= 0 && q < 40) return; this.dir *= -1; this.virou = J.t; } // bateu ou chegou no limite
  ronda(v) { // passeia em volta de casa: vira uma vez, para um pouco e segue (se virasse durante a pausa, tremia de um lado para o outro)
    const d = this.x - (this.centro == null ? this.ini : this.centro), longe = Math.abs(d) > this.raioR, fora = longe && Math.sign(d) === this.dir;
    if (this.pausa > 0) { this.pausa--; this.vx = 0; }
    else if (this.parede || fora || (this.chao && this.beira(this.dir))) { this.vx = 0; const q = J.t - this.virou; if (q >= 0 && q < 24) return this.grav(); if (longe && !fora) this.centro = this.x; this.dir *= -1; this.virou = J.t; this.pausa = 40 + Math.random() * 60; } // não consegue voltar para casa: passeia por aqui mesmo
    else this.vx = this.dir * v;
    this.grav(); this.an += Math.abs(this.vx) * .05;
  }
  isca(d) { const s = J.isca; if (!s || !s.pousou || Math.abs(s.x - this.x) > (d || 200) || Math.abs(s.y - this.y) > 90) return false; const dx = s.x - this.x; if (Math.abs(dx) < this.mw + 8) { this.vx = 0; this.comendo = 10; s.mordidas = (s.mordidas || 0) + .3; } else { this.dir = Math.sign(dx); this.vx = this.dir * 1.6; if (this.chao && (this.parede || this.beira(this.dir))) this.vx = 0; } this.grav(); this.an += Math.abs(this.vx) * .06; return true; }
  ponto(n, q, c, v, o) { const p = this.pisca > 0 && this.pisca & 1 ? "#ffffff" : null; spr(n, q, this.x - c.x, this.y - c.y, v == null ? this.dir < 0 : v, p ? Object.assign({ tinta: p }, o || {}) : o); if (this.tonto > 40 && !this.dorme) spr("fx", 5, this.x - c.x + this.dir * (this.mw * .5), this.y - c.y - this.alt + 6 + Math.sin(this.t * .2) * 2, (this.t >> 3) & 1, { esc: .6 }); if (this.redeT > 0) spr("fx", 11, this.x - c.x, this.y - c.y + 5, false, { alfa: .9, esc: Math.max(1, this.mw / 16) }); }
}

class Compy extends Bicho {
  constructor(x, y) { super(x, y, 6, 14, 1); this.vel = sorte(1.7, 2.3); this.raioR = 40; this.semZ = true; }
  passo() {
    const j = J.jog;
    if (this.preso) { if (j.est === "morto" || this.soltar) { this.preso = false; this.soltar = false; this.tonto = 50; this.vy = -3; this.vx = -j.dir * 2; j.grudados = Math.max(0, j.grudados - 1); return; } this.x = j.x + this.px; this.y = j.y - this.py; this.t++; if (this.t % 26 === 0) { j.drenar(3); Som.fx("compy", .2); } return; }
    if (this.base()) return; if (this.fuga > 0) { this.fuga--; this.vx = this.dir * 2.6; this.grav(); this.an += .3; return; }
    this.comendo = Math.max(0, (this.comendo || 0) - 1); if (this.isca(260)) return; const dx = j.x - this.x;
    if (this.ve(150, 70)) {
      if (this.t % 70 === 0) Som.fx("compy", .3); this.encara(dx); if (this.chao) { this.vx = this.dir * this.vel; if (this.beira(this.dir)) this.vx = 0; if (this.parede) this.vy = -4.6; if (Math.abs(dx) < 46 && this.t % 34 === 0) { this.vy = -3.6; this.vx = this.dir * 2.8; this.salto = true; } } this.grav(); this.an += Math.abs(this.vx) * .09;
      if (this.toca(4, 16) && !this.chao && j.inv <= 0 && j.est !== "morto" && !J.fimT && j.grudados < 3) { this.preso = true; this.px = -j.dir * sorte(1, 6); this.py = sorte(4, 18); j.grudados++; this.dir = j.dir; }
    } else this.ronda(.8);
  }
  levar(t, f, d) { if (t === "mordida" && J.camp === "raptor") { this.morto = true; J.jog.curar(14); J.jog.est = "livre"; Som.fx("comer"); J.fx(14, this.x, this.y - 4); J.pontos++; if (this.preso) J.jog.grudados--; return true; } if (this.preso) return false; return super.levar(t, f, d); }
  desenhar(c) { let q; if (this.preso) q = 11; else if (this.dorme > 0) q = 9; else if (this.tonto > 0) q = 8; else if (this.comendo) q = 7; else if (!this.chao) q = 5; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 2) & 3; else q = this.t % 160 < 30 ? 10 : 4; this.ponto("compy", q, c); }
}

class RaptorN extends Bicho {
  constructor(x, y, o) { super(x, y, 14, 34, o && o.forte ? 5 : 3); this.raioR = 90; if (o && o.dir) this.dir = o.dir; this.dorm = o && o.dorme; this.calma = o && o.fraco ? .72 : 1; if (o && o.fraco) this.res = 2; this.pele = (o && o.cor) || "raptor2"; }
  zangar() { this.bravo = 300; }
  get fo() { return 1; } get v1() { return "raptor"; } get v2() { return "raptor2"; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, v = DIFI[J.dif].vel * this.calma; if (this.bravo > 0) this.bravo--;
    if (this.est === "prepara") { this.vx = 0; this.encara(dx); this.grav(); if (this.t > 26 / v) { this.est = "salta"; this.t = 0; this.vy = -4.4; this.vx = lim(dx / 30, -4.2, 4.2); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; Som.fx(this.v2); } return; }
    if (this.est === "salta") { this.grav(); if (this.toca(16, 34) && this.t < 60) { if (j.ferir(16 * this.fo, this.x, true)) { this.vx *= -.4; } } if (this.chao && this.t > 4) { this.est = "volta"; this.t = 0; } return; }
    if (this.est === "volta") { this.vx = 0; this.grav(); if (this.t > 34 / v) this.est = "ronda"; return; }
    if (this.est === "morde") { this.vx = 0; this.grav(); if (this.t === 9 && this.toca(34, 36)) j.ferir(14 * this.fo, this.x); if (this.t > 28) this.est = "ronda"; return; }
    if (this.comendo = Math.max(0, (this.comendo || 0) - 1), this.isca(120)) return;
    if (this.ve(this.bravo ? 260 : 165, 74)) {
      if (!this.viu) { this.viu = true; Som.fx(this.v1, 1); this.ruge = 22; } if (this.ruge > 0) { this.ruge--; this.vx = 0; this.encara(dx); this.grav(); return; }
      this.encara(dx); const a = Math.abs(dx); if (a < 44 && Math.abs(j.y - this.y) < 30) { this.est = "morde"; this.t = 0; Som.fx("morde", .3); return; } if (a < 112 && this.chao && this.t % 50 < 2) { this.est = "prepara"; this.t = 0; return; }
      this.vx = this.dir * 2 * v; if (this.chao && this.beira(this.dir)) { if (J.mapa.piso(this.x + this.dir * 80, this.y - 60, this.y + 60, true, true) != null && Math.abs(dx) > 40) { this.vy = -5; this.vx = this.dir * 3; } else this.vx = 0; } if (this.parede && this.chao) this.vy = -5.8; this.grav(); this.an += Math.abs(this.vx) * .07;
    } else { if (this.t % 400 === 0) this.viu = false; this.ronda(1); }
  }
  desenhar(c) { let q; if (this.dorme > 0) q = 17; else if (this.tonto > 0) q = 16; else if (this.est === "prepara") q = 10; else if (this.est === "salta") q = this.vy < 0 ? 13 : 14; else if (this.est === "volta") q = 15; else if (this.est === "morde") q = this.t < 10 ? 11 : 12; else if (this.ruge > 0) q = 9; else if (this.comendo) q = 18; else if (!this.chao) q = 13; else if (Math.abs(this.vx) > .25) q = Math.floor(this.an * 1.4) % 8; else q = 8; this.ponto(this.pele, q, c); }
}

class Paqui extends Bicho {
  constructor(x, y) { super(x, y, 17, 38, 4); this.raioR = 60; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, v = DIFI[J.dif].vel;
    if (this.est === "cisca") { this.vx = 0; this.encara(dx); this.grav(); if (this.t % 16 === 0) J.fx(14, this.x - this.dir * 14, this.y - 2); if (this.t > 46 / v) { this.est = "carga"; this.t = 0; Som.fx("paqui"); } return; }
    if (this.est === "carga") { this.vx = this.dir * 3.7 * v; this.grav(); this.an += .3; if (this.t % 9 === 0) J.fx(14, this.x - this.dir * 18, this.y - 2); if (this.toca(18, 38) && j.est !== "dor") { if (j.ferir(22, this.x, true)) { this.est = "ronda"; this.t = 0; } } for (const e of J.ents) if (e.empurrao && Math.abs(e.x - this.x) < 30 && Math.abs(e.y - this.y) < 20) e.empurrao(this.dir * 2.5); if (this.parede) { this.est = "ronda"; this.tonto = 170; this.vx = -this.dir * 2; this.vy = -2; J.trem(6); Som.fx("pedra"); return; } if (this.t > 90 || (this.chao && this.beira(this.dir, 10))) { this.est = "ronda"; this.t = 0; this.vx = 0; } return; }
    if (this.ve(170, 44) && this.t > 40) { this.est = "cisca"; this.t = 0; return; } this.ronda(.6);
  }
  desenhar(c) { let q; if (this.dorme > 0) q = 7; else if (this.tonto > 0) q = 6; else if (this.est === "cisca") q = this.t % 16 < 8 ? 1 : 0; else if (this.est === "carga") q = 2 + (Math.floor(this.an * 1.3) & 3); else q = Math.abs(this.vx) > .1 ? 2 + (Math.floor(this.an * 2) & 3) : 0; this.ponto("paqui", q, c); }
}

class Terizino extends Bicho {
  constructor(x, y) { super(x, y, 22, 96, 9); this.grande = true; this.raioR = 50; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x;
    if (this.est === "ergue") { this.vx = 0; this.grav(); if (this.t === 4) Som.fx("terizino"); if (this.t > 34) { this.est = "corta"; this.t = 0; } return; }
    if (this.est === "corta") { this.vx = this.t < 6 ? this.dir * 3 : 0; this.grav(); if (this.t === 4) { J.trem(5); Som.fx("chute"); } if (this.t < 12 && j.dir != null && Math.abs(j.x - (this.x + this.dir * 40)) < 44 && j.y > this.y - 70 && j.y - j.alt < this.y) j.ferir(28, this.x, true); if (this.t > 46) { this.est = "ronda"; this.t = 0; } return; }
    this.comendo = Math.max(0, (this.comendo || 0) - 1); if (this.isca(220)) return;
    if (this.ve(170, 90)) { this.encara(dx); this.vx = Math.abs(dx) > 62 ? this.dir * .85 : 0; if (this.chao && this.beira(this.dir)) this.vx = 0; this.grav(); this.an += Math.abs(this.vx) * .06; if (Math.abs(dx) < 78 && this.t > 40) { this.est = "ergue"; this.t = 0; } } else this.ronda(.5);
  }
  desenhar(c) { let q; if (this.dorme > 0) q = 7; else if (this.tonto > 0) q = 6; else if (this.est === "ergue") q = 4; else if (this.est === "corta") q = 5; else q = Math.abs(this.vx) > .1 ? 1 + (Math.floor(this.an * 2) % 3) : 0; this.ponto("terizino", q, c); }
}

class Ptera extends Bicho {
  constructor(x, y) { super(x, y, 16, 20, 2); this.y0 = y; this.raioR = 130; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog; if (this.dorme > 0 || this.tonto > 0) { if (this.dorme > 0) this.dorme--; else this.tonto--; this.vy = Math.min(5, this.vy + .2); this.vx *= .97; this.mover(J.mapa, null); if (!this.dorme && !this.tonto) this.est = "sobe"; return; }
    this.an += .11; if (this.est === "mergulha") { this.x += this.vx; this.y += this.vy; if (this.toca(16, 20)) { if (j.ferir(16, this.x, true)) this.est = "sobe"; } if (this.y > this.alvoY || J.mapa.cheio(this.x, this.y + 4) || this.t > 80) { this.est = "sobe"; this.t = 0; } return; }
    if (this.est === "sobe") { this.vx = this.dir * 2.2; this.vy = -1.9; this.x += this.vx; this.y += this.vy; if (this.y <= this.y0) { this.y = this.y0; this.est = "ronda"; this.t = 0; } return; }
    const v = DIFI[J.dif].vel; if (Math.abs(this.x - this.ini) > this.raioR && Math.sign(this.x - this.ini) === this.dir) this.dir *= -1; this.x += this.dir * 1.5 * v; this.y = this.y0 + Math.sin(this.t * .05) * 7;
    if (this.t > 70 && j.est !== "morto" && j.y > this.y + 20 && j.y - this.y < 190 && Math.abs(j.x - this.x) < 120 && Math.abs(j.x - this.x) > 26) { this.est = "mergulha"; this.t = 0; this.dir = Math.sign(j.x - this.x); const n = 38 / v; this.vx = (j.x - this.x) / n; this.vy = (j.y - 22 - this.y) / n; this.alvoY = j.y - 8; Som.fx("ptera"); }
  }
  desenhar(c) { let q; if (this.dorme > 0) q = this.chao ? 7 : 6; else if (this.tonto > 0) q = 6; else if (this.est === "mergulha") q = 5; else q = this.est === "ronda" && this.t % 120 > 80 ? 4 : Math.floor(this.an * 1.2) & 3; this.ponto("ptera", q, c); }
}

class Libelula extends Bicho {
  constructor(x, y) { super(x, y, 9, 12, 1); this.y0 = y; this.raioR = 60; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog; if (this.dorme > 0 || this.tonto > 0) { if (this.dorme > 0) this.dorme--; else this.tonto--; this.vy = Math.min(4, this.vy + .15); this.mover(J.mapa, null); if (!this.dorme && !this.tonto) { this.vy = 0; this.est = "ronda"; } return; }
    if (this.ve(120, 90)) { this.encara(j.x - this.x); const f = this.t % 110 < 26 ? 2.6 : .45, a = Math.atan2(j.y - 26 - this.y, j.x - this.x); if (this.t % 110 === 1) Som.fx("inseto", .2); this.x += Math.cos(a) * f; this.y += Math.sin(a) * f + Math.sin(this.t * .2) * .5; if (this.toca(8, 12) && j.ferir(8, this.x)) this.t = 27; } else { this.x += Math.sin(this.t * .02) * .8; this.y += (this.y0 - this.y) * .02 + Math.sin(this.t * .11) * .5; }
  }
  desenhar(c) { this.ponto("gali", this.dorme || this.tonto ? 7 : [4, 5, 6, 5][(this.t >> 1) & 3], c, null, { esc: .55 }); }
}

const BOCA_V = [128, 122]; // onde fica a boca em cada quadro do deinosuchus em pé
class Croco extends Bicho { // fica escondido no fundo da poça e sobe de surpresa, de boca aberta, entre os dois parassaurolofos
  constructor(x, y) { super(x, y, 14, 60, 99); this.y0 = y + 10; this.semFlash = true; this.invulneravel = true; this.y = this.fundo; this.est = "fundo"; this.naFrente = true; }
  get fundo() { return this.y0 + 190; }
  passo() {
    this.t++; const j = J.jog, sup = this.y0 - 4;
    if (this.est === "fundo") { if (this.t > (this.visto ? 110 : 10) && Math.abs(j.x - this.x) < (this.visto ? 62 : 100) && j.y < this.y0 + 6 && j.y > this.y0 - 130 && j.est !== "morto") { this.est = "sobe"; this.t = 0; this.dir = Math.sign(j.x - this.x) || 1; } return; } // na primeira vez sai um pouco antes: susto na frente de quem vem, não em cima
    if (this.est === "sobe") { // aviso curto: bolhas, a água treme e o vulto vem crescendo do fundo
      const k = this.t / 36; this.y = this.fundo + (this.y0 + 8 - this.fundo) * k * k; if (this.t % 3 === 0) Fauna.bolha(this.x + sorte(-24, 24), this.y0 + sorte(24, 62)); if (this.t % 9 === 1) J.fx(12, this.x + sorte(-20, 20), sup); if (this.t % 12 === 0) J.trem(2); if (this.t < 36) return;
      this.est = "salta"; this.t = 0; this.vy = -6; Som.fx("splash"); Som.fx("deino", .6); for (const d of [-26, 0, 26]) J.fx(13, this.x + d, sup); J.trem(this.visto ? 4 : 8); Ctl.vibra(this.visto ? 40 : 120); this.visto = true; return;
    }
    this.vy += .2; this.y += this.vy; if (this.est === "desce") { if (this.y >= this.fundo) { this.y = this.fundo; this.est = "fundo"; this.t = 0; } return; }
    if (this.toca(22, this.t < 23 ? 4 : -6, -70) && this.t < 50) j.ferir(24, this.x, true); if (this.t === 22) Som.fx("morde"); if (this.y > this.y0 + 12 && this.vy > 0) { this.est = "desce"; this.t = 0; Som.fx("splash"); for (const d of [-18, 18]) J.fx(13, this.x + d, sup); }
  }
  perigo() { return this.est === "sobe" || this.est === "salta" ? this.x : null; }
  arte(c) { const q = this.est === "sobe" || (this.est === "salta" && this.t < 23) ? 0 : 1, f = window.ARTE.spr.deinov[q]; return [q, this.x - c.x - this.dir * (BOCA_V[q] - f[4]), this.y - c.y + f[5] - 2, this.dir < 0]; }
  desenhar(c) { // só aparece dentro da poça
    if (this.est === "fundo") return; const a = J.mapa.aguas.find(q => this.x >= q.x0 * T && this.x <= (q.x1 + 1) * T), k = V.c; k.save(); if (a) { k.beginPath(); k.rect(Math.round(a.x0 * T - c.x), 0, (a.x1 + 1 - a.x0) * T, V.H); k.clip(); } spr("deinov", ...this.arte(c)); k.restore(); }
  nadar(c) { if (this.est !== "fundo") sprAgua("deinov", ...this.arte(c)); }
}

// ------------------------------------------------------------------ bichos mansos: dá para andar em cima
class Montaria {
  constructor(x, y, n, pw, pa, o) { Object.assign(this, { x, y, n, pw, pa, dx: 0, dy: 0, dir: (o && o.dir) || 1, x0: ((o && o.x0) || x / T - 4) * T, x1: ((o && o.x1) || x / T + 4) * T, t: 0, an: 0, v: (o && o.v) || .8, bravo: 0, plataforma: true, pausa: 0 }); }
  passo() {
    this.t++; this.dy = 0; const ox = this.x; if (this.dorme > 0) { this.dorme--; this.dx = 0; return; }
    if (this.n === "trike" && this.bravo > 0) { this.bravo--; if (this.bravo > 230) { this.dx = 0; if (this.bravo === 270) Som.fx("trike"); return; } this.x += this.dir * 3.6; this.an += .28; if (this.x < this.x0 || this.x > this.x1) { this.x = lim(this.x, this.x0, this.x1); this.dir *= -1; } const j = J.jog; if (Math.abs(j.x - this.x) < 66 && j.y > this.y - 40 && j.y - j.alt < this.y) j.ferir(24, this.x, true); this.dx = this.x - ox; return; }
    if (this.pausa > 0) { this.pausa--; this.dx = 0; return; } this.x += this.dir * this.v * (this.susto > 0 ? 2.6 : 1); if (this.susto > 0) this.susto--; this.an += .035 * this.v * 2; if (this.x < this.x0 || this.x > this.x1) { this.x = lim(this.x, this.x0, this.x1); this.dir *= -1; this.pausa = 60; if (this.n !== "trike" && Math.abs(J.jog.x - this.x) < 240) Som.fx(this.n, 3); } this.dx = this.x - ox;
  }
  levar(t, f) { if (this.n === "trike" && t !== "gas" && t !== "flash") { if (!this.bravo) { this.bravo = 300; this.dir = Math.sign(J.jog.x - this.x) || 1; } return true; } this.susto = 120; Som.fx(this.n, 1); return t === "dardo"; }
  desenhar(c) { const a = Math.floor(this.an * 2.4); let q; if (this.n === "trike") q = this.bravo > 230 ? 3 : this.bravo > 0 ? 4 + (a & 1) : this.pausa ? 0 : 1 + (a & 1); else if (this.n === "nodo") q = this.susto > 60 ? 4 : a & 3; else q = this.susto > 90 ? 6 : this.pausa ? (this.pausa > 30 ? 5 : 0) : 1 + (a & 3); spr(this.n, q, this.x - c.x, this.y - c.y + 2, this.dir < 0); }
}
class Pescoco { // pescoço do braquiossauro: sobe e desce como elevador
  constructor(x, y, o) { Object.assign(this, { x, y, t: (o && o.fase) || 0, plataforma: true, pw: 46, pa: 0, dx: 0, dy: 0, y0: y, y1: ((o && o.y1) || y / T - 5) * T, dir: (o && o.dir) || 1 }); }
  passo() { this.t++; const k = (1 - Math.cos(this.t * .012)) / 2, y = this.y0 + (this.y1 - this.y0) * k; this.dy = y - this.y; this.y = y; }
  desenhar(c) { const [w] = tam("braquio", 1), A = window.ARTE.spr.braquio; if (!A) return; const f = A[1], im = IM.braquio, k = V.c, s = this.dir < 0; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y - 14)); if (s) k.scale(-1, 1); k.drawImage(im, f[0], f[1], f[2], f[3], Math.round(-w * .62), 0, f[2], f[3]); k.restore(); }
}

// ------------------------------------------------------------------ guarda ACU (inimigo do raptor)
class Guarda extends Bicho {
  constructor(x, y, o) { super(x, y, 9, 46, o && o.forte ? 4 : 2.4); this.humano = true; this.raioR = 60; this.fixo = o && o.fixo; if (o && o.dir) this.dir = o.dir; this.gas = o && o.gas; }
  adormecer(n) { super.adormecer(n); this.semZ = true; J.fala && 0; }
  zangar() { this.viu = true; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, v = DIFI[J.dif].vel;
    if (this.est === "mira") { this.vx = 0; this.grav(); this.baixo = j.y - j.alt / 2 > this.y - 22; if (this.t < 14) this.encara(dx); if (this.t === Math.round(38 / v)) { const y = this.y - (this.baixo ? 24 : 36); if (this.gas && Math.random() < .4) J.novo(new GasG(this.x + this.dir * 12, y, this.dir * lim(Math.abs(dx) / 40, 1.5, 4), -3.6)); else J.novo(new RedeV(this.x + this.dir * 22, y, this.dir * 4.4, -.5, false)); Som.fx("rede"); this.atirou = 8; } if (this.t > 66 / v) { this.est = "ronda"; this.t = 0; } return; }
    if (this.atirou > 0) this.atirou--; if (this.est === "foge") { this.vx = this.dir * 2.4; this.grav(); this.an += .2; if (this.t > 60 || this.parede || this.beira(this.dir)) { this.est = "ronda"; this.t = 0; } return; }
    if (this.ve(this.viu ? 240 : 170, 80) && (this.viu || Math.sign(dx) === this.dir || Math.abs(dx) < 50)) { if (!this.viu) { this.viu = true; this.susto = 24; Som.fx("guarda"); this.vy = -1.5; } if (this.susto > 0) { this.susto--; this.vx = 0; this.encara(dx); this.grav(); return; } if (Math.abs(dx) < 40 && Math.random() < .02) { this.est = "foge"; this.t = 0; this.dir = -Math.sign(dx) || 1; return; } if (this.t > 46) { this.est = "mira"; this.t = 0; return; } this.vx = 0; this.encara(dx); this.grav(); return; }
    if (this.fixo) { this.vx = 0; this.grav(); } else this.ronda(.8);
  }
  desenhar(c) { let q; if (this.caido || this.dorme > 0) q = this.chao ? 14 : 13; else if (this.tonto > 0) q = this.chao ? 12 : 13; else if (this.est === "mira") q = this.t > 34 && this.t < 44 ? (this.baixo ? 11 : 10) : this.baixo ? 11 : 9; else if (this.est === "foge") q = 15; else if (this.susto > 0) q = 12; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2.4) % 8 : 8; this.ponto("acu", q, c); if (this.caido && this.t % 90 < 60 && Math.abs(J.jog.x - this.x) < 200) spr("fx", 5, this.x - c.x, this.y - c.y - 26, (this.t >> 3) & 1, { esc: .55 }); }
}
class GasG extends Granada { constructor(x, y, vx, vy) { super(x, y, vx, vy, "gas"); } passo() { this.t++; this.vy += .2; const p = this.vy > 0 ? J.mapa.piso(this.x + this.vx, this.y, this.y + this.vy, true, true) : null; this.x += this.vx; this.y += this.vy; if (p != null || this.t > 90) { if (p != null) this.y = p; this.morto = true; J.novo(new NuvemG(this.x, this.y - 6)); Som.fx("gas"); } } }
class NuvemG extends Nuvem { passo() { this.t++; if (this.t > 120) this.morto = true; const j = J.jog; if (this.t % 20 === 0 && Math.abs(j.x - this.x) < 36 && Math.abs(j.y - 14 - this.y) < 34) j.drenar(5); } }

// ------------------------------------------------------------------ peças do cenário
class Item {
  constructor(x, y, q, o) { Object.assign(this, { x, y, q, t: Math.random() * 60 | 0, item: true, n: o && o.n, cai: o && o.cai, vy: 0 }); }
  passo() {
    this.t++; if (this.cai) { this.vy += .2; const p = J.mapa.piso(this.x, this.y - 1, this.y + this.vy, true, true); if (p != null) { this.y = p; this.cai = 0; } else this.y += this.vy; } const j = J.jog; if (Math.abs(j.x - this.x) > 13 + j.mw || this.y < j.y - j.alt - 14 || this.y - 16 > j.y || j.est === "morto") return;
    const m = j.muni, d = [1.4, 1, .75][J.dif], g = (i, n) => { const q = Math.max(1, Math.round(n * d)); if (m[i] >= ARMAS[i].max) return false; m[i] = Math.min(ARMAS[i].max, m[i] + q); J.aviso(`+${q} ${T_(ARMAS[i].nome)}`); return true; }; let ok = true;
    switch (this.q) { case 0: ok = g(0, 10); break; case 1: ok = g(1, 4); break; case 2: ok = g(2, 45); break; case 3: ok = g(3, 2); break; case 4: ok = g(4, 2); break; case 5: ok = g(5, 2); break; case 6: ok = g(6, 3); break;
      case 7: if (j.vida >= j.vidaMax) ok = false; else { j.curar(40 * d); Som.fx("kit"); } break; case 9: j.curar(35); Som.fx("comer"); break; case 8: if (j.gas == null) ok = false; else { j.gas = Math.min(100, j.gas + 42 * d); J.aviso(TX.gasolina); } break; case 10: J.cartoes++; J.aviso(TX.cartao); break; case 11: J.emblemas++; if (J.emblemas % 3 === 0) { J.vidas++; Som.fx("vida"); J.aviso(TX.vida); } break; case 17: j.curar(20); break; }
    if (!ok) return; this.morto = true; if (this.q !== 7 && this.q !== 9) Som.fx("item"); J.fx(9, this.x, this.y - 4, { vida: 8, esc: .7 });
  }
  desenhar(c) { spr("itens", this.q, this.x - c.x, this.y - c.y - 2 + Math.round(Math.sin(this.t * .07) * 1.5), false); }
}
class Caixa extends Corpo { // empurrável
  constructor(x, y, o) { super(x, y, 12, 24); this.pw = 12; this.pa = 24; this.plataforma = true; this.dx = this.dy = 0; this.q = o && o.barril ? 13 : 12; this.rocha = o && o.rocha; if (this.rocha) { this.pw = this.mw = 15; this.pa = this.alt = 28; } }
  empurrao(v) { this.vx = v; }
  passo() {
    const j = J.jog, ox = this.x, oy = this.y; if (j.est === "livre" && j.chao && Math.abs(j.y - this.y) < 8 && j.plat !== this) { const d = Math.sign(this.x - j.x), e = this.mw + j.mw + 3; if (Math.abs(j.x - this.x) < e && (d > 0 ? Ctl.k.dir : Ctl.k.esq)) { this.vx = d * .9; J.lento = .42; if (J.t % 22 === 0) Som.fx("caixa"); } }
    this.vy += .3; const q = this.vy; this.mover(J.mapa, null); this.vx = aprox(this.vx, 0, this.rocha && !this.chao ? 0 : .25); if (this.chao && q > 3) { Som.fx("pedra"); J.trem(4); J.fx(15, this.x, this.y - 6); } this.dx = this.x - ox; this.dy = this.y - oy;
    if (!this.chao && q > 1.5) for (const e of J.ents) if (e !== this && e.levar && Math.abs(e.x - this.x) < this.mw + (e.mw || 10) && e.y > this.y - 10 && e.y - (e.alt || 20) < this.y) e.levar("chute", 9, Math.sign(e.x - this.x) || 1);
    // sólido de lado para o jogador
    if (j.est !== "sobe" && Math.abs(j.x - this.x) < this.mw + j.mw && j.y > this.y - this.alt + 6 && j.y - j.alt < this.y && j.plat !== this) { const d = Math.sign(j.x - this.x) || 1; j.x = this.x + d * (this.mw + j.mw); }
    if (this.y > J.mapa.h * T + 40) this.morto = true;
  }
  desenhar(c) { if (this.rocha) spr("fx", 16, this.x - c.x, this.y - c.y + 1, false, { giro: this.x * .06 }); else spr("itens", this.q, this.x - c.x, this.y - c.y, false, { esc: 1.42 }); }
}
class Elevador {
  constructor(x, y, o) { const n = o || {}; Object.assign(this, { x, y, x0: x, y0: y, ax: (n.dx || 0) * T, ay: (n.dy || 0) * T, per: n.per || 240, t: n.fase || 0, pw: (n.w || 3) * 8, pa: 0, dx: 0, dy: 0, plataforma: true, id: n.id, ligado: !n.id, para: n.para, mono: n.mono }); if (n.mono) { const f = window.ARTE.spr.mono; if (f) this.pw = Math.round(f[0][2] / 2) - 8; } }
  ligar() { this.ligado = !this.ligado || !!this.para; }
  passo() { const x = this.x, y = this.y; if (this.ligado) this.t++; const f = this.t / this.per * Math.PI * 2, k = this.para ? Math.min(1, this.t / this.per) : (1 - Math.cos(f)) / 2; this.x = this.x0 + this.ax * k; this.y = this.y0 + this.ay * k; this.dx = this.x - x; this.dy = this.y - y; }
  desenhar(c) { V.tom = J.mapa.tom; this.des(c); V.tom = null; }
  des(c) { if (this.mono) { const f = window.ARTE.spr.mono[0], x = this.x - c.x, y = this.y - c.y, k = V.c; if (Math.abs(x - V.W / 2) > V.W / 2 + 200) return; spr("mono", 0, x, y - 3, this.ax < 0, { topo: true }); if (J.mapa.noite) { halo(x + (this.dx < 0 ? -1 : 1) * f[2] * .44, y + 18, 22); } if (Math.abs(this.dx) > .6 && this.t % 14 === 0) Som.fx("trilho", .2); return; }
    const A = window.ARTE.spr.extra; if (!A) { V.c.fillStyle = "#aa8"; V.c.fillRect(this.x - this.pw - c.x, this.y - c.y, this.pw * 2, 8); return; } if (J.mapa.duro) J.cen.tira(IMT("extra"), A[8], this.x - this.pw - c.x, this.y - c.y - 2, this.pw * 2); else { const n = "obj_" + J.mapa.tema, q = PLAT_Q[J.mapa.tema]; J.cen.tira(IMT(n), window.ARTE.spr[n][q], this.x - this.pw - c.x, this.y - c.y - (SOBRA[J.mapa.tema] || 0), this.pw * 2); } }
}
class Quebra { // plataforma que cai
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, pw: ((o && o.w) || 3) * 8, pa: 0, dx: 0, dy: 0, plataforma: true, t: 0, vy: 0 }); }
  passo() { this.dy = 0; if (this.atravessa) { if (--this.t < -260) { this.y = this.y0; this.atravessa = false; this.t = 0; this.vy = 0; } else { this.vy += .25; this.y += this.vy; } return; } if (J.jog.plat === this || this.t > 0) { this.t++; if (this.t % 6 === 0) J.fx(14, this.x + sorte(-16, 16), this.y + 8); if (this.t > 42) { this.atravessa = true; this.t = 0; Som.fx("quebra"); } } }
  desenhar(c) { if (this.atravessa && this.t < -70) return; const tr = this.t > 0 ? (J.t & 2 ? 1 : -1) : 0, n = "obj_" + J.mapa.tema, q = PLAT_Q[J.mapa.tema]; const A = window.ARTE.spr[n]; V.tom = J.mapa.tom; if (A) J.cen.tira(IMT(n), A[q], this.x - this.pw - c.x + tr, this.y - c.y - (SOBRA[J.mapa.tema] || 0), this.pw * 2); V.tom = null; }
}
class Eletrodo { // arco elétrico que liga e desliga
  constructor(x, y, o) { Object.assign(this, { x, y, h: ((o && o.h) || 3) * T, t: (o && o.fase) || 0, per: (o && o.per) || 150, lig: (o && o.lig) || 62, id: o && o.id, ligado: true, deitado: o && o.deitado }); }
  ligar() { this.ligado = false; }
  passo() { this.t++; const f = this.t % this.per; this.on = this.ligado && f < this.lig; this.av = this.ligado && f > this.per - 26; if (this.on) { const j = J.jog; if (Math.abs(j.x - this.x) < V.W * .6 && f % 9 === 0) Som.fx("choque", .28); if (this.deitado ? (Math.abs(j.y - 10 - this.y) < 14 && Math.abs(j.x - this.x) < this.h / 2) : (Math.abs(j.x - this.x) < 7 + j.mw && j.y > this.y - this.h && j.y - j.alt < this.y)) j.ferir(20, this.x, true); for (const e of J.ents) if (e.inimigo && !e.invulneravel && !e.fora && Math.abs(e.x - this.x) < 14 && e.y > this.y - this.h && e.y - e.alt < this.y) e.levar("choque", 2, Math.sign(e.x - this.x) || 1); } }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y; if (x < -60 || x > V.W + 60) return; const n = "obj_usina"; if (!this.deitado) { spr(n, 6, x, y + 2, false, { esc: .5 }); V.c.save(); V.c.translate(x, y - this.h); V.c.scale(1, -1); spr(n, 6, 0, 2, false, { esc: .5 }); V.c.restore(); }
    if (this.on || (this.av && J.t & 4)) { const k = V.c, L = this.h - 40; for (let i = 0; i < (this.on ? 3 : 1); i++) { k.strokeStyle = i ? "#74ceff" : "#ffffff"; k.lineWidth = i ? 1 : 2; k.beginPath(); for (let p = 0; p <= 8; p++) { const d = p / 8 * (this.deitado ? this.h : L), o = p && p < 8 ? sorte(-6, 6) : 0; this.deitado ? k.lineTo(x - this.h / 2 + d, y + o) : k.lineTo(x + o, y - 20 - d); } k.stroke(); } if (this.on) spr("fx", 3, x, y - (this.deitado ? -8 : this.h / 2 - 10), J.t & 2, { esc: .7, giro: this.deitado ? 0 : 1.57 }); }
  }
}
class Alavanca {
  constructor(x, y, o) { Object.assign(this, { x, y, id: o.id, feito: false, raio: 18, luz: o.luz, volta: o.volta }); }
  usar() { if (this.feito) return false; this.feito = true; Som.fx("alavanca"); J.acionar(this.id, this); if (this.volta) this.t = this.volta; return true; }
  passo() { if (this.feito && this.volta && --this.t <= 0) { this.feito = false; J.acionar(this.id, this, true); } if (!this.feito && Math.abs(J.jog.x - this.x) < 22 && Math.abs(J.jog.y - this.y) < 30) J.dicaUsar = this; }
  desenhar(c) { spr("itens", this.feito ? 15 : 14, this.x - c.x, this.y - c.y - 14, false, { esc: 1.2 }); }
}
class Porta {
  constructor(x, y, o) { Object.assign(this, { x, y, id: o.id, cartao: o.cartao, h: (o.h || 5) * T, ab: 0, abre: 0, raio: 30 }); this.pôr(CHEIO); }
  pôr(v) { const m = J.mapa, c = this.x >> 4, b = (this.y >> 4) - 1; for (let k = 0; k < this.h / T; k++) m.pôr(c, b - k, v); }
  ligar() { this.abre = 1; Som.fx("porta"); J.aviso(TX.aberta); J.trem(3); }
  passo() { if (this.cartao && !this.abre && Math.abs(J.jog.x - this.x) < 30 && Math.abs(J.jog.y - this.y) < 60) { if (J.cartoes > 0) { J.cartoes--; this.ligar(); } else if (J.t % 90 === 0) { J.aviso(TX.trancada); Som.fx("nao"); } } if (this.abre && this.ab < 1) { this.ab = Math.min(1, this.ab + .025); if (this.ab === 1) this.pôr(VAZIO); } }
  desenhar(c) { const A = window.ARTE.spr.extra; if (!A) return; const f = A[9], h = Math.round(this.h * (1 - this.ab)); if (h < 2) return; V.c.drawImage(IM.extra, f[0], f[1] + f[3] - Math.round(f[3] * h / this.h), f[2], Math.round(f[3] * h / this.h), Math.round(this.x - c.x - f[2] / 2), Math.round(this.y - c.y - this.h), f[2], h); }
}
class Posto { // ponto de retorno
  constructor(x, y) { Object.assign(this, { x, y, on: false }); }
  passo() { if (!this.on && Math.abs(J.jog.x - this.x) < 20 && Math.abs(J.jog.y - this.y) < 50 && J.jog.est !== "morto" && J.dif < 2) { this.on = true; J.ponto = [this.x, this.y]; Som.fx("posto"); J.aviso(TX.posto); } }
  desenhar(c) { spr("extra", this.on ? 7 : 6, this.x - c.x, this.y - c.y + 2); }
}
class Pedra { // cai do teto quando alguém passa
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, vy: 0, t: 0, est: 0, gelo: o && o.lamina, raio: (o && o.raio) || 34, volta: o && o.volta }); }
  passo() { const j = J.jog; if (this.est === 0) { if (Math.abs(j.x + j.vx * 12 - this.x) < this.raio && j.y > this.y && j.y - this.y < 260) { this.est = 1; this.t = 0; } } else if (this.est === 1) { if (++this.t % 5 === 0) J.fx(14, this.x + sorte(-8, 8), this.y + 4); if (this.t > 22) { this.est = 2; Som.fx("pedra"); } } else { this.vy = Math.min(6.5, this.vy + .3); this.y += this.vy; if (Math.abs(j.x - this.x) < 10 + j.mw && this.y > j.y - j.alt && this.y - 24 < j.y) j.ferir(18, this.x, true); for (const e of J.ents) if (e.inimigo && !e.fora && Math.abs(e.x - this.x) < 12 + e.mw && this.y > e.y - e.alt && this.y - 20 < e.y) e.levar("choque", 3, 1); if (J.mapa.cheio(this.x, this.y) || this.y > J.mapa.h * T) { J.fx(15, this.x, this.y - 4); Som.fx("pedra"); J.trem(3); if (this.volta) { this.y = this.y0; this.vy = 0; this.est = 0; } else this.morto = true; } } }
  desenhar(c) { const s = this.est === 1 ? (J.t & 2 ? 1 : -1) : 0; if (this.gelo) spr("obj_caverna", 1, this.x - c.x + s, this.y - c.y + 4, false, { esc: .55 }); else spr("fx", 16, this.x - c.x + s, this.y - c.y + 2, false, { giro: this.est === 2 ? this.y * .03 : 0, esc: .85 }); }
}
class Manada { // galimimos em disparada
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, dir: (o && o.dir) || 1, n: (o && o.n) || 6, est: 0, larg: ((o && o.larg) || 30) * T }); }
  passo() { const j = J.jog; if (this.est === 0) { if (Math.abs(j.x - this.x) < 20 && Math.abs(j.y - this.y) < 120) { this.est = 1; this.t = 0; J.aviso(P("O CHÃO ESTÁ TREMENDO! SUBA!", "THE GROUND IS SHAKING! CLIMB!")); Som.fx("passo"); } } else if (this.est === 1) { this.t++; if (this.t % 12 === 0) { J.trem(3); Som.fx("passo", .1); } if (this.t > 100) { this.est = 2; for (let i = 0; i < this.n; i++) J.novo(new Gali(j.x - this.dir * (V.W * .7 + i * 62 + sorte(0, 24)), this.y, this.dir)); this.morto = true; } } }
  desenhar() {}
}
class Gali extends Corpo {
  constructor(x, y, dir) { super(x, y, 12, 46); this.dir = dir; this.an = Math.random() * 4; this.t = 0; this.y = y; }
  passo() { this.t++; this.an += .24; this.vx = this.dir * 4.4; this.x += this.vx; const p = J.mapa.piso(lim(this.x, 2, J.mapa.w * T - 3), this.y - 24, this.y + 60, false, true); if (p != null) this.y += lim(p - this.y, -6, 6); if (this.t % 10 === 0) J.fx(14, this.x, this.y - 3); const j = J.jog; if (Math.abs(j.x - this.x) < 18 && j.y > this.y - 40 && j.y - j.alt < this.y && j.est !== "morto") j.ferir(16, this.x - this.dir * 5, true); if (this.t > 340) this.morto = true; }
  desenhar(c) { spr("gali", Math.floor(this.an * 1.2) & 3, this.x - c.x, this.y - c.y + 2, this.dir < 0); }
}
class Saida {
  constructor(x, y, o) { Object.assign(this, { x, y, trava: o && o.trava, t: 0, invis: o && o.invis }); }
  passo() { this.t++; const j = J.jog; if (this.trava && !J.solto) return; if (J.mapa.fora) return this.voo(j); if (J.mapa.fuga ? j.x >= this.x - 18 && j.est !== "morto" : Math.abs(j.x - this.x) < 18 && Math.abs(j.y - this.y) < 60 && (j.chao || j.plat || j.nada) && j.est !== "morto") { j.carona = null; J.vencer(); } } // no veículo vale passar da linha, mesmo no meio de um pulo
  voo(j) { // o helicóptero só desce quando o ranger chega perto
    if (J.fimT) { if (J.fimT > 16) j.dentro = true; if (J.fimT > 60) { this.sobe = (this.sobe || 0) + .05; this.alt = (this.alt || 0) + Math.min(2.2, this.sobe); } } else { if (this.alt == null) this.alt = 190; if (j.x > this.x - 960) this.vem = true; j.x = Math.min(j.x, this.x + 60); if (this.vem) this.alt = Math.max(0, this.alt - Math.max(.3, Math.min(1.4, this.alt * .035))); if (this.alt < 34 && this.t % 8 === 0) for (const d of [-150, 140]) J.fx(14, this.x + d + sorte(-20, 20), this.y - 3, { vx: Math.sign(d) * 1.2 }); if (this.alt === 0 && Math.abs(j.x - this.x) < (j.x > this.x ? 62 : 18) && Math.abs(j.y - this.y) < 60 && j.chao && j.est !== "morto") J.vencer(); } if (this.vem && this.t % 7 === 0) Som.fx("motor", .1);
  }
  desenhar(c) { if (J.mapa.fora) { const x = this.x - c.x, y = this.y - c.y, h = this.alt == null ? 190 : this.alt; if (x > -300 && x < V.W + 300) { const b = Math.round(h ? Math.sin(this.t * .06) * 3 : 0); spr("helic", (this.t >> 1) & 1, x + 40, y + 3 - Math.round(h) + b, true); if (h < 30 && !J.fimT) { J.seta(x, y - 104); txt(P("SAÍDA", "EXIT"), x, y - 122, "ouro", 1, "c"); } } return; }
    const hb = window.ARTE.spr.heli, x = this.x - c.x, y = this.y - c.y; if (this.invis) { if (hb) for (let i = 0; i < 4; i++) spr("heli", 3, x + 40 + i * (hb[3][2] - 6), y + 22); spr(RANGERS[(Math.max(0, RANGERS.indexOf(J.quem)) + 2) % 4], 8, x + 178, y - 23, true); if (!J.fimT && (this.t >> 4) & 1) txt(P("CAIS", "DOCK"), x + 10, y - 58, "ouro", 1, "c"); return; } /* cais com um colega esperando */ if (J.id === "centro") { if (hb) { const rap = J.camp === "raptor"; if (rap) { // cais: água no lugar do piso, barco boiando, tábuas na beira
        const g = V.c, a = Math.round(x) + 6, w = V.W - a + 4, onda = k => Math.round(Math.sin(this.t * .05 + k) * 1.2); if (w > 0) { g.fillStyle = "#001c34"; g.fillRect(a, y, w, V.H - y + 4); g.fillStyle = "#00344e"; g.fillRect(a, y + 5, w, 26); }
        spr("heli", 2, x + 104, y + 20 + onda(0)); if (w > 0) { g.fillStyle = "#00526e"; g.fillRect(a, y + 13, w, 5); g.fillStyle = "#74ceee"; for (let i = 0; i < w; i += 8) g.fillRect(a + i, y + 12 + onda(i * .09), 8, 1); g.fillStyle = "#3490ae"; for (let i = 3; i < w; i += 21) g.fillRect(a + i, y + 22 + onda(i), 9, 1); } spr("heli", 3, x - 62, y + 40); } else { const pou = J.solto ? Math.min(1, (this.ch = (this.ch || 0) + .006)) : 0; spr("heli", (this.t >> 1) & 1, x + 34, y + 2 - Math.round((1 - pou) * 46 + (pou < 1 ? Math.sin(this.t * .06) * 3 : 0)), true); if (this.t % 7 === 0 && Math.abs(x - V.W / 2) < V.W) Som.fx("motor", .1); } } if ((this.t >> 4) & 1 && !(this.trava && !J.solto)) txt(P("SAÍDA", "EXIT"), x, y - 78, "ouro", 1, "c"); return; } spr("extra", 11, this.x - c.x, this.y - c.y + 3); if ((this.t >> 4) & 1 && !(this.trava && !J.solto)) txt(P("SAÍDA", "EXIT"), this.x - c.x, this.y - c.y - 118, "ouro", 1, "c"); }
}
class Vapor { // jato de vapor
  constructor(x, y, o) { Object.assign(this, { x, y, t: (o && o.fase) || 0, per: (o && o.per) || 170, h: ((o && o.h) || 4) * T, id: o && o.id, ligado: true }); }
  ligar() { this.ligado = false; }
  passo() { this.t++; const f = this.t % this.per; this.on = this.ligado && f < 70; if (this.on) { if (f % 5 === 0) J.fx(14, this.x + sorte(-4, 4), this.y - 4, { vy: -this.h / 26, vida: 26, esc: sorte(.8, 1.5) }); if (f === 1 && Math.abs(J.jog.x - this.x) < 200) Som.fx("gas"); const j = J.jog; if (f > 8 && Math.abs(j.x - this.x) < 8 + j.mw && j.y > this.y - this.h && j.y - j.alt < this.y) j.ferir(14, this.x, true); } else if (this.ligado && f > this.per - 24 && f % 6 === 0) J.fx(14, this.x, this.y - 4, { vy: -.6, vida: 12, esc: .5 }); }
  desenhar() {}
}
