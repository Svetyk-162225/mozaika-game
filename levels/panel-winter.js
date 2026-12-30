(function (global) {
  "use strict";

  var WINTER_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#1B3252"/>',
        '<stop offset="55%" stop-color="#2D4F7A"/>',
        '<stop offset="100%" stop-color="#4A729E"/>',
      '</linearGradient>',
      '<linearGradient id="wsnow" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#EEF5FA"/>',
        '<stop offset="100%" stop-color="#C9DDEC"/>',
      '</linearGradient>',
      '<radialGradient id="lglow" cx="50%" cy="50%" r="50%">',
        '<stop offset="0%" stop-color="#FFE787" stop-opacity="0.72"/>',
        '<stop offset="100%" stop-color="#FFE787" stop-opacity="0"/>',
      '</radialGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(18,28,42,0.2)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Вечернее небо и снежные сугробы
    '<rect width="300" height="300" fill="url(#wsky)"/>',
    '<path d="M0 176 Q80 158 160 174 T300 166 V300 H0 Z" fill="#D9E8F3"/>',
    '<path d="M0 198 Q95 182 195 198 T300 190 V300 H0 Z" fill="url(#wsnow)"/>',

    // Падающий снег
    '<g fill="#FAF6EB" opacity="0.75">',
      '<circle cx="24" cy="96" r="2"/><circle cx="88" cy="76" r="2.2"/><circle cx="118" cy="112" r="1.8"/>',
      '<circle cx="186" cy="88" r="2"/><circle cx="222" cy="114" r="2.2"/><circle cx="282" cy="104" r="1.8"/>',
      '<circle cx="18" cy="212" r="2"/><circle cx="110" cy="224" r="1.8"/><circle cx="204" cy="218" r="2"/>',
    '</g>',

    // Сектор 1 (верх слева): Месяц
    '<g transform="translate(46,48)">',
      '<circle cx="0" cy="0" r="26" fill="#FFE787" opacity="0.18"/>',
      '<path d="M8 -20 A22 22 0 1 0 8 20 A16 16 0 1 1 8 -20 Z" fill="#FAD24B"/>',
      '<circle cx="16" cy="-6" r="2.5" fill="#FFF4B8"/>',
    '</g>',

    // Сектор 2 (верх центр): Крупная снежинка
    '<g transform="translate(150,48)" stroke="#D9F0FA" stroke-width="3" stroke-linecap="round">',
      '<line x1="0" y1="-24" x2="0" y2="24"/><line x1="-24" y1="0" x2="24" y2="0"/>',
      '<line x1="-17" y1="-17" x2="17" y2="17"/><line x1="17" y1="-17" x2="-17" y2="17"/>',
      '<circle cx="0" cy="0" r="6" fill="#FAF6EB" stroke="none"/>',
    '</g>',

    // Сектор 3 (верх справа): Звезда
    '<g transform="translate(250,48)">',
      '<circle cx="0" cy="0" r="26" fill="#FFE787" opacity="0.2"/>',
      '<polygon points="0,-22 6,-7 22,-6 9,4 14,20 0,11 -14,20 -9,4 -22,-6 -6,-7" fill="#F5C542"/>',
    '</g>',

    // Сектор 4 (середина слева): Снегирь на заснеженной ветке
    '<g>',
      '<path d="M0 176 Q48 168 96 178" fill="none" stroke="#6E442B" stroke-width="7" stroke-linecap="round"/>',
      '<path d="M4 173 Q48 165 92 175" fill="none" stroke="#FAF6EB" stroke-width="3" stroke-linecap="round"/>',
      '<g transform="translate(52,150)">',
        '<polygon points="16,12 34,18 28,26 12,18" fill="#2E3D48"/>',
        '<ellipse cx="0" cy="6" rx="18" ry="15" fill="#D94545"/>',
        '<path d="M-16 0 C-14 -14 10 -14 18 2 C8 -2 -6 2 -16 0 Z" fill="#2E3D48"/>',
        '<circle cx="-8" cy="-8" r="10" fill="#2E3D48"/>',
        '<polygon points="-17,-8 -25,-5 -17,-2" fill="#E88B38"/>',
        '<circle cx="-11" cy="-9" r="2" fill="#FAF6EB"/>',
        '<circle cx="-11.5" cy="-9" r="1" fill="#1A252E"/>',
      '</g>',
    '</g>',

    // Сектор 5 (центр): Уличный фонарь с тёплым светом
    '<g transform="translate(150,152)">',
      '<circle cx="0" cy="-14" r="46" fill="url(#lglow)"/>',
      '<rect x="-4" y="4" width="8" height="54" fill="#2E3D48"/>',
      '<rect x="-14" y="54" width="28" height="7" rx="3" fill="#2E3D48"/>',
      '<polygon points="-14,-24 14,-24 10,6 -10,6" fill="#FFE787"/>',
      '<path d="M-14 -24 L14 -24 L10 6 L-10 6 Z" fill="none" stroke="#2E3D48" stroke-width="3"/>',
      '<line x1="0" y1="-24" x2="0" y2="6" stroke="#2E3D48" stroke-width="2"/>',
      '<polygon points="-20,-24 0,-40 20,-24" fill="#2E3D48"/>',
      '<path d="M-16 -26 L0 -38 L16 -26" fill="none" stroke="#FAF6EB" stroke-width="3" stroke-linecap="round"/>',
    '</g>',

    // Сектор 6 (середина справа): Заснеженная ёлочка
    '<g transform="translate(248,152)">',
      '<rect x="-6" y="34" width="12" height="18" fill="#7C5035"/>',
      '<polygon points="0,-46 -26,-8 26,-8" fill="#2D6A44"/>',
      '<polygon points="0,-24 -34,16 34,16" fill="#357A4F"/>',
      '<polygon points="0,0 -40,38 40,38" fill="#3E8A59"/>',
      '<path d="M-16 -14 Q0 -8 16 -14 M-24 10 Q0 18 24 10 M-30 32 Q0 40 30 32" fill="none" stroke="#FAF6EB" stroke-width="4" stroke-linecap="round"/>',
      '<circle cx="-8" cy="2" r="3.5" fill="#D94E4E"/><circle cx="10" cy="22" r="3.5" fill="#F5C542"/><circle cx="-12" cy="26" r="3.5" fill="#D94E4E"/>',
      '<polygon points="0,-54 3,-47 10,-47 4,-43 6,-36 0,-40 -6,-36 -4,-43 -10,-47 -3,-47" fill="#F5C542"/>',
    '</g>',

    // Сектор 7 (низ слева): Тёплая красная варежка на снегу
    '<g transform="translate(52,250) rotate(-12)">',
      '<rect x="-18" y="-20" width="34" height="44" rx="16" fill="#D94E4E"/>',
      '<ellipse cx="-20" cy="0" rx="11" ry="7" transform="rotate(-25 -20 0)" fill="#D94E4E"/>',
      '<rect x="-20" y="16" width="38" height="11" rx="4" fill="#FAF6EB"/>',
      '<rect x="-18" y="25" width="34" height="8" rx="3" fill="#4E8BB8"/>',
      '<circle cx="-4" cy="-4" r="3" fill="#FAF6EB"/><circle cx="6" cy="2" r="3" fill="#FAF6EB"/>',
    '</g>',

    // Сектор 8 (низ центр): Снеговик
    '<g transform="translate(150,254)">',
      '<circle cx="0" cy="22" r="22" fill="#FAF6EB" stroke="#B7CFE0" stroke-width="2"/>',
      '<circle cx="0" cy="-4" r="16" fill="#FAF6EB" stroke="#B7CFE0" stroke-width="2"/>',
      '<circle cx="0" cy="-24" r="12" fill="#FAF6EB" stroke="#B7CFE0" stroke-width="2"/>',
      '<rect x="-14" y="-36" width="28" height="4" rx="2" fill="#2E3D48"/>',
      '<rect x="-9" y="-50" width="18" height="15" rx="2" fill="#2E3D48"/>',
      '<rect x="-12" y="-14" width="24" height="6" rx="3" fill="#D94E4E"/>',
      '<rect x="5" y="-12" width="6" height="14" rx="2" fill="#D94E4E"/>',
      '<circle cx="-4" cy="-27" r="1.8" fill="#2E3D48"/><circle cx="4" cy="-27" r="1.8" fill="#2E3D48"/>',
      '<polygon points="0,-24 12,-22 0,-20" fill="#E88B38"/>',
      '<circle cx="0" cy="-2" r="2" fill="#2E3D48"/><circle cx="0" cy="6" r="2" fill="#2E3D48"/>',
      '<path d="M-15 -4 L-30 -12 M15 -4 L30 -12" stroke="#7C5035" stroke-width="3" stroke-linecap="round"/>',
    '</g>',

    // Сектор 9 (низ справа): Санки с подарком
    '<g transform="translate(248,262)">',
      '<path d="M-30 14 H26 Q36 14 36 4" fill="none" stroke="#8B5A3C" stroke-width="5" stroke-linecap="round"/>',
      '<line x1="-20" y1="0" x2="-20" y2="14" stroke="#8B5A3C" stroke-width="4"/>',
      '<line x1="16" y1="0" x2="16" y2="14" stroke="#8B5A3C" stroke-width="4"/>',
      '<rect x="-28" y="-4" width="52" height="7" rx="3" fill="#B07A49"/>',
      '<rect x="-14" y="-26" width="24" height="22" rx="3" fill="#D94E4E"/>',
      '<rect x="-4" y="-26" width="4" height="22" fill="#F5C542"/>',
      '<rect x="-14" y="-17" width="24" height="4" fill="#F5C542"/>',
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
