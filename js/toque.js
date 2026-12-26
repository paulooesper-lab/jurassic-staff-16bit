// Controle na tela para celular: direcional à esquerda, A B C na diagonal à direita, START no meio
"use strict";
const Toque = (() => {
  const el = id => document.getElementById(id), dedos = new Map(); let dir, letras = {};
  const liga = k => { if (!Ctl.toque[k]) Ctl.pulso[k] = 1; Ctl.toque[k] = 1; }, zera = (...ks) => ks.forEach(k => { Ctl.toque[k] = 0; });
  function direcional(x, y) { // 8 direções, com zona morta no meio
    const r = dir.getBoundingClientRect(), dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), d = Math.hypot(dx, dy); zera("esq", "dir", "cima", "baixo"); let n = "";
    if (d > r.width * .1) { const a = Math.atan2(dy, dx) / Math.PI * 180, ax = Math.abs(a); if (ax < 62) { liga("dir"); n += "d"; } if (ax > 118) { liga("esq"); n += "e"; } if (a < -32 && a > -148) { liga("cima"); n += "c"; } if (a > 36 && a < 144) { liga("baixo"); n += "b"; } } if (dir.dataset.v !== n) { dir.dataset.v = n; if (n && OPC.vibrar && navigator.vibrate) try { navigator.vibrate(4); } catch (e) {} }
  }
  function botaoEm(x, y) { // o mais perto dentro do alcance, para o dedo poder escorregar
    let m = null, md = 1e9; for (const k in letras) { const r = letras[k].getBoundingClientRect(), d = Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2); if (d < r.width * .78 && d < md) { md = d; m = k; } } return m;
  }
  function atualiza() { const on = { a: 0, b: 0, c: 0 }; for (const d of dedos.values()) if (d.z === "b" && d.k) for (const k of d.k) on[k] = 1; for (const k in on) { if (on[k] && !Ctl.toque[k]) Ctl.pulso[k] = 1; Ctl.toque[k] = on[k]; letras[k].classList.toggle("on", !!on[k]); } }
  const vib = () => { if (OPC.vibrar && navigator.vibrate) try { navigator.vibrate(8); } catch (e) {} };
  function desce(e) {
    Ctl.ultimo = "toque"; Som.iniciar(); const z = e.currentTarget.dataset.zona; e.preventDefault(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} const d = { z }; dedos.set(e.pointerId, d);
    if (z === "d") direcional(e.clientX, e.clientY); else if (z === "b") { const k = botaoEm(e.clientX, e.clientY); d.k = k ? [k] : null; if (k) vib(); atualiza(); } else if (z === "ab") { d.z = "b"; d.k = ["a", "b"]; vib(); atualiza(); } else { liga("st"); vib(); }
  }
  function mexe(e) { const d = dedos.get(e.pointerId); if (!d) return; e.preventDefault(); if (d.z === "d") direcional(e.clientX, e.clientY); else if (d.z === "b" && !(d.k && d.k.length > 1)) { const k = botaoEm(e.clientX, e.clientY); if (k && (!d.k || d.k[0] !== k)) { d.k = [k]; vib(); atualiza(); } } }
  function sobe(e) { const d = dedos.get(e.pointerId); if (!d) return; dedos.delete(e.pointerId); if (d.z === "d") { zera("esq", "dir", "cima", "baixo"); dir.dataset.v = ""; } else if (d.z === "b") atualiza(); else Ctl.toque.st = 0; }
  function tamanho() { document.body.dataset.botao = OPC.botao; ajustar(); }
  function iniciar() {
    dir = el("dir"); letras = { a: el("bA"), b: el("bB"), c: el("bC") };
    for (const z of document.querySelectorAll("[data-zona]")) { z.addEventListener("pointerdown", desce); z.addEventListener("pointermove", mexe); for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) z.addEventListener(n, sobe); }
    document.addEventListener("contextmenu", e => e.preventDefault()); document.addEventListener("gesturestart", e => e.preventDefault()); document.addEventListener("touchmove", e => e.preventDefault(), { passive: false }); let ult = 0; document.addEventListener("touchend", e => { const n = Date.now(); if (n - ult < 320) e.preventDefault(); ult = n; }, { passive: false });
    addEventListener("blur", () => { dedos.clear(); atualiza(); }); window.aoOpcao = tamanho; window.aoTrocarTela = t => { document.body.dataset.tela = t; const ab = el("bAB"); if (ab) ab.hidden = !(t === "jogo" && J.camp === "raptor"); }; tamanho();
    const tc = el("cheia"); if (tc) { const f = document.documentElement.requestFullscreen; if (!f || matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches) tc.hidden = true; else tc.addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen({ navigationUI: "hide" }).then(() => { try { screen.orientation.lock("landscape").catch(() => {}); } catch (e) {} }).catch(() => { tc.hidden = true; }); }); }
  }
  return { iniciar };
})();
