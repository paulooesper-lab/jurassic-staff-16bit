// Som: sintetizador FM no espírito do chip do Mega Drive (músicas e efeitos) e vozes dos bichos gravadas (sons_dados.js).
"use strict";
const Som = (() => {
  let ctx = null, gM, gS, ruido, atual = null, timer = 0, passo = 0, prox = 0, silencio = false;
  const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const nota = s => { const m = /^([a-g])([#b]?)(-?\d)$/.exec(s); return m ? SEMI[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12 * (+m[3] + 1) : null; };
  // timbres: r = razão do modulador, i = índice, di = queda do índice, a/d/s/r2 = envelope
  const TIMBRE = {
    baixo: { r: 1, i: 5, di: .12, a: .004, d: .22, s: .55, r2: .05, v: .5, sub: 1 },
    slap: { r: 2, i: 8, di: .06, a: .002, d: .12, s: .35, r2: .04, v: .45 },
    solo: { r: 1, i: 2.6, di: .5, a: .012, d: .3, s: .75, r2: .08, v: .2, vib: 5, det: 4 },
    metal: { r: 2, i: 4.5, di: .3, a: .02, d: .3, s: .7, r2: .1, v: .2, det: 5 },
    cordas: { r: 1, i: 1.4, di: 9, a: .22, d: .5, s: .8, r2: .35, v: .11, det: 7 },
    sino: { r: 3.5, i: 3, di: .25, a: .002, d: .7, s: 0, r2: .3, v: .15 },
    marimba: { r: 4, i: 1.6, di: .05, a: .002, d: .28, s: 0, r2: .1, v: .24 },
    flauta: { r: 2, i: .5, di: 2, a: .05, d: .2, s: .85, r2: .12, v: .16, vib: 5.5, ar: 1 },
    pulso: { r: 3, i: 2, di: .1, a: .002, d: .1, s: .2, r2: .03, v: .13 }
  };
  function tocar(t, m, quando, dur, vol, dest) {
    const p = TIMBRE[t], f = hz(m), fim = quando + dur, env = ctx.createGain(); env.connect(dest || gM);
    const pico = p.v * vol; env.gain.setValueAtTime(0.0001, quando); env.gain.linearRampToValueAtTime(pico, quando + p.a);
    env.gain.setTargetAtTime(pico * p.s + .0001, quando + p.a, p.d / 2.5); env.gain.setTargetAtTime(.0001, fim, p.r2 / 2.5);
    const parar = fim + p.r2 * 2 + .05;
    for (const det of p.det ? [-p.det, p.det] : [0]) {
      const c = ctx.createOscillator(), o = ctx.createOscillator(), g = ctx.createGain();
      c.frequency.value = f; o.frequency.value = f * p.r; c.detune.value = det;
      g.gain.setValueAtTime(f * p.i, quando); g.gain.setTargetAtTime(f * p.i * .18, quando, p.di);
      o.connect(g); g.connect(c.frequency); c.connect(env); c.start(quando); o.start(quando); c.stop(parar); o.stop(parar);
      if (p.vib) { const v = ctx.createOscillator(), vg = ctx.createGain(); v.frequency.value = p.vib; vg.gain.setValueAtTime(0, quando); vg.gain.linearRampToValueAtTime(f * .008, quando + .35); v.connect(vg); vg.connect(c.frequency); v.start(quando); v.stop(parar); }
    }
    if (p.sub) { const s = ctx.createOscillator(); s.type = "triangle"; s.frequency.value = f; s.connect(env); s.start(quando); s.stop(parar); }
  }
  function chiado(quando, dur, vol, tipo, f0, f1, q, dest) {
    const s = ctx.createBufferSource(); s.buffer = ruido; s.loop = true; const fi = ctx.createBiquadFilter(), g = ctx.createGain();
    fi.type = tipo; fi.Q.value = q || 1; fi.frequency.setValueAtTime(f0, quando); fi.frequency.exponentialRampToValueAtTime(Math.max(30, f1), quando + dur);
    g.gain.setValueAtTime(vol, quando); g.gain.exponentialRampToValueAtTime(.0005, quando + dur); s.connect(fi); fi.connect(g); g.connect(dest || gS); s.start(quando, Math.random()); s.stop(quando + dur + .02);
  }
  function tom(quando, dur, vol, f0, f1, tipo, dest) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo || "sine"; o.frequency.setValueAtTime(f0, quando); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), quando + dur);
    g.gain.setValueAtTime(vol, quando); g.gain.exponentialRampToValueAtTime(.0005, quando + dur); o.connect(g); g.connect(dest || gS); o.start(quando); o.stop(quando + dur + .02);
  }
  const BAT = {
    k: q => { tom(q, .16, .75, 150, 42, "sine", gM); }, s: q => { chiado(q, .15, .32, "bandpass", 1900, 1300, .7, gM); tom(q, .07, .3, 260, 160, "triangle", gM); },
    h: q => chiado(q, .035, .13, "highpass", 8000, 8000, 1, gM), H: q => chiado(q, .16, .13, "highpass", 7000, 7000, 1, gM),
    t: q => tom(q, .22, .5, 210, 90, "sine", gM), T: q => tom(q, .28, .55, 140, 60, "sine", gM), p: q => { tom(q, .06, .22, 900, 700, "triangle", gM); }, C: q => chiado(q, .7, .22, "highpass", 5000, 4000, 1, gM)
  };
  // acordes: graus tocados por "arpejo" (1..8, 0=oitava abaixo do 5)
  function acorde(s) {
    const m = /^([A-G])([#b]?)(m|dim|sus|7|m7)?$/.exec(s), r = SEMI[m[1].toLowerCase()] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0), q = m[3] || "";
    const t = q === "m" || q === "m7" ? 3 : q === "dim" ? 3 : q === "sus" ? 5 : 4, c = q === "dim" ? 6 : 7; return { r, n: { 1: 0, 3: t, 5: c, 7: q === "7" || q === "m7" ? 10 : 12, 8: 12, 9: 12 + t, 0: c - 12 } };
  }
  // b = acordes por compasso; bx/ar/pd = padrões em 16 avos; mel = melodia "nota*duração"
  const MUSICAS = {
    titulo: { bpm: 96, ac: "Dm Dm Bb C Dm F Gm A".split(" "), bx: "1...1.1.5...1...", bt: "baixo", ar: "1.5.8.5.9.5.8.5.", at: "sino", pd: 1, d: ["k.....k.s.....t.", "k..k..k.s...t.T."],
      mt: "metal", mel: "d4*6 a4*2 g4*4 f4*4 e4*4 f4*2 e4*2 d4*8 | f4*6 g4*2 a4*4 bb4*4 g4*8 e4*8 | d5*6 c5*2 a4*4 f4*4 a4*6 g4*2 f4*4 a4*4 | bb4*4 a4*4 g4*4 d4*4 e4*8 c#4*8" },
    selva: { bpm: 108, ac: "Am Am Dm Am F G Am E".split(" "), bx: "1..1..5.1..1.5..", bt: "slap", ar: "1.8.5.3.8.5.3.5.", at: "marimba", pd: 1, d: ["k..t..k.p.t.k..t", "k..t..k.p.tTk.Tt"],
      mt: "flauta", mel: "-*8 e5*4 d5*4 c5*8 a4*8 | -*4 f5*4 e5*4 d5*4 e5*12 c5*4 | a5*6 g5*2 f5*4 e5*4 d5*6 e5*2 f5*4 d5*4 | e5*12 c5*4 b4*8 g#4*8" },
    usina: { bpm: 122, ac: "Em Em C D Em Em Am B".split(" "), bx: "1.1.1.8.1.1.7.5.", bt: "slap", ar: "5...3.5...8.3...", at: "pulso", pd: 0, d: ["k.h.s.h.k.k.s.hh", "k.h.s.hhk.k.s.sH"],
      mt: "metal", mel: "e4*3 g4*3 b4*2 a4*3 g4*3 f#4*2 e4*8 -*8 | c5*3 b4*3 g4*2 a4*8 d5*3 c5*3 a4*2 b4*8 | e5*6 d5*2 b4*4 g4*4 b4*6 a4*2 g4*4 e4*4 | a4*4 c5*4 e5*4 c5*4 d#5*8 b4*8" },
    rio: { bpm: 128, ac: "G D Em C G D C D".split(" "), bx: "1..1..1.5..5..5.", bt: "baixo", ar: "1.3.5.8.5.3.5.8.", at: "marimba", pd: 1, d: ["k.h.s.h.k.hks.h.", "k.h.s.h.kthks.tT"],
      mt: "solo", mel: "d5*6 b4*2 g4*4 b4*4 a4*6 b4*2 d5*8 | e5*6 d5*2 b4*4 g4*4 c5*4 b4*4 a4*4 g4*4 | d5*6 e5*2 g5*4 e5*4 d5*6 b4*2 a4*8 | c5*4 e5*4 g5*4 e5*4 f#5*8 d5*8" },
    caverna: { bpm: 84, ac: "Cm Cm Ab Bb Fm Cm Ab G".split(" "), bx: "1.......5.......", bt: "baixo", ar: "1.5.9.8.5.9.8.5.", at: "sino", pd: 1, d: ["p.....p...p.....", "p...p.p...p..T.."],
      mt: "flauta", mel: "-*16 g4*8 eb5*8 | d5*12 c5*4 bb4*8 f4*8 | ab4*6 bb4*2 c5*8 eb5*12 d5*4 | c5*8 ab4*8 b4*8 g4*8" },
    canion: { bpm: 116, ac: "Em D Em D C G Am B".split(" "), bx: "1...1.5.8...5.1.", bt: "baixo", ar: "1.5.8.5.1.5.8.9.", at: "pulso", pd: 1, d: ["k..p.kp.k..p.pp.", "k..p.kp.kt.t.tT."],
      mt: "metal", mel: "e5*8 g5*4 f#5*4 d5*12 -*4 | e5*6 b4*2 g4*4 b4*4 a4*12 -*4 | c5*4 e5*4 g5*6 e5*2 d5*8 b4*8 | c5*6 b4*2 a4*4 e5*4 d#5*8 f#5*8" },
    fuga: { bpm: 152, ac: "Dm Dm Dm C Bb C Dm A".split(" "), bx: "1.111.1.1.111.8.", bt: "slap", ar: "8.5.3.8.5.3.8.5.", at: "pulso", pd: 1, d: ["k.h.s.h.k.k.s.h.", "k.k.s.h.k.k.s.ss"],
      mt: "metal", mel: "d5*4 f5*4 a5*6 g5*2 f5*4 e5*4 d5*8 | d5*4 f5*4 a5*4 d6*4 c6*8 g5*8 | bb5*6 a5*2 f5*4 d5*4 e5*6 g5*2 c6*8 | a5*4 f5*4 d5*4 f5*4 e5*4 c#5*4 a4*8" },
    centro: { bpm: 100, ac: "Gm Gm Eb F Cm Gm Eb D".split(" "), bx: "1...5...1.1.5...", bt: "baixo", ar: "1...5.8.9.8.5...", at: "sino", pd: 1, d: ["k...s...k.k.s...", "k...s...k.k.s.tT"],
      mt: "solo", mel: "g4*6 a4*2 bb4*4 d5*4 c5*4 bb4*4 a4*4 g4*4 | g4*4 bb4*4 eb5*8 d5*4 c5*4 a4*8 | c5*6 d5*2 eb5*4 g5*4 d5*12 bb4*4 | bb4*4 g4*4 eb5*4 c5*4 a4*8 f#4*8" },
    chefe: { bpm: 140, ac: "Em F Em F G F Em B".split(" "), bx: "1.1.1.1.8.7.5.1.", bt: "slap", ar: "8.8.5.8.8.5.3.5.", at: "pulso", pd: 1, d: ["k.k.s.k.k.k.s.h.", "k.k.s.k.k.t.t.T."],
      mt: "metal", mel: "e5*4 -*2 e5*2 f5*4 e5*4 f5*4 -*2 f5*2 g5*4 f5*4 | e5*6 b4*2 g4*4 b4*4 c5*8 a4*8 | d5*4 g5*4 b5*4 g5*4 a5*6 f5*2 c5*8 | e5*4 g5*4 b5*4 e6*4 d#6*8 b5*8" }
  };
  const JINGLE = {
    vitoria: { bpm: 150, notas: [["metal", "g4*2 c5*2 e5*2 g5*4 e5*2 g5*8"], ["baixo", "c3*6 g2*6 c3*8"], ["cordas", "e4*6 g4*6 c5*8"]] },
    derrota: { bpm: 84, notas: [["metal", "d5*2 c5*2 bb4*2 a4*4 f4*4 d4*10"], ["baixo", "d3*6 a2*8 d2*10"]] },
    mapa: { bpm: 112, notas: [["marimba", "d5*1 f5*1 a5*1 d6*1 -*2 c6*1 a5*1 f5*4"], ["baixo", "d3*6 a2*6"]] }
  };
  const ler = s => { const r = []; for (const x of s.split(/\s+/)) { if (x === "|" || !x) continue; const [n, d] = x.split("*"); r.push([n === "-" ? null : nota(n), +d || 1]); } return r; };
  for (const k in MUSICAS) { const mu = MUSICAS[k]; mu.ax = mu.ac.map(acorde); mu.lin = []; let p = 0; for (const [n, d] of ler(mu.mel)) { if (n != null) mu.lin[p] = [n, d]; p += d; } mu.tam = 128; }

  function agenda() {
    if (!ctx || !atual) return;
    const mu = MUSICAS[atual], dt = 60 / mu.bpm / 4;
    if (prox < ctx.currentTime - .5) prox = ctx.currentTime + .05;
    while (prox < ctx.currentTime + .18) {
      const p = passo % mu.tam, volta = Math.floor(passo / mu.tam), c = Math.floor(p / 16), s = p % 16, A = mu.ax[c % mu.ax.length], q = prox + (s % 2 ? dt * .04 : 0);
      const b = mu.bx[s]; if (b !== ".") { let d = 1; while (s + d < 16 && mu.bx[s + d] === "." && d < 4) d++; tocar(mu.bt, 36 + ((A.r + 8) % 12) - 8 + A.n[b], q, dt * d * .9, .8); }
      const a = mu.ar[s]; if (a !== ".") tocar(mu.at, 60 + A.r + A.n[a] - (A.r > 6 ? 12 : 0), q, dt * 1.6, .75);
      if (mu.pd && s === 0) for (const g of [1, 3, 5]) tocar("cordas", 48 + A.r + A.n[g] + (A.r < 4 ? 12 : 0), q, dt * 15, .75);
      const bt = mu.d[c % 4 === 3 ? 1 : 0][s]; if (bt !== "." && BAT[bt]) BAT[bt](q);
      if (p === 0 && volta) BAT.C(q);
      const l = mu.lin[p]; if (l && volta % 3 !== 2) tocar(mu.mt, l[0], q, dt * l[1] * .92, 1);
      prox += dt; passo++;
    }
  }
  const urro = (q, v, f0, f1, dur) => { // rugido: ruído grave + serra modulada
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = "sawtooth"; o2.type = "square"; o2.frequency.value = 27; g2.gain.value = f0 * .35; o2.connect(g2); g2.connect(o.frequency);
    o.frequency.setValueAtTime(f0 * .8, q); o.frequency.linearRampToValueAtTime(f0, q + dur * .25); o.frequency.exponentialRampToValueAtTime(f1, q + dur); f.type = "lowpass"; f.frequency.setValueAtTime(f0 * 9, q); f.frequency.exponentialRampToValueAtTime(f1 * 5, q + dur); f.Q.value = 5;
    g.gain.setValueAtTime(.0001, q); g.gain.linearRampToValueAtTime(v, q + dur * .15); g.gain.exponentialRampToValueAtTime(.001, q + dur); o.connect(f); f.connect(g); g.connect(gS); o.start(q); o2.start(q); o.stop(q + dur + .05); o2.stop(q + dur + .05);
    chiado(q, dur, v * .8, "bandpass", f0 * 6, f1 * 5, 1.2);
  };
  const FX = {
    menu: q => tom(q, .06, .25, 660, 660, "square"), ok: q => { tom(q, .07, .25, 660, 660, "square"); tom(q + .07, .14, .25, 990, 990, "square"); }, nao: q => tom(q, .18, .28, 180, 120, "square"),
    pulo: q => tom(q, .13, .2, 210, 420, "triangle"), pouso: q => chiado(q, .07, .25, "lowpass", 700, 200, 1), dardo: q => { chiado(q, .09, .4, "highpass", 2500, 900, 1); tom(q, .06, .2, 1300, 500, "square"); },
    acerto: q => { tom(q, .09, .3, 520, 180, "square"); chiado(q, .06, .3, "bandpass", 1800, 700, 1); }, choque: q => { for (let i = 0; i < 6; i++) tom(q + i * .025, .022, .22, 1600 + Math.random() * 1400, 300, "sawtooth"); chiado(q, .16, .25, "highpass", 5000, 3000, 1); }, carga: q => tom(q, .09, .1, 300, 1200, "sawtooth"),
    lanca: q => chiado(q, .14, .25, "bandpass", 500, 1500, 2), gas: q => chiado(q, .8, .3, "bandpass", 2600, 900, .8), luz: q => { chiado(q, .5, .55, "highpass", 1200, 6000, .7); tom(q, .4, .3, 2400, 300, "square"); }, rede: q => { chiado(q, .16, .35, "bandpass", 900, 2600, 1.4); tom(q, .1, .25, 180, 420, "triangle"); },
    item: q => { tom(q, .06, .22, 880, 880, "square"); tom(q + .06, .12, .22, 1320, 1320, "square"); }, vida: q => { [523, 659, 784, 1047].forEach((f, i) => tom(q + i * .08, .12, .25, f, f, "square")); }, kit: q => { [440, 554, 659].forEach((f, i) => tom(q + i * .07, .12, .22, f, f, "triangle")); },
    dor: q => { tom(q, .2, .4, 320, 120, "sawtooth"); chiado(q, .1, .3, "bandpass", 900, 400, 1); }, morre: q => { tom(q, .8, .35, 420, 50, "sawtooth"); }, alavanca: q => { tom(q, .05, .4, 160, 90, "square"); tom(q + .09, .05, .4, 240, 200, "square"); }, porta: q => { chiado(q, .7, .35, "lowpass", 500, 160, 3); tom(q + .65, .15, .5, 90, 45, "sine"); },
    splash: q => { chiado(q, .5, .45, "bandpass", 1400, 400, .7); }, pedra: q => { chiado(q, .35, .5, "lowpass", 600, 90, 2); tom(q, .25, .5, 90, 40, "sine"); }, passo: q => { tom(q, .25, .75, 70, 30, "sine"); chiado(q, .15, .3, "lowpass", 260, 80, 1); }, trovao: q => { chiado(q, 1.6, .55, "lowpass", 420, 60, 1); },
    compy: q => { tom(q, .05, .16, 1900, 2700, "square"); tom(q + .07, .06, .16, 2300, 1700, "square"); }, raptor: q => { urro(q, .3, 520, 210, .45); }, raptor2: q => { tom(q, .3, .16, 900, 1500, "sawtooth"); chiado(q, .3, .2, "bandpass", 2600, 3600, 2); }, trex: q => { urro(q, .62, 185, 62, 1.5); }, hibrido: q => { urro(q, .5, 330, 80, 1.2); tom(q, .8, .12, 1100, 420, "sawtooth"); },
    ptera: q => tom(q, .35, .2, 1500, 800, "sawtooth"), paqui: q => urro(q, .25, 260, 140, .35), trike: q => urro(q, .35, 150, 80, .7), glow: q => { tom(q, .9, .22, 240, 330, "triangle"); tom(q + .1, .9, .12, 480, 660, "sine"); }, inseto: q => { for (let i = 0; i < 5; i++) tom(q + i * .03, .025, .08, 210, 190, "sawtooth"); }, terizino: q => urro(q, .35, 420, 130, .7),
    guarda: q => { tom(q, .12, .25, 240, 330, "square"); }, morde: q => { chiado(q, .06, .5, "bandpass", 1200, 400, 1); tom(q + .05, .05, .35, 200, 90, "square"); }, chute: q => { tom(q, .12, .5, 170, 60, "sine"); chiado(q, .08, .35, "bandpass", 800, 300, 1); }, comer: q => { chiado(q, .07, .4, "bandpass", 900, 500, 2); chiado(q + .1, .07, .4, "bandpass", 700, 400, 2); }, motor: q => { tom(q, .18, .1, 85, 95, "sawtooth"); }, posto: q => { tom(q, .09, .2, 1000, 1000, "square"); tom(q + .12, .09, .2, 1000, 1000, "square"); tom(q + .24, .2, .2, 1500, 1500, "square"); }, dorme: q => { tom(q, .5, .16, 400, 160, "sine"); }, caixa: q => chiado(q, .1, .22, "lowpass", 500, 300, 2), quebra: q => { chiado(q, .3, .5, "bandpass", 1600, 300, .8); }
  };
  // vozes gravadas: [volume, variação de tom, abaixa a música]. Se a gravação não carregar, toca a versão sintetizada
  const VOZ = { trex: [1, .05, 1], deino: [1, .05, 1], hibrido: [.95, .05, 1], raptor: [.75, .07], raptor2: [.6, .08], compy: [.4, .12], ptera: [.55, .08], paqui: [.8, .08], trike: [.9, .05], glow: [.65, .06], terizino: [.8, .06], dunkle: [.95, .06], dorme: [.55, .1] };
  FX.deino = FX.trex; FX.dunkle = FX.splash; const vozes = {}, tocam = {}, volM = () => silencio ? 0 : OPC.musica / 10 * .5;
  function prepara() { const S = window.SONS || {}; for (const n in S) S[n].forEach(b => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); ctx.decodeAudioData(u.buffer, a => { (vozes[n] = vozes[n] || []).push(a); }, () => {}); }); }
  function voz(n, t) {
    const l = vozes[n], v = VOZ[n]; if (!l || !v) return false; const a = tocam[n]; let i = Math.floor(Math.random() * l.length); if (a) { if (l.length > 1 && i === a.i) i = (i + 1) % l.length; a.g.gain.setTargetAtTime(0, t, .03); a.s.stop(t + .2); } // o mesmo bicho não fala por cima de si
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = l[i]; s.playbackRate.value = 1 + (Math.random() * 2 - 1) * v[1]; g.gain.value = v[0]; s.connect(g); g.connect(gS); s.start(t); const eu = tocam[n] = { s, g, i }; s.onended = () => { if (tocam[n] === eu) tocam[n] = null; };
    if (v[2]) { gM.gain.cancelScheduledValues(t); gM.gain.setTargetAtTime(volM() * .4, t, .05); gM.gain.setTargetAtTime(volM(), t + 1, .45); } return true;
  }
  const ultimo = {};
  return {
    iniciar() {
      if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination); gM = ctx.createGain(); gS = ctx.createGain(); gM.connect(comp); gS.connect(comp);
      ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.volume(); prepara(); timer = setInterval(agenda, 40); if (atual) { passo = 0; prox = ctx.currentTime + .1; }
    },
    volume() { if (!ctx) return; gM.gain.cancelScheduledValues(ctx.currentTime); gM.gain.value = volM(); gS.gain.value = OPC.som / 10 * .75; },
    musica(n) { if (atual === n) return; atual = n; passo = 0; if (ctx) prox = ctx.currentTime + .06; },
    jingle(n) { atual = null; if (!ctx) return; const j = JINGLE[n], dt = 60 / j.bpm / 4; for (const [t, s] of j.notas) { let q = ctx.currentTime + .05; for (const [m, d] of ler(s)) { if (m != null) tocar(t, m, q, dt * d * .9, 1.2); q += dt * d; } } },
    fx(n, espera) { if (!ctx || !FX[n] || OPC.som === 0) return; const t = ctx.currentTime; if (ultimo[n] && t - ultimo[n] < (espera || .05)) return; ultimo[n] = t; try { if (!voz(n, t)) FX[n](t); } catch (e) {} },
    pausar(v) { silencio = v; this.volume(); if (ctx) (v && document.hidden) ? ctx.suspend() : ctx.resume(); },
    tocando: () => atual, lista: () => ({ musicas: Object.keys(MUSICAS), fx: Object.keys(FX), vozes: Object.keys(vozes).map(n => n + vozes[n].length) })
  };
})();
