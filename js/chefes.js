// Chefes e perseguições de veículo
"use strict";
class Hibrido extends Bicho { // só dá para acertar quando os holofotes estão ligados
  constructor(x, y) { super(x, y, 46, 116, 1e9); this.chefe = true; this.grande = true; this.vidaMax = [16, 22, 23][J.dif]; this.vd = this.vidaMax; this.est = "espera"; this.semZ = false; this.dir = -1; this.nome = P("HÍBRIDO", "HYBRID"); this.alfa = 1; }
  acorda() { this.est = "ruge"; this.t = 0; Som.fx("hibrido"); }
  partes() { return [[this.x, this.y, 42, 108], [this.x + this.dir * 76, this.y - 42, 34, 60]]; }
  levar(t, f, dir) {
    if (this.est === "espera" || this.vd <= 0) return false; if (t === "flash") { this.cega = Math.max(this.cega || 0, 150); this.pisca = 8; if (this.est !== "cego") { this.est = "cego"; this.t = 0; } return true; }
    if (!(J.luz > 0 || this.cega > 0)) { if (t !== "gas") { J.fx(2, this.x + sorte(-24, 24), this.y - 62, { vida: 6 }); if (J.t % 40 < 3) J.aviso(P("ACENDA OS HOLOFOTES!", "TURN ON THE FLOODLIGHTS!")); } return true; }
    this.vd -= Math.min(f, 5); this.pisca = 7; Som.fx("acerto"); if (this.vd <= 0) { this.est = "dormindo"; this.t = 0; this.dorme = 1e9; J.solto = true; J.dormiram++; Som.fx("hibrido"); J.chefeCaiu(); } else if (Math.floor(this.vd / this.vidaMax * 3) < Math.floor((this.vd + f) / this.vidaMax * 3)) { this.est = "ruge"; this.t = 0; Som.fx("hibrido"); J.luz = Math.min(J.luz, 40); for (let i = 0; i < 4; i++) J.novo(new Pedra(J.cam.x + sorte(30, V.W - 30), J.cam.y - 10 - i * 26, { raio: 9999 })); } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.cega > 0) this.cega--; const j = J.jog, dx = j.x - this.x, v = [.8, 1, 1.1][J.dif] * (1 + (1 - this.vd / this.vidaMax) * .35), claro = J.luz > 0 || this.cega > 0; this.alfa = aprox(this.alfa, claro || this.est === "ruge" || this.est === "espera" || this.vd <= 0 ? 1 : .1, .04);
    if (this.vd <= 0) { this.vx = 0; this.grav(); if (this.t % 60 === 30) J.zzz(this.x + this.dir * 74, this.y - 36); return; }
    if (this.est === "espera") { this.grav(); return; }
    if (claro && !this.eraClaro && this.est !== "ruge") { this.est = "cego"; this.t = 0; Som.fx("hibrido"); } this.eraClaro = claro;
    if (this.est === "cego") { this.vx = 0; this.grav(); if (this.t > 110) { this.est = "anda"; this.t = 0; } return; }
    if (this.est === "ruge") { this.vx = 0; this.grav(); if (this.t < 30 && this.t % 6 === 0) J.trem(5); if (this.t > 58) { this.est = "anda"; this.t = 0; } return; }
    if (this.est === "corta") { this.vx = this.t > 20 && this.t < 27 ? this.dir * 4 : 0; this.grav(); if (this.t === 20) Som.fx("chute"); if (this.t > 20 && this.t < 30 && Math.abs(j.x - (this.x + this.dir * 72)) < 50 && j.y > this.y - 80) j.ferir(24, this.x, true); if (this.t > 52) { this.est = "anda"; this.t = 0; } return; }
    if (this.est === "arma") { this.vx = -this.dir * .5; this.grav(); if (this.t % 10 === 0) J.fx(14, this.x - this.dir * 48, this.y - 3); if (this.t > 40 / v) { this.est = "corre"; this.t = 0; Som.fx("hibrido"); } return; }
    if (this.est === "corre") { this.vx = this.dir * 5.2 * v; this.grav(); this.an += .3; if (this.t % 7 === 0) { J.fx(14, this.x - this.dir * 48, this.y - 3); J.trem(2); } if (Math.abs(j.x - this.x - this.dir * 27) < 58 && j.y > this.y - 58) j.ferir(28, this.x, true); if (this.parede) { this.est = "cego"; this.t = 40; J.trem(9); Som.fx("pedra"); this.vx = 0; } if (this.t > 95) { this.est = "anda"; this.t = 0; } return; }
    this.dir = Math.sign(dx) || 1; this.vx = Math.abs(dx) > 85 ? this.dir * 1.5 * v : 0; this.grav(); this.an += Math.abs(this.vx) * .045; if (Math.floor(this.an * 2) !== this.pa && !claro) { this.pa = Math.floor(this.an * 2); J.fx(14, this.x, this.y - 2); if (this.pa % 3 === 0) Som.fx("passo", .2); }
    if (this.t > 60 / v && Math.abs(dx) < 110) { this.est = "corta"; this.t = 0; } else if (this.t > 150 / v) { this.est = "arma"; this.t = 0; }
  }
  desenhar(c) {
    let q; if (this.vd <= 0) q = 11; else if (this.est === "cego") q = 10; else if (this.est === "ruge") q = 7; else if (this.est === "corta") q = this.t < 20 ? 6 : 8; else if (this.est === "corre") q = this.t % 40 > 30 ? 9 : Math.floor(this.an * 1.4) % 6; else if (this.est === "arma" || this.est === "espera") q = 6; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 1.6) % 6 : 6;
    const o = this.pisca & 1 ? { tinta: "#fff" } : {}; if (this.alfa < 1) o.alfa = Math.max(.1, this.alfa * (.8 + Math.sin(J.t * .4) * .2)); if (!this.vd || this.est !== "espera" || this.alfa > .2) spr("hibrido", q, this.x - c.x + (this.alfa < .5 ? Math.sin(J.t * .3) * 1.5 : 0), this.y - c.y + 2, this.dir < 0, o); if (this.est === "cego") spr("fx", 5, this.x - c.x + this.dir * 61, this.y - c.y - 90, (J.t >> 3) & 1);
  }
}

// Entrada do T. rex: sai do fundo de frente, ruge para a tela e vira de lado. e.t conta os quadros
const REX_ENTRA = 140, REX_LONGE = 60;
const rexInicio = () => J.rexVisto === J.id ? 104 : 0; // depois da primeira vez já começa virando
function rexPasso(e) { // devolve true quando terminou
  const t = e.t; if (t < REX_LONGE && t % 15 === 9) { J.trem(3 + (t >> 4)); Som.fx("passo"); } if (t === REX_LONGE) for (const d of [-34, -12, 12, 34]) J.fx(15, e.x + d, e.y - 3, { vx: d * .02 });
  if (t === 66) { Som.fx("trex"); Ctl.vibra(160); } if (t > 66 && t < 106 && t % 5 === 0) J.trem(7); if (t < REX_ENTRA) return false; J.rexVisto = J.id; return true;
}
function rexDesenha(e, c, dir) {
  const t = e.t, longe = t < REX_LONGE, k = longe ? .5 + Math.floor(t / 12) * .1 : 1, q = longe ? 12 + (Math.floor(t / 15) & 1) : t < 108 ? 14 : t < 118 ? 15 : t < 128 ? 16 : 17, o = k < 1 ? { esc: k } : {}; if (t < 14) o.tinta = "#06101c";
  V.sombra = !V.tinta && t >= 14 && t < 40; spr("trex", q, e.x - c.x, e.y - c.y + (longe ? 4 : 2), dir < 0 && q > 14, o); V.sombra = false;
}
class TRex extends Bicho { // chefe do raptor: a cabeça abaixa depois da mordida, é a hora de chutar
  constructor(x, y) { super(x, y, 42, 110, 1e9); this.chefe = true; this.grande = true; this.vidaMax = [22, 30, 34][J.dif]; this.vd = this.vidaMax; this.est = "espera"; this.dir = -1; this.nome = P("T. REX", "T. REX"); this.vt = 0; }
  get longe() { return this.est === "entra" && this.t < REX_LONGE; }
  acorda() { this.est = "entra"; this.t = rexInicio(); this.x = Math.min(this.x, J.jog.x + 205); this.dir = -1; }
  partes() { return [[this.x, this.y, 42, 105], this.est === "baixa" ? [this.x + this.dir * 98, this.y, 34, 48] : [this.x + this.dir * 92, this.y - 56, 30, 50]]; }
  levar(t, f, dir) {
    if (this.est === "espera" || this.est === "entra" || this.vd <= 0) return false; const cab = this.est === "baixa"; this.vd -= cab ? f * 1.6 : f * .35; this.pisca = cab ? 8 : 3; Som.fx("acerto"); if (cab) this.golpes = (this.golpes || 0) + 1; else if (J.t % 30 < 4) J.aviso(P("ESPERE ELE ABAIXAR A CABEÇA!", "WAIT UNTIL ITS HEAD IS DOWN!"));
    if (this.vd <= 0) { this.est = "dormindo"; this.t = 0; J.solto = true; J.nocautes++; Som.fx("trex"); J.chefeCaiu(); } else if (cab && this.golpes >= 4) { this.golpes = 0; this.est = "ruge"; this.t = 0; J.novo(new Item(this.x - this.dir * 90, this.y - 120, 9, { cai: 1 })); } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, v = [.8, 1, 1.1][J.dif] * (1 + (1 - this.vd / this.vidaMax) * .3);
    if (this.vd <= 0) { this.vx = 0; this.grav(); if (this.t % 60 === 30) J.zzz(this.x + this.dir * 80, this.y - 30); return; } if (this.est === "espera") { this.grav(); return; }
    if (this.est === "entra") { this.vx = 0; this.grav(); if (rexPasso(this)) { this.est = "anda"; this.t = 0; } return; } if (this.vt > 0) this.vt--;
    if (this.est === "ruge") { this.vx = 0; this.grav(); if (this.t === 6) Som.fx("trex"); if (this.t > 6 && this.t < 50 && this.t % 6 === 0) J.trem(6); if (this.t === 30 && j.chao && !j.agachado && Math.abs(dx) < 220) { j.vx = Math.sign(dx) * 5; j.vy = -2; j.chao = false; } if (this.t > 66) { this.est = "anda"; this.t = 0; } return; }
    if (this.est === "arma") { this.vx = 0; this.grav(); if (this.t > 30 / v) { this.est = "bote"; this.t = 0; Som.fx("trex", 1); } return; }
    if (this.est === "bote") { this.vx = this.t < 12 ? this.dir * 5.4 : 0; this.grav(); if (this.t < 16 && Math.abs(j.x - (this.x + this.dir * 92)) < 46 && j.y > this.y - 78 && j.y - j.alt < this.y - 2) j.ferir(30, this.x, true); if (this.t === 14) { J.trem(8); Som.fx("pedra"); } if (this.t > 18) { this.est = "baixa"; this.t = 0; } return; }
    if (this.est === "baixa") { this.vx = 0; this.grav(); if (this.t > 92 / v) { this.est = "anda"; this.t = 0; this.golpes = 0; } return; }
    if (Math.sign(dx) !== this.dir && this.t % 30 === 0) { this.dir = Math.sign(dx) || 1; this.vt = 18; } this.vx = Math.abs(dx) > 100 && !this.vt ? this.dir * 1.35 * v : 0; this.grav(); const a = Math.floor(this.an); this.an += Math.abs(this.vx) * .035; if (Math.floor(this.an) !== a && a % 3 === 0) { J.trem(4); Som.fx("passo"); }
    if (Math.abs(dx) < 30 && j.y > this.y - 40 && this.t % 40 === 20) j.ferir(16, this.x, true); if (this.t > 70 / v && Math.abs(dx) < 170 && Math.sign(dx) === this.dir) { this.est = "arma"; this.t = 0; }
  }
  desenhar(c) { if (this.est === "espera") return; if (this.est === "entra") return rexDesenha(this, c, this.dir); let q, d = this.dir; if (this.vd <= 0) q = 11; else if (this.vt > 0 && this.est === "anda") { q = this.vt > 12 ? 16 : this.vt > 6 ? 12 : 16; if (this.vt > 12) d = -d; } else if (this.est === "ruge") q = 7; else if (this.est === "arma") q = 6; else if (this.est === "bote") q = 8; else if (this.est === "baixa") q = this.t > 50 ? 10 : 9; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 1.7) % 6 : 6; spr("trex", q, this.x - c.x, this.y - c.y + 2, d < 0, this.pisca & 1 ? { tinta: "#fff" } : null); }
}

// ------------------------------------------------------------------ veículos (UTV e bote)
const VEIC = { utv: [24, 29, 29], bote: [26, 28, 14], giro: [22, 50, 50] }; // meia largura, altura e altura abaixado (só no bote dá para abaixar)
class Piloto extends Ranger {
  constructor(q, x, y, tipo) { super(q, x, y); this.tipo = tipo; this.mw = VEIC[tipo][0]; this.alt = VEIC[tipo][1]; this.gas = 100; this.vel = 0; this.giro = 0; this.roda = 0; if (this.muni[4] < 3) this.muni[4] = 3; this.arma = tipo === "bote" ? 0 : 4; }
  voltar(d) { if (this.est === "morto" || J.fimT) return; this.vida -= d * .8 * DIFI[J.dif].dano * J.leve; Som.fx("dor"); if (this.vida <= 0) return this.morrer(); // cai do outro lado do buraco
    let c = (this.x >> 4) + 1; const m = J.mapa; while (c < m.w - 5 && !(m.chao(c) < m.h && m.chao(c + 4) < m.h)) c++; this.x = c * T + 40; this.y = Math.min(m.chao(c), m.chao(c + 3)) * T - 40; this.vy = 0; this.vel = 2; this.inv = 100; J.clarao(10, "#000"); }
  passo(k, ap) {
    this.t++; if (this.inv > 0) this.inv--; if (this.rec > 0) this.rec--; if (this.miraT > 0) this.miraT--; const m = J.mapa, bote = this.tipo === "bote"; if (J.fimT && bote) this.desembarca(); if (J.rex && J.rex.est === "entra" && J.rex.t < 112) { this.vel = this.vx = 0; this.vy += .27; this.mover(m, null); if (J.rex.t % 24 < 5) Som.fx("motor", .1); if (J.rex.t % 12 === 0) J.fx(14, this.x - 36, this.y - 6, { vx: -.5 }); return; } // o motor pega quando o T. rex vira
    if (this.est === "morto") { this.vx *= .96; this.vy += .25; this.mover(m, null); return; }
    if (this.est === "dor") this.est = "livre"; if (ap.a) this.trocar(); this.rodinha(); const an = this.p.vel > 1.05 ? 1.08 : 1;
    const giro = this.tipo === "giro"; let alvo = (k.dir ? 4.7 : k.esq ? 2.2 : 3.5) * an; if (giro && this.chao) alvo += lim(this.giro * 3, -.5, 1.7); /* a esfera embala na descida */ if (bote) { this.gas = Math.max(0, this.gas - (k.dir ? .056 : k.esq ? .012 : .03)); alvo = (k.dir ? 2.8 : k.esq ? .6 : 2) * an; if (this.gas <= 0) alvo = Math.min(alvo, 1.2); } if (J.lama > 0) { J.lama--; alvo *= .6; } if (J.fimT) alvo = bote ? 0 : 3;
    this.vel = aprox(this.vel, alvo, this.chao ? (bote && k.esq ? .07 : .05) : .015); this.vx = this.vel; this.coiote = this.chao ? 6 : Math.max(0, this.coiote - 1); if (ap.c) this.pre = 8; else if (this.pre > 0) this.pre--;
    this.agachado = !!k.baixo && this.chao && bote; this.alt = VEIC[this.tipo][this.agachado ? 2 : 1]; if (this.pre && this.coiote) { this.pre = 0; this.vy = bote ? -4.4 : -5.4; this.chao = false; this.coiote = 0; Som.fx(bote ? "splash" : "pulo"); if (bote) J.fx(12, this.x - 20, this.y); }
    if (!bote && !k.c && this.vy < -2.8) this.vy = -2.8; this.vy += bote ? .16 : .27; // o bote pula sempre inteiro e cai mais devagar
    const era = this.chao, caiu = this.vy; this.mover(m, null); this.vx = this.vel;
    if (this.parede) { let s = this.y; const fx = this.x + this.mw + 4; for (let n = 0; n < 5 && m.parede(fx, s - 20, s - 2); n++) s -= 8; if (this.y - s <= 30) { this.y = s; this.x += this.vel; } else { if (this.ferir(18, this.x + 30, true)) this.est = "livre"; this.vel = 1.4; this.y -= T; } }
    if (this.chao && !era) { if (bote) { Som.fx("splash"); J.fx(13, this.x, this.y + 2); } else { Som.fx("pouso"); if (m.pocas) Pocas.pisa(this.x - 6, this.y, .9); else J.fx(15, this.x - 14, this.y - 2); if (giro && caiu > 3.2 && !J.fimT) { this.vy = -caiu * .3; this.chao = false; this.coiote = 5; } } if (caiu > 5) J.trem(4); } // a esfera quica
    if (this.chao && m.pocas) Pocas.roda(this); else if (this.chao && this.vel > .3 && this.t % (bote ? 5 : 6) === 0) J.fx(bote ? 12 : 14, this.x - (bote ? 60 : giro ? 26 : 34), this.y - 2, { vx: -.8, esc: bote ? .7 : .85 }); if (this.t % 9 === 0 && !this.sai) Som.fx(giro ? "rola" : "motor", .1); this.roda += this.vel;
    const pa = m.piso(this.x - 20, this.y - 30, this.y + 34, false, true), pb = m.piso(this.x + 20, this.y - 30, this.y + 34, false, true); const g = this.chao && pa != null && pb != null ? Math.atan2(pb - pa, 40) : lim(this.vy * .05, -.3, .3); this.giro = aprox(this.giro, g, .045);
    if (ap.b) { const id = ARMAS[this.arma].id; if ((id === "flash" || id === "gas") && !k.mouse && J.rex && this.muni[this.arma] >= 1 && this.rec <= 0) { this.muni[this.arma]--; this.rec = 30; const gr = new Granada(this.x - 30, this.y - 30, -1.5, -3.4, id); J.novo(gr); Som.fx("lanca"); if (this.muni[this.arma] < 1) this.trocar(); } else { this.dir = 1; this.atirar(k, ap); } }
    else if (ARMAS[this.arma].id === "choque") this.trocar(); this.dir = 1; if (this.y > m.h * T + 20) this.voltar(26);
  }
  desembarca() { // o bote encosta no cais e o ranger sobe nele
    if (this.sai) { if (++this.sai === 24) Som.fx("pouso"); } else if (this.chao && (this.vel < .12 || J.fimT > 90)) { this.sai = 1; this.vel = 0; this.inv = 0; Som.fx("pulo"); }
  }
  ferir(d, x, f) { const r = super.ferir(d * .8, x, f); if (r && this.est !== "morto") { this.est = "livre"; this.vel = Math.max(this.tipo === "bote" ? 1 : 1.6, this.vel * .5); this.vy = -2; } return r; }
  desenhar(c) { if (this.inv > 0 && this.est !== "morto" && (this.inv >> 1) & 1) return; if (this.tipo === "giro") return this.esfera(c); const bote = this.tipo === "bote", q = this.sai ? 8 : Math.max(0, RANGERS.indexOf(this.quem)) * (bote ? 2 : 1) + (bote && this.agachado ? 1 : 0), n = bote ? "bote" : "utv", x = Math.round(this.x - c.x), y = Math.round(this.y - c.y + (bote ? 3 + Math.sin(this.t * .13) * 1.2 : this.chao && this.t & 4 ? 0 : 1)), k = V.c, A = window.ARTE.spr[n]; if (!A || !IM[n]) return; if (this.sai) { const s = this.sai, a = Math.min(1, s / 22), an = Math.min(92, Math.max(0, s - 30) * 1.25); spr(this.quem, s < 22 ? 9 : an > 0 && an < 92 ? Math.floor(s * .145) % 8 : 8, x - 30 + 40 * a + an, this.y - c.y - 4 - 19 * a - Math.sin(a * Math.PI) * 16); } const f = A[q]; k.save(); k.translate(x, y); k.rotate(this.giro + (this.est === "morto" ? .5 : 0)); k.drawImage(IM[n], f[0], f[1], f[2], f[3], -Math.round(f[2] / 2), -f[3], f[2], f[3]); k.restore(); }
}
class RexFuga { // corre atrás do UTV
  get voz() { return "trex"; } entrada() { return rexPasso(this); } get gana() { return 0; }
  constructor(x, y) { Object.assign(this, { x, y, v: 3, t: 0, an: 0, est: "entra", dir: 1, pisca: 0, alt: 110, mw: 60, dist: 200 }); this.t = rexInicio(); }
  get longe() { return this.est === "entra" && this.t < REX_LONGE; }
  levar(t) { if (this.est === "entra") return false; if (t === "flash" || t === "gas") { this.est = "cego"; this.t = 0; this.pisca = 8; Som.fx(this.voz); return true; } this.pisca = 4; this.x -= 14; return true; }
  passo() {
    this.t++; if (this.est === "entra") { const p = J.mapa.piso(this.x, this.y - 60, this.y + 90, false, true); if (p != null) this.y = p; if (this.entrada()) { this.est = "corre"; this.t = 0; } return; }
    if (this.pisca > 0) this.pisca--; const j = J.jog, d = j.x - this.x; this.dist = d; const g = [3.3, 3.75, 4.05][J.dif] + this.gana; let v = g; if (d > 330) v = j.vel + 1.1; else if (d < 150) v = g * .97;
    if (this.est === "cego") { v = 1.2; if (this.t > 130) { this.est = "corre"; this.t = 0; } } if (this.est === "morde") { v = this.t < 12 ? j.vel + 1.6 : 1.4; if (this.t === 11 && d < 128 && j.y > this.y - 96) { j.ferir(26, this.x, true); j.vel = 5.4; } if (this.t > 52) { this.est = "corre"; this.t = 0; } }
    else if (this.est === "corre" && d < 112 && this.t > 40 && j.est !== "morto" && !J.fimT) { this.est = "morde"; this.t = 0; Som.fx(this.voz); } if (J.fimT || j.est === "morto") v = Math.max(0, 1 - J.fimT * .02);
    this.v = aprox(this.v, v, .12); this.x += this.v; const a = Math.floor(this.an); this.an += this.v * .036; if (Math.floor(this.an) !== a && a % 3 === 0) { J.trem(d < 240 ? 3 : 1); Som.fx("passo", .12); if (J.mapa.pocas) Pocas.pisa(this.x + 26, this.y, 1.25); else J.fx(15, this.x, this.y - 4); }
    const p = J.mapa.piso(Math.max(2, this.x), Math.max(0, this.y - 60), this.y + 90, false, true); if (p != null) this.y += lim(p - this.y, -5, 6); if (this.t % 300 === 299 && this.est === "corre") Som.fx(this.voz);
  }
  desenhar(c) { if (this.est === "entra") return rexDesenha(this, c, 1); let q = Math.floor(this.an * 1.7) % 6; if (this.est === "cego") q = 10; else if (this.est === "morde") q = this.t < 16 ? 8 : 9; else if (this.t % 300 > 270) q = 7; spr("trex", q, this.x - c.x, this.y - c.y + 3, false, this.pisca & 1 ? { tinta: "#fff" } : null); }
}
class DunkleFuga { // segue o bote por baixo d'água e salta por cima dele
  constructor(x, y) { Object.assign(this, { x, y, t: 0, est: "nada", vy: 0, vx: 0, h: 0, saltos: 0, fu: 34 }); }
  perigo() { return this.est === "salta" ? null : this.x + 40; }
  passo() {
    this.t++; const j = J.jog; if (!this.viu) { this.viu = true; J.aviso(P("DUNKLEOSTEUS ATRÁS! ABAIXE QUANDO ELE PULAR!", "DUNKLEOSTEUS BEHIND! DUCK WHEN IT JUMPS!")); }
    if (!this.foi && this.est === "nada" && !J.fimT && j.x > J.mapa.fim[0] * T - 560) { this.foi = true; J.aviso(P("ELE DESISTIU! O CAIS É LOGO ALI!", "IT GAVE UP! THE DOCK IS JUST AHEAD!")); }
    if (this.foi || J.fimT || j.est === "morto") { this.x += 1; this.fu = aprox(this.fu, 60, .4); return; }
    if (this.est !== "salta" && this.t % 9 === 0) Fauna.bolha(this.x + (this.recua ? -52 : 46), this.sup() + 26 + this.fu);
    if (this.est === "nada") { const alvo = j.x - (j.gas <= 0 ? 90 : 128); this.x += j.vel + (this.recua ? -3.2 : lim((alvo - this.x) * .02, -2, 2.4)); if (this.recua && this.x < alvo + 10) this.recua = false; this.fu = aprox(this.fu, 34, .8); if (J.croco) this.t = Math.min(this.t, 120); if (this.t > (j.gas <= 0 ? 90 : 210) / DIFI[J.dif].vel && !this.recua) { this.est = "avisa"; this.t = 0; J.aviso(P("ABAIXE! SEGURE PARA BAIXO!", "DUCK! HOLD DOWN!")); Som.fx("splash"); } }
    else if (this.est === "avisa") { this.x += j.vel + .2; this.fu = aprox(this.fu, -8, 1.1); if (this.t > 18 && this.t % 5 === 0) J.fx(13, this.x + 30, this.sup() - 2); if (this.t > 40) { this.est = "salta"; this.t = 0; this.vy = -5; this.h = 0; this.vx = j.vel + 3.6; Som.fx("dunkle", 1); } }
    else { this.x += this.vx; this.vy += .19; this.h += this.vy; if (!this.pegou && Math.abs(j.x - this.x) < 50 && this.h > -64 && this.h < -8 && !j.agachado) { this.pegou = true; j.ferir(26, this.x, true); } if (this.h > 30 && this.vy > 0) { this.est = "nada"; this.t = 0; this.h = 0; this.fu = 10; this.saltos++; this.pegou = false; this.caiu = false; this.recua = true; } else if (this.h > 2 && this.vy > 0 && !this.caiu) { this.caiu = true; J.fx(13, this.x, this.sup()); J.fx(13, this.x + 24, this.sup()); Som.fx("splash"); J.trem(5); } }
  }
  sup() { return supAgua(this.x); }
  arte(c) { const y = this.sup() - c.y; return this.est === "salta" ? [this.vy < 1 ? 6 : 7, this.x - c.x, y + this.h + 24, false] : [4 + ((this.t >> 3) & 1), this.x - c.x, y + 44 + this.fu + Math.sin(this.t * .06) * 2, !!this.recua]; }
  desenhar(c) { spr("aqua", ...this.arte(c)); const j = J.jog; if (this.est === "avisa" && !j.agachado) J.seta(Math.round(j.x - 30 - c.x), Math.round(j.y - c.y - 58), true); }
  nadar(c) { sprAgua("aqua", ...this.arte(c)); }
}
class Obst { // obstáculo da corrida
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n, w: o.w || 18, h: o.h || 24, alto: o.alto, vx: o.vx || 0, dano: o.dano || 18, t: 0, lama: o.lama, topo: o.topo, arte: o.arte }); }
  passo() { this.t++; this.x += this.vx; const j = J.jog; if (this.feito || Math.abs(j.x - this.x) > this.w + j.mw - 6) return; if (this.lama) { if (j.chao) J.lama = 8; return; } const y = this.alto ? this.y : this.y; if (this.alto ? j.y - j.alt < y : j.y > y - this.h && j.y - j.alt < y) { this.feito = true; if (j.ferir(this.dano, this.x + 20, true)) { J.trem(6); Som.fx("quebra"); J.fx(17, this.x, this.y - 10, { vy: -2, vx: 2, vida: 40, g: .2 }); } } }
  desenhar(c) { if (this.arte === "galho") return spr("obj_rio", 6, this.x - c.x, this.y - 50 - c.y, false, { topo: true, esc: 1.15 }); const n = "obj_" + J.mapa.tema, bo = J.mapa.rio ? Math.sin(this.t * .05 + this.x) * 1.5 + 6 : 3; if (this.topo != null) spr(n, this.n, this.x - c.x, this.topo - c.y, false, { topo: true }); else spr(n, this.n, this.x - c.x, this.y - c.y + bo, false); }
}
const supAgua = x => { const p = J.mapa.piso(lim(x, 2, J.mapa.w * T - 2), 0, J.mapa.h * T, false, true); return p == null ? J.jog.y : p; };
// Deinosuchus: 12 metros. Medidas da arte, com o bicho olhando para a direita: boca a 270 pixels da ponta do rabo
const DEINO_BOCA = 270, deinoOx = q => { const f = window.ARTE.spr.deino; return f ? f[q][4] : 150; };
class CrocoRio { // nada de frente para o bote (dá para fazer dormir), mergulha e sobe com a boca aberta: tem que frear
  constructor(x, y) { Object.assign(this, { x, y, t: 0, est: "espera", some: 0, ac: 0, pisca: 0, fu: 46 }); }
  perigo() { return this.est === "nada" || this.est === "mergulha" ? this.boca + 30 : null; }
  get boca() { return this.x - (DEINO_BOCA - deinoOx(0)); }
  partes() { return this.est === "nada" && this.fu < 16 ? [[this.x, supAgua(this.x) + 4, 135, 48]] : this.est === "bote" && this.t < 34 ? [[this.hx + 10, supAgua(this.hx), 44, 100]] : []; }
  levar(tipo, f) {
    if (this.est !== "nada" && this.est !== "bote") return false; this.pisca = 8; Som.fx("acerto"); this.ac += tipo === "dardo" || tipo === "choque" ? f : 3;
    if (this.ac >= [2, 3, 4][J.dif]) { if (this.est === "bote") this.x = this.hx + DEINO_BOCA - deinoOx(5); this.est = "dorme"; this.t = 0; J.dormiram++; Som.fx("dorme"); J.croco = null; J.aviso(P("O DEINOSUCHUS DORMIU!", "THE DEINOSUCHUS IS ASLEEP!")); J.fx(13, this.x, supAgua(this.x)); } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, morto = j.est === "morto" || J.fimT;
    if (this.est === "espera") { if (this.x < j.x) { this.morto = true; return; } this.est = "nada"; this.t = 0; J.croco = this; Som.fx("deino", 1); J.aviso(P("ALGO ENORME VEM POR BAIXO!", "SOMETHING HUGE IS COMING FROM BELOW!")); return; }
    if ((this.est === "nada" || this.est === "mergulha") && this.t % 7 === 0) Fauna.bolha(this.boca + sorte(-6, 12), supAgua(this.boca) + 12 + this.fu);
    if (this.est === "nada") { // acompanha o bote, de frente
      const alvo = j.x + 104 + DEINO_BOCA - deinoOx(0), d = alvo - this.x; this.x += d > 0 ? Math.min(d, j.vel + .4) : Math.max(d * .05, -1.6); if (this.fu < 16 && this.t % 11 === 0) J.fx(12, this.boca - 8, supAgua(this.boca) - 1, { esc: .7 }); const era = this.fu; this.fu = aprox(this.fu, d > -90 ? 0 : 46, .8); if (era >= 16 && this.fu < 16) { Som.fx("splash"); J.trem(3); for (const e of [0, 60, 130]) J.fx(13, this.boca + e, supAgua(this.boca)); J.aviso(j.muni[j.arma] >= 1 ? P("DEINOSUCHUS! ATIRE NELE!", "DEINOSUCHUS! SHOOT IT!") : P("DEINOSUCHUS! CUIDADO!", "DEINOSUCHUS! WATCH OUT!")); } if (Math.abs(d) < 40 && this.fu < 16) this.perto = (this.perto || 0) + 1;
      if ((this.perto || 0) === [96, 74, 56][J.dif]) { Som.fx("deino"); J.trem(4); } if ((this.perto || 0) > [120, 96, 76][J.dif] && !morto) { this.est = "mergulha"; this.t = 0; this.x0 = this.x; this.hx = j.x + j.vel * 52 + 92; Som.fx("splash"); J.fx(13, this.boca, supAgua(this.boca)); J.aviso(P("FREIE! SEGURE PARA A ESQUERDA!", "BRAKE! HOLD LEFT!")); } return; }
    if (this.est === "mergulha") { const a = Math.min(1, this.t / 34); this.fu = Math.min(60, this.t * 3.2); this.x = this.x0 + (this.hx + DEINO_BOCA - deinoOx(0) - this.x0) * a; if (this.t % 4 === 0) J.fx(12, this.hx + sorte(-26, 26), supAgua(this.hx) - 1, { esc: sorte(.5, 1) }); if (this.t % 12 === 6) J.trem(2); if (this.t > 46) { this.est = "bote"; this.t = 0; this.x = this.hx + DEINO_BOCA - deinoOx(2); Som.fx("deino"); Som.fx("splash"); J.trem(9); for (const d of [-46, -16, 16, 50]) J.fx(13, this.hx + d, supAgua(this.hx)); } return; }
    if (this.est === "bote") { if (this.t === 22) { Som.fx("morde"); J.trem(6); } if (this.t > 3 && this.t < 34 && j.x > this.hx - 74 && j.x < this.hx + 60) { if (j.ferir(24, this.hx + 40, true)) j.vel = .6; } if (this.t === 44) { Som.fx("splash"); J.fx(13, this.hx, supAgua(this.hx)); J.fx(13, this.hx + 60, supAgua(this.hx)); } if (this.t > 58) { this.morto = true; J.croco = null; } return; }
    if (this.est === "dorme") { this.x -= .3; if (this.t % 50 === 20) J.zzz(this.boca + 20, supAgua(this.boca) - 26); if (this.x < J.cam.x - 220) this.morto = true; }
  }
  arte(c) { // [quadro, x, y]: a mesma pose é desenhada fora d'água e, com filtro, dentro dela
    const e = this.est, s = supAgua(e === "bote" ? this.hx : this.x) - c.y, x = this.x - c.x, b = Math.sin(this.t * .07) * 1.6;
    if (e === "nada") return [(this.perto || 0) > [96, 74, 56][J.dif] ? 4 : (this.t >> 4) & 1, x, s + 32 + this.fu + b];
    if (e === "mergulha") return this.t < 34 ? [(this.t >> 3) & 1, x, s + 32 + this.fu] : [2, this.hx + DEINO_BOCA - deinoOx(2) - c.x, s + 134 + (46 - this.t) * 2.2];
    if (e === "bote") { const a = this.t < 9 ? this.t / 9 : this.t < 34 ? 1 : 1 - (this.t - 34) / 24; return [this.t < 22 ? 2 : 3, x, s + 134 - 104 * a]; }
    return [5, x, s + 50 + b];
  }
  desenhar(c) { if (this.est === "espera") return; const [q, x, y] = this.arte(c); spr("deino", q, x, y, true, this.pisca & 1 ? { tinta: "#fff" } : null); if (this.est === "mergulha" && this.t & 4) txt("!", this.hx - c.x, supAgua(this.hx) - c.y - 40, "verm", 1, "c"); }
  nadar(c) { if (this.est === "espera") return; const [q, x, y] = this.arte(c); sprAgua("deino", q, x, y, true, 1, this.pisca & 1); }
}
