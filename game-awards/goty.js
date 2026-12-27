{
/* ---------- Juegos (en el orden del año) ---------- */
const T = "\uFE0E"; // símbolos como texto, no como emoji
const G = [
{id:"galaxy",t:"Super Mario Galaxy",p:"sw2",h:"20 h",st:"Terminado",el:1,c1:"#1A2A6C",c2:"#F2C14E",mo:"MG",
 em:"Asombro en cada galaxia",n:["Cada planeta era completamente distinto: creatividad desbordante","Una música orquestal que nunca cansa","Tardó unas 3 horas en engancharme y después fue adictivo","Mejor que el 2"],
 bg:"radial-gradient(circle at 75% 40%,#3B4FB0,#1A2A6C 45%,#0A1030)",deco:"galaxy",fx:[{sh:"ch",ch:"★"+T,k:"twk",col:["#F2C14E","#FFF4C2"],n:26,s:[12,34],d:[2,5]},{sh:"dot",k:"twk",col:["#7FD3FF","#FF8AD8","#B6FF7F"],n:18,s:[4,8],d:[2,4]}]},
{id:"pop",t:"Prince of Persia: The Lost Crown",p:"sw2",h:"Completo",st:"Terminado",el:1,c1:"#3B2A6B",c2:"#E0A100",mo:"PP",
 em:"Una sorpresa muy agradable",n:["Una historia muy buena","Un metroidvania muy bien hecho","Tardó en engancharme y luego me fascinó","Un juego que quiero volver a jugar"],
 bg:"linear-gradient(#2A1B52,#5B3A8C 55%,#D98A2B)",deco:"dunes",fx:[{sh:"dot",k:"drift",col:["#F2C46B","#FFE2A0"],n:40,s:[2,5],d:[6,12]}]},
{id:"balatro",t:"Balatro",p:"sw2",h:"40 h",st:"Terminado",el:1,c1:"#2F6BD8",c2:"#E3403A",mo:"BA",
 em:"Una obsesión brutal",n:["Más de 15 horas en los primeros 4 días","Nominado al GOTY 2025","Hace perfecto lo que se propone: un juego de cartas que no puedes soltar"],
 bg:"radial-gradient(circle at 70% 50%,#2E6E62,#13262E 70%)",deco:"cards",fx:[{sh:"ch",ch:"♠"+T,k:"fall",col:["#F2F2F2"],n:8,s:[26,44],d:[7,12]},{sh:"ch",ch:"♥"+T,k:"fall",col:["#FF5A4E"],n:8,s:[26,44],d:[7,12]},{sh:"ch",ch:"♦"+T,k:"fall",col:["#FF5A4E"],n:6,s:[26,40],d:[7,12]},{sh:"ch",ch:"♣"+T,k:"fall",col:["#9EC9FF"],n:6,s:[26,40],d:[7,12]}]},
{id:"tennis",t:"Mario Tennis Fever",p:"sw2",h:"30 h+",st:"Terminado",el:1,c1:"#E52521",c2:"#F7D51D",mo:"MT",
 em:"El único que me enganchó desde el día uno",n:["Se conecta con el pádel que juego 4 veces por semana","Las raquetas de poder le dan estrategia","El que más se presta para jugar un rato y soltar"],
 bg:"linear-gradient(#3A9BE8,#1E5FA8 44%,#2E8F4E 44%,#1A5A32)",deco:"court",fx:[{sh:"dot",k:"bounce",col:["#E8F55A"],n:6,s:[22,30],d:[1.4,2.4]}]},
{id:"acs",t:"Assassin's Creed Shadows",p:"sw2",h:"30 h",st:"No terminado",el:1,c1:"#A31D24",c2:"#F1E6D0",mo:"AC",
 em:"Una buena entrada a la saga",n:["Mi primer Assassin's Creed","El Japón feudal se ve impresionante","Entra a concurso por horas, aunque no lo voy a retomar"],
 bg:"linear-gradient(#1C1B2E,#4A2238 60%,#A31D24)",deco:"torii",fx:[{sh:"sq",k:"rise",col:["#FF9A3C","#FFC46B"],n:14,s:[10,16],d:[9,15]},{sh:"petal",k:"fall",col:["#F6B6C8"],n:18,s:[10,16],d:[8,14]}]},
{id:"ff7r",t:"Final Fantasy VII Remake Intergrade",p:"sw2",h:"35 h",st:"Terminado",el:1,c1:"#1C2433",c2:"#6FD3C2",mo:"F7",
 em:"Frustración al inicio, una recta final increíble",n:["Las primeras 15-20 horas costaron: no entendía la historia","De la hora 20 a la 35, disfrute total","Jefes difíciles y muy satisfactorios","Demasiadas cinemáticas cortando el ritmo"],
 bg:"radial-gradient(circle at 70% 60%,#1F6E62,#101A26 60%)",deco:"mako",fx:[{sh:"dot",k:"rise",col:["#6FFFD8","#B6FFEA"],n:40,s:[3,8],d:[6,12]}]},
{id:"poko",t:"Pokémon Pokopia",p:"sw2",h:"6 h",st:"Descartado",el:0,c1:"#F7D51D",c2:"#67B95B",mo:"PK",
 em:"No es para mí",n:["Demasiado abierto: pide construir y crear todo por tu cuenta","Las 6 horas fueron entretenidas, pero no me enganchó"],
 bg:"linear-gradient(#8FD3FF,#CFF0FF 55%,#67B95B 55%)",deco:"hills",fx:[{sh:"petal",k:"drift",col:["#3E9A4A","#8BD06A"],n:20,s:[12,20],d:[8,14]}]},
{id:"spider",t:"Spider-Man 2",p:"ps5",h:"20-25 h",st:"Terminado",el:1,c1:"#C8102E",c2:"#15151C",mo:"SM",
 em:"Euforia pura: el primer 10 de 10 del año",n:["Me enganchó desde el minuto uno","Suspenso sin misterio: sabes que Harry será Venom, pero no cómo","Jugar con Venom en la OLED de 65 pulgadas fue inolvidable","Kraven terminó sorprendiéndome","Único pero: Venom aparece muy poco"],
 bg:"linear-gradient(160deg,#0D0F1E,#1E2A55 55%,#C8102E)",deco:"web",fx:[{sh:"dot",k:"twk",col:["#FFFFFF"],n:20,s:[2,4],d:[2,5]}]},
{id:"tlou1",t:"The Last of Us",p:"ps5",h:"20 h",st:"Terminado",el:1,c1:"#3E5B3A",c2:"#D8C79A",mo:"LU",
 em:"Ansiedad y supervivencia constante",n:["Al principio no aguantaba más de hora y media por la tensión","Jugado en difícil: sigilo y recursos contados","Un mundo con lógica perfecta: cartas, historias, los niños de las alcantarillas","Ya conocía el final por la serie de HBO","Sin eso, habría sido mi número 1"],
 bg:"linear-gradient(#5E7058,#33402F 60%,#1A2118)",deco:"ruins",fx:[{sh:"dot",k:"float",col:["#E6E08A","#C9D86B"],n:30,s:[3,7],d:[4,8]}]},
{id:"tlou2",t:"The Last of Us Parte II",p:"ps5",h:"25-30 h",st:"Terminado",el:1,c1:"#2F4A54",c2:"#E09A6B",mo:"L2",
 em:"Muy bueno, apenas por debajo del primero",n:["El primero contó la historia más potente posible","Un mundo que ya se adaptó tras 24 años","Combate constante, casi imposible ir en sigilo"],
 bg:"linear-gradient(#41606B,#22343B 65%,#131D21)",deco:"ruins",fx:[{sh:"line",k:"rain",col:["#B9D3DC"],n:60,s:[18,34],d:[.7,1.3]}]},
{id:"pragmata",t:"Pragmata",p:"sw2",h:"15 h",st:"Terminado",el:1,c1:"#0F3B5C",c2:"#E8EEF5",mo:"PG",
 em:"Muy buen juego, con ganas de repetirlo",n:["Nueva saga de Capcom, muy distinta a todo","Disparar y resolver engranajes al mismo tiempo","Se siente metroidvania","Desbloqueé el modo lunático para rejugarlo"],
 bg:"linear-gradient(#050B18,#0F2A44)",deco:"moon",fx:[{sh:"sq",k:"rise",col:["#33B7E8","#9EE7FF"],n:30,s:[4,9],d:[5,10]}]},
{id:"gow",t:"God of War (2018)",p:"ps5",h:"21 h",st:"Terminado",el:1,c1:"#7A0F12",c2:"#C9D6DF",mo:"GW",
 em:"Emoción paterna: me hizo sentir que podía con todo",n:["La historia que más me emocionó del año","Kratos aprendiendo a ser padre de Atreus","El mundo nórdico me atrapó","Peros: trolls repetidos y una amenaza que no llegó","El dragón y la batalla final, lo mejor del combate"],
 bg:"linear-gradient(#7E93A6,#3B4A5A 60%,#1C222B)",deco:"runes",fx:[{sh:"dot",k:"fall",col:["#FFFFFF"],n:46,s:[3,7],d:[7,13]},{sh:"ch",ch:"ᚠ",k:"rise",col:["#7FD3FF"],n:4,s:[24,34],d:[8,12]},{sh:"ch",ch:"ᚱ",k:"rise",col:["#7FD3FF"],n:4,s:[24,34],d:[8,12]}]},
{id:"sekiro",t:"Sekiro: Shadows Die Twice",p:"ps5",h:"15-20 h",st:"Terminado · revisita",el:1,c1:"#7E1B1B",c2:"#EADFC6",mo:"SK",
 em:"El mejor juego de mi vida, y lo quise rejugar al instante",n:["Tercera o cuarta vez que lo juego","Le gané a Genichiro en 15 minutos; la primera vez tardé 6 horas","Todo depende de tu habilidad, no de subir estadísticas","Quiero terminarlo al 100%, con todas las mejoras"],
 bg:"linear-gradient(#1A0E10,#3A1416 60%,#5A1A1A)",deco:"sekiro",fx:[{sh:"petal",k:"fall",col:["#F3B6C4","#FFD7E0"],n:30,s:[10,16],d:[7,13]}]},
{id:"starfox",t:"Star Fox",p:"sw2",h:"10 h",st:"Terminado",el:1,c1:"#1F4FA0",c2:"#F2F2F2",mo:"SF",
 em:"Esperaba aburrirme y me divirtió",n:["Mi primer Star Fox","Pide concentración total","Las medallas lo convierten en un reto"],
 bg:"linear-gradient(#050816,#13245A)",deco:"arwing",fx:[{sh:"line",k:"zip",col:["#5AF07A","#FF4E4E"],n:14,s:[60,120],d:[1.2,2.4]},{sh:"dot",k:"twk",col:["#FFFFFF"],n:30,s:[2,3],d:[2,4]}]},
{id:"astro",t:"Astrobot",p:"ps5",h:"10-12 h",st:"Terminado",el:1,c1:"#1E64F0",c2:"#E6EEF8",mo:"AB",
 em:"Alegría y cariño en cada detalle",n:["Me enganchó desde el primer minuto","La música y el sonido del control son únicos","Cada mapa y cada power up son distintos","Jefes con mecánicas que hay que aprender","Un GOTY 2024 muy merecido"],
 bg:"radial-gradient(circle at 70% 40%,#4B8BFF,#1E3FA8 55%,#0B1A55)",deco:"bots",fx:[{sh:"ch",ch:"★"+T,k:"twk",col:["#FFE45A","#FFFFFF"],n:20,s:[12,24],d:[2,4]}]},
{id:"gears",t:"Gears of War Reloaded",p:"ps5",h:"15 h",st:"Terminado · revisita",el:1,c1:"#8A1C1C",c2:"#6E7378",mo:"GR",
 em:"Nostalgia de cuando tenía 11 años",n:["Lo terminé de niño y ahora lo jugué con Azul en cooperativo","Los gráficos aguantan muy bien","La historia sí se siente de 2006","En difícil se puso muy exigente"],
 bg:"linear-gradient(#3A3D42,#1E1F22 60%,#2A0E0E)",deco:"cog",fx:[{sh:"dot",k:"rise",col:["#FF5A3C","#FF9A5A"],n:30,s:[3,6],d:[4,8]}]},
{id:"aom",t:"Age of Mythology",p:"ps5",h:"90 h",st:"Terminado",el:1,c1:"#D4A84B",c2:"#0D111A",mo:"AM",
 em:"Amor de toda la vida",n:["Lo juego desde los 7 años","Lo mejor es jugarlo con amigos","Pendiente probar a los aztecas"],
 bg:"linear-gradient(#0D111A,#1E2A44 60%,#3A2E1A)",deco:"temple",fx:[{sh:"dot",k:"rise",col:["#FFD27A","#FFF0B8"],n:28,s:[3,6],d:[6,11]}]},
{id:"splat",t:"Splatoon Raiders",p:"sw2",h:"15-17 h",st:"Terminado",el:1,c1:"#F02D7D",c2:"#C6F31B",mo:"SR",
 em:"De los más divertidos del año",n:["Me gustó más que Star Fox","Me regresó a Splatoon 3 en línea"],
 bg:"#1E1630",deco:"ink",fx:[{sh:"dot",k:"splat",col:["#F02D7D","#C6F31B","#2DE0F0"],n:16,s:[40,90],d:[3,5]}]},
{id:"aw",t:"Advance Wars",p:"sw2",h:"8 h",st:"Archivado",el:0,c1:"#E23B2E",c2:"#2C6BD3",mo:"AW",
 em:"Para pasar el rato, nada más",n:["Lento y básico: a las 8 horas seguía sintiéndose como tutorial","No lo voy a retomar"],
 bg:"radial-gradient(circle at 70% 40%,#3E8F4A,#163A1E 70%)",deco:"tanks",fx:[]},
{id:"dbz",t:"Dragon Ball: Sparking Zero",p:"sw2",h:"3 h",st:"En progreso",el:0,c1:"#F28C28",c2:"#1C4FA0",mo:"DB",
 em:"Me falta explotarlo",n:["Lo dejé por otros juegos","Fuera de concurso este año"],
 bg:"radial-gradient(circle at 70% 55%,#FFE07A,#F28C28 30%,#1C4FA0 75%)",deco:"balls",fx:[{sh:"line",k:"rise",col:["#FFF3A0","#FFFFFF"],n:26,s:[30,70],d:[.8,1.6]}]},
{id:"doom",t:"Doom: The Dark Ages",p:"ps5",h:"22 capítulos",st:"Terminado",el:1,c1:"#B3261E",c2:"#F28C28",mo:"DM",
 em:"La sorpresa shooter del año",n:["No estaba convencido de los shooters y terminé encantado","Los demonios, el ambiente oscuro y la música","Caótico, puras hordas","Le bajé la dificultad al 70% para terminarlo","Historia floja para un triple A; el DLC queda para 2027"],
 bg:"linear-gradient(#120404,#3A0A06 55%,#7A1A0A)",deco:"flames",fx:[{sh:"dot",k:"rise",col:["#FF7A1A","#FFC04A","#FF3A1A"],n:50,s:[3,7],d:[3,7]}]},
{id:"exp33",t:"Clair Obscur: Expedition 33",p:"ps5",h:"Pocas horas",st:"Para 2027",el:0,c1:"#C9B37E",c2:"#1E2230",mo:"E3",
 em:"Queda pendiente para 2027",n:["Prefiero terminarlo antes de votarlo"],
 bg:"linear-gradient(#2A2E44,#1E2230 60%,#0E1018)",deco:"33",fx:[{sh:"petal",k:"fall",col:["#E9DDB8","#FFFFFF","#C9B37E"],n:28,s:[8,14],d:[8,14]}]},
{id:"kcd2",t:"Kingdom Come: Deliverance II",p:"ps5",h:"30 h",st:"Terminado",el:1,c1:"#6B4E2E",c2:"#D8C08A",mo:"KC",
 em:"Treinta horas que disfruté muchísimo",n:["Me atrapó desde el inicio","Podría dar 100 horas, pero no quise forzarme","Tantas vueltas y tareas terminaron cansando"],
 bg:"linear-gradient(#9DB7C4,#C9C39A 55%,#5E6B3A 55%)",deco:"shield",fx:[{sh:"petal",k:"drift",col:["#B5651D","#D8A03A","#8A4A1A"],n:20,s:[12,18],d:[8,14]}]},
{id:"galaxy2",t:"Super Mario Galaxy 2",p:"sw2",h:"Mundo 3",st:"En progreso",el:0,c1:"#F2C14E",c2:"#2E7D32",mo:"G2",
 em:"Divertido, pero el primero lo supera",n:["Le faltan Rosalina y esa música","El mapa de mundos no me gustó","Fuera de concurso por ahora"],
 bg:"radial-gradient(circle at 30% 30%,#2E3F8F,#101A4A 60%)",deco:"galaxy",fx:[{sh:"ch",ch:"★"+T,k:"twk",col:["#F2C14E"],n:22,s:[12,28],d:[2,5]}]},
{id:"oni",t:"Onimusha: Way of the Sword",p:"sw2",h:"16-20 h",st:"Terminado",el:1,c1:"#3D1466",c2:"#C9A227",mo:"ON",
 em:"Oscuro, maduro y con ganas de volver",n:["Una historia que sí me gustó, aunque muchos digan que es básica","Jefes principales y cinemáticas excelentes","Peros: pocos jefes y mini jefes con dificultad artificial","Dos meses después tengo ganas de rejugarlo","Por encima de Splatoon Raiders"],
 bg:"linear-gradient(#0C0716,#2A0F45 60%,#120818)",deco:"oni",fx:[{sh:"dot",k:"rise",col:["#B57BFF","#E2C2FF","#7A3FE0"],n:34,s:[5,12],d:[5,10]}]},
{id:"swzc",t:"Star Wars Zero Company",p:"ps5",h:"25-30 h",st:"Terminado",el:1,c1:"#F2D21B",c2:"#141414",mo:"ZC",
 em:"Táctico, con mucho sentido de equipo",n:["Te sientes parte de la Compañía Zero","Jefes complejos y una buena historia","Peros: mala optimización y repetitivo al final","Muy cerca de Mario + Rabbids en diversión"],
 bg:"#05060C",deco:"none",fx:[{sh:"line",k:"warp",col:["#FFFFFF","#BFE3FF"],n:46,s:[30,60],d:[1.2,2.2]}]},
{id:"oot",t:"Zelda: Ocarina of Time",p:"sw2",h:"35 h",st:"Terminado",el:1,c1:"#2E7D32",c2:"#D4AF37",mo:"OT",
 em:"El mejor Zelda de mi vida",n:["Esperé el remake para jugarlo por primera vez, sin saber nada","El Templo del Bosque es mi favorito; el del Agua lo resolví por partes; el de las Sombras lo odio y lo admiro","El Ganondorf fantasma y las brujas, los jefes con más personalidad","Peros: las pistas de los Goron y un castillo final que se siente como repaso","La transición entre cinemática y juego es perfecta","Me compré una ocarina de verdad","Un juego para toda la vida"],
 bg:"linear-gradient(#0E2A1A,#1E5A34 55%,#2E7D32)",deco:"tri",fx:[{sh:"ch",ch:"♪"+T,k:"rise",col:["#FFE27A","#BFF6FF"],n:14,s:[22,34],d:[6,10]},{sh:"ch",ch:"♫"+T,k:"rise",col:["#FFE27A"],n:8,s:[22,34],d:[6,10]},{sh:"petal",k:"drift",col:["#7FCB5A","#4FA03A"],n:12,s:[10,16],d:[9,14]}]},
{id:"ff7rb",t:"Final Fantasy VII Rebirth",p:"sw2",h:"0 h",st:"Pendiente",el:0,c1:"#1D6FB8",c2:"#E9E2D0",mo:"RB",
 em:"Continuación directa del Remake",n:["Pendiente de jugar"],
 bg:"radial-gradient(circle at 70% 50%,#2F8FD8,#123A66 55%,#081A30)",deco:"mako",fx:[{sh:"dot",k:"rise",col:["#9FD8FF","#FFFFFF"],n:30,s:[3,7],d:[6,12]}]},
{id:"gta6",t:"Grand Theft Auto VI",p:"ps5",h:"70 h+",st:"En curso",el:1,c1:"#FF2E88",c2:"#FF9A3C",mo:"VI",
 em:"No quiero que se acabe",n:["El final del capítulo 1 es una obra de arte","Lucía madura y terminas queriéndola","Jason y Lucía se sienten un equipo de verdad","Disfruto hasta lo cotidiano: gasolina, cajero, ahorrar","Jugarlo con mi esposa y Azul fue de lo mejor del año","Peros: al principio, misiones lineales y poca libertad para decidir","El último juego que cuenta para 2026"],
 bg:"linear-gradient(#1C0B3A,#5A1A7A 30%,#D8236E 55%,#FF7A45 70%,#FFB35A 78%,#2A0E3F 78%,#12061F)",deco:"vice",fx:[{sh:"dot",k:"twk",col:["#FF2E88","#2DE0F0","#FFD25A"],n:24,s:[3,6],d:[2,4]}]}
];
const byId = Object.fromEntries(G.map(g => [g.id, g]));
const $ = i => document.getElementById(i);
const cv = g => `--c1:${g.c1};--c2:${g.c2}`;
const plat = p => p == "ps5" ? "PlayStation 5" : "Switch 2";
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Portada ---------- */
$("hstars").innerHTML = Array.from({length: 46}, () => `<i style="left:${rnd(0,100)}%;top:${rnd(0,38)}%;animation-delay:${rnd(0,3)}s"></i>`).join("");
const tk = G.map(g => `<span style="color:${g.c2 == "#15151C" || g.c2 == "#141414" || g.c2 == "#0D111A" || g.c2 == "#1E2230" ? g.c1 : g.c2}">${g.t}</span><span style="color:#FFD25A">✦${T}</span>`).join("");
$("ticker").innerHTML = tk + tk;

/* ---------- Adornos por juego ---------- */
function webSvg(style, flip) {
  let d = "";
  const R = [40, 80, 120, 160, 200], A = [0, 15, 30, 45, 60, 75, 90];
  A.forEach(a => { const r = a * Math.PI / 180; d += `M0 0L${210 * Math.cos(r)} ${210 * Math.sin(r)}`; });
  R.forEach(r => A.forEach((a, i) => {
    if (!i) return;
    const p = A[i - 1] * Math.PI / 180, q = a * Math.PI / 180, m = (p + q) / 2;
    d += `M${r * Math.cos(p)} ${r * Math.sin(p)}Q${r * .86 * Math.cos(m)} ${r * .86 * Math.sin(m)} ${r * Math.cos(q)} ${r * Math.sin(q)}`;
  }));
  return `<svg style="${style}" viewBox="0 0 200 200"${flip ? ` transform="scale(${flip})"` : ""}><path d="${d}" fill="none" stroke="#ffffffcc" stroke-width="1.4"/></svg>`;
}
const PALM = `<path d="M86 260 92 120 98 260Z M92 118C60 90 20 96 0 112 30 90 70 88 92 112 80 70 50 52 24 54 58 40 88 64 94 108 104 60 140 40 176 50 140 56 110 76 98 112 130 90 166 96 180 118 150 104 116 104 92 118Z"/>`;
const D = {
  none: () => "",
  web: () => webSvg("left:0;top:0;width:min(46vw,380px)") + `<svg style="right:0;bottom:0;width:min(40vw,320px);transform:rotate(180deg)" viewBox="0 0 200 200"><path d="${webSvg("", 0).match(/d="([^"]+)"/)[1]}" fill="none" stroke="#ffffff99" stroke-width="1.4"/></svg>
    <svg class="swing" style="right:16%;top:0;width:90px;height:340px" viewBox="0 0 90 340"><path d="M45 0V250" stroke="#fff" stroke-width="2"/><g fill="#C8102E" stroke="#15151C" stroke-width="3"><ellipse cx="45" cy="276" rx="20" ry="26"/><circle cx="45" cy="244" r="13"/></g><g stroke="#15151C" stroke-width="4" fill="none" stroke-linecap="round"><path d="M27 266L6 250M27 278L4 280M27 290L8 310M63 266L84 250M63 278L86 280M63 290L82 310"/></g><path d="M39 240l-6-6M51 240l6-6" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`,
  sekiro: () => `<svg class="glow" style="right:6%;top:8%;width:min(38vw,340px)" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#C0262A"/></svg>
    <svg style="inset:0;width:100%;height:100%" viewBox="0 0 1000 600" preserveAspectRatio="none"><path class="slash" d="M960 40L420 580" stroke="#FFF6E8" stroke-width="5" stroke-linecap="round"/></svg>
    <svg style="right:0;bottom:0;width:min(60vw,520px)" viewBox="0 0 520 200"><path d="M0 200 80 120 140 160 220 70 300 150 380 100 520 180V200Z" fill="#120708"/></svg>`,
  galaxy: () => `<svg class="spin" style="right:8%;top:14%;width:min(34vw,300px)" viewBox="0 0 100 100"><path d="M50 4 61 38 97 38 68 59 79 94 50 73 21 94 32 59 3 38 39 38Z" fill="#F2C14E" stroke="#FFF4C2" stroke-width="2"/><circle cx="40" cy="48" r="4" fill="#1A2A6C"/><circle cx="60" cy="48" r="4" fill="#1A2A6C"/></svg>
    <svg class="bob" style="right:30%;bottom:10%;width:min(24vw,200px)" viewBox="0 0 200 120"><ellipse cx="100" cy="60" rx="96" ry="18" fill="none" stroke="#FF8AD8" stroke-width="6"/><circle cx="100" cy="56" r="40" fill="#6FD36B"/></svg>`,
  dunes: () => `<svg style="right:10%;top:10%;width:min(22vw,180px)" viewBox="0 0 100 100"><path d="M60 10a40 40 0 1 0 30 70 34 34 0 1 1-30-70Z" fill="#FFE2A0"/></svg>
    <svg style="left:0;right:0;bottom:0;width:100%" viewBox="0 0 1000 220" preserveAspectRatio="none"><path d="M0 120Q200 40 400 120T800 110T1000 90V220H0Z" fill="#B8742A"/><path d="M0 170Q250 110 500 170T1000 150V220H0Z" fill="#8A5420"/></svg>`,
  cards: () => [[-12, "70%", "18%"], [8, "78%", "30%"], [-4, "62%", "40%"]].map(([r, l, t], i) => `<svg class="bob" style="left:${l};top:${t};width:min(18vw,150px);transform:rotate(${r}deg);animation-delay:-${i}s" viewBox="0 0 100 140"><rect x="3" y="3" width="94" height="134" rx="10" fill="#F6F1E6" stroke="#1E1E1E" stroke-width="4"/><text x="50" y="92" font-size="60" text-anchor="middle" fill="${i % 2 ? "#E3403A" : "#2F6BD8"}" font-family="serif">${["♠", "♥", "♣"][i]}${T}</text></svg>`).join(""),
  court: () => `<svg style="left:0;right:0;bottom:0;width:100%;height:55%" viewBox="0 0 1000 300" preserveAspectRatio="none"><path d="M200 0H800L1000 300H0Z" fill="#3B6FB5"/><path d="M200 0H800L1000 300H0Z M500 0V300 M140 90H860 M60 210H940" fill="none" stroke="#fff" stroke-width="6"/></svg><svg style="left:0;right:0;top:44%;width:100%;height:6%" viewBox="0 0 10 1" preserveAspectRatio="none"><rect width="10" height="1" fill="#fff"/></svg>`,
  torii: () => `<svg style="right:8%;bottom:0;width:min(44vw,380px)" viewBox="0 0 200 180"><g fill="#B3202A"><rect x="10" y="20" width="180" height="14" rx="4"/><rect x="24" y="44" width="152" height="10"/><rect x="40" y="34" width="14" height="146"/><rect x="146" y="34" width="14" height="146"/></g></svg>`,
  mako: () => `<svg class="glow" style="right:4%;top:10%;width:min(46vw,420px)" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="var(--c2)" opacity=".35"/><circle cx="50" cy="50" r="26" fill="var(--c2)" opacity=".5"/></svg>`,
  hills: () => `<svg style="left:0;right:0;bottom:0;width:100%" viewBox="0 0 1000 220" preserveAspectRatio="none"><path d="M0 120Q250 40 500 120T1000 100V220H0Z" fill="#4FA03A"/></svg>`,
  ruins: () => `<svg style="left:0;right:0;bottom:0;width:100%;height:70%" viewBox="0 0 1000 400" preserveAspectRatio="none"><g fill="#0E140D" opacity=".75"><path d="M540 400V120h70v-30h40v310Z"/><path d="M680 400V60h110v340Z"/><path d="M820 400V160l40-20 60 30v230Z"/><path d="M380 400V220h90v180Z"/></g><g fill="none" stroke="#5E8A4A" stroke-width="6" stroke-linecap="round"><path d="M700 60q20 60-10 120t20 140"/><path d="M760 70q-30 80 10 150"/><path d="M560 120q30 50 0 110"/></g></svg>`,
  moon: () => `<svg class="glow" style="right:6%;top:8%;width:min(40vw,360px)" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#E8EEF5"/><circle cx="34" cy="38" r="8" fill="#C9D3DE"/><circle cx="62" cy="62" r="11" fill="#C9D3DE"/><circle cx="66" cy="30" r="5" fill="#C9D3DE"/></svg>
    <svg style="left:0;right:0;bottom:0;width:100%;height:40%" viewBox="0 0 1000 200" preserveAspectRatio="none"><g stroke="#33B7E8" stroke-width="1.5" opacity=".5">${Array.from({length: 11}, (_, i) => `<path d="M${500 + (i - 5) * 60} 0L${500 + (i - 5) * 220} 200"/>`).join("")}${[30, 70, 120, 180].map(y => `<path d="M0 ${y}H1000"/>`).join("")}</g></svg>`,
  runes: () => `<svg class="spin" style="right:6%;top:12%;width:min(38vw,330px)" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#7FD3FF" stroke-width="2" stroke-dasharray="6 5"/><circle cx="50" cy="50" r="34" fill="none" stroke="#7FD3FF" stroke-width="1"/><path d="M50 22v56M36 34l28 32M64 34l-28 32" stroke="#C9E9FF" stroke-width="3"/></svg>
    <svg style="left:0;right:0;bottom:0;width:100%" viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 200 120 90 220 150 360 40 480 140 620 70 760 150 880 80 1000 130V200Z" fill="#E8EEF5"/></svg>`,
  arwing: () => `<svg class="fly" style="left:20%;top:30%;width:min(30vw,240px)" viewBox="0 0 200 100"><path d="M100 10 120 60 196 84 110 70 100 90 90 70 4 84 80 60Z" fill="#E6EEF8" stroke="#1F4FA0" stroke-width="4" stroke-linejoin="round"/><path d="M92 52h16l-8-20Z" fill="#1F4FA0"/><path d="M4 84 0 70M196 84 200 70" stroke="#3B7BFF" stroke-width="6"/></svg>`,
  bots: () => [["72%", "18%", 120, 0], ["58%", "52%", 80, 1.2], ["84%", "56%", 96, .6]].map(([l, t, w, dl]) => `<svg class="bob" style="left:${l};top:${t};width:${w}px;animation-delay:-${dl}s" viewBox="0 0 100 110"><rect x="10" y="20" width="80" height="62" rx="24" fill="#E6EEF8" stroke="#1E2A55" stroke-width="4"/><rect x="22" y="32" width="56" height="36" rx="16" fill="#0B1A55"/><circle cx="38" cy="50" r="7" fill="#5AE0FF"/><circle cx="62" cy="50" r="7" fill="#5AE0FF"/><path d="M50 20V6" stroke="#1E2A55" stroke-width="4"/><circle cx="50" cy="6" r="5" fill="#FF4E7A"/><rect x="34" y="82" width="32" height="20" rx="8" fill="#1E64F0"/></svg>`).join(""),
  cog: () => `<svg class="spin" style="right:4%;top:8%;width:min(44vw,380px)" viewBox="0 0 100 100"><path d="M46 2h8l2 11 8 3 9-6 6 6-6 9 3 8 11 2v8l-11 2-3 8 6 9-6 6-9-6-8 3-2 11h-8l-2-11-8-3-9 6-6-6 6-9-3-8-11-2v-8l11-2 3-8-6-9 6-6 9 6 8-3Z" fill="#2A2C30" stroke="#8A1C1C" stroke-width="2.5"/><circle cx="50" cy="50" r="16" fill="#8A1C1C"/><path d="M42 46q8-10 16 0v8h-16Z" fill="#E8E2D6"/><circle cx="46" cy="49" r="2" fill="#8A1C1C"/><circle cx="54" cy="49" r="2" fill="#8A1C1C"/></svg>`,
  temple: () => `<svg class="spin" style="right:6%;top:4%;width:min(48vw,420px)" viewBox="0 0 100 100"><g fill="#FFD27A" opacity=".35">${Array.from({length: 12}, (_, i) => `<path transform="rotate(${i * 30} 50 50)" d="M48 50 50 2 52 50Z"/>`).join("")}</g><circle cx="50" cy="50" r="14" fill="#FFD27A"/></svg>
    <svg style="right:6%;bottom:0;width:min(48vw,420px)" viewBox="0 0 200 140"><g fill="#0D111A" stroke="#D4A84B" stroke-width="2"><path d="M10 40 100 4 190 40Z"/><rect x="14" y="40" width="172" height="10"/>${[24, 58, 92, 126, 160].map(x => `<rect x="${x}" y="50" width="16" height="78"/>`).join("")}<rect x="6" y="128" width="188" height="12"/></g></svg>`,
  ink: () => [["70%", "12%", 260, "#F02D7D"], ["56%", "56%", 200, "#C6F31B"], ["84%", "60%", 160, "#2DE0F0"]].map(([l, t, w, c]) => `<svg class="bob" style="left:${l};top:${t};width:${w}px" viewBox="0 0 100 100"><path d="M50 8c10 0 12 14 22 12s14 10 8 18 10 12 4 22-16 2-18 14-14 12-20 2-18 4-20-8 2-14-8-20 10-14 6-22 16-6 16-18Z" fill="${c}"/></svg>`).join(""),
  tanks: () => [["64%", "30%", "#E23B2E"], ["80%", "54%", "#2C6BD3"], ["70%", "70%", "#E23B2E"]].map(([l, t, c], i) => `<svg class="bob" style="left:${l};top:${t};width:110px;animation-delay:-${i}s" viewBox="0 0 100 60"><rect x="10" y="30" width="80" height="22" rx="10" fill="#2A2A2A"/><rect x="18" y="16" width="56" height="22" rx="6" fill="${c}"/><rect x="60" y="22" width="38" height="8" rx="3" fill="${c}"/></svg>`).join(""),
  balls: () => [["70%", "14%", 170, 4], ["58%", "54%", 110, 2], ["84%", "58%", 130, 7]].map(([l, t, w, s], i) => `<svg class="bob" style="left:${l};top:${t};width:${w}px;animation-delay:-${i}s" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#FFA62B" stroke="#C25E00" stroke-width="3"/><circle cx="36" cy="34" r="12" fill="#FFE2A8"/>${Array.from({length: Math.min(s, 4)}, (_, k) => `<text x="${38 + (k % 2) * 18}" y="${56 + Math.floor(k / 2) * 18}" font-size="18" fill="#D2261E" text-anchor="middle">★${T}</text>`).join("")}</svg>`).join(""),
  flames: () => `<svg class="glow" style="left:0;right:0;bottom:0;width:100%;height:40%" viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 200V120Q40 40 80 110T160 90T240 120T320 60T400 110T480 70T560 120T640 50T720 110T800 80T880 120T1000 70V200Z" fill="#FF5A1A"/><path d="M0 200V160Q50 100 100 150T200 140T300 160T400 120T500 160T600 120T700 160T800 130T900 160T1000 130V200Z" fill="#FFC04A"/></svg>
    <svg style="right:8%;top:8%;width:min(34vw,280px)" viewBox="0 0 100 100"><path d="M18 20 40 46 50 14 60 46 82 20 70 70H30Z" fill="#1A0606" stroke="#B3261E" stroke-width="3"/><circle cx="42" cy="58" r="4" fill="#FF7A1A"/><circle cx="58" cy="58" r="4" fill="#FF7A1A"/></svg>`,
  "33": () => `<svg style="right:4%;top:6%;width:min(52vw,460px)" viewBox="0 0 200 120"><text x="100" y="100" font-size="118" text-anchor="middle" font-family="Bungee, sans-serif" fill="none" stroke="#C9B37E" stroke-width="2">33</text></svg>`,
  shield: () => `<svg class="bob" style="right:10%;top:10%;width:min(30vw,250px)" viewBox="0 0 100 120"><path d="M8 8H92V54Q92 96 50 114 8 96 8 54Z" fill="#B3202A" stroke="#D8C08A" stroke-width="5"/><path d="M50 8V114M8 46H92" stroke="#D8C08A" stroke-width="10"/></svg>
    <svg style="left:0;right:0;bottom:0;width:100%" viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M0 60Q250 20 500 60T1000 50V120H0Z" fill="#4A5A2E"/></svg>`,
  oni: () => `<svg class="glow" style="right:6%;top:8%;width:min(38vw,330px)" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#9B1B30"/></svg>
    <svg style="left:0;right:0;bottom:0;width:100%" viewBox="0 0 1000 180" preserveAspectRatio="none"><path d="M0 180V110L120 60 200 90 260 40 340 80 420 30 520 90 640 50 760 100 880 60 1000 90V180Z" fill="#08040E"/></svg>`,
  tri: () => `<svg class="bob" style="right:8%;top:10%;width:min(40vw,340px);filter:drop-shadow(0 0 24px #FFD25A)" viewBox="0 0 200 174"><g fill="#FFD25A" stroke="#B8860B" stroke-width="3"><path d="M100 4 148 87H52Z"/><path d="M52 87 100 170H4Z"/><path d="M148 87 196 170H100Z"/></g></svg>
    <div class="navi" style="animation-duration:11s"></div>
    <svg style="left:0;right:0;bottom:0;width:100%" viewBox="0 0 1000 160" preserveAspectRatio="none"><path d="M0 160V90Q120 30 240 80T480 70T720 90T1000 60V160Z" fill="#0E2A1A"/></svg>`,
  vice: () => `<svg class="glow" style="right:4%;top:18%;width:min(46vw,440px)" viewBox="0 0 100 100"><defs><radialGradient id="vsun"><stop offset="0" stop-color="#FFF4C2"/><stop offset=".45" stop-color="#FFC24A"/><stop offset="1" stop-color="#FF6B3D" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#vsun)"/></svg>
    <svg style="left:0;right:0;bottom:22%;width:100%;height:34%" viewBox="0 0 1000 200" preserveAspectRatio="none"><g fill="#1A0726">${[[520,90,40],[566,40,46],[618,110,30],[654,20,52],[712,70,38],[756,0,60],[822,60,44],[872,100,34],[912,30,50],[968,80,32]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}"/>`).join("")}</g><g fill="#FFC86B" opacity=".8">${Array.from({length: 46}, () => `<rect x="${Math.round(rnd(526, 990))}" y="${Math.round(rnd(40, 190))}" width="3" height="4"/>`).join("")}</g></svg>
    <svg style="left:0;right:0;bottom:0;width:100%;height:22%" viewBox="0 0 1000 100" preserveAspectRatio="none"><defs><linearGradient id="vsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B8A" stop-opacity=".55"/><stop offset="1" stop-color="#12061F" stop-opacity="0"/></linearGradient></defs><rect width="1000" height="100" fill="url(#vsea)"/></svg>
    <svg class="palm" style="left:auto;right:34%;bottom:20%;width:150px;fill:#140622" viewBox="0 0 180 260">${PALM}</svg><svg class="palm" style="left:auto;right:-10px;bottom:18%;width:200px;fill:#140622;animation-delay:-2s" viewBox="0 0 180 260">${PALM}</svg>`
};

function particles(list) {
  return list.map(f => Array.from({length: f.n}, () => {
    const s = rnd(f.s[0], f.s[1]), d = rnd(f.d[0], f.d[1]), dl = -rnd(0, d);
    let pos = "";
    if (["fall", "rain", "rise", "bounce"].includes(f.k)) pos = `left:${rnd(0, 100)}%;`;
    else if (["zip", "drift"].includes(f.k)) pos = `top:${rnd(2, 95)}%;`;
    else if (f.k == "warp") pos = `--r:${rnd(0, 360)}deg;`;
    else pos = `left:${rnd(0, 100)}%;top:${rnd(0, 100)}%;`;
    if (f.k == "bounce") pos += `--bx:${rnd(-140, 140)}px;`;
    const cls = f.sh == "ch" ? "" : f.sh;
    return `<i class="pt ${cls} ${f.k}" style="${pos}--s:${s}px;--d:${d}s;--dl:${dl}s;--pc:${pick(f.col)}">${f.sh == "ch" ? f.ch : ""}</i>`;
  }).join("")).join("");
}

/* ---------- Alfombra roja ---------- */
let idx = 0, timer = null;
const lum = h => { const n = parseInt(h.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
function show(i, dir) {
  idx = (i + G.length) % G.length;
  const g = G[idx];
  const sc = $("scene");
  sc.style.cssText = `${cv(g)};background:${g.bg};--ox:${dir < 0 ? "15%" : "85%"}`;
  sc.innerHTML = `<div class="deco">${D[g.deco] ? D[g.deco]() : ""}</div>${particles(g.fx)}`;
  sc.style.animation = "none"; void sc.offsetWidth; sc.style.animation = "";
  $("stage").style.cssText = cv(g) + `;--lt:${lum(g.c2) > .3 ? g.c2 : lum(g.c1) > .3 ? g.c1 : "#FFD25A"}`;
  $("info").innerHTML = `<div class="kick"><span>${plat(g.p)}</span><span>${g.h}</span><span>${g.st}</span><span class="${g.el ? "in" : ""}">${g.el ? "En concurso" : "Fuera de concurso"}</span></div>
    <h3 class="big ${g.t.length>24?"long":g.t.length>14?"mid":""}">${g.t}</h3>
    <div class="feel"><small>Cómo me sentí</small><q>${g.em}</q></div>
    <ul class="notes">${g.n.map(x => `<li>${x}</li>`).join("")}</ul>`;
  $("count").textContent = `${idx + 1} / ${G.length}`;
  document.querySelectorAll(".th").forEach((b, k) => b.setAttribute("aria-current", k == idx));
  const th = document.querySelectorAll(".th")[idx];
  if (th && th.scrollIntoView) { const s = $("strip"); s.scrollTo({left: th.offsetLeft - s.clientWidth / 2 + 26, behavior: "smooth"}); }
}
$("strip").innerHTML = G.map((g, i) => `<button class="th ${g.el ? "" : "out"}" role="tab" style="${cv(g)}" data-i="${i}" aria-label="${g.t}">${g.mo}</button>`).join("");
$("strip").addEventListener("click", e => { const b = e.target.closest(".th"); if (b) { stopAuto(); show(+b.dataset.i, +b.dataset.i < idx ? -1 : 1); } });
$("prev").addEventListener("click", () => { stopAuto(); show(idx - 1, -1); });
$("next").addEventListener("click", () => { stopAuto(); show(idx + 1, 1); });
function stopAuto() { clearInterval(timer); timer = null; $("auto").setAttribute("aria-pressed", "false"); $("auto").textContent = "Ver en automático"; }
$("auto").addEventListener("click", () => {
  if (timer) return stopAuto();
  timer = setInterval(() => show(idx + 1, 1), 7000);
  $("auto").setAttribute("aria-pressed", "true"); $("auto").textContent = "Pausar";
});
document.addEventListener("keydown", e => {
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  const r = $("stage").getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  if (e.key == "ArrowRight") { stopAuto(); show(idx + 1, 1); }
  if (e.key == "ArrowLeft") { stopAuto(); show(idx - 1, -1); }
});
let sx = null;
$("stage").addEventListener("pointerdown", e => { sx = e.clientX; });
$("stage").addEventListener("pointerup", e => {
  if (sx == null) return; const dx = e.clientX - sx; sx = null;
  if (Math.abs(dx) > 50) { stopAuto(); show(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); }
});
show(0, 1);

/* ---------- Categorías y boleta ---------- */
const C = [
  {id: "global", t: "Top 10 global", s: "Lo mejor del año, de cualquier consola", n: 10, f: () => 1, ic: "#FFD25A"},
  {id: "ps5", t: "Top 10 PlayStation 5", s: "Lo mejor que jugué en PS5", n: 10, f: g => g.p == "ps5", ic: "#3987E5"},
  {id: "sw2", t: "Top 10 Switch 2", s: "Lo mejor que jugué en Switch 2", n: 10, f: g => g.p == "sw2", ic: "#FF5A4E"},
  {id: "historia", t: "Mejor historia", s: "Los que mejor contaron su historia", n: 5, f: () => 1, ic: "#B57BFF"},
  {id: "rejugar", t: "Mejor rejugabilidad", s: "Los que sé que voy a volver a jugar", n: 5, f: () => 1, ic: "#5AD07A"},
  {id: "sorpresa", t: "Mejor sorpresa", s: "Los que superaron lo que esperaba", n: 5, f: () => 1, ic: "#FF8A2A"}
];
$("catlist").innerHTML = C.map(c => `<div class="cat"><svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v4a5 5 0 0 1-10 0Z M7 4H4a3 3 0 0 0 3 4 M17 4h3a3 3 0 0 1-3 4 M12 12v5 M8 21h8 M9 17h6v4H9z" fill="none" stroke="${c.ic}" stroke-width="2" stroke-linejoin="round"/></svg><div><h3>${c.t}</h3><p>${c.s} · ${c.n} lugares</p></div></div>`).join("");

const KEY = "goty2026-boleta";
let votes = {};
C.forEach(c => votes[c.id] = []);
try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); C.forEach(c => { if (Array.isArray(s[c.id])) votes[c.id] = s[c.id].filter(k => byId[k] && byId[k].el); }); } catch (e) {}
let cur = "global";

function tabs() { $("tabs").innerHTML = C.map(c => `<button class="tab" role="tab" aria-selected="${c.id == cur}" data-c="${c.id}">${c.t} <small>${votes[c.id].length}/${c.n}</small></button>`).join(""); }
$("tabs").addEventListener("click", e => { const b = e.target.closest(".tab"); if (b) { cur = b.dataset.c; board(); } });
function board() {
  tabs();
  const c = C.find(x => x.id == cur), v = votes[cur];
  $("rkTitle").textContent = c.t;
  $("rkHint").textContent = c.s + ". " + (v.length < c.n ? `Te faltan ${c.n - v.length} lugares.` : "Ranking completo.");
  $("slots").innerHTML = Array.from({length: c.n}, (_, i) => {
    const g = byId[v[i]];
    return g ? `<li class="slot full" style="${cv(g)}"><span class="pos">${i + 1}</span><span class="dot"></span><span class="nm">${g.t}</span><button class="ib" data-a="up" data-i="${i}" aria-label="Subir ${g.t}">▲${T}</button><button class="ib" data-a="dn" data-i="${i}" aria-label="Bajar ${g.t}">▼${T}</button><button class="ib" data-a="rm" data-i="${i}" aria-label="Quitar ${g.t}">✕${T}</button></li>`
      : `<li class="slot"><span class="pos">${i + 1}</span><span class="empty">Lugar libre</span></li>`;
  }).join("");
  $("pool").innerHTML = G.filter(g => g.el && c.f(g)).map(g => `<button class="pick" style="${cv(g)}" data-id="${g.id}" ${v.includes(g.id) || v.length >= c.n ? "disabled" : ""}><span class="dot"></span>${g.t}</button>`).join("");
}
function change() {
  board(); results();
  try { localStorage.setItem(KEY, JSON.stringify(votes)); $("save").textContent = "Guardado en este navegador ✓"; }
  catch (e) { $("save").textContent = "No se pudo guardar aquí. Usa “Copiar mi boleta” para no perderla."; }
}
$("pool").addEventListener("click", e => { const b = e.target.closest(".pick"); if (!b || b.disabled) return; votes[cur] = [...votes[cur], b.dataset.id]; change(); });
$("slots").addEventListener("click", e => {
  const b = e.target.closest(".ib"); if (!b) return;
  const i = +b.dataset.i, v = [...votes[cur]];
  if (b.dataset.a == "rm") v.splice(i, 1);
  else { const j = b.dataset.a == "up" ? i - 1 : i + 1; if (j < 0 || j >= v.length) return; [v[i], v[j]] = [v[j], v[i]]; }
  votes[cur] = v; change();
});
$("clear").addEventListener("click", () => { if (votes[cur].length) { votes[cur] = []; change(); } });
$("copy").addEventListener("click", async () => {
  const txt = "Mis Game Awards 2026\n\n" + C.map(c => `${c.t}\n` + (votes[c.id].length ? votes[c.id].map((k, i) => `${i + 1}. ${byId[k].t}`).join("\n") : "(sin votos)")).join("\n\n");
  try { await navigator.clipboard.writeText(txt); $("save").textContent = "Boleta copiada: pégala donde quieras."; }
  catch (e) { $("save").textContent = "Tu navegador no dejó copiar. Intenta de nuevo."; }
});

/* ---------- Resultados: boleta final, guardada el 27 de diciembre de 2026 ---------- */
const FINAL = {
  global: ["gta6", "oot", "galaxy", "spider", "tlou1", "oni", "gow", "astro", "pragmata", "ff7r"],
  ps5: ["gta6", "spider", "tlou1", "gow", "astro", "aom", "sekiro", "doom", "swzc", "kcd2"],
  sw2: ["oot", "galaxy", "oni", "pragmata", "pop", "ff7r", "splat", "tennis", "balatro", "acs"],
  historia: ["spider", "tlou1", "oot", "gow", "gta6"],
  rejugar: ["oot", "oni", "pragmata", "sekiro", "astro"],
  sorpresa: ["oot", "balatro", "pragmata", "doom", "aom"]
};
const opened = {};
function results() {
  $("rgrid").innerHTML = C.map(c => {
    const v = FINAL[c.id], w = byId[v[0]];
    if (!w) return `<div class="rc"><h3>${c.t}</h3><p class="none">Todavía sin votos en esta categoría.</p></div>`;
    const o = opened[c.id];
    return `<div class="rc" id="rc-${c.id}"><h3>${c.t}</h3><div class="win"><div class="flip ${o ? "open" : ""}"><div class="face back"><span>¿Quién gana?</span></div><div class="face front" style="${cv(w)}"><div><small>Ganador</small><b>${w.t}</b></div></div></div></div><ol class="rl ${o ? "" : "hide"}">${v.slice(1).map((k, i) => `<li><span class="n">${i + 2}</span>${byId[k].t}</li>`).join("")}</ol>${o ? "" : `<button class="rev" data-c="${c.id}">Revelar ganador</button>`}</div>`;
  }).join("");
}
$("rgrid").addEventListener("click", e => {
  const b = e.target.closest(".rev"); if (!b) return;
  const id = b.dataset.c; opened[id] = 1; results();
  const card = $("rc-" + id), g = byId[FINAL[id][0]], cols = [g.c1, g.c2, "#FFD25A", "#FF2E88"];
  for (let i = 0; i < 50; i++) {
    const s = document.createElement("span");
    s.className = "conf";
    s.style.cssText = `left:${rnd(0, 100)}%;background:${cols[i % 4]};animation-delay:${rnd(0, .4)}s`;
    card.appendChild(s); setTimeout(() => s.remove(), 2300);
  }
});

board(); results();
}
