(function (global) {
  "use strict";

  var WINTER_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#172B47"/>',
        '<stop offset="55%" stop-color="#294A74"/>',
        '<stop offset="100%" stop-color="#4A729E"/>',
      '</linearGradient>',
      '<linearGradient id="wsnow" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#F2F7FB"/>',
        '<stop offset="100%" stop-color="#C4DAEB"/>',
      '</linearGradient>',
      '<radialGradient id="lglow" cx="50%" cy="50%" r="50%">',
        '<stop offset="0%" stop-color="#FFE787" stop-opacity="0.72"/>',
        '<stop offset="55%" stop-color="#FFE787" stop-opacity="0.22"/>',
        '<stop offset="100%" stop-color="#FFE787" stop-opacity="0"/>',
      '</radialGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(18,28,42,0.2)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Вечернее небо, звёзды и месяц
    '<rect width="300" height="300" fill="url(#wsky)"/>',
    '<g transform="translate(46,44)">',
      '<circle cx="0" cy="0" r="28" fill="#FFE787" opacity="0.16"/>',
      '<path d="M8 -20 A22 22 0 1 0 8 20 A16 16 0 1 1 8 -20 Z" fill="#FAD24B"/>',
    '</g>',
    '<g fill="#FFF4B8">',
      '<polygon points="118,26 120,31 125,32 121,35 122,40 118,37 114,40 115,35 111,32 116,31"/>',
      '<polygon points="184,38 186,42 190,43 187,46 188,50 184,48 180,50 181,46 178,43 182,42"/>',
      '<circle cx="88" cy="24" r="1.8"/><circle cx="152" cy="20" r="2"/><circle cx="212" cy="22" r="1.6"/><circle cx="276" cy="34" r="2"/>',
    '</g>',

    // Дальний силуэт зимнего леса
    '<path d="M0 164 L18 134 L34 156 L52 126 L70 154 L94 130 L114 158 L142 136 L166 160 L196 132 L222 158 L254 136 L282 154 L300 140 V190 H0 Z" fill="#234166"/>',

    // Сугробы и протоптанная зимняя дорожка
    '<path d="M0 178 Q78 160 156 174 T300 166 V300 H0 Z" fill="#DCEAF4"/>',
    '<path d="M0 202 Q96 184 196 202 T300 192 V300 H0 Z" fill="url(#wsnow)"/>',
    '<path d="M128 192 Q154 218 132 252 T106 300 H176 Q178 256 162 222 Q152 200 140 190 Z" fill="#BDD4E6" opacity="0.7"/>',

    // Деревянный заборчик слева в снегу
    '<g>',
      '<rect x="0" y="176" width="84" height="5" fill="#7C5035"/>',
      '<rect x="0" y="190" width="84" height="5" fill="#7C5035"/>',
      '<rect x="12" y="168" width="8" height="36" rx="2" fill="#8B5A3C"/>',
      '<rect x="34" y="168" width="8" height="36" rx="2" fill="#8B5A3C"/>',
      '<rect x="56" y="168" width="8" height="36" rx="2" fill="#8B5A3C"/>',
      '<rect x="78" y="168" width="8" height="36" rx="2" fill="#8B5A3C"/>',
      '<path d="M10 169 Q16 164 22 169 M32 169 Q38 164 44 169 M54 169 Q60 164 66 169 M76 169 Q82 164 88 169" fill="none" stroke="#FAF6EB" stroke-width="3.5" stroke-linecap="round"/>',
    '</g>',

    // Заснеженная ветка слева со снегирём (сектора 4 и 1)
    '<g>',
      '<path d="M0 128 Q42 122 86 134" fill="none" stroke="#6E442B" stroke-width="7" stroke-linecap="round"/>',
      '<path d="M2 125 Q42 119 82 131" fill="none" stroke="#FAF6EB" stroke-width="3" stroke-linecap="round"/>',
      '<g transform="translate(54,108)">',
        '<polygon points="14,10 30,16 25,23 10,16" fill="#2E3D48"/>',
        '<ellipse cx="0" cy="5" rx="16" ry="13" fill="#D94545"/>',
        '<path d="M-14 0 C-12 -12 8 -12 16 2 C6 -2 -6 2 -14 0 Z" fill="#2E3D48"/>',
        '<circle cx="-7" cy="-7" r="9" fill="#2E3D48"/>',
        '<polygon points="-15,-7 -22,-4 -15,-1" fill="#E88B38"/>',
        '<circle cx="-10" cy="-8" r="1.8" fill="#FAF6EB"/><circle cx="-10.5" cy="-8" r="0.9" fill="#1A252E"/>',
      '</g>',
    '</g>',

    // Высокий уличный фонарь в центре (пересекает сектора 2, 5, 8)
    '<g transform="translate(122,126)">',
      '<circle cx="0" cy="-22" r="64" fill="url(#lglow)"/>',
      '<rect x="-4" y="0" width="8" height="104" fill="#263540"/>',
      '<rect x="-12" y="100" width="24" height="8" rx="3" fill="#263540"/>',
      '<polygon points="-14,-30 14,-30 10,2 -10,2" fill="#FFE787"/>',
      '<path d="M-14 -30 L14 -30 L10 2 L-10 2 Z" fill="none" stroke="#263540" stroke-width="3"/>',
      '<line x1="0" y1="-30" x2="0" y2="2" stroke="#263540" stroke-width="2"/>',
      '<polygon points="-20,-30 0,-46 20,-30" fill="#263540"/>',
      '<path d="M-16 -32 L0 -44 L16 -32" fill="none" stroke="#FAF6EB" stroke-width="3" stroke-linecap="round"/>',
    '</g>',

    // Высокая нарядная ель справа (пересекает сектора 3, 6, 9)
    '<g transform="translate(242,158)">',
      '<ellipse cx="0" cy="88" rx="46" ry="10" fill="#9BBAD1" opacity="0.55"/>',
      '<rect x="-9" y="64" width="18" height="24" fill="#6E442B"/>',
      '<polygon points="0,-102 -34,-46 34,-46" fill="#265E3D"/>',
      '<polygon points="0,-70 -44,-6 44,-6" fill="#2E7047"/>',
      '<polygon points="0,-34 -52,32 52,32" fill="#368052"/>',
      '<polygon points="0,4 -60,68 60,68" fill="#3E8F5C"/>',
      '<path d="M-24 -52 Q0 -44 24 -52 M-32 -12 Q0 -2 32 -12 M-40 26 Q0 36 40 26 M-48 62 Q0 72 48 62" fill="none" stroke="#FAF6EB" stroke-width="4.5" stroke-linecap="round"/>',
      '<circle cx="-10" cy="-32" r="4" fill="#D94E4E"/><circle cx="14" cy="-22" r="4" fill="#F5C542"/>',
      '<circle cx="-18" cy="10" r="4.5" fill="#F5C542"/><circle cx="18" cy="18" r="4.5" fill="#D94E4E"/>',
      '<circle cx="-24" cy="48" r="4.5" fill="#D94E4E"/><circle cx="12" cy="52" r="4.5" fill="#F5C542"/><circle cx="30" cy="44" r="4" fill="#7CC6E8"/>',
      '<polygon points="0,-116 4,-105 15,-105 6,-98 9,-88 0,-94 -9,-88 -6,-98 -15,-105 -4,-105" fill="#FAD24B"/>',
    '</g>',

    // Весёлый снеговик рядом с фонарём (сектора 5 и 8)
    '<g transform="translate(166,228)">',
      '<ellipse cx="0" cy="36" rx="28" ry="7" fill="#9BBAD1" opacity="0.6"/>',
      '<circle cx="0" cy="18" r="21" fill="#FAF6EB" stroke="#B7CFE0" stroke-width="2"/>',
      '<circle cx="0" cy="-7" r="15" fill="#FAF6EB" stroke="#B7CFE0" stroke-width="2"/>',
      '<circle cx="0" cy="-26" r="11" fill="#FAF6EB" stroke="#B7CFE0" stroke-width="2"/>',
      '<rect x="-13" y="-37" width="26" height="4" rx="2" fill="#2E3D48"/>',
      '<rect x="-8" y="-50" width="16" height="14" rx="2" fill="#2E3D48"/>',
      '<rect x="-11" y="-17" width="22" height="5.5" rx="2.5" fill="#D94E4E"/>',
      '<rect x="4" y="-15" width="5.5" height="14" rx="2" fill="#D94E4E"/>',
      '<circle cx="-4" cy="-29" r="1.6" fill="#2E3D48"/><circle cx="4" cy="-29" r="1.6" fill="#2E3D48"/>',
      '<polygon points="0,-26 11,-24 0,-22" fill="#E88B38"/>',
      '<circle cx="0" cy="-5" r="1.8" fill="#2E3D48"/><circle cx="0" cy="3" r="1.8" fill="#2E3D48"/>',
      '<path d="M-14 -7 L-28 -16 M14 -7 L28 -15" stroke="#7C5035" stroke-width="2.8" stroke-linecap="round"/>',
    '</g>',

    // Санки с подарком у подножия ели (сектор 9)
    '<g transform="translate(236,266)">',
      '<path d="M-32 14 H26 Q36 14 36 4" fill="none" stroke="#8B5A3C" stroke-width="4.5" stroke-linecap="round"/>',
      '<line x1="-20" y1="0" x2="-20" y2="14" stroke="#8B5A3C" stroke-width="3.5"/>',
      '<line x1="16" y1="0" x2="16" y2="14" stroke="#8B5A3C" stroke-width="3.5"/>',
      '<rect x="-28" y="-4" width="52" height="7" rx="3" fill="#B07A49"/>',
      '<rect x="-14" y="-26" width="24" height="22" rx="3" fill="#D94E4E"/>',
      '<rect x="-4" y="-26" width="4" height="22" fill="#F5C542"/>',
      '<rect x="-14" y="-17" width="24" height="4" fill="#F5C542"/>',
    '</g>',

    // Тёплая красная варежка на сугробе слева (сектор 7)
    '<g transform="translate(56,258) rotate(-18)">',
      '<ellipse cx="0" cy="24" rx="22" ry="6" fill="#9BBAD1" opacity="0.5"/>',
      '<rect x="-14" y="-16" width="28" height="36" rx="13" fill="#D94E4E"/>',
      '<ellipse cx="-16" cy="0" rx="9" ry="5.5" transform="rotate(-25 -16 0)" fill="#D94E4E"/>',
      '<rect x="-16" y="13" width="32" height="9" rx="3" fill="#FAF6EB"/>',
      '<rect x="-14" y="20" width="28" height="7" rx="2.5" fill="#4E8BB8"/>',
      '<circle cx="-3" cy="-3" r="2.5" fill="#FAF6EB"/><circle cx="5" cy="2" r="2.5" fill="#FAF6EB"/>',
    '</g>',

    // Падающие снежинки по всей картине
    '<g stroke="#FAF6EB" stroke-width="1.6" stroke-linecap="round" opacity="0.85">',
      '<g transform="translate(154,66)"><line x1="0" y1="-7" x2="0" y2="7"/><line x1="-7" y1="0" x2="7" y2="0"/><line x1="-5" y1="-5" x2="5" y2="5"/><line x1="5" y1="-5" x2="-5" y2="5"/></g>',
      '<g transform="translate(88,68) scale(0.75)"><line x1="0" y1="-7" x2="0" y2="7"/><line x1="-7" y1="0" x2="7" y2="0"/><line x1="-5" y1="-5" x2="5" y2="5"/><line x1="5" y1="-5" x2="-5" y2="5"/></g>',
    '</g>',
    '<g fill="#FAF6EB" opacity="0.8">',
      '<circle cx="26" cy="86" r="2"/><circle cx="192" cy="94" r="2.2"/><circle cx="96" cy="148" r="1.8"/>',
      '<circle cx="204" cy="144" r="2"/><circle cx="30" cy="220" r="2"/><circle cx="106" cy="236" r="1.8"/>',
    '</g>',

    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ].join("");

  var PANEL_PUZZLES = [
    {
      "id": "winter-v1-1",
      "size": "8×8",
      "name": "Месяц",
      "bg": "#233C5E",
      "rows": [
        "..yyyy..",
        ".yyyyy..",
        "yyyy..y.",
        "yyy..yyy",
        "yyy...y.",
        "yyyy....",
        ".yyyyy..",
        "..yyyy.."
      ],
      "d": 0
    },
    {
      "id": "winter-v1-2",
      "size": "8×8",
      "name": "Снежинка",
      "bg": "#2A476E",
      "rows": [
        "...ss...",
        ".s.ss.s.",
        ".ssssss.",
        "ssswwsss",
        "ssswwsss",
        ".ssssss.",
        ".s.ss.s.",
        "...ss..."
      ],
      "d": 0
    },
    {
      "id": "winter-v1-3",
      "size": "8×8",
      "name": "Звезда",
      "bg": "#233C5E",
      "rows": [
        "...yy...",
        "...yy...",
        ".yyyyyy.",
        "yyyyyyyy",
        ".yyyyyy.",
        "..yyyy..",
        ".yy..yy.",
        "yy....yy"
      ],
      "d": 0
    },
    {
      "id": "winter-v1-4",
      "size": "10×10",
      "name": "Снегирь",
      "bg": "#D9EAF5",
      "rows": [
        "....ddd...",
        "...ddwdd..",
        "..dddddd..",
        ".ooddrrdd.",
        "...drrrrd.",
        "...rrrrdd.",
        "....rrrddd",
        ".....d.ddd",
        "bbbbbbbbbb",
        "..bb..bb.."
      ],
      "d": 1
    },
    {
      "id": "winter-v1-5",
      "size": "10×10",
      "name": "Фонарь",
      "bg": "#284366",
      "rows": [
        "....dd....",
        "..dddddd..",
        "dddddddddd",
        "..d.yy.d..",
        "..dyyyyd..",
        "..dyyyyd..",
        "..dddddd..",
        "....dd....",
        "...dddd...",
        "wwddddddww"
      ],
      "d": 1
    },
    {
      "id": "winter-v1-6",
      "size": "10×10",
      "name": "Ёлочка",
      "bg": "#2E4D73",
      "rows": [
        "....yy....",
        "...gggg...",
        "..ggrggg..",
        "...gggg...",
        "..gggggg..",
        ".gggygggg.",
        "..gggggg..",
        ".ggrggggg.",
        "gggggggggg",
        "....bb...."
      ],
      "d": 1
    },
    {
      "id": "winter-v1-7",
      "size": "10×10",
      "name": "Варежка",
      "bg": "#D9EAF5",
      "rows": [
        "....rrr...",
        "...rrrrr..",
        "...rwrrr..",
        ".r.rrrrrr.",
        "rrrrrrrrrr",
        ".rrrrrrrr.",
        "...rrrrrr.",
        "...rrrrr..",
        "..wwwwwww.",
        "..ccccccc."
      ],
      "d": 1
    },
    {
      "id": "winter-v1-8",
      "size": "10×10",
      "name": "Снеговик",
      "bg": "#32547D",
      "rows": [
        "...dddd...",
        "..dddddd..",
        "...wwww...",
        "..wdwwdw..",
        "..wwwoww..",
        "..rrrrrr..",
        "b.wwwwww.b",
        ".bwwdwwwb.",
        "..wwwwww..",
        ".wwwwwwww."
      ],
      "d": 2
    },
    {
      "id": "winter-v1-9",
      "size": "10×10",
      "name": "Санки",
      "bg": "#32547D",
      "rows": [
        "...rrrr...",
        "...ryyr...",
        "...rrrr...",
        "..bbbbbb..",
        ".bbbbbbbb.",
        "..b....b..",
        "..b....b.b",
        "bbbbbbbbbb",
        ".bbbbbbbb.",
        "wwwwwwwwww"
      ],
      "d": 2
    }
  ];

  if (global.MOZAIKA_DATA && Array.isArray(global.MOZAIKA_DATA.PANELS)) {
    global.MOZAIKA_DATA.PANELS.push({
      id: "winter",
      title: "Зимний вечер",
      art: "data:image/svg+xml," + encodeURIComponent(WINTER_SVG),
      puzzles: PANEL_PUZZLES
    });
  }
})(window);
