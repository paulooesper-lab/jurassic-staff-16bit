// Fases novas (versão 8). Medidas em blocos de 16 pixels, como em fases.js. so:"r" = só ranger, so:"d" = só raptor
"use strict";
Object.assign(CONSTRUIR, {
  vale() { // pescoços que sobem e descem, amargassauro no espinheiro, manada e a travessia nas costas do braquiossauro
    const m = new Mapa(256, 46, "vale"); m.ini = [4, 30]; m.fim = [248, 28];
    m.terreno([[0, 30], [14, 30], [18, 28], [28, 28], [32, 30], [40, 30]]).terreno([[69, 30], [80, 30], [84, 28], [146, 28], [150, 24], [156, 24]]).terreno([[204, 24], [214, 24], [222, 28], [256, 28]]);
    m.agua(40, 68, 41).agua(156, 203, 35).espinho(95, 115, 27).plat(86, 25, 5).plat(118, 25, 4).plat(130, 25, 5).plat(137, 22, 5).plat(227, 25, 5).plat(20, 25, 5);
    for (const [n, x, y, o] of [[0, 2, 30], [3, 9, 30], [2, 6, 30], [2, 12, 30], [6, 16, 29], [4, 25, 28], [2, 30, 29], [0, 35, 30], [7, 38, 30], [2, 71, 30], [3, 76, 30], [6, 79, 30], [7, 83, 28.5], [0, 92, 28], [4, 118, 28], [2, 122, 28], [3, 126, 28], [2, 134, 28], [6, 143, 28], [0, 147, 27], [7, 154, 24], [2, 152, 24], [3, 208, 24], [2, 206, 24], [6, 212, 24], [0, 224, 28], [2, 226, 28], [4, 234, 28], [3, 239, 28], [7, 244, 28], [2, 252, 28]]) m.obj(n, x, y, o);
    for (const x of [8, 23, 74, 88, 124, 140, 210, 231, 243]) m.obj(2, x, m.chao(x) + .9, { frente: true });
    m.ent("item", 10, 30, { q: 0 }).ent("compy", 24, 28).ent("compy", 26, 28).ent("item", 22, 25, { q: 6 }).ent("nodo", 34, 30, { x0: 31, x1: 36 }).ent("item", 34, 24, { q: 11 })
      .ent("pescoco", 47, 37, { y1: 31, dir: 1 }).ent("pescoco", 62, 31.4, { y1: 37, dir: -1 }).ent("ptera", 55, 21).ent("item", 54.5, 27, { q: 1 })
      .ent("posto", 72, 30).ent("paqui", 77, 30).ent("item", 88, 25, { q: 7 }).ent("amarga", 92, 28, { x0: 91, x1: 119, v: 1.2 }).ent("item", 105, 20.5, { q: 11 }).ent("libelula", 101, 20).ent("libelula", 111, 20).ent("item", 120, 25, { q: 4 })
      .ent("posto", 122, 28).ent("manada", 129, 28, { n: 6 }).ent("item", 139, 22, { q: 7 }).ent("raptor", 142, 28, { fraco: 1 }).ent("ptera", 134, 16)
      .ent("espera", 155, 24).ent("braqui", 160, 36.2, { x0: 100, x1: 234, a: 152, b: 209, v: 1.25 }).ent("braqui", 160, 36.2, { x0: 100, x1: 234, a: 152, b: 209, v: 1.25, fase: 0.2 }).ent("braqui", 160, 36.2, { x0: 100, x1: 234, a: 152, b: 209, v: 1.25, fase: 0.4 }).ent("braqui", 160, 36.2, { x0: 100, x1: 234, a: 152, b: 209, v: 1.25, fase: 0.6 }).ent("braqui", 160, 36.2, { x0: 100, x1: 234, a: 152, b: 209, v: 1.25, fase: 0.8 }).ent("ptera", 174, 13).ent("ptera", 189, 12).ent("item", 180, 19.5, { q: 11 })
      .ent("posto", 207, 24).ent("item", 211, 24, { q: 2 }).ent("compy", 224, 28).ent("compy", 226, 28).ent("compy", 228, 28).ent("item", 229, 25, { q: 5 }).ent("raptor", 236, 28).ent("paqui", 241, 28).ent("item", 245, 28, { q: 7 }).ent("saida");
    return m;
  },
  figueira() { // sobe a figueira pelos galhos, cruza por cima e desce do outro lado. O raptor faz o caminho ao contrário
    const m = new Mapa(192, 66, "figueira"); m.ini = [4, 54]; m.fim = [185, 38];
    m.terreno([[0, 54], [20, 54], [24, 52], [38, 52], [42, 54], [46, 54]]).terreno([[61, 54], [112, 54]]).bloco(112, 17, 7, 49).bloco(131, 17, 4, 49).terreno([[135, 44], [150, 44], [158, 40], [166, 40], [170, 38], [192, 38]]);
    m.agua(46, 60, 55).fosso(119, 130, 19).cipo(116, 133, 12);
    for (const [x, y, w] of [[66, 51, 6], [74, 48, 6], [82, 45, 7], [91, 42, 6], [99, 39, 8], [91, 36, 6], [82, 33, 7], [74, 30, 6], [66, 27, 6], [74, 24, 6], [82, 22, 8], [92, 20, 8], [102, 18, 7], [136, 20, 4], [142, 23, 6], [150, 26, 6], [158, 29, 6], [150, 32, 6], [142, 35, 6], [150, 38, 6], [30, 49, 4], [103, 51, 5], [107, 48, 4], [173, 35, 5]]) m.plat(x, y, w);
    for (const [n, x, y, o] of [[0, 12, 54], [6, 7, 54], [3, 17, 54], [7, 22, 53], [4, 31, 52], [5, 37, 52], [6, 41, 53.6], [3, 44, 54], [6, 63, 54], [0, 70, 54], [3, 78, 54], [0, 88, 54], [7, 95, 54], [0, 105, 54], [6, 109, 54], [5, 115, 17], [3, 113, 17], [6, 133, 17], [0, 143, 44], [7, 148, 44], [3, 160, 40], [0, 169, 38.4], [6, 175, 38], [5, 180, 38], [3, 188, 38]]) m.obj(n, x, y, o);
    for (const [x, y] of [[69, 28], [77, 25], [85, 23], [97, 21], [106, 19], [94, 43], [103, 40], [85, 46], [77, 31], [145, 24], [161, 30], [153, 27], [145, 36], [121, 0], [128, 0], [10, 38], [52, 40], [64, 36], [175, 20]]) m.obj(2, x, y, { topo: true });
    for (const x of [15, 35, 66, 82, 100, 138, 163, 178]) m.obj(6, x, m.chao(x, x < 112 ? 51 : 37) + 1, { frente: true });
    m.ent("item", 9, 54, { q: 0, ...R_ }).ent("troodon", 26, 52, { fraco: 1, ...R_ }).ent("item", 32, 49, { q: 11 }).ent("compy", 40, 53).ent("nodo", 53, 57, { x0: 50, x1: 57, v: .9 }).ent("libelula", 54, 49)
      .ent("posto", 63.5, 54).ent("item", 69, 51, { q: 7 }).ent("terizino", 98, 54, R_).ent("item", 109, 48, { q: 11 }).ent("item", 110, 54, { q: 3, ...R_ }).ent("item", 105, 51, { q: 5, ...R_ }).ent("troodon", 86, 45, { fraco: 1, ...R_ }).ent("item", 77, 48, { q: 1, ...R_ })
      .ent("libelula", 96, 37).ent("troodon", 102, 39, R_).ent("troodon", 105, 39, R_).ent("item", 105, 39, { q: 7 }).ent("posto", 93, 36).ent("item", 84, 33, { q: 4, ...R_ }).ent("compy", 86, 33).ent("compy", 87, 33).ent("item", 67, 27, { q: 11 }).ent("libelula", 73, 24)
      .ent("troodon", 87, 22, R_).ent("item", 77, 24, { q: 0, ...R_ }).ent("posto", 98, 20).ent("ptera", 107, 11).ent("item", 115, 17, { q: 7 }).ent("item", 125, 14, { q: 11 }).ent("libelula", 126, 20, R_).ent("quebra", 125, 17, { w: 5, ...D_ })
      .ent("posto", 133, 17).ent("libelula", 146, 18).ent("item", 153, 26, { q: 2, ...R_ }).ent("troodon", 161, 29, { fraco: 1, ...R_ }).ent("item", 145, 35, { q: 6, ...R_ }).ent("item", 137, 44, { q: 11 }).ent("troodon", 146, 44, R_).ent("troodon", 154, 42, R_).ent("item", 162, 40, { q: 7 }).ent("paqui", 174, 38, R_).ent("item", 175, 35, { q: 1, ...R_ })
      .ent("guarda", 172, 38, { dir: 1, ...D_ }).ent("guarda", 160, 40, { dir: 1, gas: 1, ...D_ }).ent("guarda", 145, 35, { dir: 1, fixo: 1, ...D_ }).ent("guarda", 161, 29, { dir: 1, fixo: 1, ...D_ }).ent("guarda", 114, 17, { dir: 1, ...D_ }).ent("guarda", 95, 20, { dir: 1, fixo: 1, ...D_ }).ent("guarda", 68, 27, { dir: 1, fixo: 1, ...D_ }).ent("guarda", 85, 33, { dir: -1, fixo: 1, gas: 1, ...D_ }).ent("guarda", 103, 39, { dir: -1, fixo: 1, ...D_ }).ent("guarda", 84, 45, { dir: 1, fixo: 1, ...D_ }).ent("guarda", 90, 54, { dir: 1, gas: 1, ...D_ }).ent("guarda", 70, 54, { dir: 1, ...D_ }).ent("guarda", 29, 52, { dir: 1, ...D_ }).ent("guarda", 14, 54, { dir: 1, gas: 1, ...D_ })
      .ent("compy", 178, 38, D_).ent("compy", 144, 44, D_).ent("compy", 97, 54, D_).ent("item", 153, 32, { q: 9, ...D_ }).ent("item", 104, 18, { q: 9, ...D_ }).ent("item", 77, 30, { q: 9, ...D_ }).ent("item", 94, 42, { q: 9, ...D_ }).ent("item", 66, 54, { q: 9, ...D_ }).ent("item", 22, 53, { q: 9, ...D_ }).ent("saida");
    return m;
  },
  girosfera() {
    // r reta, l tronco, q pedra, n nodossauro (quica), b buraco, R rampa e buraco largo, s sobe, d desce, D descida longa, U subida longa, c compys, k kit, f luz, e emblema no alto, B braquiossauros ao fundo
    const S = "rBrlrrqrDrrlrrbrrnrkrUrqrDDrrBbrrlrRrrcrnrfrUrrqrlrDrrnrbrrerRrBrkrlrrqrUrDrrnrbrDrrRrrlrnrrfrBrqrrbrrDrlrrRrkrnrqrrbrrrr", dy = { s: -2, d: 2, D: 6, U: -4 };
    let y = 17, max = y; for (const t of S) { y += dy[t] || 0; max = Math.max(max, y); } const m = new Mapa(24 + S.length * 11 + 90, max + 10, "vale"); let x = 0; y = 17; const pts = [[0, y]], fecha = () => { m.terreno(pts.splice(0)); }, reta = n => { x += n; pts.push([x, y]); }, vai = (n, d) => { x += n; y += d; pts.push([x, y]); }; reta(22); m.ini = [21, 17]; let i = 0;
    for (const t of S) {
      const a = x; i++;
      switch (t) {
        case "l": reta(10); m.ent("obst", a + 5, y, { n: 5, w: 30, h: 14, dano: 14 }); break; case "q": reta(11); m.ent("obst", a + 5, y, { n: 4, w: 17, h: 30 }); break; case "n": reta(12); m.ent("nodoo", a + 8, y); break;
        case "b": reta(5); fecha(); x += 5; pts.push([x, y]); reta(6); break; case "R": reta(3); vai(6, -3); reta(1); fecha(); x += 9; y += 3; pts.push([x, y]); reta(6); break;
        case "s": vai(4, -2); reta(5); break; case "d": vai(4, 2); reta(5); break; case "D": vai(12, 6); reta(6); break; case "U": vai(8, -4); reta(5); break; case "c": reta(11); m.ent("compyfoge", a + 7, y).ent("compyfoge", a + 9, y); break;
        case "k": reta(9); m.ent("item", a + 4, y - 1, { q: 7 }); break; case "f": reta(9); m.ent("item", a + 4, y - 1, { q: 4 }); break; case "e": reta(9); m.ent("item", a + 4, y - 4.4, { q: 11 }); break; case "B": reta(12); m.ent("braqui", a + 20, y + 1.5, { x0: a - 6, x1: a + 80, v: .7, enfeite: 1 }).ent("braqui", a + 30, y + 1, { x0: a - 6, x1: a + 80, v: .7, fase: .24, enfeite: 1 }); break; default: reta(9);
      }
      if (i % 3 === 0) m.obj([0, 2, 3, 6, 7, 2][(i / 3) % 6], a + 1.5, y, {}); if (i % 5 === 0) m.obj(2, a + 5, m.chao(Math.min(a + 5, m.w - 1), Math.max(0, y - 8)) + .9, { frente: true });
    }
    reta(56); fecha(); m.fim = [x - 36, y]; m.ent("portao", x - 36, y).ent("ceratofuga", 9, 17); m.objs = m.objs.filter(o => o.t !== "obj" || o.y < m.h - 1); m.fuga = "giro"; return m;
  },
  lagoa() { // tudo debaixo d'água: bolhas para respirar, corrente, carona no Archelon e o mosassauro
    const m = new Mapa(234, 46, "lagoa"); m.nado = true; m.nivel = 8; m.ini = [7, 10]; m.fim = [216, 8]; m.correntes = [];
    m.bloco(0, 3, 3, 43).terreno([[3, 20], [14, 20], [18, 24], [30, 24], [36, 30], [52, 30]]).terreno([[52, 35], [57, 35]]).terreno([[57, 30], [72, 30]]).terreno([[72, 35], [77, 35]]).terreno([[77, 30], [86, 30], [90, 34], [98, 34]]);
    m.bloco(40, 5, 40, 9).bloco(46, 14, 5, 3).bloco(63, 14, 5, 4).bloco(80, 5, 3, 13).bloco(83, 24, 9, 2); // teto do cânion e a prateleira da alavanca
    m.bloco(98, 5, 6, 23).bloco(98, 33, 6, 13).bloco(104, 5, 36, 12).terreno([[104, 34], [146, 34], [156, 24], [162, 24]]); // túnel do portão, corrente e a subida para respirar
    m.terreno([[162, 24], [174, 36], [214, 36], [222, 28], [234, 28]]).bloco(166, 5, 42, 6).bloco(178, 11, 4, 11).bloco(187, 26, 4, 10).bloco(195, 11, 4, 12).bloco(202, 27, 3, 9);
    m.correntes.push({ x0: 109, x1: 139, y0: 17, y1: 34, vx: -3.3 });
    for (const [n, x, y, o] of [[0, 5, 20], [2, 9, 20], [5, 13, 20], [6, 20, 24], [0, 24, 24], [2, 28, 24], [3, 34, 28], [0, 39, 30], [5, 44, 30], [2, 49, 30], [6, 54.5, 35], [3, 60, 30], [0, 66, 30], [2, 70, 30], [6, 74.5, 35], [5, 79, 30], [0, 84, 30], [2, 95, 34], [2, 85, 24], [5, 106, 34], [3, 112, 34], [0, 118, 34], [2, 124, 34], [3, 131, 34], [0, 136, 34], [5, 142, 34], [0, 157, 24], [2, 160, 24], [3, 176, 36], [0, 183, 36], [5, 192, 36], [3, 199, 36], [2, 206, 36], [0, 210, 36], [6, 224, 28], [0, 228, 28], [2, 231, 28]]) m.obj(n, x, y, o);
    m.plat(20, 17, 6).plat(148, 19, 5); for (const x of [16, 42, 68, 92, 120, 160, 188, 212]) m.obj([2, 5, 0][x % 3], x, m.chao(x, 19) + 1.6, { frente: true });
    m.ent("item", 12, 14, { q: 0 }).ent("item", 23, 16, { q: 11 }).ent("ar", 26, 24).ent("posto", 31, 25).ent("dunk", 46, 23, { x0: 41, x1: 56 }).ent("item", 54.5, 34, { q: 7 }).ent("ar", 54.5, 35, { h: 9 }).ent("item", 60, 25, { q: 1 }).ent("dunk", 68, 25, { x0: 60, x1: 77 }).ent("item", 74.5, 34, { q: 11 })
      .ent("mosa", 0, 0, { zonas: [[42, 80, 15, 30], [168, 211, 11, 35]] }).ent("ar", 80, 30, { h: 8 }).ent("alavanca", 88, 24, { id: "mar" }).ent("dunk", 89, 20, { x0: 85, x1: 95 }).ent("item", 95, 13, { q: 11 }).ent("item", 92, 33, { q: 0 }).ent("porta", 100.5, 33, { id: "mar", h: 5 })
      .ent("posto", 96, 34).ent("ar", 105.5, 34, { h: 6 }).ent("archelon", 107.5, 26, { rota: [[112, 24], [120, 29], [128, 22], [136, 27], [143, 26]] }).ent("item", 141, 22, { q: 7 }).ent("item", 124, 30, { q: 1 }).ent("ar", 143, 34, { h: 9 })
      .ent("posto", 158, 24).ent("item", 152, 18, { q: 7 }).ent("item", 150, 15, { q: 4 }).ent("archelon", 163, 20, { livre: 1, x1: 210 }).ent("item", 185, 22, { q: 11 }).ent("item", 193, 16, { q: 7 }).ent("item", 201, 25, { q: 11 }).ent("ar", 213, 36, { h: 12 }).ent("caislago", 216, 8);
    return m;
  },
  avenida() { // de dia com os rangers; à noite, no sentido contrário, com o raptor
    const m = new Mapa(236, 42, "avenida"); m.ini = [4, 30]; m.fim = [229, 30];
    m.terreno([[0, 30], [46, 30]]).terreno([[57, 30], [100, 30]]).terreno([[153, 30], [236, 30]]).bloco(66, 24, 14, 6).bloco(86, 20, 14, 22).bloco(153, 22, 10, 20).bloco(196, 0, 5, 25);
    m.fosso(46, 56, 30).fosso(100, 152, 26).plat(13, 27, 6).plat(21, 24, 7).plat(30, 27, 6).plat(50, 28, 3).plat(61, 27, 4).plat(81, 23, 4).plat(164, 25, 4).plat(174, 27, 6).plat(181, 24, 6).plat(188, 21, 6).plat(207, 27, 7);
    for (const [n, x, y, o] of [[3, 2, 30], [0, 8, 30], [2, 12, 30], [5, 17, 30], [3, 20, 30], [7, 26, 30], [0, 34, 30], [4, 39, 30], [3, 43, 30], [4, 59, 30], [2, 70, 24], [3, 74, 24], [5, 77, 24], [4, 83, 30], [2, 90, 20], [3, 94, 20], [4, 98, 20], [3, 155, 22], [2, 159, 22], [0, 167, 30], [4, 171, 30], [3, 176, 30], [7, 180, 30], [5, 185, 30], [0, 190, 30], [2, 184, 24], [4, 194, 30], [3, 203, 30], [0, 210, 30], [5, 214, 30], [4, 218, 30], [3, 222, 30], [2, 226, 30], [7, 233, 30]]) m.obj(n, x, y, o);
    for (const [x, y] of [[68, 25], [77, 25], [88, 21], [97, 21], [158, 23], [198, 12]]) m.obj(6, x, y, { topo: true });
    for (const x of [15, 41, 81, 169, 192, 216]) m.obj(4, x, 31.4, { frente: true });
    m.ent("dica2", 6, 30).ent("item", 10, 30, { q: 0, ...R_ }).ent("compy", 19, 30).ent("compy", 22, 30).ent("compy", 24, 30, R_).ent("dodo", 25, 24).ent("item", 32, 27, { q: 7 }).ent("raptor", 38, 30, { fraco: 1, ...R_ }).ent("item", 51.5, 24, { q: 11 })
      .ent("posto", 60, 30).ent("dodo", 63, 30).ent("troodon", 72, 24, R_).ent("troodon", 76, 24, R_).ent("item", 68, 24, { q: 4, ...R_ }).ent("item", 83, 30, { q: 11 }).ent("dodo", 81, 30).ent("posto", 88, 20).ent("raptor", 93, 20, R_).ent("item", 91, 20, { q: 1, ...R_ }).ent("item", 97, 20, { q: 7, ...R_ })
      .ent("trilho", 126, 26.7, { x0: 98, x1: 154 }).ent("elevador", 110, 22, { dx: 34, per: 640, mono: 1 }).ent("espera", 98, 20, { mono: 1, ...R_ }).ent("espera", 155, 22, { mono: 1, ...D_ }).ent("ptera", 122, 12, R_).ent("ptera", 136, 12, R_).ent("item", 127, 17.5, { q: 11 })
      .ent("posto", 156, 22).ent("dodo", 160, 22).ent("item", 158, 22, { q: 5, ...R_ }).ent("troodon", 172, 30, R_).ent("troodon", 178, 30, R_).ent("troodon", 182, 30, R_).ent("dodo", 184, 24).ent("item", 177, 27, { q: 7 }).ent("alavanca", 191, 21, { id: "av", ...R_ }).ent("item", 189, 21, { q: 11 }).ent("porta", 198, 30, { id: "av", h: 5, ...R_ }).ent("libelula", 187, 17, R_)
      .ent("posto", 204, 30).ent("item", 210, 27, { q: 1, ...R_ }).ent("dodo", 212, 27).ent("paqui", 215, 30, R_).ent("raptor", 220, 30, { forte: 1, ...R_ }).ent("item", 224, 30, { q: 7, ...R_ })
      .ent("guarda", 216, 30, { dir: 1, ...D_ }).ent("guarda", 210, 27, { dir: 1, fixo: 1, gas: 1, ...D_ }).ent("guarda", 190, 30, { dir: 1, ...D_ }).ent("guarda", 183, 24, { dir: 1, fixo: 1, ...D_ }).ent("guarda", 172, 30, { dir: 1, gas: 1, ...D_ }).ent("guarda", 157, 22, { dir: 1, ...D_ }).ent("guarda", 95, 20, { dir: 1, forte: 1, ...D_ }).ent("guarda", 89, 20, { dir: 1, gas: 1, ...D_ }).ent("guarda", 73, 24, { dir: 1, ...D_ }).ent("guarda", 62, 30, { dir: 1, forte: 1, ...D_ }).ent("guarda", 37, 30, { dir: 1, ...D_ }).ent("guarda", 24, 24, { dir: 1, fixo: 1, ...D_ }).ent("guarda", 14, 30, { dir: 1, gas: 1, ...D_ })
      .ent("compy", 206, 30, D_).ent("compy", 165, 30, D_).ent("compy", 60, 30, D_).ent("item", 200.5, 30, { q: 9, ...D_ }).ent("item", 161, 22, { q: 9, ...D_ }).ent("item", 98, 20, { q: 9, ...D_ }).ent("item", 78, 24, { q: 9, ...D_ }).ent("item", 42, 30, { q: 9, ...D_ }).ent("item", 16, 27, { q: 9, ...D_ }).ent("saida");
    return m;
  },
  cacada() { // só do raptor: foge do 6x6 com rede, cruza o vale nas costas do braquiossauro e foge de outro
    const m = new Mapa(306, 46, "vale"); m.direto = true; m.tom = "#ffb890"; m.ini = [4, 28]; m.fim = [299, 26];
    m.terreno([[0, 28], [30, 28], [34, 26], [46, 26], [50, 28], [66, 28], [72, 25], [84, 25], [90, 28], [108, 28], [116, 24], [130, 24]]).terreno([[178, 24], [190, 24], [198, 28], [226, 28], [230, 26], [240, 26], [246, 29], [258, 29], [264, 26], [282, 26]]).terreno([[289, 26], [306, 26]]);
    m.agua(130, 177, 35).fosso(282, 288, 26).espinho(39, 42, 25).espinho(57, 60, 27).espinho(77, 80, 24).espinho(98, 103, 27).espinho(220, 223, 27).espinho(234, 236, 25).espinho(251, 255, 28).plat(53, 25, 4).plat(94, 25, 4).plat(247, 26, 4).plat(186, 21, 4).plat(268, 23, 5);
    for (const [n, x, y, o] of [[0, 2, 28], [3, 8, 28], [2, 11, 28], [7, 16, 28], [6, 20, 28], [2, 27, 28], [4, 36, 26], [2, 44, 26], [0, 52, 28], [2, 63, 28], [7, 70, 26], [3, 82, 25], [6, 88, 27], [0, 92, 28], [4, 106, 28], [2, 112, 26], [7, 120, 24], [3, 125, 24], [2, 128, 24], [3, 183, 24], [2, 188, 24], [6, 194, 26], [0, 203, 28], [2, 208, 28], [4, 214, 28], [7, 228, 27], [2, 239, 26], [3, 249, 29], [0, 260, 28], [6, 266, 26], [2, 275, 26], [7, 280, 26], [3, 293, 26], [2, 297, 26], [0, 303, 26]]) m.obj(n, x, y, o);
    for (const x of [13, 33, 62, 86, 110, 201, 228, 262, 296]) m.obj(2, x, m.chao(x) + .9, { frente: true });
    m.ent("compy", 10, 28).ent("compy", 13, 28).ent("guarda", 23, 28, { dir: 1 }).ent("carro6", 0, 28, { liga: 27, x1: 118 }).ent("item", 47, 26.5, { q: 9 }).ent("guarda", 64, 28, { dir: -1 }).ent("item", 55, 25, { q: 9 }).ent("item", 74, 25, { q: 11 }).ent("guarda", 87, 26.5, { dir: -1, gas: 1 }).ent("item", 96, 25, { q: 9 }).ent("compy", 106, 28)
      .ent("posto", 123, 24).ent("item", 127, 24, { q: 9 }).ent("espera", 129, 24).ent("braqui", 140, 36.2, { x0: 74, x1: 208, a: 126, b: 183, v: 1.3 }).ent("braqui", 140, 36.2, { x0: 74, x1: 208, a: 126, b: 183, v: 1.3, fase: 0.2 }).ent("braqui", 140, 36.2, { x0: 74, x1: 208, a: 126, b: 183, v: 1.3, fase: 0.4 }).ent("braqui", 140, 36.2, { x0: 74, x1: 208, a: 126, b: 183, v: 1.3, fase: 0.6 }).ent("braqui", 140, 36.2, { x0: 74, x1: 208, a: 126, b: 183, v: 1.3, fase: 0.8 }).ent("ptera", 146, 13).ent("ptera", 162, 13).ent("item", 154, 19, { q: 11 })
      .ent("posto", 181, 24).ent("guarda", 188, 21, { dir: -1, fixo: 1 }).ent("guarda", 191, 24, { dir: -1, gas: 1 }).ent("compy", 199, 28).ent("compy", 201, 28).ent("guarda", 206, 28, { dir: -1, forte: 1 }).ent("item", 210, 28, { q: 9 }).ent("carro6", 196, 28, { liga: 214, x1: 274 }).ent("guarda", 242, 27, { dir: -1 }).ent("item", 249, 26, { q: 9 }).ent("item", 270, 23, { q: 11 }).ent("item", 262, 27, { q: 9 }).ent("guarda", 294, 26, { dir: -1, gas: 1 }).ent("saida");
    return m;
  },
  arena() { // só do raptor: o Ceratops Híbrido
    const m = new Mapa(100, 34, "vale"); m.direto = true; m.tom = "#ffb890"; m.f1 = "fundo_arena"; m.ini = [4, 26]; m.fim = [93, 26];
    m.terreno([[0, 26], [100, 26]]).bloco(82, 6, 3, 15).plat(8, 23, 5).plat(42, 21, 6).plat(54, 17, 6).plat(66, 21, 6);
    for (const [n, x, y, o] of [[7, 2, 26], [2, 6, 26], [4, 14, 26], [7, 20, 26], [2, 25, 26], [7, 30, 26], [2, 40, 26], [6, 50, 26], [2, 60, 26], [2, 72, 26], [7, 80, 26], [0, 88, 26], [2, 91, 26], [7, 97, 26]]) m.obj(n, x, y, o);
    m.ent("guarda", 12, 26, { dir: -1 }).ent("compy", 17, 26).ent("compy", 19, 26).ent("guarda", 23, 26, { dir: -1, gas: 1 }).ent("item", 10, 23, { q: 9 }).ent("posto", 28, 26).ent("item", 30, 26, { q: 9 }).ent("arena", 36, 26, { x0: 34, x1: 82 }).ent("porta", 82, 26, { id: "arena", h: 5 }).ent("item", 57, 17, { q: 9 }).ent("item", 45, 21, { q: 11 }).ent("saida", 93, 26, { trava: 1 });
    return m;
  }
});
class Espera { // beira onde é preciso esperar carona: avisa, e põe uma seta em cima do bicho (ou do trem) na hora de subir
  constructor(x, y, o) { Object.assign(this, { x, y, mono: !!(o && o.mono), t: 0, a: null, naFrente: true, sempre: true }); }
  passo() {
    const j = J.jog, perto = Math.abs(j.x - this.x) < 120 && Math.abs(j.y - this.y) < 44 && !j.plat && !J.fimT; this.a = null; if (!perto) { if (Math.abs(j.x - this.x) > 260) this.t = 0; return; } this.t++;
    this.a = J.ents.find(e => this.mono ? e.mono && Math.abs(e.x - this.x) < e.pw + 90 : e instanceof Braqui && e.plataforma && !e.oculto && !e.atravessa && (e.x - this.x) * e.dir < 150) || null;
    if (this.a) { if (!this.viu) { this.viu = true; J.aviso(this.mono ? P("AGORA! PULE NO TETO DO MONOTRILHO!", "NOW! JUMP ON THE MONORAIL ROOF!") : P("AGORA! PULE NAS COSTAS DELE!", "NOW! JUMP ON ITS BACK!")); } } else if (this.t > 12 && (this.t - 13) % 330 === 0) J.aviso(this.mono ? P("ESPERE: O MONOTRILHO JÁ VOLTA", "WAIT: THE MONORAIL IS COMING BACK") : P("ESPERE: VEM UM BRAQUIOSSAURO AÍ", "WAIT: A BRACHIOSAURUS IS COMING"));
  }
  desenhar(c) { const a = this.a; if (a) J.seta(Math.round(lim(a.x - c.x, 20, V.W - 20)), Math.round(a.y - (this.mono ? 0 : 184) - c.y - 26), true); }
}
class Dica2 { constructor(x, y) { this.x = x; this.y = y; } passo() { if (Math.abs(J.jog.x - this.x) < 120 && J.dodosTot && J.t > 330) { this.morto = true; J.aviso(P(`${J.dodosTot} DODÔS ESTÃO PERDIDOS NA AVENIDA`, `${J.dodosTot} DODOS ARE LOST ON THE AVENUE`)); } } desenhar() {} }
Object.assign(CRIAR, {
  raptornegro: e => new RaptorNegro(e.X, e.Y, e), espera: e => new Espera(e.X, e.Y, e), troodon: e => new Troodon(e.X, e.Y, e), dodo: e => new Dodo(e.X, e.Y), amarga: e => new Montado(e.X, e.Y, "amarga", 48, 68, e), nodo: e => new Montado(e.X, e.Y, "nodo", 44, 44, e), nodoo: e => new NodoO(e.X, e.Y), braqui: e => new Braqui(e.X, e.Y, e), ceratofuga: e => (J.rex = new CeratoFuga(e.X, e.Y)),
  carro6: e => new Cam(e.X, e.Y, e), trilho: e => new Trilho(e.X, e.Y, e), parado: e => new Parado(e.X, e.Y, e), ar: e => new Ar(e.X, e.Y, e), dunk: e => new Dunk(e.X, e.Y, e), archelon: e => new Archelon(e.X, e.Y, e), mosa: e => new Mosa(e.X, e.Y, e), caislago: e => (J.saida = new Saida(e.X, e.Y, { invis: 1 })), dica2: e => new Dica2(e.X, e.Y)
});
