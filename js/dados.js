// JURASSIC STAFF 16-BIT — textos (PT/EN), personagens, armas e fases
"use strict";
const P = (pt, en) => ({ pt, en });
const guarda = {
  ler(k, d) { try { const v = localStorage.getItem("js16_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  pôr(k, v) { try { localStorage.setItem("js16_" + k, JSON.stringify(v)); } catch (e) {} }
};
const OPC = Object.assign({ idioma: (typeof navigator !== "undefined" && !/^pt/i.test(navigator.language || "pt")) ? "en" : "pt", dif: 1, musica: 7, som: 8, tela: 0, crt: 0, vibrar: 1, botao: 1 }, guarda.ler("opc", {}));
const T_ = o => (o == null ? "" : typeof o === "string" ? o : o[OPC.idioma] || o.pt);

const TX = {
  aperte: P("APERTE START", "PRESS START"), toque: P("TOQUE PARA COMEÇAR", "TAP TO START"),
  iniciar: P("INICIAR", "START"), continuar: P("CONTINUAR", "CONTINUE"), jogador: P("JOGADOR", "PLAYER"), opcoes: P("OPÇÕES", "OPTIONS"), senha: P("SENHA", "PASSWORD"), controles: P("CONTROLES", "CONTROLS"),
  dif: P("DIFICULDADE", "DIFFICULTY"), difs: [P("FÁCIL", "EASY"), P("NORMAL", "NORMAL"), P("DIFÍCIL", "HARD")],
  musica: P("MÚSICA", "MUSIC"), som: P("EFEITOS", "SOUND FX"), idioma: P("IDIOMA", "LANGUAGE"), lingua: P("PORTUGUÊS", "ENGLISH"), tela: P("TELA", "SCREEN"), telas: [P("LARGA", "WIDE"), P("ORIGINAL 4:3", "ORIGINAL 4:3")],
  crt: P("TV DE TUBO", "CRT TV"), sim: P("SIM", "YES"), nao: P("NÃO", "NO"), vibrar: P("VIBRAR", "VIBRATE"), botao: P("BOTÕES", "BUTTONS"), botoes: [P("PEQUENOS", "SMALL"), P("MÉDIOS", "MEDIUM"), P("GRANDES", "LARGE")],
  voltar: P("VOLTAR", "BACK"), escolha: P("ESCOLHA O JOGADOR", "CHOOSE YOUR PLAYER"), escolhaR: P("ESCOLHA O RANGER", "CHOOSE YOUR RANGER"),
  equipe: P("EQUIPE", "STAFF"), pausa: P("PAUSA", "PAUSE"), recomecar: P("RECOMEÇAR FASE", "RESTART LEVEL"), sair: P("SAIR", "QUIT"),
  fase: P("FASE", "LEVEL"), senhaE: P("SENHA", "PASSWORD"), senhaRuim: P("SENHA INVÁLIDA", "INVALID PASSWORD"), apagar: P("APAGA", "ERASE"), ok: P("OK", "OK"),
  fim: P("FIM DE JOGO", "GAME OVER"), tentar: P("TENTAR DE NOVO?", "TRY AGAIN?"), completa: P("FASE COMPLETA!", "LEVEL CLEAR!"), tempo: P("TEMPO", "TIME"), dormiram: P("DINOS DORMINDO", "DINOS ASLEEP"), nocaute: P("GUARDAS DERRUBADOS", "GUARDS DOWN"), segredos: P("EMBLEMAS", "PATCHES"),
  semmuni: P("SEM MUNIÇÃO", "NO AMMO"), posto: P("POSTO DE RÁDIO", "RADIO POST"), trancada: P("TRANCADA", "LOCKED"), cartao: P("CARTÃO DE ACESSO", "ACCESS CARD"), aberta: P("PORTA ABERTA", "DOOR OPEN"), desligou: P("ENERGIA DESLIGADA", "POWER OFF"), ligou: P("HOLOFOTES LIGADOS", "FLOODLIGHTS ON"),
  vida: P("VIDA EXTRA", "EXTRA LIFE"), fome: P("COM FOME", "HUNGRY"), corra: P("CORRA!", "RUN!"), pule: P("SETA PARA CIMA", "PRESS UP"), gasolina: P("GASOLINA", "FUEL"),
  carregando: P("CARREGANDO", "LOADING"), fimTudo: P("OBRIGADO POR JOGAR", "THANKS FOR PLAYING"), pular: P("START PULA", "START SKIPS"), distancia: P("DISTÂNCIA", "DISTANCE")
};

const ARMAS = [
  { id: "dazul", nome: P("DARDO AZUL", "BLUE DART"), item: 0, max: 60 },
  { id: "dverm", nome: P("DARDO VERMELHO", "RED DART"), item: 1, max: 30 },
  { id: "choque", nome: P("BASTÃO DE CHOQUE", "STUN BATON"), item: 2, max: 99 },
  { id: "gas", nome: P("GRANADA DE GÁS", "GAS GRENADE"), item: 3, max: 12 },
  { id: "flash", nome: P("GRANADA DE LUZ", "FLASH GRENADE"), item: 4, max: 12 },
  { id: "rede", nome: P("REDE", "NET"), item: 5, max: 12 },
  { id: "sorvete", nome: P("SORVETE (ISCA)", "ICE CREAM (BAIT)"), item: 6, max: 12 }
];

// vel = corrida, pulo = força do pulo, vida = resistência, sono = quanto tempo os dinos ficam dormindo
const GENTE = {
  dyia: { nome: "DYIA", vel: 1, pulo: 1, vida: 100, sono: 1.6, muni: [24, 4, 99, 1, 1, 1, 2], hab: P("VOZ CALMA: OS DINOS DORMEM POR MAIS TEMPO", "CALM VOICE: DINOS SLEEP LONGER") },
  andrea: { nome: "ANDREA", vel: 1.14, pulo: 1, vida: 100, sono: 1, muni: [24, 4, 99, 1, 1, 2, 1], hab: P("DISPARADA: CORRE E DIRIGE MAIS RÁPIDO", "SPRINT: RUNS AND DRIVES FASTER") },
  juan: { nome: "JUAN", vel: 1, pulo: 1.09, vida: 100, sono: 1, muni: [24, 4, 99, 2, 2, 1, 5], hab: P("LEVE: PULA MAIS ALTO E LEVA MAIS ISCAS", "LIGHT: JUMPS HIGHER, CARRIES MORE BAIT") },
  robert: { nome: "ROBERT", vel: .97, pulo: 1, vida: 140, sono: 1, muni: [30, 6, 99, 1, 1, 1, 1], hab: P("CABEÇA-DURA: AGUENTA MAIS PANCADA", "HARD HEAD: TAKES MORE DAMAGE") },
  raptor: { nome: "RAPTORIOUS", vel: 1, pulo: 1, vida: 100, sono: 1, muni: [0, 0, 0, 0, 0, 0, 0], hab: P("MORDE, CHUTA E PULA MUITO ALTO. PRECISA COMER!", "BITES, KICKS AND JUMPS VERY HIGH. MUST EAT!") }
};
const RANGERS = ["dyia", "andrea", "juan", "robert"];
const RETRATO = { dyia: 0, andrea: 1, juan: 2, robert: 3, raptor: 4, acu: 5, wul: 6, hibrido: 7 };

// pino = posição no mapa da ilha (0..1)
const FASES = {
  selva: { nome: P("SELVA", "JUNGLE"), pino: [.105, .535], musica: "selva", dica: window.CELULAR ? P("OS DARDOS FAZEM OS BICHOS DORMIR. SEGURE NOS CIPÓS PARA PASSAR DOS BURACOS.", "DARTS PUT THE ANIMALS TO SLEEP. GRAB THE VINES TO CROSS THE PITS.") : P("MIRE COM O MOUSE E CLIQUE: O DARDO FAZ DORMIR. SEGURE NOS CIPÓS PARA PASSAR DOS BURACOS.", "AIM WITH THE MOUSE AND CLICK: DARTS PUT ANIMALS TO SLEEP. GRAB VINES TO CROSS PITS."), quem: "acu" },
  usina: { nome: P("USINA", "POWER STATION"), pino: [.135, .275], musica: "usina", dica: P("PASSE PELOS ELETRODOS ENTRE UM CHOQUE E OUTRO. SETA PARA CIMA LIGA AS ALAVANCAS.", "CROSS THE ELECTRODES BETWEEN SHOCKS. PRESS UP TO PULL SWITCHES."), quem: "acu" },
  rio: { nome: P("RIO", "RIVER"), pino: [.3, .5], musica: "rio", dica: P("PULE AS PEDRAS, ABAIXE NOS GALHOS E PEGUE GASOLINA. SE O DEINOSUCHUS MERGULHAR, FREIE!", "JUMP THE ROCKS, DUCK THE BRANCHES, GRAB FUEL. IF THE DEINOSUCHUS DIVES, BRAKE!"), quem: "wul" },
  caverna: { nome: P("CAVERNA", "GLOW CAVE"), pino: [.46, .25], musica: "caverna", dica: P("OS PARASSAUROLOFOS BRILHANTES SÃO MANSOS. DÁ PARA ANDAR NAS COSTAS DELES!", "THE GLOWING PARASAUROLOPHUS ARE GENTLE. YOU CAN RIDE ON THEIR BACKS!"), quem: "wul" },
  canion: { nome: P("CÂNION", "CANYON"), pino: [.845, .235], musica: "canion", dica: P("OS PTERANODONTES MERGULHAM. SE O CHÃO TREMER, SUBA!", "PTERANODONS DIVE. IF THE GROUND SHAKES, CLIMB!"), quem: "acu" },
  estrada: { nome: P("ESTRADA", "MUD ROAD"), pino: [.67, .43], musica: "estrada", dica: P("O T. REX ESTÁ ATRÁS DE VOCÊ. NÃO PARE POR NADA. LUZ NOS OLHOS DELE AJUDA!", "THE T. REX IS BEHIND YOU. DO NOT STOP. LIGHT IN ITS EYES HELPS!"), quem: "acu" },
  vale: { nome: P("VALE DOS BRAQUIOSSAUROS", "BRACHIOSAURUS VALLEY"), pino: [.29, .2], musica: "vale", dica: P("SUBA NOS PESCOÇOS E NAS COSTAS DOS BRAQUIOSSAUROS. ELES NEM NOTAM VOCÊ!", "CLIMB ON THE NECKS AND BACKS OF THE BRACHIOSAURUS. THEY WILL NOT EVEN NOTICE!"), quem: "wul" },
  figueira: { nome: P("FIGUEIRA GIGANTE", "GIANT BANYAN"), pino: [.445, .73], musica: "figueira", dica: P("OS TROODONTES CAÇAM EM BANDO E ENXERGAM NO ESCURO. O CAMINHO É POR CIMA, PELOS GALHOS.", "TROODONS HUNT IN PACKS AND SEE IN THE DARK. THE WAY IS UP, THROUGH THE BRANCHES."), quem: "acu" },
  girosfera: { nome: P("GIROSFERA", "SAFARI SPHERE"), pino: [.635, .22], musica: "girosfera", dica: P("O CERATOPS HÍBRIDO FICOU BRAVO! ROLE, PULE E EMBALE NAS DESCIDAS.", "THE HYBRID CERATOPS IS ANGRY! ROLL, JUMP AND GAIN SPEED DOWNHILL."), quem: "wul" },
  lagoa: { nome: P("LAGOA DO MOSASSAURO", "MOSASAUR LAGOON"), pino: [.87, .42], musica: "lagoa", dica: P("AS BOLHAS DO FUNDO DÃO AR. NA CORRENTE FORTE, PEGUE CARONA NO ARCHELON!", "BUBBLES FROM THE SEA FLOOR GIVE YOU AIR. IN STRONG CURRENTS, RIDE THE ARCHELON!"), quem: "wul" },
  avenida: { nome: P("AVENIDA DO PARQUE", "PARK AVENUE"), pino: [.655, .66], musica: "avenida", dica: P("SUBA NO MONOTRILHO PARA PASSAR DA RUA QUEBRADA. OS DODÔS PERDIDOS DÃO SORTE!", "RIDE THE MONORAIL OVER THE BROKEN STREET. LOST DODOS BRING GOOD LUCK!"), quem: "acu" },
  cacada: { nome: P("CAÇADA NO CAMPO", "FIELD CHASE"), pino: [.69, .12], musica: "cacada", dica: P("CORRA!", "RUN!"), quem: "acu" },
  arena: { nome: P("ARENA DO CERATOPS", "CERATOPS ARENA"), pino: [.48, .46], musica: "arena", dica: P("CUIDADO!", "WATCH OUT!"), quem: "wul" },
  resort: { nome: P("RESORT ALAGADO", "FLOODED RESORT"), pino: [.215, .75], musica: "resort", dica: P("O RIO SUBIU E OS BICHOS TOMARAM O RESORT. NUNCA PASSE POR TRÁS DO ESTEGOSSAURO SEM OLHAR A CAUDA!", "THE RIVER ROSE AND THE ANIMALS TOOK OVER THE RESORT. NEVER WALK BEHIND A STEGOSAURUS WITHOUT WATCHING ITS TAIL!"), quem: "wul" },
  centro: { nome: P("CENTRO DE VISITANTES", "VISITOR CENTER"), pino: [.815, .74], musica: "centro", dica: P("O HÍBRIDO SE CAMUFLA. ACENDA OS HOLOFOTES PARA ENXERGAR ELE.", "THE HYBRID CAMOUFLAGES ITSELF. TURN ON THE FLOODLIGHTS TO SEE IT."), quem: "wul" }
};
const CAMPANHA = {
  ranger: ["selva", "usina", "vale", "rio", "resort", "figueira", "caverna", "girosfera", "canion", "lagoa", "estrada", "avenida", "centro"],
  raptor: ["usina", "selva", "figueira", "caverna", "cacada", "canion", "arena", "avenida", "centro"]
};
const CAMPANHA_2 = { ranger: CAMPANHA.ranger.filter(f => f !== "resort"), raptor: CAMPANHA.raptor }; // ordem das versões 8 e 9
const CAMPANHA_1 = { ranger: ["selva", "usina", "rio", "caverna", "canion", "estrada", "centro"], raptor: ["usina", "selva", "caverna", "canion", "centro"] }; // ordem até a versão 7: as senhas daquela época continuam valendo
const DICA_RAPTOR = {
  usina: P("A PORTA ABRIU. CHUTE OS GUARDAS ANTES QUE ELES JOGUEM A REDE.", "THE DOOR IS OPEN. KICK THE GUARDS BEFORE THEY FIRE THE NET."),
  selva: P("CIMA + PULO = PULO MAIS ALTO. MORDA COMPYS PARA MATAR A FOME.", "UP + JUMP = HIGHER JUMP. BITE COMPYS TO BEAT HUNGER."),
  caverna: P("NO ESCURO, QUEM CAÇA É VOCÊ.", "IN THE DARK, YOU ARE THE HUNTER."),
  canion: P("EMPURRE AS PEDRAS EM CIMA DOS GUARDAS.", "PUSH THE ROCKS DOWN ON THE GUARDS."),
  figueira: P("SUBA PELOS GALHOS: OS GUARDAS VIGIAM O CHÃO.", "CLIMB THE BRANCHES: THE GUARDS ARE WATCHING THE GROUND."),
  cacada: P("O 6X6 QUER VOCÊ NA REDE. CORRA, PULE E NÃO OLHE PARA TRÁS!", "THE 6X6 WANTS YOU IN A NET. RUN, JUMP AND DO NOT LOOK BACK!"),
  arena: P("FAÇA O CERATOPS BATER NA CERCA. TONTO, ELE SENTE O CHUTE.", "MAKE THE CERATOPS HIT THE FENCE. WHEN IT IS DIZZY, YOUR KICK WORKS."),
  avenida: P("À NOITE A AVENIDA É SUA. OS TETOS TAMBÉM.", "AT NIGHT THE AVENUE IS YOURS. SO ARE THE ROOFTOPS."),
  centro: P("O CAIS ESTÁ LOGO ALI. FALTA PASSAR PELO T. REX.", "THE DOCK IS RIGHT THERE. ONLY THE T. REX IS IN THE WAY.")
};

const CENAS = {
  introR: [
    { img: "cena_intro1", txt: P("RESERVA DE KUALOA, 2H40 DA MANHÃ. UM RAIO DERRUBA A ENERGIA DE TODAS AS CERCAS.", "KUALOA PRESERVE, 2:40 AM. LIGHTNING KNOCKS OUT EVERY FENCE ON THE ISLAND.") },
    { img: "cena_intro2", txt: P("VOCÊ SAIU PARA RELIGAR TUDO. O T. REX CHEGOU PRIMEIRO AO UTV.", "YOU WENT OUT TO FIX IT. THE T. REX REACHED THE UTV FIRST.") },
    { img: "cena_intro1", txt: P("AGORA É A PÉ. ATRAVESSE A ILHA, CHEGUE AO CENTRO DE VISITANTES E PEGUE O HELICÓPTERO.", "NOW YOU WALK. CROSS THE ISLAND, REACH THE VISITOR CENTER AND CATCH THE HELICOPTER.") }
  ],
  introD: [
    { img: "cena_intro1", txt: P("RESERVA DE KUALOA, 2H40 DA MANHÃ. A LUZ CAIU. AS TRAVAS TAMBÉM.", "KUALOA PRESERVE, 2:40 AM. THE POWER IS OUT. SO ARE THE LOCKS.") },
    { img: "cena_intro3", txt: P("RAPTORIOUS SENTE O CHEIRO DO MAR. DO OUTRO LADO DA ILHA TEM UM CAIS. E UM BARCO.", "RAPTORIOUS SMELLS THE SEA. ACROSS THE ISLAND THERE IS A DOCK. AND A BOAT.") }
  ],
  fimR: [
    { img: "cena_fim_ranger", txt: P("O HÍBRIDO FOI PARAR NO FUNDO DA LAGOA, O T. REX VOLTOU PARA CASA E NENHUM TURISTA SE MACHUCOU.", "THE HYBRID WENT DOWN TO THE BOTTOM OF THE LAGOON, THE T. REX WENT HOME AND NO TOURIST GOT HURT.") },
    { img: "cena_fim_ranger", txt: P("O HELICÓPTERO CHEGOU COM CAFÉ. O TURNO COMEÇA DE NOVO EM VINTE MINUTOS.", "THE HELICOPTER BROUGHT COFFEE. THE NEXT SHIFT STARTS IN TWENTY MINUTES.") }
  ],
  fimD: [
    { img: "cena_fim_raptor", txt: P("O SOL NASCE. RAPTORIOUS VÊ A ILHA FICAR PEQUENA.", "THE SUN RISES. RAPTORIOUS WATCHES THE ISLAND GET SMALLER.") },
    { img: "cena_fim_raptor", txt: P("NO RELATÓRIO, A EQUIPE ESCREVEU: 'FALTA UM RAPTOR E MUITOS SORVETES'.", "THE STAFF REPORT SAID: 'ONE RAPTOR MISSING. ALSO, A LOT OF ICE CREAM'.") }
  ]
};

const CREDITOS = [
  P("JURASSIC STAFF 16-BIT", "JURASSIC STAFF 16-BIT"), P("CRIAÇÃO: DRAGON ARTIFACT", "CREATED BY DRAGON ARTIFACT"), "",
  P("ARTES: CHATGPT", "ART: CHATGPT"), P("MÚSICA E CÓDIGO: CLAUDE", "MUSIC AND CODE: CLAUDE"), "",
  P("VOZES DOS BICHOS: GRAVAÇÕES REAIS", "CREATURE VOICES: REAL RECORDINGS"), P("JACARÉ, ALCE, ÁGUIA E MOBELHA: DOMÍNIO PÚBLICO", "ALLIGATOR, MOOSE, EAGLE, LOON: PUBLIC DOMAIN"), P("GAVIÃO: PSYCHOBIRD (CC BY 3.0)", "HAWK: PSYCHOBIRD (CC BY 3.0)"), P("GANSOS: XENO-CANTO XC62259 (CC BY-SA 3.0)", "GEESE: XENO-CANTO XC62259 (CC BY-SA 3.0)"), "",
  P("HOMENAGEM AOS JOGOS DE", "A TRIBUTE TO THE"), P("PLATAFORMA DOS ANOS 90", "PLATFORM GAMES OF THE 90S")
];

// ---------------------------------------------------------------- senhas (campanha, fase, personagem, dificuldade)
const LETRAS = "BCDFGHJKLMNPRSTVWXZ23456789";
const Senha = {
  fazer(camp, fase, quem, dif, s) {
    return this.cifra((camp === "raptor" ? 1 : 0) + 2 * (fase + 16 * (Math.max(0, RANGERS.indexOf(quem)) + 4 * dif)), 384, s || 19); // < 2*16*4*3 = 384
  },
  v9(camp, fase, quem, dif) { return this.fazer(camp, fase, quem, dif, 16); },
  antiga(camp, fase, quem, dif) { return this.cifra((camp === "raptor" ? 1 : 0) + 2 * (fase + 8 * (Math.max(0, RANGERS.indexOf(quem)) + 4 * dif)), 192, 13); },
  cifra(n, tam, s) {
    const chk = (n * 7 + s) % 27, r = (n * 11 + 5) % 27; n = n + tam * r; // embaralha
    return [(n % 27 + chk) % 27, (Math.floor(n / 27) % 27 + r * 2) % 27, (Math.floor(n / 729) + chk * 3) % 27, r, chk].map(i => LETRAS[i]).join("");
  },
  ler(s) {
    for (const [C, faz] of [[CAMPANHA, "fazer"], [CAMPANHA_2, "v9"], [CAMPANHA_1, "antiga"]]) for (const camp of ["ranger", "raptor"]) for (let f = 0; f < C[camp].length; f++) for (const q of camp === "raptor" ? ["dyia"] : RANGERS) for (let d = 0; d < 3; d++)
      if (this[faz](camp, f, q, d) === s) return { camp, fase: CAMPANHA[camp].indexOf(C[camp][f]), quem: camp === "raptor" ? "raptor" : q, dif: d };
    return null;
  }
};
