(function (global) {
  "use strict";

  var PANEL_TITLE = "Уютный сад";

  var COLORS = {
    "y": "#F5C542", // солнечно-жёлтый
    "o": "#E88B38", // тёплый оранжевый
    "r": "#D94E4E", // яблочно-красный / крыша / ягоды
    "p": "#E87A90", // розовый
    "w": "#FAF6EB", // молочно-белый
    "g": "#4E8C57", // садовая зелень
    "b": "#8B5A3C", // коричневое дерево
    "t": "#C79663", // светлое дерево / стены / ножка
    "c": "#4E8BB8", // голубой (лейка)
    "s": "#7CC6E8", // светло-голубой (вода / блик)
    "d": "#3B4D59"  // графит (тельце бабочки)
  };

  var PANEL_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#8FD0EE"/>',
        '<stop offset="60%" stop-color="#CBEAF7"/>',
        '<stop offset="100%" stop-color="#E5F4E6"/>',
      '</linearGradient>',
      '<linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#7BBF6B"/>',
        '<stop offset="100%" stop-color="#4A8A50"/>',
      '</linearGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Небо и дальние холмы
    '<rect width="300" height="300" fill="url(#sky)"/>',
    '<path d="M0 148 Q75 124 155 142 T300 134 V300 H0 Z" fill="#95C97F"/>',
    '<path d="M0 162 Q100 148 200 160 T300 154 V300 H0 Z" fill="url(#meadow)"/>',

    // Сектор 1 (верх слева): Солнышко
    '<circle cx="46" cy="46" r="34" fill="#FFF0A8" opacity="0.55"/>',
    '<g stroke="#F09A3A" stroke-width="4" stroke-linecap="round">',
      '<line x1="46" y1="10" x2="46" y2="18"/>',
      '<line x1="46" y1="74" x2="46" y2="82"/>',
      '<line x1="10" y1="46" x2="18" y2="46"/>',
      '<line x1="74" y1="46" x2="82" y2="46"/>',
      '<line x1="20" y1="20" x2="26" y2="26"/>',
      '<line x1="66" y1="66" x2="72" y2="72"/>',
      '<line x1="72" y1="20" x2="66" y2="26"/>',
      '<line x1="26" y1="66" x2="20" y2="72"/>',
    '</g>',
    '<circle cx="46" cy="46" r="20" fill="#FAD24B"/>',
    '<circle cx="40" cy="40" r="6" fill="#FFF4B8" opacity="0.65"/>',

    // Облака (плавный переход между 1 и 2 сектором)
    '<g fill="#FFFDF6" opacity="0.9">',
      '<circle cx="96" cy="34" r="11"/><circle cx="110" cy="30" r="14"/><circle cx="126" cy="34" r="10"/>',
      '<rect x="94" y="34" width="34" height="10" rx="5"/>',
      '<circle cx="164" cy="24" r="9"/><circle cx="176" cy="22" r="11"/><circle cx="188" cy="26" r="8"/>',
      '<rect x="162" y="25" width="28" height="8" rx="4"/>',
    '</g>',

    // Сектор 2 (верх центр): Бабочка
    '<g transform="translate(150,64)">',
      '<ellipse cx="-15" cy="-8" rx="14" ry="11" transform="rotate(-20 -15 -8)" fill="#EC8B37"/>',
      '<ellipse cx="15" cy="-8" rx="14" ry="11" transform="rotate(20 15 -8)" fill="#EC8B37"/>',
      '<circle cx="-15" cy="-8" r="5" fill="#F8D254"/>',
      '<circle cx="15" cy="-8" r="5" fill="#F8D254"/>',
      '<ellipse cx="-11" cy="8" rx="10" ry="8" transform="rotate(15 -11 8)" fill="#E77B90"/>',
      '<ellipse cx="11" cy="8" rx="10" ry="8" transform="rotate(-15 11 8)" fill="#E77B90"/>',
      '<rect x="-3" y="-12" width="6" height="26" rx="3" fill="#3B4D59"/>',
      '<path d="M-2 -11 Q-8 -21 -12 -20 M2 -11 Q8 -21 12 -20" fill="none" stroke="#3B4D59" stroke-width="2" stroke-linecap="round"/>',
    '</g>',

    // Сектор 6 (фон): Ствол и ветка яблони
    '<path d="M244 102 Q252 162 240 232 H274 Q264 162 268 102 Z" fill="#7C5035"/>',
    '<path d="M246 138 Q226 134 210 144" fill="none" stroke="#7C5035" stroke-width="8" stroke-linecap="round"/>',
    '<path d="M254 128 V218 M262 142 V222" stroke="#623D27" stroke-width="2" opacity="0.5"/>',

    // Сектор 3 (верх справа): Крона яблони и яблоки
    '<g>',
      '<circle cx="222" cy="56" r="34" fill="#3E7C48"/>',
      '<circle cx="262" cy="44" r="42" fill="#4C9154"/>',
      '<circle cx="290" cy="74" r="34" fill="#3E7C48"/>',
      '<circle cx="246" cy="82" r="34" fill="#5BA460"/>',
      '<circle cx="212" cy="88" r="22" fill="#5BA460"/>',
      '<g fill="#D94545">',
        '<circle cx="224" cy="46" r="8"/><circle cx="264" cy="34" r="9"/>',
        '<circle cx="282" cy="68" r="8"/><circle cx="244" cy="76" r="9"/>',
        '<circle cx="214" cy="82" r="7"/>',
      '</g>',
      '<g fill="#FFF5E6" opacity="0.7">',
        '<circle cx="221" cy="43" r="2.2"/><circle cx="261" cy="31" r="2.5"/>',
        '<circle cx="279" cy="65" r="2.2"/><circle cx="241" cy="73" r="2.5"/>',
        '<circle cx="212" cy="80" r="2"/>',
      '</g>',
    '</g>',

    // Сектор 5 и 8 (центр и низ центр): Садовая дорожка
    '<path d="M72 192 Q132 194 146 232 T138 300 H196 Q194 234 164 190 Q144 166 106 168 Z" fill="#DEC69E"/>',
    '<g fill="#C9AD81" opacity="0.75">',
      '<ellipse cx="122" cy="182" rx="12" ry="5"/>',
      '<ellipse cx="150" cy="208" rx="14" ry="6"/>',
      '<ellipse cx="164" cy="242" rx="16" ry="7"/>',
      '<ellipse cx="166" cy="278" rx="18" ry="8"/>',
    '</g>',

    // Сектор 4 (середина слева): Уютный домик и заборчик
    '<g>',
      '<g fill="#E7D3B0" stroke="#B69365" stroke-width="1">',
        '<rect x="86" y="162" width="6" height="24" rx="1"/>',
        '<rect x="95" y="162" width="6" height="24" rx="1"/>',
        '<rect x="104" y="162" width="6" height="24" rx="1"/>',
        '<rect x="84" y="169" width="28" height="3"/>',
        '<rect x="84" y="179" width="28" height="3"/>',
      '</g>',
      '<rect x="65" y="104" width="12" height="24" fill="#8B5A3C"/>',
      '<circle cx="72" cy="96" r="5" fill="#FFFDF6" opacity="0.75"/>',
      '<circle cx="79" cy="88" r="7" fill="#FFFDF6" opacity="0.6"/>',
      '<rect x="16" y="138" width="68" height="54" fill="#EBD0A4"/>',
      '<polygon points="8,142 50,104 92,142" fill="#CA4C3E"/>',
      '<polygon points="14,140 50,109 86,140" fill="#D95B4B"/>',
      '<rect x="24" y="150" width="20" height="20" fill="#8ED0EE" stroke="#7D4F32" stroke-width="2.5"/>',
      '<line x1="34" y1="150" x2="34" y2="170" stroke="#7D4F32" stroke-width="2"/>',
      '<line x1="24" y1="160" x2="44" y2="160" stroke="#7D4F32" stroke-width="2"/>',
      '<rect x="54" y="152" width="20" height="40" rx="2" fill="#8B5A3C"/>',
      '<circle cx="69" cy="173" r="2.2" fill="#F5C542"/>',
    '</g>',

    // Сектор 5 (центр): Лейка
    '<g transform="translate(132,140)">',
      '<path d="M12 10 Q24 -6 36 10" fill="none" stroke="#3D749E" stroke-width="4" stroke-linecap="round"/>',
      '<path d="M36 14 Q48 16 48 28 Q48 38 36 38" fill="none" stroke="#3D749E" stroke-width="4" stroke-linecap="round"/>',
      '<path d="M10 34 L-12 16" stroke="#4E8BB8" stroke-width="6" stroke-linecap="round"/>',
      '<ellipse cx="-14" cy="14" rx="4" ry="7" transform="rotate(-38 -14 14)" fill="#7CC6E8"/>',
      '<rect x="8" y="10" width="30" height="32" rx="4" fill="#4E8BB8"/>',
      '<rect x="13" y="15" width="5" height="20" rx="2" fill="#7CC6E8" opacity="0.65"/>',
      '<circle cx="-18" cy="28" r="2.5" fill="#7CC6E8"/>',
      '<circle cx="-12" cy="36" r="2.2" fill="#7CC6E8"/>',
    '</g>',

    // Сектор 6 (середина справа): Скворечник
    '<g transform="translate(212,134)">',
      '<rect x="6" y="18" width="28" height="32" rx="2" fill="#D5A670"/>',
      '<polygon points="0,20 20,2 40,20" fill="#CA4C3E"/>',
      '<circle cx="20" cy="30" r="6" fill="#3B2B22"/>',
      '<rect x="15" y="40" width="10" height="3" rx="1.5" fill="#7C5035"/>',
    '</g>',

    // Сектор 7 (низ слева): Клумба с ромашками
    '<g>',
      '<path d="M0 248 Q45 232 98 252 V300 H0 Z" fill="#3E7C48"/>',
      '<path d="M48 295 V248 M22 296 Q24 278 22 268 M78 296 Q76 280 78 268" stroke="#64A862" stroke-width="3" fill="none"/>',
      '<g transform="translate(48,244)">',
        '<ellipse cx="0" cy="-14" rx="5" ry="9" fill="#FAF6EB"/>',
        '<ellipse cx="0" cy="14" rx="5" ry="9" fill="#FAF6EB"/>',
        '<ellipse cx="-14" cy="0" rx="9" ry="5" fill="#FAF6EB"/>',
        '<ellipse cx="14" cy="0" rx="9" ry="5" fill="#FAF6EB"/>',
        '<ellipse cx="-10" cy="-10" rx="6" ry="6" fill="#FAF6EB"/>',
        '<ellipse cx="10" cy="-10" rx="6" ry="6" fill="#FAF6EB"/>',
        '<ellipse cx="-10" cy="10" rx="6" ry="6" fill="#FAF6EB"/>',
        '<ellipse cx="10" cy="10" rx="6" ry="6" fill="#FAF6EB"/>',
        '<circle cx="0" cy="0" r="8" fill="#F5C542"/>',
      '</g>',
      '<g transform="translate(22,266) scale(0.62)">',
        '<circle cx="0" cy="-12" r="6" fill="#FAF6EB"/><circle cx="0" cy="12" r="6" fill="#FAF6EB"/>',
        '<circle cx="-12" cy="0" r="6" fill="#FAF6EB"/><circle cx="12" cy="0" r="6" fill="#FAF6EB"/>',
        '<circle cx="0" cy="0" r="7" fill="#F5C542"/>',
      '</g>',
      '<g transform="translate(78,268) scale(0.62)">',
        '<circle cx="0" cy="-12" r="6" fill="#FAF6EB"/><circle cx="0" cy="12" r="6" fill="#FAF6EB"/>',
        '<circle cx="-12" cy="0" r="6" fill="#FAF6EB"/><circle cx="12" cy="0" r="6" fill="#FAF6EB"/>',
        '<circle cx="0" cy="0" r="7" fill="#F5C542"/>',
      '</g>',
    '</g>',

    // Сектор 8 (низ центр): Клубника у дорожки
    '<g>',
      '<circle cx="118" cy="264" r="18" fill="#3D7B47"/>',
      '<circle cx="132" cy="276" r="16" fill="#4E8F56"/>',
      '<circle cx="192" cy="260" r="16" fill="#3D7B47"/>',
      '<g transform="translate(120,262)">',
        '<path d="M0 -8 C10 -8 12 4 0 14 C-12 4 -10 -8 0 -8 Z" fill="#D93E45"/>',
        '<path d="M-7 -8 L0 -4 L7 -8 L3 -11 L0 -8 L-3 -11 Z" fill="#64A862"/>',
        '<circle cx="-3" cy="0" r="1.2" fill="#F8DE7E"/><circle cx="3" cy="1" r="1.2" fill="#F8DE7E"/><circle cx="0" cy="6" r="1.2" fill="#F8DE7E"/>',
      '</g>',
      '<g transform="translate(142,276) scale(0.85)">',
        '<path d="M0 -8 C10 -8 12 4 0 14 C-12 4 -10 -8 0 -8 Z" fill="#D93E45"/>',
        '<path d="M-7 -8 L0 -4 L7 -8 Z" fill="#64A862"/>',
        '<circle cx="-3" cy="0" r="1.2" fill="#F8DE7E"/><circle cx="3" cy="2" r="1.2" fill="#F8DE7E"/>',
      '</g>',
      '<g transform="translate(190,260) scale(0.85)">',
        '<path d="M0 -8 C10 -8 12 4 0 14 C-12 4 -10 -8 0 -8 Z" fill="#D93E45"/>',
        '<path d="M-7 -8 L0 -4 L7 -8 Z" fill="#64A862"/>',
        '<circle cx="-2" cy="1" r="1.2" fill="#F8DE7E"/><circle cx="3" cy="2" r="1.2" fill="#F8DE7E"/>',
      '</g>',
    '</g>',

    // Сектор 9 (низ справа): Грибок под яблоней
    '<g>',
      '<path d="M204 256 Q254 242 300 256 V300 H204 Z" fill="#3E7C48"/>',
      '<path d="M245 256 L242 284 Q256 288 268 284 L265 256 Z" fill="#F4E5C8"/>',
      '<path d="M228 258 C228 232 282 232 282 258 Z" fill="#D6453D"/>',
      '<circle cx="242" cy="246" r="3.5" fill="#FFFDF5"/>',
      '<circle cx="256" cy="240" r="4" fill="#FFFDF5"/>',
      '<circle cx="268" cy="248" r="3.2" fill="#FFFDF5"/>',
      '<rect x="220" y="272" width="8" height="14" rx="2" fill="#F4E5C8"/>',
      '<path d="M212 274 C212 262 236 262 236 274 Z" fill="#D6453D"/>',
      '<circle cx="222" cy="268" r="2" fill="#FFFDF5"/>',
      '<circle cx="229" cy="270" r="1.8" fill="#FFFDF5"/>',
      '<path d="M236 286 L232 274 M272 286 L278 274 M286 288 L290 276" stroke="#6DB367" stroke-width="3" stroke-linecap="round"/>',
    '</g>',

    // Керамическая мозаичная сетка (шаг 10x10 — совпадает с секторами 100x100)
    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ].join("");

  var PANEL_ART = "data:image/svg+xml," + encodeURIComponent(PANEL_SVG);

  var PUZZLES = [
    {
      "id": "garden-v1-1",
      "size": "5×5",
      "name": "Солнышко",
      "bg": "#D9EFF8",
      "rows": [
        "o.o.o",
        ".yyy.",
        "oyyyo",
        ".yyy.",
        "o.o.o"
      ],
      "d": 0
    },
    {
      "id": "garden-v1-2",
      "size": "8×8",
      "name": "Бабочка",
      "bg": "#D9EFF8",
      "rows": [
        "..d..d..",
        "oo.dd.oo",
        "oyoddoyo",
        ".ooddoo.",
        "..oddo..",
        ".ppddpp.",
        ".p.dd.p.",
        "..p..p.."
      ],
      "d": 0
    },
    {
      "id": "garden-v1-3",
      "size": "8×8",
      "name": "Яблоко",
      "bg": "#D9EFF8",
      "rows": [
        "....b.gg",
        "...b.ggg",
        ".rr.rr..",
        "rrwrrrr.",
        "rrrrrrr.",
        "rrrrrrr.",
        ".rrrrr..",
        "..rrr..."
      ],
      "d": 0
    },
    {
      "id": "garden-v1-4",
      "size": "10×10",
      "name": "Домик",
      "bg": "#EBF3F7",
      "rows": [
        "....rr.b..",
        "...rrrrb..",
        "..rrrrrr..",
        ".rrrrrrrr.",
        "rrrrrrrrrr",
        ".tttttttt.",
        ".t..tt..t.",
        ".t..tt..t.",
        ".ttttt..t.",
        "gttttt..tg"
      ],
      "d": 1
    },
    {
      "id": "garden-v1-5",
      "size": "10×10",
      "name": "Лейка",
      "bg": "#EBF4FA",
      "rows": [
        ".....ccc..",
        "....c...c.",
        "sc..cccc..",
        "ccc.csccc.",
        "..c.cscc.c",
        "..cccccc.c",
        "s..ccccc.c",
        "s..ccccccc",
        "....cccc..",
        ".s..cccc.."
      ],
      "d": 1
    },
    {
      "id": "garden-v1-6",
      "size": "10×10",
      "name": "Скворечник",
      "bg": "#E8F3E8",
      "rows": [
        "....rr....",
        "...rrrr...",
        "..rrrrrr..",
        ".rrrrrrrr.",
        "rrttttttrr",
        "..tt..tt..",
        "..tt..tt..",
        "..tttttt..",
        ".bbttttbb.",
        "....bb...."
      ],
      "d": 1
    },
    {
      "id": "garden-v1-7",
      "size": "10×10",
      "name": "Ромашка",
      "bg": "#CBE4EE",
      "rows": [
        "....ww....",
        ".ww.ww.ww.",
        ".wwwyywww.",
        "ww.wyyw.ww",
        ".wwwyywww.",
        ".ww.ww.ww.",
        "....gg....",
        ".gg.gg.gg.",
        "..gggggg..",
        "....gg...."
      ],
      "d": 1
    },
    {
      "id": "garden-v1-8",
      "size": "10×10",
      "name": "Клубника",
      "bg": "#FAF2E1",
      "rows": [
        "....gg....",
        "..gggggg..",
        ".g.rggr.g.",
        "rrrrrrrrrr",
        "rr.rrrr.rr",
        "rrrrrrrrrr",
        ".rrr..rrr.",
        "..rrrrrr..",
        "...rrrr...",
        "....rr...."
      ],
      "d": 2
    },
    {
      "id": "garden-v1-9",
      "size": "10×10",
      "name": "Грибок",
      "bg": "#EBF3E6",
      "rows": [
        "...rrrr...",
        "..rrrrrr..",
        ".rr.rr.rr.",
        "rrrrrrrrrr",
        "r.rrrrrr.r",
        "rrrrrrrrrr",
        "....tt....",
        "...tttt...",
        ".g.tttt.g.",
        ".ggttttgg."
      ],
      "d": 2
    }
  ];

  global.MOZAIKA_DATA = {
    PANEL_TITLE: PANEL_TITLE,
    COLORS: COLORS,
    PANEL_ART: PANEL_ART,
    PUZZLES: PUZZLES
  };
})(window);
