// Jogadores: ranger e raptor. J = estado da fase (ver jogo.js)
"use strict";
const DIFI = [{ dano: .6, vel: .88, fome: .22 }, { dano: 1, vel: 1, fome: .4 }, { dano: 1.3, vel: 1.1, fome: .6 }];

class Jogador extends Corpo {
  constructor(quem, x, y) {
    super(x, y, 7, 42); this.quem = quem; this.p = GENTE[quem]; this.est = "livre"; this.t = 0; this.an = 0; this.vidaMax = this.p.vida; this.vida = this.vidaMax; this.inv = 60; this.coiote = 0; this.pre = 0; this.mira = 0; this.miraT = 0; this.rec = 0; this.seguro = [x, y]; this.grudados = 0; this.agachado = false; this.q = 0; this.alvo = true; this.olhar = 0;
  }
  altura(a) { // muda de altura só se couber
    if (a > this.alt && J.mapa.teto(this.x - this.mw + 2, this.x + this.mw - 2, this.y - a)) return false; this.alt = a; return true;
  }
  ferir(d, deX, forte) {
    if (this.inv > 0 || this.est === "morto" || this.est === "sobe" || J.fimT || J.semDano) return false;
    this.vida -= d * DIFI[J.dif].dano * J.leve; this.inv = 75; Som.fx("dor"); Ctl.vibra(60); J.trem(forte ? 7 : 3); this.dano = 1;
    if (this.vida <= 0) { this.morrer(); return true; }
    this.est = "dor"; this.t = 0; this.chao = false; const l = this.x < deX ? -1 : 1; this.vx = l * (forte ? 3 : 1.8); this.vy = forte ? -3.4 : -2.2; return true;
  }
  drenar(d) { if (this.est === "morto" || J.fimT || J.semDano) return; this.vida -= d * DIFI[J.dif].dano * J.leve; if (this.vida <= 0) this.morrer(); }
  morrer() { if (this.est === "morto") return; this.est = "morto"; this.t = 0; this.vy = -4; this.vx = -this.dir * 1; this.vida = 0; Som.fx("morre"); J.morreu(); }
  curar(v) { this.vida = Math.min(this.vidaMax, this.vida + v); }
  perigo() { // espinhos, água e buraco
    const m = J.mapa, c = Math.max(m.celula(m.per, this.x, this.y - 4), m.celula(m.per, this.x, this.y - 1));
    if (this.y > m.h * T + 30) return this.voltar(35);
    if (c === 2 && m.celula(m.per, this.x, this.y - 12) === 2) { J.fx(13, this.x, this.y - 6); Som.fx("splash"); return this.voltar(30); }
    if (c === 1 && this.vy >= 0 && (this.y - this.seguro[1] > 80 || this.espetos >= 3)) { this.espetos = 0; return this.voltar(22); } // fosso de espinhos sem saída: volta para a borda
    if (c === 1 && this.vy >= 0 && this.inv <= 0) { this.espetos = (this.espetos || 0) + 1; this.ferir(18, this.x - this.dir); this.vy = -5; this.est = "dor"; }
    if (this.chao && !c && this.est === "livre" && !this.plat && J.t % 8 === 0) { const i = p => m.piso(p, this.y - 2, this.y + 6, true, true) != null; if (i(this.x - 14) && i(this.x + 14)) { this.seguro = [this.x, this.y]; this.espetos = 0; } }
  }
  voltar(d) { if (this.est === "morto" || J.fimT) return; if (J.dif === 2) d = 60; this.vida -= d * DIFI[J.dif].dano * J.leve; Ctl.vibra(80); if (this.vida <= 0) return this.morrer(); Som.fx("dor"); this.x = this.seguro[0]; this.y = this.seguro[1]; this.vx = this.vy = 0; this.est = "livre"; this.inv = 90; J.camJa(); J.clarao(12, "#000"); }
  beirada(k) { // agarra a beirada e sobe sozinho
    const d = k.dir ? 1 : k.esq ? -1 : 0; if (!d || this.vy < -1.8 || this.chao) return false;
    const m = J.mapa, px = this.x + d * (this.mw + 4), c = px >> 4; if (c < 0 || c >= m.w) return false;
    const top = this.y - 50; for (let l = (top >> 4); l <= (top + 22) >> 4; l++) {
      if (l < 1 || l >= m.h || m.g[m.i(c, l)] !== CHEIO) continue; const Y = l * T; if (Y < top - 3 || Y > top + 22) continue;
      if (m.g[m.i(c, l - 1)] || (l > 1 && m.g[m.i(c, l - 2)] === CHEIO) || m.cheio(this.x, Y - 6)) return false;
      this.est = "sobe"; this.t = 0; this.de = [this.x, this.y]; this.ate = [c * T + 8 + d * 1, Y]; this.vx = this.vy = 0; this.dir = d; Som.fx("pouso"); return true;
    } return false;
  }
  subindo() { const n = 20, a = Math.min(1, this.t / n), v = Math.min(1, a * 1.5), h = Math.max(0, (a - .45) / .55); this.x = this.de[0] + (this.ate[0] - this.de[0]) * h; this.y = this.de[1] + (this.ate[1] - this.de[1]) * v; if (this.t >= n) { this.est = "livre"; this.chao = true; this.vy = 0; } }
}

class Ranger extends Jogador {
  constructor(q, x, y) { super(q, x, y); this.arma = 0; this.muni = this.p.muni.slice(); this.carga = 0; }
  passo(k, ap) {
    this.t++; if (this.inv > 0) this.inv--; if (this.rec > 0) this.rec--; if (this.miraT > 0) this.miraT--; this.muni[2] = Math.min(99, this.muni[2] + .045);
    const m = J.mapa;
    if (this.est === "morto") { this.vy += .25; this.y += this.vy; this.x += this.vx; return; }
    if (this.est === "sobe") return this.subindo();
    if (this.est === "dor") { this.vy += .27; this.mover(m, J.plats); if (this.t > 20 && (this.chao || this.t > 45)) this.est = "livre"; return this.perigo(); }
    if (ap.a) this.trocar(); this.rodinha();
    if (this.est === "corda") {
      const d = k.dir - k.esq; if (d) { this.dir = d; const nx = this.x + d * 1.15; if (m.celula(m.cip, nx, this.y - 53)) { this.x = nx; this.an += .06; } }
      if (ap.c) { this.est = "livre"; this.vy = k.baixo ? 0 : -3.9; this.vx = d * 2; this.semCipo = k.baixo ? 14 : 12; Som.fx("pulo"); } else if (ap.baixo) { this.est = "livre"; this.semCipo = 16; this.vy = 0; }
      this.atirar(k, ap); return;
    }
    if (this.est === "escada") {
      const d = k.baixo - k.cima; let ny = this.y + d * 1.3; if (d) this.an += .09;
      if (d < 0 && !m.celula(m.esc, this.x, ny - 8)) { const s = Math.ceil((ny - 8) / T) * T; this.y = s; this.est = "livre"; this.chao = true; this.vy = 0; return; }
      if (d > 0) { const s = m.piso(this.x, this.y - 1, ny, false, true); if (s != null) { this.y = s; this.est = "livre"; return; } if (!m.celula(m.esc, this.x, ny - 2)) { this.est = "livre"; return; } } this.y = ny;
      if (ap.c) { this.est = "livre"; this.vy = -3.4; this.vx = (k.dir - k.esq) * 2; this.semEsc = 16; Som.fx("pulo"); } return;
    }
    // livre
    const d = k.dir - k.esq; this.coiote = this.chao ? 7 : Math.max(0, this.coiote - 1); if (ap.c) this.pre = 7; else if (this.pre > 0) this.pre--;
    if (this.semCipo > 0) this.semCipo--; if (this.semEsc > 0) this.semEsc--; if (this.semFino > 0) this.semFino--; this.fino = !(this.semFino > 0);
    const ag = this.chao && k.baixo; if (ag) { this.agachado = true; this.alt = 28; } else if (this.agachado && this.altura(42)) this.agachado = false;
    let vm = (this.agachado ? .75 : 2.15 * this.p.vel); if (this.grudados) vm *= .6; if (J.lento) vm *= J.lento; const parado = this.chao && this.miraT > 0 && !d;
    if (d) { this.vx = aprox(this.vx, d * vm, this.chao ? .22 : .15); this.dir = d; } else this.vx = aprox(this.vx, 0, this.chao ? .32 : .06); if (parado) this.vx = 0;
    if (this.pre && this.coiote) {
      this.pre = 0; const fino = this.agachado && this.chao && !this.plat && m.celula(m.g, this.x, this.y + 2) === FINO;
      if (fino) { this.semFino = 12; this.fino = false; this.y += 3; this.chao = false; this.coiote = 0; this.agachado = false; this.alt = 42; }
      else if (!this.agachado || this.altura(42)) { this.agachado = false; this.vy = -5.4 * this.p.pulo; this.chao = false; this.coiote = 0; this.plat = null; Som.fx("pulo"); J.soltarCompys && J.soltarCompys(); }
    }
    if (!k.c && this.vy < -2.4) this.vy = -2.4; this.vy += this.vy > 0 ? .3 : .27; const caiu = this.vy;
    const era = this.chao; this.mover(m, J.plats); if (this.chao && !era && caiu > 3) { Som.fx("pouso"); J.fx(14, this.x, this.y - 3); }
    if (this.chao) this.an += Math.abs(this.vx) * .092;
    if (!this.chao && !(this.semCipo > 0) && this.vy > -1.2 && m.celula(m.cip, this.x, this.y - 53)) { this.est = "corda"; this.y = ((this.y - 53) >> 4) * T + 6 + 51; this.vx = this.vy = 0; this.agachado = false; this.alt = 42; Som.fx("pouso"); return; }
    if (!(this.semEsc > 0) && (k.cima && m.celula(m.esc, this.x, this.y - 12) || k.baixo && !this.agachadoNoChao(m) && m.celula(m.esc, this.x, this.y + 6) && !m.celula(m.esc, this.x, this.y - 8))) { this.est = "escada"; this.x = (this.x >> 4) * T + 8; if (k.baixo) this.y += 6; this.vx = this.vy = 0; this.agachado = false; this.alt = 42; return; }
    if (this.beirada(k)) return;
    if (ap.cima && this.chao) for (const e of J.ents) if (e.usar && Math.abs(e.x - this.x) < (e.raio || 16) && Math.abs(e.y - this.y) < 34 && e.usar(this)) break;
    this.olhar = this.chao && !d && k.cima ? this.olhar + 1 : this.chao && !d && k.baixo ? this.olhar - 1 : 0;
    this.atirar(k, ap); this.perigo();
  }
  agachadoNoChao(m) { return m.piso(this.x, this.y - 1, this.y + 4, false, true) != null; }
  rodinha() { const M = Ctl.mouse; if (M.roda) { this.trocar(M.roda); M.roda = 0; } }
  trocar(s) { const n = ARMAS.length; for (let i = 1; i <= n; i++) { const a = (this.arma + (s < 0 ? n - i : i)) % n; if (this.muni[a] >= 1) { this.arma = a; this.carga = 0; Som.fx("menu"); J.mostraArma = 90; return; } } }
  atirar(k, ap) {
    const a = this.arma, id = ARMAS[a].id, corda = this.est === "corda", bote = this.tipo === "bote", px = this.x - (bote ? 30 : 0), y = this.y - (this.nada ? 11 : bote ? (this.agachado ? 11 : 20) : this.agachado ? 21 : corda ? 26 : 35), fuga = !!J.mapa.fuga; let cima = k.cima && !corda && !this.agachado;
    if (this.miraT > 0 && this.dirM) this.dir = this.dirM; else this.dirM = 0; // continua olhando para onde atirou
    if (ap.b) this.rato = !!k.mouse; let M = null; if (this.rato && (ap.b || this.preB > 0 || this.carga > 0)) { M = Ctl.miraMouse(px, y); if (Math.abs(M[0]) > 3) this.dir = this.dirM = Math.sign(M[0]); if (Math.hypot(M[0], M[1]) < 14) M = [this.dir * 60, 0]; cima = M[1] < -Math.abs(M[0]) * .42; }
    const L = M ? Math.hypot(M[0], M[1]) : 1, ux = M ? M[0] / L : 0, uy = M ? M[1] / L : 0, va = fuga ? this.vel : 0; // va: no veículo a mira acompanha a tela
    if (id === "choque") {
      if (k.b && this.rec <= 0 && this.muni[2] >= 8) { this.carga++; this.miraT = Math.max(this.miraT, 6); this.mira = 0; if (this.carga === 25 || this.carga === 55) Som.fx("carga"); if (this.carga % 6 === 0) J.fx(2, px + this.dir * 22, y, { vida: 5 }); }
      if (!k.b && this.carga > 0) { const n = this.carga >= 55 ? 2 : this.carga >= 25 ? 1 : 0, c = [8, 18, 30][n], al = [40, 54, 72][n]; if (this.muni[2] >= c) { this.muni[2] -= c; Som.fx("choque"); J.fx([2, 3, 4][n], px + this.dir * (18 + al / 3), y, { vida: 10, vira: this.dir < 0 }); J.golpe(px + this.dir * al / 2, y, al / 2 + 6, 24, "choque", [1.6, 3.2, 5.5][n], this.dir); this.rec = 16; this.miraT = 14; } this.carga = 0; } return;
    }
    this.carga = 0; if (ap.b) this.preB = 9; else if (this.preB > 0) this.preB--; if (!(this.preB > 0) || this.rec > 0) return; this.preB = 0;
    if (this.muni[a] < 1) { Som.fx("nao"); this.trocar(); return; } this.muni[a]--;
    if (a < 2) { this.rec = 15; this.miraT = 20; this.mira = cima ? 1 : 0; Som.fx("dardo"); if (M) { J.novo(new Dardo(px + ux * 20, y + uy * 16, ux * 6.4 + va, uy * 6.4, a)); if (this.muni[a] < 1) this.trocar(); return; } const v = 6.4, vx = cima ? v * .72 : v, vy = cima ? -v * .72 : 0; J.novo(new Dardo(px + this.dir * 20, y - (cima ? 8 : 0), this.dir * vx, vy, a)); }
    else { this.rec = 26; this.miraT = 16; this.mira = 2; if (id === "rede") { J.novo(M ? new RedeV(px + ux * 16, y + uy * 10, ux * 5 + va, uy * 5 - .4, true) : new RedeV(px + this.dir * 16, y, this.dir * 5, cima ? -2.6 : -.6, true)); Som.fx("rede"); } else if (M) { const X = M[0] - this.dir * 10, Y = M[1] + 8, n = lim(Math.abs(X) / 3.6, 18, 42); J.novo(new Granada(px + this.dir * 10, y - 8, lim(X / n, -5.5, 5.5) + va, lim(Y / n - .12 * n, -7, 3), id)); Som.fx("lanca"); } // cai onde está o cursor
      else { J.novo(new Granada(px + this.dir * 10, y - 8, this.dir * (k.baixo ? 1 : cima ? 2.2 : 3.2) + this.vx * .4, cima ? -5 : -3.4, id)); Som.fx("lanca"); } }
    if (this.muni[a] < 1) this.trocar();
  }
  desenhar(cam) {
    if (this.inv > 0 && this.est !== "dor" && this.est !== "morto" && (this.inv >> 1) & 1) return; const x = this.x - cam.x, y = this.y - cam.y, n = this.quem; let q;
    if (this.est === "corda") { spr(n, 16 + (Math.floor(this.an * 2) & 1), x, y - 53, this.dir < 0, { topo: true }); return; }
    if (this.est === "escada") { spr(n, 18, x, y, Math.floor(this.an * 2) & 1); return; }
    if (this.est === "sobe") { const a = this.t / 20; q = a < .5 ? 16 : 11; spr(n, q, x, a < .5 ? y - 50 : y, this.dir < 0, a < .5 ? { topo: true } : null); return; }
    if (this.est === "dor") q = 19; else if (this.est === "morto") { spr(n, 19, x, y, this.dir < 0, { giro: -this.dir * Math.min(1.5, this.t * .08) }); return; }
    else if (this.agachado) q = this.miraT > 0 ? 13 : 11; else if (!this.chao) q = this.miraT > 0 ? (this.mira === 2 ? 15 : this.mira ? 14 : 12) : this.vy < .6 ? 9 : 10;
    else if (Math.abs(this.vx) > .35) q = this.miraT > 0 && this.mira !== 2 && Math.abs(this.vx) < .8 ? 12 : Math.floor(this.an * 1.25) % 8; else q = this.miraT > 0 ? [12, 14, 15][this.mira] : 8;
    const f = this.agachado && Math.abs(this.vx) > .2 ? Math.floor(J.t / 8) & 1 : q === 8 && (J.t >> 5) & 1 ? 0 : 0; spr(n, q, x, y + f, this.dir < 0);
  }
}

class RaptorJ extends Jogador {
  constructor(x, y) { super("raptor", x, y); this.mw = 13; this.alt = 34; this.rugT = 0; this.grauH = 34; }
  passo(k, ap) {
    this.t++; if (this.inv > 0) this.inv--; if (this.rec > 0) this.rec--; if (this.rugT > 0) this.rugT--; const m = J.mapa;
    if (this.est === "morto") { this.vy += .25; this.mover(m, J.plats); this.vx *= .95; return; }
    if (this.est === "sobe") return this.subindo();
    if (this.est === "dor") { this.vy += .27; this.mover(m, J.plats); if (this.t > 16 && (this.chao || this.t > 40)) this.est = "livre"; return this.perigo(); }
    if (this.preso > 0) { this.preso -= ap.esq || ap.dir || ap.a || ap.b || ap.c ? 14 : 1; this.vx = 0; this.vy += .27; this.mover(m, J.plats); if (this.preso <= 0) { J.fx(15, this.x, this.y - 10); Som.fx("quebra"); } return; }
    if (!J.fimT) { this.vida -= DIFI[J.dif].fome / 60; if (this.vida <= 0) return this.morrer(); }
    const d = k.dir - k.esq; this.coiote = this.chao ? 7 : Math.max(0, this.coiote - 1); if (ap.c) this.pre = 7; else if (this.pre > 0) this.pre--; if (this.semFino > 0) this.semFino--; this.fino = !(this.semFino > 0);
    if (k.a && k.b && this.rugT <= 0 && this.est === "livre") { this.rugT = 480; this.est = "ruge"; this.t = 0; Som.fx("raptor"); J.trem(5); J.rugido(this.x, this.y, 130); }
    const golpe = this.est === "morde" || this.est === "chute" || this.est === "ruge", ag = this.chao && k.baixo && !golpe; if (ag) { this.agachado = true; this.alt = 18; } else if (this.agachado && this.altura(34)) this.agachado = false;
    this.corre = d && this.chao ? Math.min(60, (this.corre || 0) + 1) : this.chao ? 0 : this.corre; let vm = this.agachado ? 1.1 : this.corre > 22 ? 3.35 : 2.3; if (this.grudados) vm *= .75; if (golpe && this.chao) vm *= .25;
    if (d) { this.vx = aprox(this.vx, d * vm, this.chao ? .24 : .16); if (!golpe) this.dir = d; } else this.vx = aprox(this.vx, 0, this.chao ? .26 : .05);
    if (this.pre && this.coiote && this.est !== "ruge") {
      this.pre = 0; if (this.agachado && this.chao && !this.plat && m.celula(m.g, this.x, this.y + 2) === FINO) { this.semFino = 12; this.fino = false; this.y += 3; this.chao = false; this.coiote = 0; }
      else if (!this.agachado || this.altura(34)) { this.agachado = false; this.vy = k.cima ? -7.5 : -6.2; this.est = "livre"; this.chao = false; this.coiote = 0; this.plat = null; Som.fx("pulo"); J.soltarCompys && J.soltarCompys(); }
    }
    if (!k.c && this.vy < -2.6) this.vy = -2.6;
    if (!golpe && this.rec <= 0) {
      if (k.mouse && (ap.a || ap.b)) this.dir = Ctl.miraMouse(this.x, 0)[0] < 0 ? -1 : 1;
      if (ap.a) { this.est = "morde"; this.t = 0; this.rec = 20; Som.fx("morde"); this.feito = false; if (this.chao && d) this.vx = this.dir * 3; }
      else if (ap.b) { this.est = "chute"; this.t = 0; this.rec = 26; this.feito = false; Som.fx("chute"); if (!this.chao) { this.vx = this.dir * 3.9; this.vy = Math.min(this.vy, -.8); this.voa = true; } else { this.voa = false; if (this.corre > 12) { this.voa = true; this.vy = -2.8; this.vx = this.dir * 3.8; this.chao = false; } } }
    }
    if (this.est === "morde") { if (this.t === 5) { if (J.golpe(this.x + this.dir * 34, this.y - 20, 22, 20, "mordida", 2, this.dir)) this.curar(0); } if (this.t > 15) this.est = "livre"; }
    if (this.est === "chute") { if ((this.voa ? this.t > 2 : this.t === 6) && !this.feito) { if (J.golpe(this.x + this.dir * (this.voa ? 24 : 30), this.y - 20, this.voa ? 20 : 22, 22, "chute", this.voa ? 3.4 : 2.6, this.dir)) { this.feito = true; J.trem(3); if (this.voa) { this.vx *= -.35; this.vy = -2.4; } } } if (this.t > 20 || (this.voa && this.chao && this.t > 5)) this.est = "livre"; }
    if (this.est === "ruge") { this.vx = 0; if (this.t > 34) this.est = "livre"; }
    this.vy += this.vy > 0 ? .3 : .27; const era = this.chao, caiu = this.vy; this.mover(m, J.plats); if (this.chao && !era && caiu > 3) { Som.fx("pouso"); J.fx(14, this.x, this.y - 3); this.pousou = 6; } if (this.pousou > 0) this.pousou--;
    if (this.chao) this.an += Math.abs(this.vx) * .07; if (this.est === "livre" && this.beirada(k)) return; this.olhar = this.chao && !d && k.cima ? this.olhar + 1 : this.chao && !d && k.baixo ? this.olhar - 1 : 0;
    if (ap.cima && this.chao) for (const e of J.ents) if (e.usar && Math.abs(e.x - this.x) < (e.raio || 18) + 6 && Math.abs(e.y - this.y) < 34 && e.usar(this)) break;
    this.perigo();
  }
  desenhar(cam) {
    if (this.inv > 0 && this.est !== "dor" && this.est !== "morto" && (this.inv >> 1) & 1) return; const x = this.x - cam.x, y = this.y - cam.y; let q;
    if (this.est === "morto") q = this.t < 24 ? 16 : 17; else if (this.est === "dor") q = 16; else if (this.est === "ruge") q = 9; else if (this.est === "morde") q = this.t < 6 ? 11 : 12; else if (this.est === "chute") q = this.voa ? 14 : 19; else if (this.est === "sobe") q = this.t < 10 ? 13 : 10; else if (this.preso > 0) q = 10;
    else if (this.agachado) q = 10; else if (!this.chao) q = this.vy < 1 ? 13 : 15; else if (this.pousou > 0 && Math.abs(this.vx) < 1) q = 15; else if (Math.abs(this.vx) > .35) q = Math.floor(this.an * 1.35) % 8; else q = 8;
    spr("raptor", q, x, y + (this.agachado && Math.abs(this.vx) > .3 ? (J.t >> 3) & 1 : 0), this.dir < 0); if (this.preso > 0) spr("fx", 11, x, y + 4, false, { alfa: .9 });
  }
}
