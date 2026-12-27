// Mapa: construtor de fases por comandos + colisão com rampas
"use strict";
const T = 16;
const VAZIO = 0, CHEIO = 1, RAMPA = 2, FINO = 3;
class Mapa {
  constructor(w, h, tema) {
    this.w = w; this.h = h; this.tema = tema; this.duro = /^(usina|centro|avenida)$/.test(tema);
    const n = w * h; this.g = new Uint8Array(n); this.hl = new Uint8Array(n); this.hr = new Uint8Array(n);
    this.esc = new Uint8Array(n); this.cip = new Uint8Array(n); this.per = new Uint8Array(n); // 1 espinho, 2 água
    this.plats = []; this.objs = []; this.ents = []; this.aguas = []; this.ini = [3, 10]; this.fim = [w - 4, 10];
  }
  i(x, y) { return y * this.w + x; }
  em(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
  pôr(x, y, v) { if (this.em(x, y)) this.g[this.i(x, y)] = v; }
  bloco(x, y, w, h) { for (let j = y; j < y + h; j++) for (let k = x; k < x + w; k++) this.pôr(k, j, CHEIO); return this; }
  vazio(x, y, w, h) { for (let j = y; j < y + h; j++) for (let k = x; k < x + w; k++) this.pôr(k, j, VAZIO); return this; }
  // perfil do chão: pontos [x,y] em blocos; dy/dx = 0, ±1/2 ou ±1. Preenche até a linha "ate"
  terreno(pts, ate) {
    ate = ate || this.h;
    for (let k = 0; k + 1 < pts.length; k++) {
      const [x0, y0] = pts[k], [x1, y1] = pts[k + 1]; if (x1 <= x0) continue;
      const m = (y1 - y0) / (x1 - x0);
      if (m !== 0 && Math.abs(m) !== .5 && Math.abs(m) !== 1) throw new Error(this.tema + ": rampa inválida em " + JSON.stringify([pts[k], pts[k + 1]]));
      for (let x = x0; x < x1; x++) {
        const a = y0 + m * (x - x0), b = a + m, lin = Math.floor(Math.min(a, b));
        if (m === 0) { for (let y = lin; y < ate; y++) this.pôr(x, y, CHEIO); }
        else {
          if (this.em(x, lin)) { const i = this.i(x, lin); this.g[i] = RAMPA; this.hl[i] = Math.round((lin + 1 - a) * T); this.hr[i] = Math.round((lin + 1 - b) * T); }
          for (let y = lin + 1; y < ate; y++) this.pôr(x, y, CHEIO);
        }
      }
    }
    return this;
  }
  plat(x, y, w, arte) { for (let k = x; k < x + w; k++) if (this.em(k, y) && !this.g[this.i(k, y)]) this.g[this.i(k, y)] = FINO; this.plats.push({ x, y, w, arte }); return this; }
  escada(x, y0, y1) { for (let y = y0; y <= y1; y++) if (this.em(x, y)) this.esc[this.i(x, y)] = 1; this.objs.push({ t: "escada", x, y0, y1 }); return this; }
  cipo(x0, x1, y) { for (let x = x0; x <= x1; x++) if (this.em(x, y)) this.cip[this.i(x, y)] = 1; this.objs.push({ t: "cipo", x0, x1, y }); return this; }
  fosso(x0, x1, y) { this.objs.push({ t: "fosso", x0, x1, y }); return this; } // escurece o buraco: ninguém confunde com caminho
  espinho(x0, x1, y) { for (let x = x0; x <= x1; x++) if (this.em(x, y)) this.per[this.i(x, y)] = 1; this.objs.push({ t: "espinho", x0, x1, y }); return this; }
  agua(x0, x1, y) { for (let x = x0; x <= x1; x++) for (let j = y; j < this.h; j++) if (this.em(x, j) && this.g[this.i(x, j)] !== CHEIO) this.per[this.i(x, j)] = 2; this.aguas.push({ x0, x1, y }); return this; }
  obj(n, x, y, o) { this.objs.push(Object.assign({ t: "obj", n, x, y }, o || {})); return this; }
  ent(t, x, y, o) { this.ents.push(Object.assign({ t, x, y }, o || {})); return this; }
  // chão mais alto na coluna (para apoiar enfeites e bichos)
  chao(x, de) { for (let y = de || 0; y < this.h; y++) { const g = this.em(x, y) ? this.g[this.i(x, y)] : 0; if (g === CHEIO) return y; if (g === RAMPA) return y + 1 - (this.hl[this.i(x, y)] + this.hr[this.i(x, y)]) / 32; if (g === FINO) return y; } return this.h; }

  espelhar() {
    const m = new Mapa(this.w, this.h, this.tema), W = this.w;
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const a = this.i(x, y), b = m.i(W - 1 - x, y); m.g[b] = this.g[a]; m.hl[b] = this.hr[a]; m.hr[b] = this.hl[a]; m.esc[b] = this.esc[a]; m.cip[b] = this.cip[a]; m.per[b] = this.per[a]; }
    m.plats = this.plats.map(p => ({ ...p, x: W - p.x - p.w }));
    m.aguas = this.aguas.map(p => ({ ...p, x0: W - 1 - p.x1, x1: W - 1 - p.x0 }));
    m.objs = this.objs.map(o => { const r = { ...o }; if ("x0" in o) { r.x0 = W - 1 - o.x1; r.x1 = W - 1 - o.x0; } if ("x" in o) r.x = o.t === "obj" ? W - o.x : W - 1 - o.x; if (o.t === "obj") r.vira = !o.vira; return r; });
    m.ents = this.ents.map(e => { const r = { ...e, x: W - e.x }; if ("x0" in e) { r.x0 = W - e.x1; r.x1 = W - e.x0; } if ("dir" in e) r.dir = -e.dir; if ("dx" in e) r.dx = -e.dx; return r; });
    m.ini = [W - this.fim[0], this.fim[1]]; m.fim = [W - this.ini[0], this.ini[1]]; m.tom = this.tom; m.f1 = this.f1;
    return m;
  }

  // ------------------------------------------------ colisão (pixels)
  cheio(px, py) { const x = px >> 4, y = py >> 4; if (x < 0 || x >= this.w) return true; if (y < 0 || y >= this.h) return false; const g = this.g[y * this.w + x]; if (g === CHEIO) return true; if (g === RAMPA) return py >= this.topo(x, y, px); return false; }
  topo(x, y, px) { const i = y * this.w + x; const f = (px - x * T) / (T - 1); return (y + 1) * T - (this.hl[i] + (this.hr[i] - this.hl[i]) * Math.max(0, Math.min(1, f))); }
  // primeira superfície entre y0 e y1; fino = aceita plataformas finas; rampa = conta rampas
  piso(px, y0, y1, fino, rampa) {
    const x = px >> 4; if (x < 0 || x >= this.w) return null;
    for (let y = Math.max(0, y0 >> 4); y <= (y1 >> 4) && y < this.h; y++) {
      const g = this.g[y * this.w + x]; if (!g) continue;
      let s; if (g === RAMPA) { if (!rampa) continue; s = this.topo(x, y, px); } else s = y * T;
      if (g === FINO && (!fino || s < y0)) continue;
      if (s < y0 - .01) continue;
      if (s <= y1 + .01) return s;
      return null;
    }
    return null;
  }
  parede(px, y0, y1) { const x = px >> 4; if (x < 0 || x >= this.w) return true; for (let y = Math.max(0, y0 >> 4); y <= (y1 >> 4); y++) if (y < this.h && this.g[y * this.w + x] === CHEIO) return true; return false; }
  teto(x0, x1, y) { const l = y >> 4; if (l < 0 || l >= this.h) return false; for (let x = x0 >> 4; x <= x1 >> 4; x++) if (this.em(x, l) && this.g[l * this.w + x] === CHEIO) return true; return false; }
  celula(cam, px, py) { const x = px >> 4, y = py >> 4; return this.em(x, y) ? cam[y * this.w + x] : 0; }
}

// Corpo: x = centro, y = pés. mw = meia largura, alt = altura
class Corpo {
  constructor(x, y, mw, alt) { this.x = x; this.y = y; this.mw = mw; this.alt = alt; this.vx = 0; this.vy = 0; this.chao = false; this.dir = 1; this.fino = true; this.parede = 0; this.plat = null; }
  naRampa(m) { const x = this.x >> 4; for (const d of [2, -6]) { const y = (this.y + d) >> 4; if (m.em(x, y) && m.g[m.i(x, y)] === RAMPA) return true; } return false; }
  mover(m, plats) {
    this.parede = 0;
    const era = this.chao, y0 = this.y;
    if (this.plat) { this.x += this.plat.dx || 0; if (era) this.y += this.plat.dy || 0; }
    // horizontal
    if (this.vx) {
      const degrau = era ? (this.naRampa(m) ? this.mw + 4 : 6) : 3, s = Math.sign(this.vx);
      let nx = this.x + this.vx; const b = nx + s * this.mw;
      if (m.parede(b, this.y - this.alt + 1, this.y - degrau)) { const c = b >> 4; nx = s > 0 ? c * T - this.mw - .01 : (c + 1) * T + this.mw + .01; this.parede = s; if (Math.sign(nx - this.x) === -s && Math.abs(nx - this.x) > 8) nx = this.x; }
      this.x = nx;
    }
    // vertical
    this.vy = Math.min(this.vy, 7.5); let ny = this.y + this.vy; this.chao = false; this.plat = null;
    if (this.vy >= 0) {
      const cola = era ? 9 : 0; let s = null;
      const c = m.piso(this.x, this.y - (era ? this.mw + 5 : 3), ny + cola, false, true); // centro, com rampas
      if (c != null) s = c;
      if (this.fino) { const f = m.piso(this.x, y0 - .5, ny + (era ? 3 : 0), true, true); if (f != null && (s == null || f < s)) s = f; }
      for (const dx of [-this.mw + 2, this.mw - 2]) {
        const l = m.piso(this.x + dx, this.y - 3, ny + (era && s == null ? 2 : 0), false, false); if (l != null && (s == null || l < s) && !(c != null && this.naRampa(m))) s = l;
        if (this.fino) { const f = m.piso(this.x + dx, y0 - .5, ny, true, false); if (f != null && (s == null || f < s)) s = f; }
      }
      if (plats) for (const p of plats) {
        if (p === this || p.morto || p.atravessa) continue;
        if (this.x + this.mw - 2 < p.x - p.pw || this.x - this.mw + 2 > p.x + p.pw) continue;
        const t = p.y - p.pa; if (y0 <= t + 4 + Math.max(0, -(p.dy || 0)) && ny + (era ? 3 : 0) >= t && (s == null || t <= s)) { s = t; this.plat = p; }
      }
      if (s != null) { ny = s; this.vy = 0; this.chao = true; }
    } else if (m.teto(this.x - this.mw + 2, this.x + this.mw - 2, ny - this.alt)) { ny = (((ny - this.alt) >> 4) + 1) * T + this.alt; this.vy = 0; }
    this.y = ny;
  }
}
if (typeof module !== "undefined") module.exports = { Mapa, Corpo, T };
