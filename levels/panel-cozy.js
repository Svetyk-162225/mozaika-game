(function (global) {
  "use strict";

  var COZY_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="cwall" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#EFE4D6"/>',
        '<stop offset="100%" stop-color="#DFCBB5"/>',
      '</linearGradient>',
      '<linearGradient id="cfloor" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#B07A49"/>',
        '<stop offset="100%" stop-color="#8B5A3C"/>',
      '</linearGradient>',
      '<radialGradient id="cglow" cx="50%" cy="50%" r="50%">',
        '<stop offset="0%" stop-color="#FFE787" stop-opacity="0.65"/>',
        '<stop offset="100%" stop-color="#FFE787" stop-opacity="0"/>',
      '</radialGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Тёплая стена, обои в полоску и деревянный пол
    '<rect width="300" height="214" fill="url(#cwall)"/>',
    '<g stroke="#D5BEA4" stroke-width="1" opacity="0.55">',
      '<line x1="30" y1="0" x2="30" y2="214"/><line x1="60" y1="0" x2="60" y2="214"/>',
      '<line x1="90" y1="0" x2="90" y2="214"/><line x1="120" y1="0" x2="120" y2="214"/>',
      '<line x1="150" y1="0" x2="150" y2="214"/><line x1="180" y1="0" x2="180" y2="214"/>',
      '<line x1="210" y1="0" x2="210" y2="214"/><line x1="240" y1="0" x2="240" y2="214"/>',
      '<line x1="270" y1="0" x2="270" y2="214"/>',
    '</g>',
    '<rect y="212" width="300" height="88" fill="url(#cfloor)"/>',
    '<rect y="208" width="300" height="6" fill="#7D4F32"/>',

    // Полка в верхней части (секторы 1-3)
    '<rect x="12" y="84" width="276" height="8" rx="2" fill="#8B5A3C"/>',

    // Сектор 1 (верх слева): Свеча в подсвечнике
    '<g transform="translate(52,56)">',
      '<circle cx="0" cy="-22" r="24" fill="url(#cglow)"/>',
      '<ellipse cx="0" cy="-24" rx="5" ry="9" fill="#F5C542"/>',
      '<ellipse cx="0" cy="-22" rx="2.5" ry="5" fill="#E88B38"/>',
      '<rect x="-9" y="-14" width="18" height="36" rx="3" fill="#FAF6EB"/>',
      '<rect x="-18" y="20" width="36" height="8" rx="3" fill="#C98A2B"/>',
    '</g>',

    // Сектор 2 (верх центр): Настенные часы
    '<g transform="translate(150,48)">',
      '<circle cx="0" cy="0" r="26" fill="#8B5A3C"/>',
      '<circle cx="0" cy="0" r="20" fill="#FAF6EB"/>',
      '<line x1="0" y1="0" x2="0" y2="-13" stroke="#3B4D59" stroke-width="3" stroke-linecap="round"/>',
      '<line x1="0" y1="0" x2="11" y2="2" stroke="#3B4D59" stroke-width="3" stroke-linecap="round"/>',
      '<circle cx="0" cy="0" r="2.8" fill="#D94E4E"/>',
    '</g>',

    // Сектор 3 (верх справа): Клубок пряжи со спицами
    '<g transform="translate(248,58)">',
      '<line x1="-26" y1="-26" x2="22" y2="22" stroke="#8B5A3C" stroke-width="3.5" stroke-linecap="round"/>',
      '<line x1="26" y1="-26" x2="-22" y2="22" stroke="#8B5A3C" stroke-width="3.5" stroke-linecap="round"/>',
      '<circle cx="-26" cy="-26" r="4" fill="#D94E4E"/><circle cx="26" cy="-26" r="4" fill="#D94E4E"/>',
      '<circle cx="0" cy="2" r="22" fill="#E87A90"/>',
      '<path d="M-16 -8 Q0 -2 16 -10 M-20 4 Q0 12 20 2 M-14 14 Q0 18 14 12" fill="none" stroke="#C95972" stroke-width="2.2"/>',
    '</g>',

    // Сектор 4 (середина слева): Настольная лампа
    '<g transform="translate(52,154)">',
      '<circle cx="0" cy="-16" r="44" fill="url(#cglow)"/>',
      '<rect x="-4" y="-4" width="8" height="36" fill="#8B5A3C"/>',
      '<ellipse cx="0" cy="34" rx="18" ry="6" fill="#8B5A3C"/>',
      '<polygon points="-28,-4 -16,-36 16,-36 28,-4" fill="#F5C542"/>',
      '<rect x="-28" y="-8" width="56" height="5" fill="#E88B38"/>',
      '<line x1="12" y1="-4" x2="12" y2="12" stroke="#E88B38" stroke-width="2"/>',
      '<circle cx="12" cy="14" r="3" fill="#E88B38"/>',
    '</g>',

    // Сектор 5 (центр): Уютный котик
    '<g transform="translate(150,162)">',
      '<path d="M14 26 Q34 26 32 4 Q30 -6 24 -2" fill="none" stroke="#C79663" stroke-width="7" stroke-linecap="round"/>',
      '<ellipse cx="0" cy="10" rx="22" ry="22" fill="#D5A670"/>',
      '<circle cx="-2" cy="-14" r="16" fill="#D5A670"/>',
      '<polygon points="-16,-22 -12,-36 -2,-24" fill="#C79663"/>',
      '<polygon points="12,-22 8,-36 -2,-24" fill="#C79663"/>',
      '<circle cx="-8" cy="-15" r="2.3" fill="#3B4D59"/><circle cx="4" cy="-15" r="2.3" fill="#3B4D59"/>',
      '<polygon points="-2,-11 2,-11 0,-8" fill="#E87A90"/>',
      '<ellipse cx="-8" cy="28" rx="6" ry="4" fill="#FAF6EB"/><ellipse cx="8" cy="28" rx="6" ry="4" fill="#FAF6EB"/>',
    '</g>',

    // Сектор 6 (середина справа): Фикус в красном горшке
    '<g transform="translate(248,158)">',
      '<line x1="0" y1="0" x2="0" y2="-22" stroke="#7C4E32" stroke-width="5"/>',
      '<ellipse cx="-16" cy="-22" rx="12" ry="7" transform="rotate(-24 -16 -22)" fill="#4E8C57"/>',
      '<ellipse cx="16" cy="-22" rx="12" ry="7" transform="rotate(24 16 -22)" fill="#4E8C57"/>',
      '<ellipse cx="0" cy="-34" rx="13" ry="9" fill="#5BA460"/>',
      '<ellipse cx="-10" cy="-10" rx="10" ry="6" transform="rotate(-12 -10 -10)" fill="#3E7C48"/>',
      '<ellipse cx="10" cy="-10" rx="10" ry="6" transform="rotate(12 10 -10)" fill="#3E7C48"/>',
      '<polygon points="-20,4 20,4 14,34 -14,34" fill="#D94E4E"/>',
      '<rect x="-23" y="-1" width="46" height="8" rx="3" fill="#C43B3B"/>',
    '</g>',

    // Сектор 7 (низ слева): Открытая книга с закладкой
    '<g transform="translate(54,254)">',
      '<rect x="-32" y="-14" width="64" height="36" rx="4" fill="#7D4F32"/>',
      '<rect x="-28" y="-18" width="27" height="34" rx="2" fill="#FAF6EB"/>',
      '<rect x="1" y="-18" width="27" height="34" rx="2" fill="#F2E8D5"/>',
      '<g stroke="#C7B7A2" stroke-width="2">',
        '<line x1="-22" y1="-10" x2="-7" y2="-10"/><line x1="-22" y1="-2" x2="-7" y2="-2"/><line x1="-22" y1="6" x2="-7" y2="6"/>',
        '<line x1="7" y1="-10" x2="22" y2="-10"/><line x1="7" y1="-2" x2="22" y2="-2"/><line x1="7" y1="6" x2="22" y2="6"/>',
      '</g>',
      '<polygon points="-2,16 5,16 5,32 1.5,27 -2,32" fill="#D94E4E"/>',
    '</g>',

    // Сектор 8 (низ центр): Вышитая подушка с кисточками
    '<g transform="translate(150,254)">',
      '<rect x="-28" y="-24" width="56" height="48" rx="12" fill="#E87A90"/>',
      '<rect x="-18" y="-14" width="36" height="28" rx="6" fill="none" stroke="#F5C542" stroke-width="3"/>',
      '<polygon points="0,-9 9,0 0,9 -9,0" fill="#FAF6EB"/>',
      '<circle cx="-28" cy="-24" r="5" fill="#E88B38"/><circle cx="28" cy="-24" r="5" fill="#E88B38"/>',
      '<circle cx="-28" cy="24" r="5" fill="#E88B38"/><circle cx="28" cy="24" r="5" fill="#E88B38"/>',
    '</g>',

    // Сектор 9 (низ справа): Старинный граммофон
    '<g transform="translate(248,256)">',
      '<rect x="-26" y="6" width="52" height="22" rx="3" fill="#7D4F32"/>',
      '<rect x="-20" y="12" width="40" height="10" rx="2" fill="#9E6A44"/>',
      '<rect x="-22" y="1" width="44" height="5" rx="2" fill="#3B4D59"/>',
      '<path d="M10 1 Q14 -16 0 -22" fill="none" stroke="#D9A034" stroke-width="5" stroke-linecap="round"/>',
      '<polygon points="0,-22 -24,-36 -18,-8" fill="#F5C542"/>',
      '<ellipse cx="-21" cy="-22" rx="6" ry="15" transform="rotate(-10 -21 -22)" fill="#D9A034"/>',
    '</g>',

    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ].join("");

  var PANEL_PUZZLES = [
    {
      "id": "cozy-v1-1",
      "size": "10×10",
      "name": "Свеча",
      "bg": "#EFE5D8",
      "rows": [
        "....oo....",
        "...oyyo...",
        "....oo....",
        "...wwww...",
        "...wwww...",
        "...wwww...",
        "...wwww...",
        "..bwwwwb..",
        "bbbbbbbbbb",
        ".bbbbbbbb."
      ],
      "d": 1
    },
    {
      "id": "cozy-v1-2",
      "size": "10×10",
      "name": "Часы",
      "bg": "#F2E9DD",
      "rows": [
        ".bb....bb.",
        "..bbbbbb..",
        ".bb.dd.bb.",
        "bbb.dd.bbb",
        "bbb.dd.bbb",
        "bbb.ddddbb",
        "bbb....bbb",
        ".bb....bb.",
        "..bbbbbb..",
        "..bb..bb.."
      ],
      "d": 1
    },
    {
      "id": "cozy-v1-3",
      "size": "10×10",
      "name": "Клубок",
      "bg": "#F6EAE6",
      "rows": [
        "bb......bb",
        ".b.pppp.b.",
        "..bppppb..",
        ".pppppppp.",
        "pppp..pppp",
        "ppp.pp.ppp",
        "pppp..pppp",
        ".pppppppp.",
        "..pppppp..",
        "....pp...."
      ],
      "d": 1
    },
    {
      "id": "cozy-v1-4",
      "size": "10×10",
      "name": "Лампа",
      "bg": "#EFE5D8",
      "rows": [
        "...yyyy...",
        "..yyyyyy..",
        ".yyyyyyyy.",
        "yyyyyyyyyy",
        "oooooooooo",
        "....bb..o.",
        "....bb..o.",
        "....bb....",
        "...bbbb...",
        "..bbbbbb.."
      ],
      "d": 1
    },
    {
      "id": "cozy-v1-5",
      "size": "10×10",
      "name": "Котик",
      "bg": "#F3EADF",
      "rows": [
        ".t....t...",
        ".tt..tt...",
        ".tttttt...",
        ".tdttdt...",
        ".tttttt..t",
        "..tttt..tt",
        ".tttttt..t",
        ".ttttttt.t",
        "ttttttttt.",
        "..tt..tt.."
      ],
      "d": 2
    },
    {
      "id": "cozy-v1-6",
      "size": "10×10",
      "name": "Фикус",
      "bg": "#EEF1E6",
      "rows": [
        "...gggg...",
        ".gg.gg.gg.",
        "ggg.gg.ggg",
        ".gggggggg.",
        "...gggg...",
        "....bb....",
        ".rrrrrrrr.",
        "..rrrrrr..",
        "..rrrrrr..",
        "...rrrr..."
      ],
      "d": 1
    },
    {
      "id": "cozy-v1-7",
      "size": "10×10",
      "name": "Книга",
      "bg": "#EFE7DC",
      "rows": [
        "..ww..ww..",
        ".w.w..w.w.",
        "wwww..wwww",
        "ww.wwww.ww",
        "wwww..wwww",
        "ww.wwww.ww",
        "wwwwwwwwww",
        "bbbbbbbbbb",
        "....rr....",
        "....r....."
      ],
      "d": 1
    },
    {
      "id": "cozy-v1-8",
      "size": "10×10",
      "name": "Подушка",
      "bg": "#F5ECE8",
      "rows": [
        "o........o",
        "oo.pppp.oo",
        ".pppppppp.",
        ".pp.yy.pp.",
        ".ppy..ypp.",
        ".ppy..ypp.",
        ".pp.yy.pp.",
        ".pppppppp.",
        "oo.pppp.oo",
        "o........o"
      ],
      "d": 2
    },
    {
      "id": "cozy-v1-9",
      "size": "10×10",
      "name": "Граммофон",
      "bg": "#EFE6D8",
      "rows": [
        "....yyy...",
        "...yyyyy..",
        "..yyy.yyy.",
        "..yyyyyyy.",
        "...yyyy...",
        ".....yy...",
        ".dddddy...",
        "bbbbbbbbbb",
        "bbbbyybbbb",
        ".bbbbbbbb."
      ],
      "d": 2
    }
  ];

  if (global.MOZAIKA_DATA && Array.isArray(global.MOZAIKA_DATA.PANELS)) {
    global.MOZAIKA_DATA.PANELS.push({
      id: "cozy",
      title: "Уютный уголок",
      art: "data:image/svg+xml," + encodeURIComponent(COZY_SVG),
      puzzles: PANEL_PUZZLES
    });
  }
})(window);
