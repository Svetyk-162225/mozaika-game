(function (global) {
  "use strict";

  var AUTUMN_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="asky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#F2C87B"/>',
        '<stop offset="55%" stop-color="#FAE6BC"/>',
        '<stop offset="100%" stop-color="#E7C07A"/>',
      '</linearGradient>',
      '<linearGradient id="aground" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#C98A3D"/>',
        '<stop offset="100%" stop-color="#8B5428"/>',
      '</linearGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Тёплое осеннее небо, солнце и дальняя роща
    '<rect width="300" height="300" fill="url(#asky)"/>',
    '<circle cx="152" cy="84" r="38" fill="#FFF3C4" opacity="0.55"/>',
    '<g fill="#D98A3B" opacity="0.42">',
      '<circle cx="52" cy="144" r="46"/><circle cx="122" cy="134" r="52"/>',
      '<circle cx="196" cy="138" r="48"/><circle cx="264" cy="142" r="46"/>',
    '</g>',

    // Поляна и лесная тропинка
    '<path d="M0 176 Q85 158 165 174 T300 166 V300 H0 Z" fill="url(#aground)"/>',
    '<path d="M120 174 Q146 212 126 254 T100 300 H182 Q188 256 168 214 Q158 190 144 174 Z" fill="#DFB676" opacity="0.82"/>',

    // Могучий дуб слева (пересекает сектора 1, 4, 7)
    '<g>',
      '<path d="M0 242 Q26 244 38 254 L26 200 Q32 130 22 68 H0 Z" fill="#6E442B"/>',
      '<path d="M18 118 Q54 114 82 126" fill="none" stroke="#6E442B" stroke-width="7" stroke-linecap="round"/>',
      // Крона дуба и клёна сверху слева
      '<circle cx="24" cy="36" r="44" fill="#C95A2B"/>',
      '<circle cx="72" cy="24" r="40" fill="#E08434"/>',
      '<circle cx="116" cy="36" r="32" fill="#E8A938"/>',
      '<circle cx="52" cy="64" r="30" fill="#D96B2B"/>',
      // Жёлуди на кроне слева
      '<g transform="translate(50,62) rotate(-12)">',
        '<ellipse cx="0" cy="6" rx="7" ry="9" fill="#C79663"/>',
        '<path d="M-9 -1 C-9 -8 9 -8 9 -1 Z" fill="#7C4E32"/>',
      '</g>',
      '<g transform="translate(74,50) rotate(14)">',
        '<ellipse cx="0" cy="6" rx="6" ry="8" fill="#C79663"/>',
        '<path d="M-8 -1 C-8 -7 8 -7 8 -1 Z" fill="#7C4E32"/>',
      '</g>',
      // Гроздь рябины, свисающая с левой ветки
      '<g transform="translate(64,132)">',
        '<ellipse cx="-14" cy="-12" rx="9" ry="4" transform="rotate(-24 -14 -12)" fill="#4E8C57"/>',
        '<ellipse cx="6" cy="-10" rx="9" ry="4" transform="rotate(14 6 -10)" fill="#4E8C57"/>',
        '<g fill="#D94545">',
          '<circle cx="-8" cy="2" r="5"/><circle cx="2" cy="2" r="5"/><circle cx="12" cy="4" r="5"/>',
          '<circle cx="-3" cy="10" r="5"/><circle cx="7" cy="11" r="5"/><circle cx="2" cy="18" r="5"/>',
        '</g>',
      '</g>',
    '</g>',

    // Высокое дерево справа с совой и белкой (пересекает сектора 3, 6, 9)
    '<g>',
      '<path d="M300 248 L268 254 Q274 180 272 68 H300 Z" fill="#6E442B"/>',
      '<path d="M276 92 Q238 86 212 98" fill="none" stroke="#6E442B" stroke-width="8" stroke-linecap="round"/>',
      '<path d="M274 172 Q248 168 232 178" fill="none" stroke="#6E442B" stroke-width="6" stroke-linecap="round"/>',
      '<circle cx="278" cy="34" r="44" fill="#D97228"/>',
      '<circle cx="232" cy="24" r="36" fill="#E8A938"/>',
      '<circle cx="192" cy="38" r="28" fill="#C95A2B"/>',
      // Сова на верхней ветке справа
      '<g transform="translate(238,68)">',
        '<ellipse cx="0" cy="6" rx="16" ry="20" fill="#8B5A3C"/>',
        '<ellipse cx="0" cy="11" rx="10" ry="12" fill="#D9B182"/>',
        '<polygon points="-13,-12 -6,-20 -3,-8" fill="#7C4E32"/>',
        '<polygon points="13,-12 6,-20 3,-8" fill="#7C4E32"/>',
        '<circle cx="-6" cy="-4" r="5.5" fill="#FAF6EB"/><circle cx="6" cy="-4" r="5.5" fill="#FAF6EB"/>',
        '<circle cx="-6" cy="-4" r="2.5" fill="#2E3D48"/><circle cx="6" cy="-4" r="2.5" fill="#2E3D48"/>',
        '<polygon points="0,-1 3,4 -3,4" fill="#E88B38"/>',
      '</g>',
      // Белка на нижней ветке справа
      '<g transform="translate(252,158)">',
        '<path d="M10 14 C28 10 30 -20 12 -24 C4 -25 2 -10 12 -4 C18 0 14 8 8 10 Z" fill="#D96E2B"/>',
        '<ellipse cx="-2" cy="6" rx="11" ry="14" fill="#E88B38"/>',
        '<circle cx="-7" cy="-10" r="9" fill="#E88B38"/>',
        '<polygon points="-12,-17 -9,-24 -4,-17" fill="#D96E2B"/>',
        '<circle cx="-10" cy="-11" r="1.8" fill="#2E3D48"/>',
        '<circle cx="-16" cy="2" r="4" fill="#8B5A3C"/>',
      '</g>',
    '</g>',

    // Пень с корзинкой урожая в центре поляны (сектор 5)
    '<g transform="translate(152,196)">',
      '<path d="M-26 24 L-20 0 H20 L26 24 Q0 30 -26 24 Z" fill="#7C4E32"/>',
      '<ellipse cx="0" cy="0" rx="20" ry="6" fill="#C79663"/>',
      '<g transform="translate(0,-14)">',
        '<path d="M-18 -4 Q0 -34 18 -4" fill="none" stroke="#8B5A3C" stroke-width="4"/>',
        '<circle cx="-8" cy="-4" r="7" fill="#D94E4E"/><circle cx="7" cy="-5" r="7" fill="#F5C542"/>',
        '<circle cx="0" cy="-9" r="6" fill="#E88B38"/>',
        '<path d="M-22 -4 H22 L16 18 H-16 Z" fill="#C79663"/>',
        '<rect x="-24" y="-6" width="48" height="5.5" rx="2" fill="#8B5A3C"/>',
        '<path d="M-18 4 H18 M-16 11 H16 M-8 0 V18 M0 0 V18 M8 0 V18" stroke="#8B5A3C" stroke-width="1.6" opacity="0.65"/>',
      '</g>',
    '</g>',

    // Летящие кленовые листья в центре неба
    '<g transform="translate(148,74) rotate(-18) scale(0.55)">',
      '<polygon points="0,-24 7,-9 21,-14 12,0 24,9 9,11 10,18 0,12 -10,18 -9,11 -24,9 -12,0 -21,-14 -7,-9" fill="#D95338"/>',
    '</g>',
    '<g transform="translate(178,118) rotate(24) scale(0.45)">',
      '<polygon points="0,-24 7,-9 21,-14 12,0 24,9 9,11 10,18 0,12 -10,18 -9,11 -24,9 -12,0 -21,-14 -7,-9" fill="#E88B38"/>',
    '</g>',

    // Передний план слева: папоротник, шишка и кленовый лист (сектор 7)
    '<g transform="translate(48,266)">',
      '<path d="M-32 10 Q-16 -14 0 8 M-18 12 Q0 -16 18 10" fill="none" stroke="#4E8C57" stroke-width="4" stroke-linecap="round"/>',
      '<ellipse cx="-4" cy="4" rx="11" ry="15" transform="rotate(-16 -4 4)" fill="#7C4E32"/>',
      '<path d="M-12 -2 L-4 3 L4 -4 M-11 6 L-2 11 L6 4" fill="none" stroke="#C79663" stroke-width="2"/>',
      '<g transform="translate(22,12) rotate(18) scale(0.48)">',
        '<polygon points="0,-24 7,-9 21,-14 12,0 24,9 9,11 10,18 0,12 -10,18 -9,11 -24,9 -12,0 -21,-14 -7,-9" fill="#D95338"/>',
      '</g>',
    '</g>',

    // Ёжик с яблоком на тропинке (сектор 8)
    '<g transform="translate(142,262)">',
      '<ellipse cx="2" cy="18" rx="30" ry="6" fill="#6E442B" opacity="0.35"/>',
      '<circle cx="4" cy="-20" r="8" fill="#D94545"/>',
      '<path d="M4 -28 Q6 -33 10 -32" fill="none" stroke="#4E8C57" stroke-width="2.2" stroke-linecap="round"/>',
      '<path d="M-10 14 C-12 -12 24 -20 30 14 Z" fill="#6E442B"/>',
      '<path d="M-26 12 Q-14 -4 -3 0 V14 H-24 Z" fill="#D9B182"/>',
      '<circle cx="-25" cy="10" r="2.6" fill="#2E3D48"/><circle cx="-14" cy="3" r="2" fill="#2E3D48"/>',
      '<rect x="-12" y="13" width="6" height="5" rx="2" fill="#5A3722"/>',
      '<rect x="9" y="13" width="6" height="5" rx="2" fill="#5A3722"/>',
    '</g>',

    // Спелая тыква справа на поляне (сектор 9)
    '<g transform="translate(242,258)">',
      '<ellipse cx="0" cy="24" rx="32" ry="7" fill="#6E442B" opacity="0.35"/>',
      '<path d="M0 -18 Q4 -29 12 -27" fill="none" stroke="#4E8C57" stroke-width="4.5" stroke-linecap="round"/>',
      '<ellipse cx="-14" cy="4" rx="14" ry="19" fill="#D97228"/>',
      '<ellipse cx="14" cy="4" rx="14" ry="19" fill="#D97228"/>',
      '<ellipse cx="0" cy="4" rx="16" ry="21" fill="#E88B38"/>',
      '<ellipse cx="-4" cy="0" rx="4.5" ry="12" fill="#F5C542" opacity="0.45"/>',
    '</g>',

    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ].join("");

  var PANEL_PUZZLES = [
    {
      "id": "autumn-v1-1",
      "size": "10×10",
      "name": "Жёлудь",
      "bg": "#F9EED8",
      "rows": [
        "....bb....",
        "..bbbbbb..",
        ".bbbbbbbb.",
        "bbbbbbbbbb",
        ".bbbbbbbb.",
        "..twtttt..",
        "..tttttt..",
        "..tttttt..",
        "...tttt...",
        "....tt...."
      ],
      "d": 1
    },
    {
      "id": "autumn-v1-2",
      "size": "10×10",
      "name": "Кленовый лист",
      "bg": "#FAF0DB",
      "rows": [
        "....rr....",
        "...rrrr...",
        ".o.rrrr.o.",
        "oooorrrroo",
        ".oorrrroo.",
        "..oorroo..",
        ".oorrrroo.",
        "..oooooo..",
        "....bb....",
        "....bb...."
      ],
      "d": 1
    },
    {
      "id": "autumn-v1-3",
      "size": "10×10",
      "name": "Сова",
      "bg": "#F4E8D4",
      "rows": [
        ".b......b.",
        "..bbbbbb..",
        ".bwdbbdwb.",
        ".bwdbbdwb.",
        "bbbboobbbb",
        "b.bttttb.b",
        "b.bttttb.b",
        "..bttttb..",
        "...bbbb...",
        "..oo..oo.."
      ],
      "d": 1
    },
    {
      "id": "autumn-v1-4",
      "size": "10×10",
      "name": "Рябина",
      "bg": "#F7EEDB",
      "rows": [
        "...gg..bb.",
        "..ggggbb..",
        ".ggggbb...",
        "...bbbggg.",
        "..bb.bgggg",
        ".rr..b.gg.",
        "rrr.rrr...",
        "rrr.rrrr..",
        ".rr..rrr..",
        ".....rrr.."
      ],
      "d": 1
    },
    {
      "id": "autumn-v1-5",
      "size": "10×10",
      "name": "Корзинка",
      "bg": "#F6ECDA",
      "rows": [
        "..bbbbbb..",
        ".bb....bb.",
        ".b..oo..b.",
        ".b.oooo.b.",
        "bbbbbbbbbb",
        ".tbtbtbtb.",
        ".btbtbtbt.",
        "..tbtbtb..",
        "..btbtbt..",
        "...bbbb..."
      ],
      "d": 1
    },
    {
      "id": "autumn-v1-6",
      "size": "10×10",
      "name": "Белка",
      "bg": "#F6ECD8",
      "rows": [
        "..o....oo.",
        ".ooo..oooo",
        "odooo..ooo",
        ".ooo...ooo",
        "..oooo.ooo",
        "..booooooo",
        "..booooooo",
        "..ooooooo.",
        "...ooooo..",
        "..oo..ooo."
      ],
      "d": 2
    },
    {
      "id": "autumn-v1-7",
      "size": "10×10",
      "name": "Шишка",
      "bg": "#EFEBD8",
      "rows": [
        "ggg.bb.ggg",
        ".ggbbbbgg.",
        "...bbbb...",
        "..bbttbb..",
        ".bbtbbtbb.",
        ".btbbbbtb.",
        ".bbtbbtbb.",
        "..bbttbb..",
        "...bbbb...",
        "....bb...."
      ],
      "d": 1
    },
    {
      "id": "autumn-v1-8",
      "size": "10×10",
      "name": "Ёжик",
      "bg": "#F4E9D3",
      "rows": [
        ".....gg...",
        "....rrr...",
        "...rrrrr..",
        "...bbbbb..",
        "..bbbbbbb.",
        ".tdbbbbbbb",
        "dtttbbbbbb",
        ".tttbbbbbb",
        "..ttttttt.",
        "..bb..bb.."
      ],
      "d": 2
    },
    {
      "id": "autumn-v1-9",
      "size": "10×10",
      "name": "Тыква",
      "bg": "#F6ECD6",
      "rows": [
        "....gg.gg.",
        "....gggg..",
        "..oo..oo..",
        ".oooooooo.",
        ".ooyoooyo.",
        "ooyoooooyo",
        "ooyoooooyo",
        ".ooyoooyo.",
        "..oooooo..",
        "....oo...."
      ],
      "d": 2
    }
  ];

  if (global.MOZAIKA_DATA && Array.isArray(global.MOZAIKA_DATA.PANELS)) {
    global.MOZAIKA_DATA.PANELS.push({
      id: "autumn",
      title: "Осенний лес",
      art: "data:image/svg+xml," + encodeURIComponent(AUTUMN_SVG),
      puzzles: PANEL_PUZZLES
    });
  }
})(window);
