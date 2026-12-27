// Fases. Medidas em blocos de 16 pixels. so:"r" = só ranger, so:"d" = só raptor
"use strict";
const R_ = { so: "r" }, D_ = { so: "d" };
const CONSTRUIR = {
  selva() {
    const m = new Mapa(236, 34, "selva"), gente = J.camp !== "raptor"; m.ini = [4, 24]; m.fim = [230, 18];
    m.terreno([[0, 24], [18, 24], [22, 22], [34, 22], [34, 20], [44, 20], [48, 24], [58, 24]]).cipo(56, 68, 19)
      .terreno([[66, 24], [80, 24], [80, 20], [92, 20], [92, 16], [104, 16], [108, 20], [134, 20], [138, 16], [146, 16]])
      .terreno([[152, 16], [160, 16], [168, 24], [176, 24], [176, 10], [188, 10]]).cipo(186, 204, 5).terreno([[202, 10], [206, 10], [214, 18], [236, 18]]);
    m.plat(24, 19, 5).plat(70, 21, 5).plat(76, 18, 4).plat(171, 22, 4).plat(166, 20, 4).plat(171, 18, 4).plat(166, 16, 4).plat(171, 14, 4).plat(122, 17, 4);
    if (gente) m.espinho(115, 117, 19).espinho(127, 128, 19).plat(60, 25, 4).plat(148, 16, 3).plat(192, 12, 3).plat(197, 12, 3); else m.espinho(114, 119, 19).espinho(126, 129, 19); // primeira fase dos rangers: errar o cipó não derruba
    // enfeites
    for (const [n, x, y, o] of [[6, 8, 24], [1, 2, 24], [2, 12, 24], [0, 15, 24], [1, 23, 22], [2, 31, 22], [4, 33, 22], [0, 39, 20], [1, 41, 20], [2, 52, 24], [7, 55, 24], [0, 68, 24], [1, 78, 24], [2, 82, 20], [0, 90, 20], [1, 94, 16], [2, 97, 16], [0, 102, 16], [1, 111, 20], [0, 122, 20], [2, 133, 20], [1, 140, 16], [6, 144, 16], [0, 155, 16], [2, 158, 16], [0, 173, 24], [1, 169, 24], [2, 178, 10], [1, 184, 10], [0, 181, 10], [2, 204, 10], [0, 216, 18], [1, 220, 18], [2, 224, 18], [7, 226, 18], [4, 131, 20], [1, 228, 18]]) m.obj(n, x, y, o);
    for (const x of [6, 29, 50, 73, 96, 136, 157, 180, 219]) m.obj(2, x, m.chao(x, x > 176 && x < 206 ? 6 : 12) + 1.5, { frente: true });
    for (const x of [20, 46, 86, 110, 142, 164, 210]) m.obj(5, x, 0, { topo: true });
    m.ent("item", 10, 24, { q: 0, ...R_ }).ent("compy", 26, 22).ent("compy", 29, 22, D_).ent("item", 27, 19, { q: 7 }).ent("item", 38, 20, { q: 6, ...R_ }).ent("compy", 50, 24, D_).ent("compy", 52, 24).ent("compy", 54, 24, D_)
      .ent("item", 46.5, 21, { q: 11 }).ent("posto", 67, 24, R_).ent("item", 71, 24, { q: 7, ...R_ }).ent("item", 72, 21, { q: 1, ...R_ }).ent("item", 78, 18, { q: 11 }).ent("item", 79, 24, { q: 2, ...R_ }).ent("paqui", 88, 20).ent("item", 90, 20, { q: 9, ...D_ }).ent("raptor", 100, 16, { fraco: 1, ...R_ }).ent("item", 95, 16, { q: 7 })
      .ent("posto", 106.5, 18).ent("trike", 116, 20, { x0: 112, x1: 131 }).ent("item", 124, 17, { q: 5, ...R_ }).ent("item", 117, 14, { q: 11 }).ent("compy", 141, 16).ent("compy", 143, 16, D_).ent("quebra", 149, 16, { w: 3, ...D_ })
      .ent("posto", 153, 16, R_).ent("compy", 159, 16, R_).ent("item", 155, 16, { q: 0, ...R_ }).ent("item", 174, 24, { q: 4, ...R_ }).ent("item", 168, 16, { q: 7 }).ent("ptera", 184, 5, D_).ent("item", 186, 10, { q: 3, ...R_ }).ent("ptera", 196, 3, D_).ent("compy", 213, 17).ent("raptor", 223, 18, { fraco: 1, ...R_ }).ent("item", 208, 11, { q: 1, ...R_ })
      .ent("guarda", 84, 20, { dir: 1, ...D_ }).ent("guarda", 73, 24, { dir: 1, ...D_ }).ent("guarda", 141, 16, { dir: 1, ...D_ }).ent("guarda", 156, 16, { dir: 1, ...D_ }).ent("guarda", 182, 10, { dir: 1, gas: 1, ...D_ }).ent("guarda", 30, 22, { dir: 1, gas: 1, ...D_ }).ent("guarda", 38, 20, { dir: 1, ...D_ }).ent("guarda", 12, 24, { dir: 1, ...D_ }).ent("raptor", 54, 24, D_)
      .ent("item", 172, 14, { q: 9, ...D_ }).ent("item", 100, 16, { q: 9, ...D_ }).ent("item", 56, 24, { q: 9, ...D_ }).ent("item", 26, 19, { q: 9, ...D_ }).ent("item", 210, 13.5, { q: 9, ...D_ }).ent("quebra", 195, 10, { w: 4, ...D_ }).ent("saida");
    return m;
  },
  usina() {
    const m = new Mapa(200, 44, "usina"); m.bloco(0, 0, 200, 44); m.ini = [4, 18]; m.fim = [195, 28];
    m.vazio(1, 6, 38, 12).bloco(12, 6, 6, 7).bloco(21, 6, 6, 7).vazio(39, 6, 6, 26).vazio(45, 22, 50, 10).vazio(56, 32, 9, 6).vazio(95, 27, 3, 5).vazio(98, 6, 30, 26).vazio(128, 7, 3, 5).vazio(131, 4, 40, 8).vazio(171, 4, 6, 24).vazio(177, 17, 21, 11);
    m.bloco(140, 4, 4, 3).bloco(149, 4, 4, 3).bloco(158, 4, 4, 3); m.agua(56, 64, 34).cipo(54, 67, 26); m.plat(80, 30, 4).plat(85, 28, 7).plat(99, 20, 18).plat(110, 12, 18).escada(101, 20, 31).escada(113, 12, 19).plat(116, 28, 5).plat(120, 26, 5);
    for (const [n, x, y, o] of [[1, 7, 18], [0, 10, 18], [5, 33, 18], [1, 36, 18], [0, 49, 32], [5, 53, 32], [1, 69, 32], [0, 76, 32], [1, 92, 32], [0, 105, 32], [5, 109, 32], [1, 121, 32], [4, 104, 14], [4, 124, 9], [1, 134, 12], [0, 146, 12], [5, 156, 12], [1, 167, 12], [0, 180, 28], [1, 184, 28], [4, 48, 26], [4, 74, 26], [4, 88, 26]]) m.obj(n, x, y, o);
    m.ent("item", 9, 18, { q: 0, ...R_ }).ent("eletrodo", 15, 18, { h: 5 }).ent("eletrodo", 24, 18, { h: 5, fase: 75 }).ent("compy", 30, 18).ent("compy", 33, 18).ent("compy", 35, 18).ent("item", 37, 18, { q: 2, ...R_ })
      .ent("elevador", 42, 18, { dy: 14, w: 5, per: 420 }).ent("item", 47, 32, { q: 7 }).ent("elevador", 58, 32, { dx: 5, w: 3, per: 260 }).ent("item", 60, 29, { q: 11 }).ent("posto", 68, 32).ent("paqui", 76, 32).ent("vapor", 71, 32, { per: 150 }).ent("vapor", 83, 32, { per: 150, fase: 70 }).ent("alavanca", 89, 28, { id: "p1", ...R_ }).ent("porta", 96, 32, { id: "p1", h: 5, ...R_ })
      .ent("raptor", 112, 32, R_).ent("raptor", 118, 32, R_).ent("item", 122, 26, { q: 10, ...R_ }).ent("item", 107, 32, { q: 1, ...R_ }).ent("item", 100, 20, { q: 3, ...R_ }).ent("compy", 106, 20).ent("compy", 108, 20).ent("item", 111, 12, { q: 7 }).ent("item", 126, 32, { q: 11 }).ent("porta", 129, 12, { cartao: 1, h: 5, ...R_ })
      .ent("posto", 133, 12).ent("eletrodo", 142, 12, { h: 5, per: 130, lig: 56 }).ent("eletrodo", 151, 12, { h: 5, per: 130, lig: 56, fase: 45 }).ent("eletrodo", 160, 12, { h: 5, per: 130, lig: 56, fase: 90 }).ent("compy", 146, 12).ent("compy", 156, 12).ent("item", 147, 12, { q: 4, ...R_ }).ent("raptor", 166, 12, R_).ent("elevador", 174, 12, { dy: 16, w: 5, per: 440 })
      .ent("item", 179, 28, { q: 7 }).ent("alavanca", 186, 28, { id: "sai", ...R_ }).ent("porta", 190, 28, { id: "sai", h: 11, ...R_ }).ent("item", 182, 28, { q: 5, ...R_ })
      .ent("guarda", 185, 28, { dir: 1, ...D_ }).ent("guarda", 164, 12, { dir: 1, ...D_ }).ent("guarda", 155, 12, { dir: 1, ...D_ }).ent("guarda", 136, 12, { dir: 1, gas: 1, ...D_ }).ent("guarda", 122, 12, { dir: 1, ...D_ }).ent("guarda", 104, 20, { dir: 1, ...D_ }).ent("guarda", 110, 32, { dir: -1, ...D_ }).ent("guarda", 88, 32, { dir: 1, ...D_ }).ent("guarda", 70, 32, { dir: 1, gas: 1, ...D_ }).ent("guarda", 50, 32, { dir: 1, ...D_ }).ent("guarda", 31, 18, { dir: 1, ...D_ }).ent("guarda", 10, 18, { dir: 1, gas: 1, ...D_ })
      .ent("item", 168, 12, { q: 9, ...D_ }).ent("item", 125, 32, { q: 9, ...D_ }).ent("item", 78, 32, { q: 9, ...D_ }).ent("item", 36, 18, { q: 9, ...D_ }).ent("item", 99, 32, { q: 9, ...D_ }).ent("saida");
    return m;
  },
  caverna() {
    const m = new Mapa(212, 40, "caverna"); m.ini = [4, 28]; m.fim = [205, 18];
    m.terreno([[0, 28], [14, 28], [18, 30], [27, 30]]).terreno([[44, 30], [52, 30], [56, 26], [64, 26], [64, 14], [84, 14]]).cipo(82, 92, 9).terreno([[90, 14], [94, 18], [104, 18]]).terreno([[130, 18], [140, 18], [144, 22], [160, 22], [160, 18], [212, 18]]);
    const teto = (x0, x1, y) => m.bloco(x0, 0, x1 - x0, y); teto(0, 10, 20); teto(10, 27, 19); teto(27, 46, 17); teto(46, 54, 16); teto(54, 56, 9); teto(56, 70, 4); teto(70, 84, 5); teto(84, 96, 4); teto(96, 118, 6); teto(118, 132, 5); teto(132, 146, 7); teto(146, 162, 9); teto(162, 178, 4); teto(178, 200, 9); teto(200, 212, 8);
    m.agua(27, 43, 31).agua(104, 129, 19).agua(84, 89, 36); m.plat(60, 23, 4).plat(55, 21, 4).plat(60, 19, 4).plat(55, 17, 4).plat(60, 16, 3).plat(48, 27, 3).plat(163, 16, 4).plat(168, 14, 4).plat(173, 12, 5);
    m.espinho(150, 153, 21);
    for (const [n, x, y, o] of [[0, 6, 28], [6, 10, 28], [2, 13, 28], [0, 22, 30], [4, 25, 30], [2, 47, 30], [5, 51, 30], [4, 58, 26], [0, 66, 14], [2, 69, 14], [6, 72, 14], [4, 81, 14], [2, 92, 16], [5, 99, 18], [4, 102, 18], [2, 132, 18], [0, 136, 18], [6, 139, 18], [4, 147, 22], [2, 157, 22], [0, 162, 18], [2, 171, 18], [6, 176, 18], [0, 186, 18], [4, 190, 18], [2, 196, 18], [5, 200, 18]]) m.obj(n, x, y, o);
    for (const [x, y] of [[8, 20], [30, 17], [40, 17], [62, 4], [75, 5], [88, 4], [100, 6], [125, 5], [138, 7], [167, 4], [195, 9]]) m.obj(x % 3 ? 1 : 7, x, y, { topo: true });
    for (const x of [16, 50, 98, 134, 184]) m.obj(2, x, m.chao(x, x > 60 && x < 90 ? 8 : x < 60 ? 22 : 12) + 1.2, { frente: true });
    m.ent("pedra", 12, 19, { lamina: 1 }).ent("pedra", 17, 19, { lamina: 1 }).ent("libelula", 21, 25).ent("pedra", 23, 19, { lamina: 1 }).ent("item", 9, 28, { q: 0, ...R_ }).ent("glow", 31, 33, { x0: 30, x1: 41 }).ent("item", 36, 25, { q: 11 }).ent("libelula", 38, 25)
      .ent("raptor", 50, 30, { cor: "raptor3", ...R_ }).ent("item", 46, 30, { q: 7 }).ent("item", 62, 26, { q: 2, ...R_ }).ent("libelula", 57, 19).ent("compy", 60, 26).ent("compy", 62, 26).ent("posto", 66.5, 14).ent("item", 68, 14, { q: 6, ...R_ }).ent("item", 70, 14, { q: 5, ...R_ }).ent("terizino", 77, 14).ent("item", 83, 14, { q: 7 }).ent("libelula", 87, 11)
      .ent("item", 96, 18, { q: 1, ...R_ }).ent("compy", 99, 18).ent("compy", 101, 18).ent("glow", 109, 21, { x0: 107, x1: 114, dir: 1 }).ent("croco", 117.5, 19).ent("glow", 125, 21, { x0: 121, x1: 127, dir: -1 }).ent("item", 117.5, 11, { q: 11 }).ent("posto", 133, 18).ent("paqui", 148, 22).ent("pedra", 146, 9, { lamina: 1 }).ent("pedra", 155, 9, { lamina: 1 }).ent("item", 158, 22, { q: 3, ...R_ })
      .ent("alavanca", 175, 12, { id: "lab", ...R_ }).ent("item", 170, 14, { q: 4, ...R_ }).ent("porta", 180, 18, { id: "lab", h: 9, ...R_ }).ent("raptor", 172, 18, { cor: "raptor3", ...R_ }).ent("raptornegro", 191, 18, R_).ent("libelula", 192, 13).ent("item", 184, 18, { q: 7 }).ent("item", 177, 12, { q: 11 })
      .ent("guarda", 192, 18, { dir: 1, ...D_ }).ent("guarda", 170, 18, { dir: 1, gas: 1, ...D_ }).ent("guarda", 138, 18, { dir: 1, ...D_ }).ent("guarda", 146, 22, { dir: 1, ...D_ }).ent("guarda", 98, 18, { dir: 1, gas: 1, ...D_ }).ent("guarda", 67, 14, { dir: 1, ...D_ }).ent("guarda", 50, 30, { dir: 1, ...D_ }).ent("guarda", 10, 28, { dir: 1, ...D_ })
      .ent("compy", 182, 18, D_).ent("compy", 184, 18, D_).ent("item", 142, 20, { q: 9, ...D_ }).ent("item", 95, 18, { q: 9, ...D_ }).ent("item", 72, 14, { q: 9, ...D_ }).ent("item", 47, 30, { q: 9, ...D_ }).ent("item", 22, 30, { q: 9, ...D_ }).ent("saida");
    return m;
  },
  canion() {
    const m = new Mapa(230, 40, "canion"); m.ini = [4, 30]; m.fim = [223, 20];
    m.terreno([[0, 30], [16, 30], [16, 27], [24, 27]]).terreno([[28, 27], [40, 27], [44, 23], [54, 23]]).cipo(52, 68, 18).terreno([[66, 23], [100, 23], [108, 27], [118, 27], [118, 21], [126, 21]]).terreno([[132, 21], [140, 21], [140, 16], [150, 16]]).cipo(148, 168, 11).terreno([[166, 16], [176, 16], [184, 24], [196, 24], [200, 20], [206, 20]]).terreno([[210, 20], [230, 20]]);
    m.bloco(80, 21, 2, 2).plat(82, 19, 6).bloco(93, 21, 2, 2).plat(95, 19, 5).plat(31, 24, 4).plat(35, 22, 4).plat(110, 24, 4).plat(134, 18, 4).plat(188, 21, 5).plat(172, 13, 4);
    m.espinho(112, 115, 26);
    for (const [n, x, y, o] of [[2, 7, 30], [6, 11, 30], [0, 2, 30], [6, 20, 27], [3, 30, 27], [2, 38, 27], [0, 49, 23], [6, 52, 23], [2, 70, 23], [6, 75, 23], [7, 88, 23], [6, 98, 23], [0, 104, 25], [6, 109, 27], [3, 117, 27], [2, 121, 21], [6, 125, 21], [0, 138, 21], [5, 146, 16], [6, 142, 16], [2, 169, 16], [6, 174, 16], [7, 192, 24], [2, 186, 24], [6, 203, 20], [0, 213, 20], [2, 218, 20], [6, 226, 20], [5, 36, 22]]) m.obj(n, x, y, o);
    for (const x of [9, 33, 72, 90, 106, 136, 171, 190, 216]) m.obj(6, x, m.chao(x, 20 > m.chao(x, 14) ? 14 : 20) + .8, { frente: true });
    m.ent("item", 12, 30, { q: 0, ...R_ }).ent("ptera", 34, 18).ent("item", 37, 22, { q: 11 }).ent("compy", 21, 27).ent("compy", 22, 27).ent("pedra", 42, 12).ent("pedra", 47, 11).ent("item", 50, 23, { q: 7 }).ent("ptera", 60, 14).ent("posto", 68, 23).ent("manada", 76, 23, { n: 6 }).ent("item", 85, 19, { q: 1, ...R_ }).ent("item", 97, 19, { q: 4, ...R_ })
      .ent("raptor", 107, 26.5, R_).ent("item", 111, 24, { q: 7 }).ent("raptor", 123, 21, R_).ent("quebra", 129, 21, { w: 3 }).ent("item", 135, 18, { q: 5, ...R_ }).ent("ptera", 137, 12).ent("paqui", 146, 16, R_).ent("posto", 141.5, 16).ent("ptera", 156, 7).ent("ptera", 163, 8).ent("item", 158, 17, { q: 11 }).ent("item", 173, 13, { q: 3, ...R_ }).ent("compy", 170, 16).ent("compy", 172, 16)
      .ent("terizino", 190, 24).ent("item", 190, 21, { q: 6, ...R_ }).ent("pedra", 182, 8).ent("item", 197, 23, { q: 7 }).ent("quebra", 208, 20, { w: 2 }).ent("raptor", 214, 20, { forte: 1, ...R_ }).ent("raptor", 218, 20, R_).ent("item", 191, 21, { q: 11 })
      .ent("rocha", 121, 21, D_).ent("guarda", 116.5, 27, { dir: 1, fixo: 1, ...D_ }).ent("rocha", 142, 16, D_).ent("guarda", 137, 21, { dir: 1, fixo: 1, ...D_ }).ent("guarda", 212, 20, { dir: 1, ...D_ }).ent("guarda", 187, 24, { dir: 1, gas: 1, ...D_ }).ent("guarda", 171, 16, { dir: 1, ...D_ }).ent("guarda", 148, 16, { dir: 1, gas: 1, ...D_ }).ent("guarda", 96, 23, { dir: 1, ...D_ }).ent("guarda", 86, 19, { dir: 1, fixo: 1, ...D_ }).ent("guarda", 71, 23, { dir: 1, gas: 1, ...D_ }).ent("guarda", 45, 23, { dir: 1, ...D_ }).ent("guarda", 31, 27, { dir: 1, ...D_ }).ent("guarda", 12, 30, { dir: 1, ...D_ })
      .ent("item", 194, 24, { q: 9, ...D_ }).ent("item", 144, 16, { q: 9, ...D_ }).ent("item", 109, 27, { q: 9, ...D_ }).ent("item", 79, 23, { q: 9, ...D_ }).ent("item", 38, 27, { q: 9, ...D_ }).ent("item", 174, 13, { q: 9, ...D_ }).ent("quebra", 60, 23, { w: 4, ...D_ }).ent("quebra", 155, 16, { w: 3, ...D_ }).ent("quebra", 161, 16, { w: 3, ...D_ }).ent("saida");
    return m;
  },
  centro() {
    const fora = J.camp !== "raptor", m = new Mapa(fora ? 336 : 216, 40, "centro"); m.bloco(0, 0, m.w, 40); m.ini = [4, 30]; m.fim = [203, 30];
    m.vazio(1, 14, 47, 16).vazio(48, 20, 4, 10).vazio(52, 8, 34, 22).vazio(86, 8, 4, 5).vazio(90, 5, 40, 13).vazio(124, 18, 6, 12).vazio(130, 25, 14, 5).vazio(144, 12, 44, 18).vazio(188, 25, 2, 5).vazio(190, 12, 26, 18); // heliponto debaixo da cúpula quebrada
    m.vazio(62, 30, 8, 10).cipo(60, 72, 25).vazio(102, 18, 7, 14).espinho(102, 108, 31).fosso(62, 69, 30).fosso(102, 108, 18).cipo(100, 111, 11);
    m.plat(10, 27, 5).plat(16, 24, 6).plat(24, 21, 6).plat(33, 24, 5).plat(38, 27, 4).escada(80, 13, 29).plat(72, 13, 14).plat(56, 18, 7).plat(64, 16, 6).plat(116, 15, 4).plat(74, 21, 5);
    m.plat(152, 28, 3).plat(156, 26, 6).plat(170, 26, 6).plat(177, 28, 3).plat(163, 23, 6);
    for (const [n, x, y, o] of [[7, 3, 30], [2, 8, 30], [1, 25, 30], [2, 44, 30], [4, 14, 30], [7, 36, 30], [5, 41, 30], [2, 54, 30], [7, 58, 30], [4, 75, 30], [2, 84, 30], [7, 92, 18], [2, 95, 18], [5, 99, 18], [1, 115, 18], [2, 121, 18], [7, 127, 30], [7, 134, 30], [2, 146, 30], [6, 149, 30, { vira: true }], [6, 184, 30], [2, 187, 30], ...(fora ? [] : [[2, 192, 30], [7, 195, 30], [2, 214, 30]])]) m.obj(n, x, y, o);
    for (const [x, y] of [[12, 14], [30, 14], [57, 8], [68, 8], [83, 8], [97, 5], [118, 5], [166, 12]]) m.obj(3, x, y, { topo: true });
    m.ent("dica", 60, 30, R_).ent("dica", 99, 18, R_).ent("dica", 59, 30, D_).ent("dica", 98, 18, D_).ent("item", 7, 30, { q: 0, ...R_ }).ent("raptor", 22, 30, R_).ent("raptor", 34, 30, R_).ent("item", 27, 21, { q: 7 }).ent("item", 19, 24, { q: 1, ...R_ }).ent("compy", 40, 30).ent("compy", 42, 30).ent("compy", 44, 30).ent("item", 35, 24, { q: 11 })
      .ent("posto", 55, 30).ent("raptor", 74, 30, R_).ent("item", 66, 16, { q: 3, ...R_ }).ent("item", 58, 18, { q: 11 }).ent("item", 77, 21, { q: 2, ...R_ }).ent("paqui", 97, 18, R_).ent("item", 92, 18, { q: 7 }).ent("raptor", 115, 18, { forte: 1, ...R_ }).ent("item", 117, 15, { q: 4, ...R_ }).ent("item", 128, 30, { q: 1, ...R_ }).ent("item", 126, 30, { q: 7 }).ent("item", 105, 14, { q: 11 })
      .ent("posto", 133, 30).ent("item", 137, 30, { q: 0, ...R_ }).ent("item", 140, 30, { q: 4, ...R_ }).ent("arena", 148, 30, { x0: 144, x1: 188 }).ent("porta", 188, 30, { id: "arena", h: 5 }).ent("alavanca", 147, 30, { id: "luz", volta: 520, ...R_ }).ent("alavanca", 166, 23, { id: "luz", volta: 520, ...R_ }).ent("alavanca", 185, 30, { id: "luz", volta: 520, ...R_ }).ent("item", 158, 26, { q: 7, ...R_ }).ent("item", 173, 26, { q: 1, ...R_ })
      .ent("guarda", 20, 30, { dir: -1, ...D_ }).ent("guarda", 28, 21, { dir: -1, ...D_ }).ent("guarda", 38, 30, { dir: -1, gas: 1, ...D_ }).ent("guarda", 57, 30, { dir: -1, ...D_ }).ent("guarda", 76, 30, { dir: -1, gas: 1, ...D_ }).ent("guarda", 74, 13, { dir: 1, ...D_ }).ent("guarda", 96, 18, { dir: -1, forte: 1, ...D_ }).ent("guarda", 114, 18, { dir: -1, gas: 1, forte: 1, ...D_ }).ent("guarda", 120, 18, { dir: -1, forte: 1, ...D_ }).ent("guarda", 139, 30, { dir: -1, forte: 1, ...D_ })
      .ent("item", 34, 30, { q: 9, ...D_ }).ent("item", 82, 30, { q: 9, ...D_ }).ent("item", 94, 18, { q: 9, ...D_ }).ent("item", 125, 30, { q: 9, ...D_ }).ent("item", 136, 30, { q: 9, ...D_ }).ent("item", 166, 23, { q: 9, ...D_ }).ent("elevador", 78, 25, { w: 5, ...D_ }).ent("saida", 203, 30, { trava: 1 });
    if (fora) montarCais(m); return m;
  },
  // ------------------------------------------------ corridas montadas por trechos
  estrada() {
    // r reta, p poça d'água, l tronco (pula), b buraco, R rampa+buraco largo, m lama, c compys, s sobe, d desce, q pedra, B barreira, k kit, f granada de luz, e emblema no alto
    const S = "rplrkrprlfrpbrsrpdRrrmlrpqrkrbrplrrerpqrfRrpBrrprrblrkpqmrrcprRrfrplrsrprrdrbrpkrRrrqrplprrerRrprr";
    const m = new Mapa(24 + S.length * 11 + 60, 26, "estrada"); m.pocas = []; let x = 0, y = 19; const pts = [[0, 19]]; const fecha = () => { m.terreno(pts.splice(0)); }; const reta = n => { x += n; pts.push([x, y]); }; reta(22); m.ini = [21, 19]; let i = 0;
    for (const t of S) {
      const a = x; i++;
      switch (t) {
        case "l": reta(10); m.ent("obst", a + 5, y, { n: 0, w: 14, h: 20 }); break; case "q": reta(10); m.ent("obst", a + 5, y, { n: 4, w: 13, h: 28 }); break; case "B": reta(11); m.ent("obst", a + 5, y, { n: 6, w: 14, h: 22 }); break;
        case "p": reta(11); m.pocas.push([(a + 2) * T, (a + 5 + i * 7 % 4) * T, y * T]); break; case "b": reta(5); fecha(); x += 5; pts.push([x, y]); reta(5); break;
        case "R": reta(3); y -= 3; x += 6; pts.push([x, y]); reta(1); fecha(); x += 9; y += 3; pts.push([x, y]); reta(5); break; case "m": reta(11); m.ent("obst", a + 5, y, { n: 2, w: 26, lama: 1 }); break;
        case "c": reta(11); m.ent("obst", a + 5, y, { n: 4, w: 13, h: 28 }).ent("compyfoge", a + 8, y); break; case "s": y -= 2; x += 4; pts.push([x, y]); reta(5); break; case "d": y += 2; x += 4; pts.push([x, y]); reta(5); break;
        case "k": reta(9); m.ent("item", a + 4, y - 1, { q: 7 }); break; case "f": reta(9); m.ent("item", a + 4, y - 1, { q: 4 }); break; case "e": reta(9); m.ent("item", a + 4, y - 4, { q: 11 }); break; default: reta(9);
      }
      if (i % 3 === 0) m.obj([5, 1, 7, 5, 4][(i / 3) % 5], a + 2, y, {}); if (i % 7 === 0) m.obj(5, a + 5, y + 2.4, { frente: true });
    }
    reta(50); fecha(); m.fim = [x - 34, y]; m.ent("portao", x - 34, y).ent("rexfuga", 9, 19); m.fuga = "utv"; return m;
  },
  rio() {
    // r reta, p pedra, t tora, g galho, c crocodilo, q queda d'água, a gasolina, k kit, d dardos, v pteranodonte, e emblema, i libélula, b boia, D começa o dunkleosteo
    const S = "rrrparrtrrkdrcrrarq" + "rrprrgrdrrvrraq" + "rrtrrprrkdrcrrarq" + "rrgrrerrprraqrr" + "rDrrarrprrkrrtrraq" + "rdcrrarrgrrvrprrkrr";
    const drops = (S.match(/q/g) || []).length; const m = new Mapa(16 + S.length * 11 + 60, 22 + drops * 4, "rio"); m.rio = true; let x = 0, y = 15; const pts = [[0, 15]], reta = n => { x += n; pts.push([x, y]); }; reta(16); m.ini = [16, 15]; let i = 0; m.quedas = [];
    for (const t of S) {
      const a = x; i++; if (t === "q") { reta(7); y += 4; m.quedas.push([x, y - 4, y]); pts.push([x, y]); reta(6); continue; } reta(10);
      switch (t) { case "p": m.ent("obst", a + 5, y, { n: 0, w: 14, h: 18 }); break; case "t": m.ent("obst", a + 6, y, { n: 1, w: 20, h: 14, vx: -.3 }); break; case "g": m.ent("obst", a + 5, y - 1.2, { n: 6, w: 18, alto: 1, galho: 1 }); break; case "c": m.ent("crocorio", a + 6, y); break; case "a": m.ent("item", a + 5, y - (i % 2 ? 1 : 3), { q: 8 }); break; case "k": m.ent("item", a + 5, y - 1, { q: 7 }); break; case "d": m.ent("item", a + 5, y - 1, { q: 0 }); break; case "e": m.ent("item", a + 5, y - 4, { q: 11 }); break; case "v": m.ent("ptera", a + 9, y - 7); break; case "b": m.ent("obst", a + 5, y, { n: 5, w: 8, h: 20 }); break; case "D": m.ent("dunkle", a, y); break; }
      if (i % 4 === 1) m.obj([4, 3, 3, 4][(i >> 2) % 4], a + 1, y + .4, {});
    }
    reta(50); m.terreno(pts); m.fim = [x - 34, y]; m.ent("cais", x - 30, y); m.fuga = "bote"; return m;
  }
};

const CRIAR = {
  compy: e => new Compy(e.X, e.Y), raptor: e => new RaptorN(e.X, e.Y, e), paqui: e => new Paqui(e.X, e.Y), terizino: e => new Terizino(e.X, e.Y), ptera: e => new Ptera(e.X, e.Y), libelula: e => new Libelula(e.X, e.Y), croco: e => new Croco(e.X, e.Y),
  trike: e => new Montaria(e.X, e.Y, "trike", 58, 58, e), glow: e => new Montaria(e.X, e.Y, "glow", 40, 56, Object.assign({ v: .7 }, e)), pescoco: e => new Pescoco(e.X, e.Y, e), guarda: e => new Guarda(e.X, e.Y, e),
  item: e => new Item(e.X, e.Y, e.q, e), caixa: e => new Caixa(e.X, e.Y, e), rocha: e => new Caixa(e.X, e.Y, { rocha: 1 }), elevador: e => new Elevador(e.X, e.Y, e), quebra: e => new Quebra(e.X, e.Y, e), eletrodo: e => new Eletrodo(e.X, e.Y, e), alavanca: e => new Alavanca(e.X, e.Y, e), porta: e => new Porta(e.X, e.Y, e), posto: e => new Posto(e.X, e.Y), pedra: e => new Pedra(e.X, e.Y, e), manada: e => new Manada(e.X, e.Y, e), vapor: e => new Vapor(e.X, e.Y, e),
  saida: e => new Saida(e.X, e.Y, e), portao: e => new Saida(e.X, e.Y), cais: e => new Saida(e.X, e.Y, { invis: 1 }), arena: e => new Arena(e.X, e.Y, e), duelo: e => new Duelo(e.X, e.Y), heliporto: e => new Heliporto(e.X, e.Y, e), rexfuga: e => (J.rex = new RexFuga(e.X, e.Y)), dica: e => new Dica(e.X, e.Y), dunkle: e => new Chama(e.X, () => new DunkleFuga(J.jog.x - 260, J.jog.y)), crocorio: e => new CrocoRio(e.X, e.Y), obst: e => new Obst(e.X, e.Y, e.galho ? Object.assign({}, e, { arte: "galho" }) : e), compyfoge: e => { const c = new Compy(e.X, e.Y); c.fuga = 1e9; c.dir = 1; return c; }
};
class Dica { constructor(x, y) { this.x = x; this.y = y; this.t = 0; } passo() { if (this.t > 0) { this.t--; return; } const j = J.jog; if (j.chao && Math.abs(j.x - this.x) < 40 && Math.abs(j.y - this.y) < 30) { this.t = 420; J.aviso(J.camp === "raptor" ? P("CORRA E PULE O FOSSO!", "RUN AND JUMP THE PIT!") : P("PULE E SEGURE NO CABO AMARELO!", "JUMP AND GRAB THE YELLOW CABLE!")); } } desenhar() {} }
class Chama { constructor(x, f) { this.x = x; this.y = 0; this.f = f; } passo() { if (J.jog.x > this.x) { this.morto = true; J.novo(this.f()); } } desenhar() {} }
class Arena { // fecha a porta e acorda o chefe
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, on: false }); const X = (o.x1 - 9) * T; J.chefe = J.id === "arena" ? new Cerato(X, y) : J.camp === "raptor" ? new TRex(X, y) : new Hibrido(X, y); J.novo(J.chefe); }
  passo() { const j = J.jog; if (!this.on && j.x > this.x0 + 70 && j.x < this.x1 && j.y > this.y - 20 * T) { this.on = true; J.trava = [this.x0, this.x1]; const m = J.mapa; for (let k = 0; k < 5; k++) m.pôr((this.x0 >> 4) - 1, (this.y >> 4) - 1 - k, CHEIO); J.cen.ch = []; for (const e of J.ents) if (e.inimigo && e !== J.chefe && (e.x < this.x0 || e.x > this.x1)) e.morto = true; J.chefe.acorda(); if (J.id === "centro") J.cen.f1 = IM.cenario_chefe ? "cenario_chefe" : null; Som.musica("chefe"); J.trem(8); } }
  desenhar() {}
}
if (typeof module !== "undefined") module.exports = { CONSTRUIR };
