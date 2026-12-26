// Estado da fase: atualiza e desenha
"use strict";
const J = {
  camp: "ranger", fase: 0, quem: "dyia", dif: 1, vidas: 3, ativo: false, dormiram: 0, nocautes: 0, emblemas: 0, pontos: 0, tempo: 0,
  comecar(id, ponto) { // monta a fase
    this.leve = this.fase === 0 ? [.4, .45, .7][this.dif] : 1; // a primeira fase machuca menos
    Object.assign(this, { id, t: 0, ents: [], fxs: [], luz: 0, chefe: null, rex: null, croco: null, desl: 0, trava: null, solto: false, cartoes: 0, isca: null, fimT: 0, mortoT: 0, lento: 0, lama: 0, tremor: 0, flash: 0, avisoT: 0, plats: [], mostraArma: 120, barraC: 0, relamp: 0, chefeT: 0, dica: null, desligados: [] });
    if (!ponto) { this.ponto = null; this.dormiram = 0; this.nocautes = 0; this.emblemas = this.emblemas || 0; this.pontos = 0; this.tempo = 0; this.dicaT = 300; }
    let m = CONSTRUIR[id](); const rap = this.camp === "raptor"; if (rap && id !== "centro") m = m.espelhar(); this.mapa = m; this.cen = new Cenario(m); m.ents = m.ents.filter(e => !e.so || e.so === (rap ? "d" : "r"));
    const [ix, iy] = m.ini, p = ponto || [ix * T, iy * T]; if (m.fuga) { this.jog = new Piloto(this.quem, p[0], p[1], m.fuga); if (this.muniG) this.muniG.forEach((v, i) => this.jog.muni[i] = Math.max(v, i === 4 ? 3 : i === 0 && m.fuga === "bote" ? 20 : 0)); } else { this.jog = rap ? new RaptorJ(p[0], p[1]) : new Ranger(this.quem, p[0], p[1]); if (this.muniG && !rap) this.jog.muni = this.muniG.slice(); }
    for (const e of m.ents) { if (e.t === "saida") { e.x = m.fim[0]; e.y = m.fim[1]; } const f = CRIAR[e.t]; if (!f) { console.warn("sem criador", e.t); continue; } if (this.dif === 0 && e.t === "guarda" && e.gas) delete e.gas; const o = f(Object.assign(e, { X: e.x * T, Y: e.y * T })); if (ponto && o instanceof Posto && Math.abs(o.x - ponto[0]) < 8) o.on = true; this.ents.push(o); }
    this.cam = { x: 0, y: 0 }; this.camJa(); Fauna.comecar(); Som.musica(FASES[id].musica); this.ativo = true; this.clarao(24, "#000");
  },
  novo(e) { this.ents.push(e); return e; },
  fx(q, x, y, o) { if (this.fxs.length > 90) this.fxs.shift(); this.fxs.push(Object.assign({ q, x, y, vx: 0, vy: 0, g: 0, t: 0, vida: 18 }, o || {})); },
  zzz(x, y) { this.fxs.push({ z: 1, x, y, vx: .2, vy: -.35, g: 0, t: 0, vida: 50, q: 0 }); },
  trem(n) { this.tremor = Math.max(this.tremor, n); }, clarao(n, cor) { this.flash = n; this.flashN = n; this.flashC = cor; },
  aviso(s) { this.avisoS = s; this.avisoT = 130; },
  soltarCompys() { for (const e of this.ents) if (e instanceof Compy && e.preso) e.soltar = true; },
  rugido(x, y, r) { for (const e of this.ents) if (e.levar && Math.hypot(e.x - x, e.y - y) < r) e.levar("rugido", 1, Math.sign(e.x - x) || 1); },
  golpe(x, y, mw, mh, tipo, f, dir, um) { let n = 0; for (const e of this.ents) { if (!e.levar || e.morto) continue; const ew = e.mw || e.pw || 50, ea = e.alt || e.pa || 80, ps = e.partes ? e.partes() : [[e.x, e.y, ew, ea]]; if (!ps.some(p => Math.abs(p[0] - x) <= mw + p[2] && y + mh >= p[1] - p[3] && y - mh <= p[1])) continue; if (e.levar(tipo, f, dir)) { n++; if (um) return true; } } return n > 0; },
  acionar(id, quem, volta) { if (id === "luz") { if (!volta) { this.luz = [460, 380, 320][this.dif]; this.aviso(TX.ligou); this.clarao(8, "#fff"); } return; } if (volta) return; for (const e of this.ents) if (e.id === id && e.ligar) e.ligar(); if (id === "sai") for (const dx of [-120, 90]) { const r = this.novo(new RaptorN(this.jog.x + dx, this.jog.y - 10, { forte: 1 })); r.zangar(); } },
  chefeCaiu() { this.chefeT = 1; this.trava = null; this.clarao(20, "#fff"); for (const e of this.ents) if (e instanceof Porta && e.id === "arena") e.ligar(); Som.musica("titulo"); this.aviso(this.camp === "raptor" ? P("O CAIS ESTÁ LIVRE!", "THE DOCK IS CLEAR!") : P("O HÍBRIDO DORMIU! CORRA PARA O HELICÓPTERO!", "THE HYBRID IS ASLEEP! RUN TO THE HELICOPTER!")); },
  morreu() { this.mortoT = 1; Som.jingle("derrota"); },
  get fimMax() { return this.mapa.fuga === "bote" ? 205 : 130; }, // no rio dá tempo de encostar e subir no cais
  vencer() { if (this.fimT) return; this.fimT = 1; Som.jingle("vitoria"); },
  alvoCam() {
    const j = this.jog, m = this.mapa, f = m.fuga; let x = f ? j.x - V.W * ((f === "utv" ? .56 : .42) - this.desl) : j.x - V.W / 2 + j.dir * V.W * .1, y = j.y - V.H * (f === "bote" ? .62 : f ? .74 : .64); // no rio sobra tela para ver debaixo d'água
     if (j.olhar > 26) y -= Math.min(64, (j.olhar - 26) * 3); if (j.olhar < -26) y += Math.min(70, (-j.olhar - 26) * 3);
    const r = this.rex || this.chefe; if (r && r.est === "entra") x = lim(r.x - V.W / 2, j.x + 62 - V.W, j.x - 62); // mostra o T. rex inteiro na entrada
    let a = 0, b = m.w * T - V.W; if (this.trava) { a = this.trava[0] - 8; b = Math.max(a, this.trava[1] + 8 - V.W); if (this.trava[1] + 16 - a < V.W) a = b = (this.trava[0] + this.trava[1]) / 2 - V.W / 2; } return [lim(x, a, b), lim(y, 0, m.h * T - V.H)];
  },
  camJa() { const [x, y] = this.alvoCam(); this.cam.x = x; this.cam.y = y; },
  passo() {
    this.t++; if (!this.fimT && !this.mortoT) this.tempo++; this.lento = 0; this.dicaUsar = null; if (this.luz > 0) this.luz--; if (this.flash > 0) this.flash--; if (this.tremor > 0) this.tremor -= .5; if (this.avisoT > 0) this.avisoT--; if (this.dicaT > 0 && !(this.rex && this.rex.est === "entra")) this.dicaT--; if (this.mostraArma > 0) this.mostraArma--;
    const j = this.jog, cx = this.cam.x + V.W / 2; let k = Ctl.k, ap = Ctl.ap; if (this.fimT) { k = { esq: 0, dir: this.mapa.fuga ? 1 : 0, cima: 0, baixo: 0, a: 0, b: 0, c: 0 }; ap = {}; }
    this.plats = this.ents.filter(e => e.plataforma && !e.morto); for (const e of this.plats) e.passo(); j.passo(k, ap); j.grudados = this.ents.reduce((n, e) => n + (e.preso === true && e instanceof Compy ? 1 : 0), 0);
    if (this.trava) j.x = lim(j.x, this.trava[0] + j.mw, this.trava[1] - j.mw); j.x = lim(j.x, j.mw + 2, this.mapa.w * T - j.mw - 2);
    const n = this.ents.length; for (let i = 0; i < n; i++) { const e = this.ents[i]; if (e.plataforma || e.morto) continue; if (e.proj || e.chefe || e === this.rex || e instanceof Posto || e instanceof DunkleFuga || e === this.croco || e instanceof Arena || e instanceof Chama || e instanceof Alavanca || Math.abs(e.x - cx) < V.W * .5 + 170) e.passo(); if (e.y > this.mapa.h * T + 160) e.morto = true; }
    this.ents = this.ents.filter(e => !e.morto); Fauna.passo(); for (const f of this.fxs) { f.t++; f.vy += f.g; f.x += f.vx; f.y += f.vy; } this.fxs = this.fxs.filter(f => f.t < f.vida);
    this.desl = aprox(this.desl, this.croco ? (window.CELULAR ? lim(.42 - 165 / V.W, 0, .18) : .18) : 0, .004); // abre espaço para o deinosuchus caber na tela
    const [tx, ty] = this.alvoCam(), fu = this.mapa.fuga; this.cam.x += (tx - this.cam.x) * (fu ? .3 : .11); const dy = ty - this.cam.y; this.cam.y += dy * (fu ? .16 : j.chao || Math.abs(dy) > 60 ? .12 : .035);
    if (this.id === "estrada" || this.id === "centro") { if (Math.random() < .004) { this.relamp = this.id === "centro" ? 22 : 14; setTimeout(() => Som.fx("trovao"), 500); } } if (this.relamp > 0) this.relamp--;
    if (this.mortoT && ++this.mortoT > 130) { this.mortoT = 0; this.vidas--; if (j.muni && !fu) { this.muniG = j.muni.slice(); this.muniG[0] = Math.max(12, this.muniG[0]); } Jogo.renascer(); } if (this.fimT && ++this.fimT > this.fimMax) { if (j.muni && !fu && this.camp === "ranger") this.muniG = j.muni.slice(); Jogo.faseFeita(); }
  },
  desenhar() {
    const c = V.c, cam = { x: Math.round(this.cam.x), y: Math.round(this.cam.y) }; if (this.tremor > .5) { cam.x += Math.round(sorte(-1, 1) * this.tremor * .5); cam.y += Math.round(sorte(-1, 1) * this.tremor * .5); } c.fillStyle = "#0a1018"; c.fillRect(0, 0, V.W, V.H);
    const C = this.cen, m = this.mapa; C.fundo(cam, this.t); if (this.relamp > 0 && this.relamp & 2 && this.id !== "centro") { // ao ar livre o céu inteiro pisca; no Centro, só as janelas (Cenario.fundo)
      c.fillStyle = xadrez(7, "#cee8ff"); c.fillRect(0, 0, V.W, V.H); }
    if (this.luz > 0) { c.fillStyle = xadrez(this.luz < 60 && this.luz & 8 ? 1 : 4, "#ffeeac"); c.fillRect(0, 0, V.W, V.H); } Fauna.ceu(); C.atras(cam); const atr = e => e instanceof Pescoco || e.longe, vis = e => e === this.rex || e === this.croco || Math.abs(e.x - cam.x - V.W / 2) < V.W / 2 + 200;
    for (const e of this.ents) if (e.longe) e.desenhar(cam); // vem de trás do mato
    if (!m.rio) { C.chao(cam); for (const e of this.ents) if (atr(e) && !e.longe && vis(e)) e.desenhar(cam); } else { this.rioAtras(cam); Fauna.garcas(cam); }
    for (const e of this.ents) if (!atr(e) && !e.proj && !e.naFrente && vis(e)) e.desenhar(cam); for (const e of this.ents) if (e.naFrente && vis(e)) e.desenhar(cam); realce(this.jog, cam); for (const e of this.ents) if (e.proj) e.desenhar(cam);
    if (m.rio) this.rioFrente(cam); C.agua(cam, this.t); this.debaixo(cam);
    for (const f of this.fxs) { if (f.z) { txt("Z", f.x - cam.x, f.y - cam.y, "azul", f.t > 20); continue; } spr("fx", f.q, f.x - cam.x, f.y - cam.y, f.vira, { esc: f.esc || (f.t < 3 ? .7 : 1), giro: f.giro, alfa: f.t > f.vida * .7 ? .6 : 1 }); }
    C.frente(cam); if (this.id === "estrada") this.chuva(c); if (this.dicaUsar) this.seta(this.dicaUsar.x - cam.x, this.dicaUsar.y - cam.y - 46); this.hud(); this.cursor(cam);
    if (this.flash > 0) { const n = Math.round(this.flash / this.flashN * 16); c.fillStyle = n > 14 ? this.flashC : xadrez(n, this.flashC); c.fillRect(0, 0, V.W, V.H); }
  },
  cursor(cam) { // mira do mouse; fica vermelha em cima de um bicho
    const M = Ctl.mouse; if (window.CELULAR || M.visto <= 0 || this.fimT || M.x < 0 || M.y < 0 || M.x > V.W || M.y > V.H) return; const c = V.c, x = Math.round(M.x), y = Math.round(M.y), wx = x + cam.x, wy = y + cam.y;
    const alvo = this.ents.some(e => e.levar && !e.morto && !(e.dorme > 0) && e.est !== "entra" && e.est !== "espera" && (e.partes ? e.partes() : [[e.x, e.y, e.mw || e.pw || 20, e.alt || e.pa || 40]]).some(p => Math.abs(p[0] - wx) <= p[2] + 3 && wy >= p[1] - p[3] - 3 && wy <= p[1] + 3)), P4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    c.fillStyle = "#000010"; for (const [a, b] of P4) c.fillRect(x + a * 6 - (a ? 3 : 1), y + b * 6 - (b ? 3 : 1), a ? 7 : 3, b ? 7 : 3); c.fillRect(x - 1, y - 1, 3, 3); c.fillStyle = alvo ? "#ff5734" : "#ffee74"; for (const [a, b] of P4) c.fillRect(x + a * 6 - (a ? 2 : 0), y + b * 6 - (b ? 2 : 0), a ? 5 : 1, b ? 5 : 1); c.fillRect(x, y, 1, 1);
  },
  seta(x, y, baixo) { const c = V.c, o = (this.t >> 3) & 1; if (baixo) { c.save(); c.translate(0, 2 * y + 6); c.scale(1, -1); this.seta(x, y); c.restore(); return; } c.fillStyle = "#000"; for (let i = 0; i < 6; i++) c.fillRect(x - i - 1, y + i - 1 - o, i * 2 + 3, 3); c.fillRect(x - 3, y + 5 - o, 7, 7); c.fillStyle = "#ffce34"; for (let i = 0; i < 6; i++) c.fillRect(x - i, y + i - o, i * 2 + 1, 1); c.fillRect(x - 2, y + 6 - o, 5, 5); },
  rioAtras(cam) { const c = V.c, m = this.mapa; for (const [qx, y0, y1] of m.quedas) { const x = qx * T - cam.x; if (x < -80 || x > V.W + 80) continue; const A = window.ARTE.spr.obj_rio; if (!A) continue; const f = A[7], h = (y1 - y0) * T + 14, de = (this.t * 3) % f[3]; for (const dx of [-6, f[2] - 22]) { c.save(); c.beginPath(); c.rect(x + dx, y0 * T - cam.y, f[2], h); c.clip(); c.drawImage(IM.obj_rio, f[0], f[1], f[2], f[3], x + dx, y0 * T - cam.y + de - f[3], f[2], f[3]); c.drawImage(IM.obj_rio, f[0], f[1], f[2], f[3], x + dx, y0 * T - cam.y + de, f[2], f[3]); c.restore(); } } },
  nivel(wx, parado) { const m = this.mapa, t = this.t; wx = Math.round(wx); const cx = lim(wx >> 4, 0, m.w - 1); if (!m.rio) { const a = m.aguas.find(q => cx >= q.x0 && cx <= q.x1); return a ? a.y * T + 5 : 1e9; } let l = 0; while (l < m.h && !m.g[l * m.w + cx]) l++; return l * T + (parado ? 0 : Math.round(Math.sin(wx * .08 + t * .09) * 1.3 + Math.sin(wx * .023 - t * .04) * 1.5)); },
  leito(wx) { let p = 78; for (const [q] of this.mapa.quedas) { const d = q * T - wx; if (d > 0 && d < 84) { const k = 1 - d / 84; p -= 66 * k * k * (3 - 2 * k); } } return this.nivel(wx, true) + p + Math.sin(wx * .021) * 4 + Math.sin(wx * .057 + 2) * 2.4; }, // perto da queda o fundo sobe e vira uma laje de pedra
  debaixo(cam) { // tudo o que nada aparece através da água, com filtro: dá para ver de onde vem
    const m = this.mapa, c = V.c; if (!m.rio && !m.aguas.some(a => (a.x1 + 1) * T > cam.x && a.x0 * T < cam.x + V.W && a.y * T < cam.y + V.H)) return; c.save(); c.beginPath();
    if (m.rio) { let x0 = 0, n = this.nivel(cam.x, true); for (let x = T - (cam.x & 15); x0 < V.W; x += T) { const k = x < V.W ? this.nivel(cam.x + x, true) : -1; if (k !== n) { c.rect(x0, n - cam.y + 4, Math.min(x, V.W) - x0, V.H); x0 = x; n = k; } } } // recorte reto: rápido no celular
    else for (const a of m.aguas) c.rect(a.x0 * T - cam.x, a.y * T - cam.y + 8, (a.x1 + 1 - a.x0) * T, V.H); c.clip();
    Fauna.agua(cam, true); for (const e of this.ents) if (e.nadar) e.nadar(cam); Fauna.agua(cam, false); Fauna.bolhas(cam); c.restore();
  },
  rioFrente(cam) { // superfície da água acompanhando as quedas
    const c = V.c, m = this.mapa, t = this.t; for (let x = 0; x < V.W; x += 2) { const wx = x + cam.x, y = this.nivel(wx) - cam.y; c.fillStyle = "#ceeaea"; c.fillRect(x, y, 2, 1); c.fillStyle = "#57aaac"; c.fillRect(x, y + 1, 2, 2); c.fillStyle = "#246b78"; c.fillRect(x, y + 3, 2, 11); c.fillStyle = "#1c5a6c"; c.fillRect(x, y + 14, 2, 20); c.fillStyle = "#174b5c"; c.fillRect(x, y + 34, 2, 24); c.fillStyle = "#103a4c"; c.fillRect(x, y + 58, 2, 200);
      const b = Math.round(this.leito(wx) - cam.y); c.fillStyle = "#0c2c3a"; c.fillRect(x, b, 2, 2); c.fillStyle = "#08202c"; c.fillRect(x, b + 2, 2, 200); // leito
      const r = ((wx >> 1) * 31 + ((t * 2 + wx) >> 5) * 17) % 29; if (r < 2) { c.fillStyle = "#74cece"; c.fillRect(x, y + 6 + (wx * 13 % 14), 5, 1); } }
    for (const [qx, , y1] of m.quedas) { const x = qx * T - cam.x; if (x > -60 && x < V.W + 60 && t % 3 === 0) this.fx(12, qx * T + sorte(-10, 40), y1 * T, { vida: 14 }); }
  },
  chuva(c) { c.fillStyle = "#90b4ce"; for (let i = 0; i < 46; i++) { const x = (i * 97 + this.t * 5 * -1 + 9999 * V.W) % (V.W + 40) - 20, y = (i * 53 + this.t * 11) % (V.H + 20) - 10; c.fillRect(x, y, 1, 5); c.fillRect(x - 1, y + 5, 1, 4); } },
  hud() {
    const c = V.c, j = this.jog, rap = this.camp === "raptor", bx = window.CELULAR ? 6 : 8, by = 6; if (this.fimT > 0 && this.fimT < this.fimMax) txt(TX.completa, V.W / 2, 92, "ouro", 1, "c");
    // arma e munição, como no original: canto de cima à esquerda
    let x = bx; if (!rap) { caixa(x, by, 26, 26, "#10203a"); const a = ARMAS[j.arma]; if (window.ARTE.spr.itens) { spr("itens", a.item, x + 13, by + 22); } txt(j.arma === 2 ? Math.floor(j.muni[2]) + "%" : String(j.muni[j.arma]), x + 13, by + 28, "ouro", 0, "c"); x += 31; if (this.mostraArma > 0 && !(this.rex && this.rex.est === "entra")) txt(a.nome, bx, by + 40, "branco"); if (j.carga > 0) { c.fillStyle = "#000"; c.fillRect(j.x - this.cam.x - 13, j.y - this.cam.y - 56, 26, 4); c.fillStyle = j.carga >= 55 ? "#ffffff" : j.carga >= 25 ? "#ffce34" : "#74ceff"; c.fillRect(j.x - this.cam.x - 12, j.y - this.cam.y - 55, 24 * Math.min(1, j.carga / 55), 2); } }
    else { caixa(x, by, 26, 26, "#10203a"); if (IM.retratos) c.drawImage(IM.retratos, 4 % 4 * 80, 80, 80, 80, x + 1, by + 1, 24, 24); x += 31; }
    // vida
    const W = 72, v = lim(j.vida / j.vidaMax, 0, 1), cor = v > .5 ? ["#74ce34", "#cefc74"] : v > .25 ? ["#ffac00", "#ffee74"] : ["#ce1f1f", "#ff7457"]; c.fillStyle = "#000"; c.fillRect(x, by, W + 4, 10); c.fillStyle = "#ce9034"; c.fillRect(x, by, W + 4, 1); c.fillRect(x, by + 9, W + 4, 1); c.fillRect(x, by, 1, 10); c.fillRect(x + W + 3, by, 1, 10); if (!(v <= .25 && this.t & 8)) { c.fillStyle = cor[0]; c.fillRect(x + 2, by + 2, Math.ceil(W * v), 6); c.fillStyle = cor[1]; c.fillRect(x + 2, by + 3, Math.ceil(W * v), 2); }
    for (let i = 0; i < Math.max(0, this.vidas); i++) { if (i > 5) break; spr("itens", 11, x + 6 + i * 13, by + 24, false, { esc: .66 }); } if (rap && j.vida < 30 && this.t & 16) txt(TX.fome, bx, by + 30, "verm"); if (rap && j.rugT > 0) { c.fillStyle = "#000"; c.fillRect(x, by + 26, 40, 3); c.fillStyle = "#74ceff"; c.fillRect(x, by + 26, 40 * (1 - j.rugT / 480), 3); }
    let dx = V.W - 8 - (window.CELULAR ? 18 : 0); if (this.cartoes) { spr("itens", 10, dx - 10, by + 18); dx -= 24; } if (this.mapa.fuga === "bote") { spr("itens", 8, x + W + 16, by + 14, false, { esc: .8 }); c.fillStyle = "#000"; c.fillRect(x + W + 26, by + 2, 44, 7); c.fillStyle = j.gas > 25 || this.t & 8 ? "#ff7434" : "#570000"; c.fillRect(x + W + 27, by + 3, 42 * j.gas / 100, 5); }
    if (this.mapa.fuga) { const p = lim(j.x / (this.mapa.fim[0] * T), 0, 1), w = 90, X = V.W / 2 - 45; c.fillStyle = "#000"; c.fillRect(X, V.H - 11, w, 5); c.fillStyle = "#57575f"; c.fillRect(X + 1, V.H - 10, w - 2, 3); c.fillStyle = "#ffce34"; c.fillRect(X + 1, V.H - 10, (w - 2) * p, 3); if (this.rex) { const r = lim(this.rex.x / (this.mapa.fim[0] * T), 0, 1); c.fillStyle = "#ff3434"; c.fillRect(X + (w - 2) * r, V.H - 12, 2, 7); } // avisos do que vem
      let pr = null; for (const e of this.ents) if (e.x > this.cam.x + V.W - 6 && e.x < this.cam.x + V.W + 130 && (e instanceof Obst && !e.lama) && (!pr || e.x < pr.x)) pr = e; if (pr && this.t & 6) { const y = lim(pr.y - this.cam.y - (pr.alto ? 10 : 26), 40, 190); txt("!", V.W - 13, y, "verm", 1); this.setinha(V.W - 20, y + 2, pr.alto); } }
    if (this.chefe && this.chefe.est !== "espera" && this.chefe.vd > 0) { const w = 130, X = V.W / 2 - w / 2, y = V.H - 16; txt(this.chefe.nome, V.W / 2, y - 11, "verm", 0, "c"); c.fillStyle = "#000"; c.fillRect(X - 2, y - 1, w + 4, 8); c.fillStyle = "#ce9034"; c.fillRect(X - 1, y, w + 2, 6); c.fillStyle = "#24080c"; c.fillRect(X, y + 1, w, 4); c.fillStyle = "#ff3434"; c.fillRect(X, y + 1, w * this.chefe.vd / this.chefe.vidaMax, 4); c.fillStyle = "#ffac74"; c.fillRect(X, y + 1, w * this.chefe.vd / this.chefe.vidaMax, 1); }
    if (this.avisoT > 0 && !(this.avisoT < 20 && this.avisoT & 2)) { const L = Letra.quebra(T_(this.avisoS), Math.floor(V.W / 7)); L.forEach((s, i) => txt(s, V.W / 2, 52 + i * 11, "ouro", 0, "c")); }
    if (this.dicaT > 0 && this.t > 40 && !this.fimT && !(this.rex && this.rex.est === "entra")) { const s = T_(rap ? DICA_RAPTOR[this.id] : FASES[this.id].dica), L = Letra.quebra(s, Math.floor((V.W - 76) / 6)), h = L.length * 10 + 10, y = window.CELULAR ? 40 : V.H - h - 8, Y = this.dicaT < 14 ? (window.CELULAR ? y - (14 - this.dicaT) * 8 : y + (14 - this.dicaT) * 6) : y, X = 40; caixa(X - 34, Y, V.W - 12, h < 36 ? 36 : h, "#080c20"); const r = rap ? 4 : RETRATO[FASES[this.id].quem]; if (IM.retratos) c.drawImage(IM.retratos, r % 4 * 80, (r >> 2) * 80, 80, 80, X - 32, Y + 2, 32, 32); L.forEach((l, i) => txt(l, X + 4, Y + 7 + i * 10, "branco")); }
  },
  setinha(x, y, baixo) { const c = V.c; c.fillStyle = "#ffce34"; for (let i = 0; i < 4; i++) c.fillRect(x - (baixo ? 3 - i : i) - 4, y + i, (baixo ? 3 - i : i) * 2 + 1, 1); }
};
