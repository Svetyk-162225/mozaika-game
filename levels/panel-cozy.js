(function (global) {
  "use strict";

  var COZY_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="cwall" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#F2E7D8"/>',
        '<stop offset="100%" stop-color="#DEC6AA"/>',
      '</linearGradient>',
      '<linearGradient id="cfloor" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#B37D4C"/>',
        '<stop offset="100%" stop-color="#7F4F30"/>',
      '</linearGradient>',
      '<linearGradient id="cnight" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#223B5E"/>',
        '<stop offset="100%" stop-color="#4A729C"/>',
      '</linearGradient>',
      '<radialGradient id="cglow" cx="50%" cy="50%" r="50%">',
        '<stop offset="0%" stop-color="#FFE680" stop-opacity="0.55"/>',
        '<stop offset="100%" stop-color="#FFE680" stop-opacity="0"/>',
      '</radialGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Стена с обоями в полоску, плинтус и деревянный пол
    '<rect width="300" height="218" fill="url(#cwall)"/>',
    '<g stroke="#D4BBA0" stroke-width="1" opacity="0.5">',
      '<line x1="25" y1="0" x2="25" y2="218"/><line x1="50" y1="0" x2="50" y2="218"/>',
      '<line x1="75" y1="0" x2="75" y2="218"/><line x1="100" y1="0" x2="100" y2="218"/>',
      '<line x1="125" y1="0" x2="125" y2="218"/><line x1="150" y1="0" x2="150" y2="218"/>',
      '<line x1="175" y1="0" x2="175" y2="218"/><line x1="200" y1="0" x2="200" y2="218"/>',
      '<line x1="225" y1="0" x2="225" y2="218"/><line x1="250" y1="0" x2="250" y2="218"/>',
      '<line x1="275" y1="0" x2="275" y2="218"/>',
    '</g>',
    '<rect y="216" width="300" height="84" fill="url(#cfloor)"/>',
    '<rect y="212" width="300" height="6" fill="#7D4F32"/>',
    '<g stroke="#8F5D38" stroke-width="1.5" opacity="0.5">',
      '<line x1="0" y1="242" x2="300" y2="242"/><line x1="0" y1="270" x2="300" y2="270"/>',
    '</g>',

    // Вечернее окно слева-сверху со шторами и месяцем
    '<g>',
      '<rect x="18" y="18" width="96" height="106" rx="3" fill="url(#cnight)" stroke="#FAF6EB" stroke-width="5"/>',
      '<path d="M52 40 A11 11 0 1 0 52 60 A8 8 0 1 1 52 40 Z" fill="#FAD24B"/>',
      '<circle cx="76" cy="40" r="1.8" fill="#FFFDF6"/><circle cx="92" cy="54" r="1.5" fill="#FFFDF6"/>',
      '<circle cx="42" cy="76" r="1.4" fill="#FFFDF6"/>',
      '<line x1="66" y1="18" x2="66" y2="124" stroke="#FAF6EB" stroke-width="4"/>',
      '<line x1="18" y1="72" x2="114" y2="72" stroke="#FAF6EB" stroke-width="4"/>',
      // Шторы и карниз
      '<rect x="8" y="12" width="116" height="5" rx="2.5" fill="#7D4F32"/>',
      '<path d="M12 17 H36 Q28 72 18 134 H10 Z" fill="#C95E74"/>',
      '<path d="M120 17 H96 Q104 72 114 134 H122 Z" fill="#C95E74"/>',
      '<rect x="12" y="124" width="108" height="7" rx="2" fill="#FAF6EB"/>',
    '</g>',

    // Настенные часы и книжная полка в верхней части (центр и право)
    '<g transform="translate(166,52)">',
      '<circle cx="0" cy="0" r="24" fill="#8B5A3C"/>',
      '<circle cx="0" cy="0" r="18" fill="#FAF6EB"/>',
      '<line x1="0" y1="0" x2="0" y2="-11" stroke="#3B4D59" stroke-width="2.8" stroke-linecap="round"/>',
      '<line x1="0" y1="0" x2="9" y2="2" stroke="#3B4D59" stroke-width="2.8" stroke-linecap="round"/>',
      '<circle cx="0" cy="0" r="2.4" fill="#D94E4E"/>',
    '</g>',
    '<g>',
      '<rect x="212" y="82" width="76" height="7" rx="2" fill="#8B5A3C"/>',
      '<rect x="220" y="54" width="9" height="28" rx="1" fill="#4E8BB8"/>',
      '<rect x="230" y="58" width="8" height="24" rx="1" fill="#D94E4E"/>',
      '<rect x="239" y="52" width="9" height="30" rx="1" fill="#4E8C57"/>',
      '<rect x="250" y="60" width="8" height="22" rx="1" fill="#E88B38"/>',
      '<polygon points="262,82 272,56 280,59 270,82" fill="#C95E74"/>',
    '</g>',

    // Овальный вязаный ковёр на полу
    '<ellipse cx="146" cy="264" rx="116" ry="28" fill="#E6D5B8" stroke="#C98A5B" stroke-width="4"/>',
    '<ellipse cx="146" cy="264" rx="92" ry="19" fill="none" stroke="#D96E6E" stroke-width="3" stroke-dasharray="10 6"/>',

    // Высокий торшер слева (проходит через сектора 4 и 7)
    '<g>',
      '<circle cx="48" cy="144" r="56" fill="url(#cglow)"/>',
      '<rect x="44" y="148" width="7" height="104" fill="#7D4F32"/>',
      '<ellipse cx="47.5" cy="252" rx="18" ry="5" fill="#7D4F32"/>',
      '<polygon points="22,150 32,116 63,116 73,150" fill="#F5C542"/>',
      '<rect x="22" y="145" width="51" height="5" fill="#E88B38"/>',
      '<line x1="56" y1="150" x2="56" y2="166" stroke="#E88B38" stroke-width="2"/>',
      '<circle cx="56" cy="168" r="2.8" fill="#E88B38"/>',
    '</g>',

    // Деревянный столик слева с книгой и свечой
    '<g>',
      '<rect x="22" y="204" width="60" height="7" rx="2" fill="#8B5A3C"/>',
      '<rect x="28" y="211" width="6" height="48" fill="#7D4F32"/>',
      '<rect x="70" y="211" width="6" height="48" fill="#7D4F32"/>',
      '<rect x="28" y="238" width="48" height="4" fill="#7D4F32"/>',
      // Открытая книга на столике
      '<rect x="28" y="196" width="32" height="8" rx="1" fill="#7D4F32"/>',
      '<path d="M29 196 Q37 190 44 196 Q51 190 59 196 Z" fill="#FAF6EB"/>',
      '<rect x="43" y="198" width="3" height="10" fill="#D94E4E"/>',
      // Свеча на столике
      '<ellipse cx="70" cy="176" rx="3.5" ry="6" fill="#F5C542"/>',
      '<rect x="65" y="182" width="10" height="19" rx="2" fill="#FAF6EB"/>',
      '<rect x="61" y="200" width="18" height="4" rx="2" fill="#C98A2B"/>',
    '</g>',

    // Большое уютное кресло в центре (сектора 5 и 8)
    '<g>',
      '<ellipse cx="148" cy="252" rx="54" ry="9" fill="#5A3722" opacity="0.32"/>',
      // Ножки
      '<rect x="108" y="236" width="8" height="18" rx="2" fill="#6E442B"/>',
      '<rect x="180" y="236" width="8" height="18" rx="2" fill="#6E442B"/>',
      // Спинка кресла
      '<rect x="102" y="126" width="92" height="88" rx="20" fill="#A64B63"/>',
      '<rect x="110" y="134" width="76" height="72" rx="14" fill="#BA5B73"/>',
      // Вышитая подушка в левом углу кресла
      '<g transform="translate(124,186) rotate(-14)">',
        '<rect x="-15" y="-14" width="30" height="28" rx="6" fill="#F5C542" stroke="#E88B38" stroke-width="2"/>',
        '<polygon points="0,-7 7,0 0,7 -7,0" fill="#FAF6EB"/>',
      '</g>',
      // Сиденье и подлокотники
      '<rect x="98" y="196" width="100" height="36" rx="10" fill="#A64B63"/>',
      '<rect x="92" y="172" width="20" height="68" rx="10" fill="#8E3B52"/>',
      '<rect x="184" y="172" width="20" height="68" rx="10" fill="#8E3B52"/>',
      '<rect x="108" y="198" width="80" height="14" rx="6" fill="#C96D84"/>',
    '</g>',

    // Рыжий котик, устроившийся в кресле
    '<g transform="translate(158,184)">',
      '<path d="M12 18 Q26 16 24 0 Q22 -6 17 -3" fill="none" stroke="#C79663" stroke-width="6" stroke-linecap="round"/>',
      '<ellipse cx="0" cy="8" rx="17" ry="15" fill="#E0A563"/>',
      '<circle cx="-4" cy="-10" r="12" fill="#E0A563"/>',
      '<polygon points="-14,-16 -12,-28 -4,-18" fill="#C78A4B"/>',
      '<polygon points="6,-16 4,-28 -3,-18" fill="#C78A4B"/>',
      '<circle cx="-8" cy="-11" r="1.8" fill="#3B4D59"/><circle cx="0" cy="-11" r="1.8" fill="#3B4D59"/>',
      '<polygon points="-4,-8 -2,-8 -3,-6" fill="#E87A90"/>',
      '<ellipse cx="-7" cy="20" rx="5" ry="3" fill="#FAF6EB"/><ellipse cx="6" cy="20" rx="5" ry="3" fill="#FAF6EB"/>',
    '</g>',

    // Клубок пряжи со спицами на ковре перед креслом (нитка тянется вверх)
    '<g>',
      '<path d="M116 254 Q130 236 144 218" fill="none" stroke="#E87A90" stroke-width="2.2" stroke-linecap="round"/>',
      '<g transform="translate(106,262)">',
        '<line x1="-18" y1="-14" x2="18" y2="14" stroke="#8B5A3C" stroke-width="2.8" stroke-linecap="round"/>',
        '<line x1="18" y1="-14" x2="-18" y2="14" stroke="#8B5A3C" stroke-width="2.8" stroke-linecap="round"/>',
        '<circle cx="-18" cy="-14" r="3" fill="#D94E4E"/><circle cx="18" cy="-14" r="3" fill="#D94E4E"/>',
        '<circle cx="0" cy="0" r="14" fill="#E87A90"/>',
        '<path d="M-10 -5 Q0 0 10 -6 M-12 3 Q0 8 12 2" fill="none" stroke="#C95972" stroke-width="1.8"/>',
      '</g>',
    '</g>',

    // Тумба справа с граммофоном и высоким фикусом (сектора 6 и 9)
    '<g>',
      '<rect x="210" y="188" width="76" height="62" rx="3" fill="#8B5A3C"/>',
      '<rect x="216" y="196" width="64" height="22" rx="2" fill="#A67048"/>',
      '<rect x="216" y="222" width="64" height="22" rx="2" fill="#A67048"/>',
      '<circle cx="248" cy="207" r="2.6" fill="#F5C542"/><circle cx="248" cy="233" r="2.6" fill="#F5C542"/>',
      '<rect x="214" y="250" width="7" height="10" fill="#6E442B"/>',
      '<rect x="275" y="250" width="7" height="10" fill="#6E442B"/>',
      // Граммофон на тумбе
      '<g transform="translate(242,174)">',
        '<rect x="-20" y="2" width="40" height="12" rx="2" fill="#6E442B"/>',
        '<rect x="-17" y="-2" width="34" height="4" rx="1.5" fill="#3B4D59"/>',
        '<path d="M8 -2 Q12 -15 0 -20" fill="none" stroke="#D9A034" stroke-width="4" stroke-linecap="round"/>',
        '<polygon points="0,-20 -22,-32 -16,-8" fill="#F5C542"/>',
        '<ellipse cx="-19" cy="-20" rx="5" ry="12" transform="rotate(-10 -19 -20)" fill="#D9A034"/>',
      '</g>',
      // Высокий фикус в горшке справа на полу
      '<g transform="translate(274,238)">',
        '<line x1="0" y1="0" x2="0" y2="-48" stroke="#6E442B" stroke-width="4.5"/>',
        '<ellipse cx="-14" cy="-34" rx="11" ry="6" transform="rotate(-24 -14 -34)" fill="#4E8C57"/>',
        '<ellipse cx="10" cy="-38" rx="11" ry="6" transform="rotate(20 10 -38)" fill="#4E8C57"/>',
        '<ellipse cx="-12" cy="-52" rx="12" ry="7" transform="rotate(-18 -12 -52)" fill="#5BA460"/>',
        '<ellipse cx="8" cy="-54" rx="11" ry="7" transform="rotate(22 8 -54)" fill="#5BA460"/>',
        '<ellipse cx="-2" cy="-64" rx="12" ry="8" fill="#3E7C48"/>',
        '<polygon points="-16,2 16,2 11,30 -11,30" fill="#D94E4E"/>',
        '<rect x="-18" y="-3" width="36" height="7" rx="2" fill="#C43B3B"/>',
      '</g>',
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
