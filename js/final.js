// Final do ranger, do lado de fora, de noite e na chuva: o Híbrido levanta, o T. rex briga com ele,
// ele cai no tanque, o Mosassauro puxa para o fundo e o ranger corre até o heliponto
"use strict";
const CAIS = { x0: 192, t0: 197, t1: 214, borda: 215, limite: 246, agua: 32, segundo: 262, pad: 286 }; // tudo em blocos

function montarCais(m) { // emenda a área externa na saída da sala do chefe
  m.fora = { x0: CAIS.x0, fundo: "fundo_cais", terra: "avenida", tom: "#7884bc" };
  m.bloco(188, 0, 4, 40).vazio(188, 25, 4, 5).vazio(CAIS.x0, 0, m.w - CAIS.x0, 30);
  m.vazio(CAIS.t0, 30, 18, 9).agua(CAIS.t0, CAIS.t1, CAIS.agua).plat(CAIS.t0, 30, 18, "cais"); // tanque com a passarela
  m.vazio(250, 30, 11, 9).agua(250, 260, CAIS.agua).plat(252, 29, 3, "cais").plat(257, 29, 3, "cais"); // canal: o T. rex não passa daqui
  m.bloco(282, 29, m.w - 282, 1).bloco(284, 28, m.w - 284, 1).bloco(CAIS.pad, 27, m.w - CAIS.pad, 1); // degraus do heliponto
  for (const a of m.aguas) a.cor = ["#081c40", "#34679c", "#8cbcea"];
  const o = (n, x, y, k) => m.obj(n, x, y || 30, Object.assign({ f: "cais" }, k));
  for (const x of [218, 223.4, 228.8, 234.2, 239.6, 245, 269.4, 274.8, 280.2]) o(0, x); o(1, 264);
  o(3, 194.5); o(4, 221); o(3, 232); o(6, 238); o(4, 247, 30, { vira: true }); o(3, 268); o(6, 272.4); o(4, 278); o(7, 289, 27); o(3, 297, 27); o(7, 330, 27); o(4, 333, 27);
  m.pocas = [[217 * T, 223 * T, 480], [236 * T, 243 * T, 480], [266 * T, 270 * T, 480], [274 * T, 279 * T, 480]];
  m.ent("posto", 194, 30).ent("item", 195, 30, { q: 0 }).ent("duelo", 196, 30).ent("item", 248, 30, { q: 7 }).ent("posto", CAIS.segundo, 30).ent("heliporto", CAIS.pad, 27, { x1: m.w }); m.fim = [314, 27];
}

class Heliporto { // faixa amarela e preta e luzes verdes na beirada
  constructor(x, y, o) { Object.assign(this, { x, y, x1: o.x1 * T, t: 0, sempre: true, largo: true }); }
  passo() { this.t++; }
  desenhar(c) {
    const k = V.c, a = Math.max(0, Math.round(this.x - c.x)), b = Math.min(V.W, Math.round(this.x1 - c.x)), y = Math.round(this.y - c.y); if (b <= a) return; const d = Math.round(c.x);
    k.fillStyle = "#1c1c24"; k.fillRect(a, y, b - a, 8); k.fillStyle = "#e8b428"; for (let i = 0; i < 7; i++) for (let x = a - ((a + d + i) % 16); x < b; x += 16) { const e = Math.max(a, x), w = Math.min(b, x + 8) - e; if (w > 0) k.fillRect(e, y + i, w, 1); }
    k.fillStyle = "#fff4b8"; k.fillRect(a, y, b - a, 1); k.fillStyle = "#08080c"; k.fillRect(a, y + 8, b - a, 1);
    for (let x = this.x + 8; x < this.x1; x += 80) { const X = Math.round(x - c.x); if (X < -40 || X > V.W + 40) continue; const on = (this.t >> 4) % 3 !== 0; k.fillStyle = "#10301c"; k.fillRect(X - 3, y - 4, 6, 4); k.fillStyle = on ? "#74ff90" : "#247a3c"; k.fillRect(X - 2, y - 5, 4, 3); if (on) halo(X, y - 4, 18, "#57f08c"); }
  }
}
class RexLonge { constructor(d) { this.d = d; this.x = d.re.x; this.y = d.re.y; this.sempre = true; } get longe() { return true; } passo() { if (this.d.re.t >= REX_LONGE) this.morto = true; } desenhar(c) { if (this.d.re.t < REX_LONGE) rexDesenha(this.d.re, c, -1); } } // o T. rex ainda no fundo, atrás do cenário

const DIST = 196; // entre os pés dos dois, com as cabeças se encontrando
class Duelo {
  constructor(x, y) { Object.assign(this, { x, y, sempre: true, largo: true, est: "espera", t: 0, h: false, hx: 0, hy: y, hq: 11, hdir: 1, vx: 0, vy: 0, r: false, rx: 0, rq: 6, rdir: -1, an: 0, vd: 100, vidaMax: 100, nome: P("HÍBRIDO", "HYBRID"), ajuda: 0, vez: "h", vt: 0, hd: 0, rd: 0, pisca: 0, cacos: [], esp: [], mq: -1, mx: 0, my: 0, sx: 0, chefe: true }); }
  vai(e) { this.est = e; this.t = 0; }
  foco(x, y) { J.foco = { x, y }; }
  espirra(x, esc, q) { this.esp.push({ x, y: CAIS.agua * T + 8, esc, q: q || 4, t: 0 }); }
  onda(x) { this.espirra(x, 1.25, 4); this.espirra(x - 44, .9, 0); this.espirra(x + 44, .9, 4); Som.fx("splash"); J.trem(10); for (let i = 0; i < 6; i++) J.fx(12, x + sorte(-70, 70), CAIS.agua * T - 4, { vx: sorte(-1.4, 1.4), vy: sorte(-4.6, -2.4), g: .2, vida: 40 }); }
  caco(x, y, n, o) { this.cacos.push(Object.assign({ x, y, n, vx: sorte(-1.6, 2.4), vy: sorte(-4, -1), giro: 0, vg: sorte(-.14, .14), t: 0 }, o)); }
  quebraPonte() { // a passarela cai com o peso do Híbrido
    const m = J.mapa, y = 30; if (!m.plats.some(p => p.x === CAIS.t0 && p.y === y)) return; m.plats = m.plats.filter(p => !(p.x === CAIS.t0 && p.y === y)); for (let x = CAIS.t0; x <= CAIS.t1; x++) if (m.g[m.i(x, y)] === FINO) m.g[m.i(x, y)] = VAZIO;
  }
  arromba() { // sai levando a parede junto
    const m = J.mapa; for (let x = 188; x < 192; x++) for (let y = 21; y < 30; y++) m.pôr(x, y, VAZIO); J.cen.ch = []; for (const e of J.ents) if (e instanceof Porta && e.id === "arena") e.morto = true;
    for (let i = 0; i < 12; i++) this.caco(sorte(187, 192) * T, sorte(21, 27) * T, "fx", { q: 16, vx: sorte(.5, 5), esc: sorte(.6, 1.2) }); for (let i = 0; i < 4; i++) J.fx(15, sorte(187, 193) * T, sorte(24, 30) * T, { vx: sorte(.4, 1.6), vida: 26 }); J.trem(13); Som.fx("pedra"); Som.fx("porta");
  }
  partes() { return this.est === "luta" ? [[this.hx, this.hy, 40, 104], [this.hx + 74, this.hy - 44, 36, 60]] : []; }
  levar(t, f) { // o tiro do ranger ajuda: abre a guarda do Híbrido e passa a vez para o T. rex
    if (this.est !== "luta") return false; this.ajuda++; this.pisca = 7; Som.fx("acerto"); this.vd = Math.max(4, this.vd - Math.min(f || 1, 4) * 1.5); if (this.vez === "h" && this.vt < 26) { this.vez = "r"; this.vt = 0; this.tonto = 26; } return true;
  }
  depois() { this.r = true; this.rx = CAIS.limite * T; this.rdir = 1; this.quebraPonte(); this.vai("parado"); Som.musica("cacada"); }
  passo() {
    const j = J.jog, E = CAIS.borda * T, Y = this.y, A = CAIS.agua * T; this.t++; if (this.pisca > 0) this.pisca--; if (this.tonto > 0) this.tonto--;
    for (const k of this.cacos) { k.t++; k.vy += .22; k.x += k.vx; k.y += k.vy; k.giro += k.vg; if (!k.na && k.y > A && k.x > CAIS.t0 * T && k.x < E) { k.na = 1; this.espirra(k.x, .4, 4); } } this.cacos = this.cacos.filter(k => k.t < 90 && k.y < 45 * T); for (const e of this.esp) e.t++; this.esp = this.esp.filter(e => e.t < 26); J.cena = false;
    if (this.est === "espera") {
      if (j.x > 190 * T && !J.solto) { J.solto = true; J.trava = null; for (const e of J.ents) if (e instanceof Arena || e === J.chefe) e.morto = true; J.chefe = null; } // voltou de um ponto de retorno do lado de fora
      if (!J.solto) return; if (j.x > 255 * T) return this.depois();
      if (j.x < 188 * T) J.dicaUsar = { x: 186 * T, y: 28 * T }; else if (!this.saiu) { this.saiu = true; Som.musica("noite"); }
      if (j.x > 203 * T && j.est !== "morto") { const b = J.chefe; this.hx = lim(b && b.x || 176 * T, 160 * T, 178 * T); this.hy = Y; if (b) b.morto = true; J.chefe = null; this.h = true; this.vai("levanta"); }
      return;
    }
    const preso = /^(salto|pousou|rex|encara|luta|queda|agua|agarra|mosa|calma)$/.test(this.est);
    if (this.est === "levanta") { // a câmera volta para dentro: ele não estava dormindo
      J.cena = true; this.foco(Math.min(this.hx + 40, 186 * T), Y - 80); this.hq = this.t < 44 ? 11 : this.t < 78 ? 12 : 7; if (this.t === 30) Som.musica("chefe"); if (this.t === 44) { J.aviso(P("O HÍBRIDO ACORDOU!", "THE HYBRID IS AWAKE!")); J.trem(3); } if (this.t === 80) Som.fx("hibrido"); if (this.t > 80 && this.t < 118 && this.t % 6 === 0) J.trem(6); if (this.t > 124) this.vai("corre");
    } else if (this.est === "corre") {
      J.cena = true; this.hx += 5; this.an += .3; this.hq = Math.floor(this.an) % 6; this.foco(Math.max(J.foco ? J.foco.x : 0, Math.min(this.hx + 70, 199 * T)), Y - 60); if (this.t % 8 === 0) { J.trem(3); Som.fx("passo", .1); } if (!this.abriu && this.hx > 180 * T) { this.abriu = true; this.arromba(); } if (this.hx >= 194 * T) { this.hx = 194 * T; J.foco = null; this.vai("beira"); J.aviso(P("CORRA PARA A DIREITA!", "RUN TO THE RIGHT!")); }
    } else if (this.est === "beira") { // só pula o tanque depois que o ranger saiu da passarela
      this.hq = this.t % 170 < 50 ? 7 : 6; if (this.t % 170 === 2) { Som.fx("hibrido"); J.trem(5); } if (this.t % 300 === 299) J.aviso(P("CORRA PARA A DIREITA!", "RUN TO THE RIGHT!")); J.dicaUsar = { x: j.x + 40, y: j.y }; if (j.x > 217.5 * T) { this.vx = (222 * T - this.hx) / 50; this.vy = -6.25; this.vai("salto"); this.quebraPonte(); for (let i = 0; i < 6; i++) this.caco((CAIS.t0 + 1.5 + i * 3) * T, 30 * T, "obj_cais", { q: 2, esc: .55, vx: sorte(-.6, .9), vy: sorte(-3, -.6) }); Som.fx("pedra"); Som.fx("hibrido"); J.trem(8); }
    } else if (this.est === "salto") {
      this.hq = 13; this.hx += this.vx; this.hy += this.vy; this.vy += .25; this.foco(226 * T, Y - 80); if (this.t > 20 && this.hy >= Y) { this.hy = Y; this.hx = 222 * T; J.trem(13); Som.fx("pedra"); Som.fx("passo"); for (const d of [-60, -24, 24, 60]) J.fx(15, this.hx + d, Y - 3, { vx: d * .02 }); if (j.chao && j.est === "livre") { j.vy = -3; j.chao = false; j.vx = j.x < this.hx ? -2 : 3.4; } this.vai("pousou"); }
    } else if (this.est === "pousou") {
      this.hdir = j.x < this.hx ? -1 : 1; this.hq = this.t < 18 ? 6 : 7; if (this.t === 20) Som.fx("hibrido"); if (this.t > 20 && this.t < 56 && this.t % 6 === 0) J.trem(5); this.foco(226 * T, Y - 78); if (this.t > 64) { this.hdir = 1; this.rx = this.hx + DIST; this.re = { x: this.rx, y: Y, t: rexInicio() }; this.vai("rex"); if (this.re.t < REX_LONGE) J.novo(new RexLonge(this)); }
    } else if (this.est === "rex") { // o T. rex sai do fundo, de frente, e vira para o Híbrido
      this.re.t++; this.hq = this.re.t > 66 && this.re.t < 104 ? 10 : 6; this.foco((this.hx + this.rx) / 2 + 14, Y - 74); if (this.re.t === 62) J.aviso(P("O T. REX!", "THE T. REX!")); if (rexPasso(this.re)) { this.r = true; this.vai("encara"); }
    } else if (this.est === "encara") {
      this.rq = this.t < 44 ? 7 : 21; this.hq = this.t > 22 && this.t < 70 ? 7 : 6; if (this.t === 4) Som.fx("trex"); if (this.t === 30) Som.fx("hibrido"); if (this.t < 66 && this.t % 7 === 0) J.trem(5); if (this.t > 74) { this.vai("luta"); this.vez = "h"; this.vt = 0; J.chefe = this; J.aviso(P("AJUDE O T. REX! ATIRE NO HÍBRIDO!", "HELP THE T. REX! SHOOT THE HYBRID!")); }
    } else if (this.est === "luta") this.luta(E, Y);
    else if (this.est === "queda") {
      this.hq = 15; this.hx += this.vx; this.hy += this.vy; this.vy += .22; this.rd = aprox(this.rd, 0, 1.2); this.rq = this.t < 16 ? 18 : 6; this.foco(E - 4, Y - 104); if (this.hy > A + 44) { this.onda(this.hx); this.h = false; this.vai("agua"); }
    } else if (this.est === "agua") { // silêncio... só bolhas e uma sombra enorme chegando
      this.foco(E - 4, Y - 104); this.anda(E + 142); if (this.t % 9 === 0) J.fx(12, E - 90 + sorte(-34, 34), A + 3, { vy: -.4, vida: 14 }); this.sx = CAIS.t0 * T - 230 + this.t * 2; if (this.t > 54) { this.h = true; this.hx = E - 60; this.hy = A + 170; this.vai("agarra"); this.espirra(E - 60, .9, 4); Som.fx("splash"); }
    } else if (this.est === "agarra") {
      this.foco(E - 4, Y - 104); this.anda(E + 142); const b = A + 40; this.hq = 16; this.hy = this.t < 16 ? A + 170 - (170 - 40) * Math.sin(this.t / 16 * Math.PI / 2) : b + Math.round(Math.sin(this.t * .22) * 2) + Math.max(0, this.t - 60) * .25; this.sx += 2; if (this.t === 14) Som.fx("hibrido"); if (this.t > 14 && this.t % 11 === 0) { J.fx(14, E + 8, Y - 2); this.espirra(E - 70 + sorte(-20, 20), .35, 4); } if (this.t === 52) J.aviso(P("O MOSASSAURO!", "THE MOSASAUR!")); if (this.t > 88) { this.mx = E - 108; this.my = A + 420; this.mq = 0; this.vai("mosa"); this.onda(E - 100); Som.fx("mosa"); Ctl.vibra(200); }
    } else if (this.est === "mosa") {
      const t = this.t; this.foco(E - 4, Y - 104); this.rq = t < 40 ? 20 : 6; if (t <= 13) this.my = A + 420 - 300 * Math.sin(t / 13 * Math.PI / 2); else if (t <= 21) { this.my += 4.5; this.mx += 2.4; this.mq = 1; } if (t === 21) { Som.fx("morde"); J.trem(14); this.hq = 17; this.hx -= 8; } if (t > 21 && t < 44) { this.mq = 1; this.hx += t & 2 ? 2 : -2; if (t % 6 === 0) this.espirra(this.hx + sorte(-40, 40), .6, 4); } if (t === 44) { Som.fx("hibrido"); this.onda(this.hx - 20); } if (t >= 44) { this.mq = 2; const v = Math.min(7, (t - 43) * .35); this.my += v; this.hy += v; } if (t === 70) this.onda(this.hx - 10); if (this.hy > A + 170 && this.my > A + 330) { this.h = false; this.mq = -1; this.vai("calma"); this.onda(this.hx); }
    } else if (this.est === "calma") {
      this.foco(this.t < 60 ? E - 4 : E + 60, Y - 90); if (this.t % 10 === 0 && this.t < 90) J.fx(12, E - 80 + sorte(-40, 40), A + 3, { vy: -.4, vida: 14 }); this.rq = this.t > 40 && this.t < 100 ? 7 : 6; if (this.t === 44) Som.fx("trex"); if (this.t > 44 && this.t < 92 && this.t % 6 === 0) J.trem(5); J.chefe = null; if (this.t > 116) { this.rdir = 1; J.foco = null; this.vai("vira"); Som.musica("cacada"); }
    } else if (this.est === "vira") { // agora sobrou o ranger
      this.rq = this.t < 14 ? 6 : this.t < 58 ? 7 : 6; if (this.t === 16) { Som.fx("trex"); J.aviso(P("AGORA ELE QUER VOCÊ! CORRA PARA O HELIPONTO!", "NOW IT WANTS YOU! RUN TO THE HELIPAD!")); } if (this.t > 16 && this.t < 50 && this.t % 6 === 0) J.trem(5); if (this.t > 66) this.vai("persegue");
    } else if (this.est === "persegue") {
      this.anda(CAIS.limite * T, [1.5, 1.75, 1.9][J.dif]); if (this.t % 24 === 0) { J.trem(3); Som.fx("passo", .2); } if (Math.abs(j.x - this.rx - 96) < 28 && j.y > Y - 66) { this.rq = 8; if (j.ferir(20, this.rx, true)) Som.fx("morde"); } if (this.rx >= CAIS.limite * T) this.vai("parado");
    } else if (this.est === "parado") { this.rq = this.t % 260 < 50 ? 7 : 6; if (this.t % 260 === 4 && Math.abs(j.x - this.rx) < V.W) Som.fx("trex"); }
    if (preso || this.est === "vira") j.x = lim(j.x, E + 8, J.foco ? Math.min(CAIS.limite * T, J.foco.x + V.W / 2 - 14) : CAIS.limite * T);
  }
  anda(x, v) { const d = x - this.rx, p = Math.min(Math.abs(d), v || 1.6); if (p < .5) { this.rq = this.t % 90 < 40 && this.est === "agarra" ? 7 : 6; return; } this.rx += Math.sign(d) * p; this.an += p * .05; this.rq = Math.floor(this.an * 1.4) % 6; }
  luta(E, Y) { // um ataca, o outro recua; cada golpe do T. rex empurra o Híbrido para a beirada
    const alvo = E + 12 + Math.max(0, this.vd), t = ++this.vt; this.hx = aprox(this.hx, alvo, 1.7); this.rx = aprox(this.rx, this.hx + DIST, 1.9); this.foco((this.hx + this.rx) / 2 + 14 - (100 - this.vd) * .3, Y - 78);
    if (this.t < 200 && !this.ajuda) J.dicaUsar = { x: this.hx + 72, y: Y - 74 };
    if (this.vez === "h") { this.rq = 6; if (t < 18) { this.hq = 6; this.hd = -t * .6; } else if (t < 29) { this.hq = 13; this.hd = (t - 18) * 4.4 - 10; } else if (t < 52) { this.hq = t < 38 ? 13 : 6; this.hd = aprox(this.hd, 0, 2.2); this.rq = 20; this.rd = Math.min(16, (t - 29) * 2); } else { this.vez = "r"; this.vt = 0; } if (t === 14) Som.fx("hibrido"); if (t === 29) this.bate(this.hx + 128, Y - 84, 5); if (t < 29) this.rd = aprox(this.rd, 0, 1.5); }
    else { const c = Math.floor(this.vd / 22) & 1; if (t < 20) { this.hq = this.tonto > 0 ? 10 : 6; this.hd = aprox(this.hd, 0, 2); this.rq = 21; this.rd = aprox(this.rd, 12, 1); } else if (t < 31) { this.rq = c ? 19 : 18; this.rd = 12 - (t - 20) * 5.6; } else if (t < 60) { this.rq = t < 42 ? (c ? 19 : 18) : 6; this.rd = aprox(this.rd, 0, 2.4); this.hq = t < 56 ? 14 : 6; } else { this.vez = "h"; this.vt = 0; this.hd = 0; } if (t === 18) Som.fx("trex");
      if (t === 31) { this.vd -= 22; this.bate(this.hx + 60, Y - 88, 9); if (this.vd <= 0) { this.vd = 0; J.chefe = null; this.hd = 0; this.hx = E + 10; this.vx = -3; this.vy = -3.6; this.vai("queda"); Som.fx("hibrido"); for (let i = 0; i < 5; i++) J.fx(15, E + sorte(-6, 20), Y - 4, { vx: sorte(-2, 0) }); J.aviso(P("ELE VAI CAIR!", "HE IS FALLING!")); } } }
  }
  bate(x, y, n) { J.trem(n); Som.fx("chute"); Som.fx("pedra"); J.fx(4, x, y, { vida: 10 }); J.fx(14, x - 30, this.y - 3); J.fx(14, x + 40, this.y - 3); }
  nadar(c) { // a sombra do Mosassauro rondando o tanque
    const e = this.est, A = CAIS.agua * T; let x, d = 1; if (e === "agua" || e === "agarra") x = this.sx; else if (/^(espera|levanta|corre|beira)$/.test(e)) { const p = J.t % 900; if (p > 760) return; d = Math.floor(J.t / 900) & 1 ? -1 : 1; x = 205.5 * T + d * (p * 1.3 - 494); } else return;
    sprAgua("mosa", [0, 1, 0, 3][(J.t >> 4) & 3], x - c.x, A + 84 - c.y, d < 0, 2);
  }
  desenhar(c) {
    const D = (n, q, x, y, d, o) => spr(n, q, x - c.x, y - c.y + 2, d < 0, o), e = this.est, o = this.pisca & 1 ? { tinta: "#fff" } : undefined;
    if (this.mq === 0) D("mosas", 0, this.mx, this.my, 1);
    if (this.h) D("hibrido", this.hq, this.hx + this.hd, this.hy, this.hdir, o);
    if (this.r) D("trex", this.rq, this.rx + this.rd, this.y, this.rdir); else if (e === "rex" && this.re.t >= REX_LONGE) rexDesenha(this.re, c, -1);
    if (this.mq > 0) D("mosas", this.mq, this.mx, this.my, 1); if (!J.jog.dentro && this.h && Math.abs(J.jog.x - this.hx) < 150) J.jog.desenhar(c); // o ranger fica sempre na frente dos dois
    for (const k of this.cacos) spr(k.n, k.q, k.x - c.x, k.y - c.y, false, { giro: k.giro, esc: k.esc || 1 });
    for (const s of this.esp) spr("respm", s.q + Math.min(3, s.t / 6 | 0), s.x - c.x, s.y - c.y, false, { esc: s.esc });
    if ((e === "persegue" || e === "vira" && this.t > 20) && (J.t >> 3) & 1) txt(">>>", V.W - 34, 96, "verm", 1, "c");
  }
}
