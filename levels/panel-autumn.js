(function (global) {
  "use strict";

  var AUTUMN_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="asky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#F5D393"/>',
        '<stop offset="55%" stop-color="#FAE7BF"/>',
        '<stop offset="100%" stop-color="#E7C27D"/>',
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

    // Тёплое осеннее небо, дальняя роща и поляна
    '<rect width="300" height="300" fill="url(#asky)"/>',
    '<g fill="#D98A3B" opacity="0.45">',
      '<circle cx="40" cy="135" r="46"/><circle cx="110" cy="126" r="52"/>',
      '<circle cx="192" cy="132" r="48"/><circle cx="268" cy="128" r="50"/>',
    '</g>',
    '<path d="M0 170 Q85 154 165 172 T300 164 V300 H0 Z" fill="url(#aground)"/>',
    '<path d="M0 212 Q100 198 200 214 T300 206 V300 H0 Z" fill="#A66530" opacity="0.55"/>',

    // Стволы деревьев по краям для глубины
    '<rect x="10" y="72" width="18" height="122" fill="#7D4F32"/>',
    '<rect x="272" y="66" width="20" height="132" fill="#7D4F32"/>',
    '<path d="M276 92 Q240 86 218 96" fill="none" stroke="#7D4F32" stroke-width="7" stroke-linecap="round"/>',

    // Сектор 1 (верх слева): Жёлудь на веточке
    '<g transform="translate(54,48) rotate(-14)">',
      '<path d="M0 -24 V-16" stroke="#6E442B" stroke-width="4" stroke-linecap="round"/>',
      '<ellipse cx="0" cy="6" rx="15" ry="18" fill="#C79663"/>',
      '<ellipse cx="-5" cy="4" rx="4" ry="9" fill="#E8C79B" opacity="0.65"/>',
      '<path d="M-18 -6 C-18 -18 18 -18 18 -6 C18 0 -18 0 -18 -6 Z" fill="#7C4E32"/>',
      '<path d="M-12 -10 L12 -10 M-8 -4 L8 -4" stroke="#5A3722" stroke-width="1.5"/>',
    '</g>',

    // Сектор 2 (верх центр): Кленовый лист
    '<g transform="translate(150,52)">',
      '<line x1="0" y1="8" x2="0" y2="30" stroke="#7C4E32" stroke-width="3.5" stroke-linecap="round"/>',
      '<polygon points="0,-28 8,-10 24,-16 14,0 28,10 10,12 12,20 0,14 -12,20 -10,12 -28,10 -14,0 -24,-16 -8,-10" fill="#D95338"/>',
      '<path d="M0 14 V-18 M0 4 L-16 -4 M0 4 L16 -4" stroke="#F5C542" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>',
    '</g>',

    // Сектор 3 (верх справа): Сова на ветке
    '<g transform="translate(244,54)">',
      '<ellipse cx="0" cy="8" rx="20" ry="24" fill="#8B5A3C"/>',
      '<ellipse cx="0" cy="14" rx="12" ry="14" fill="#D9B182"/>',
      '<polygon points="-16,-14 -8,-24 -4,-10" fill="#7C4E32"/>',
      '<polygon points="16,-14 8,-24 4,-10" fill="#7C4E32"/>',
      '<circle cx="-7" cy="-4" r="7" fill="#FAF6EB"/>',
      '<circle cx="7" cy="-4" r="7" fill="#FAF6EB"/>',
      '<circle cx="-7" cy="-4" r="3.2" fill="#2E3D48"/>',
      '<circle cx="7" cy="-4" r="3.2" fill="#2E3D48"/>',
      '<polygon points="0,-1 4,5 -4,5" fill="#E88B38"/>',
    '</g>',

    // Сектор 4 (середина слева): Ветка рябины
    '<g transform="translate(52,148)">',
      '<path d="M-36 -18 Q-8 -16 24 -4" fill="none" stroke="#6E442B" stroke-width="4" stroke-linecap="round"/>',
      '<g fill="#4E8C57">',
        '<ellipse cx="-18" cy="-24" rx="10" ry="4.5" transform="rotate(-24 -18 -24)"/>',
        '<ellipse cx="-2" cy="-22" rx="10" ry="4.5" transform="rotate(-14 -2 -22)"/>',
        '<ellipse cx="14" cy="-16" rx="10" ry="4.5" transform="rotate(-8 14 -16)"/>',
      '</g>',
      '<g fill="#D94545">',
        '<circle cx="-8" cy="4" r="6"/><circle cx="4" cy="4" r="6"/><circle cx="16" cy="6" r="6"/>',
        '<circle cx="-2" cy="14" r="6"/><circle cx="10" cy="15" r="6"/><circle cx="4" cy="24" r="6"/>',
      '</g>',
      '<g fill="#FFF4E6" opacity="0.6">',
        '<circle cx="-10" cy="2" r="1.6"/><circle cx="2" cy="2" r="1.6"/><circle cx="14" cy="4" r="1.6"/>',
        '<circle cx="-4" cy="12" r="1.6"/><circle cx="8" cy="13" r="1.6"/><circle cx="2" cy="22" r="1.6"/>',
      '</g>',
    '</g>',

    // Сектор 5 (центр): Корзинка с дарами осени
    '<g transform="translate(150,158)">',
      '<path d="M-24 -6 Q0 -44 24 -6" fill="none" stroke="#8B5A3C" stroke-width="5"/>',
      '<circle cx="-10" cy="-6" r="9" fill="#D94E4E"/>',
      '<circle cx="8" cy="-8" r="9" fill="#F5C542"/>',
      '<circle cx="0" cy="-12" r="8" fill="#E88B38"/>',
      '<path d="M-30 -6 H30 L22 24 H-22 Z" fill="#C79663"/>',
      '<rect x="-32" y="-8" width="64" height="7" rx="3" fill="#8B5A3C"/>',
      '<path d="M-26 6 H26 M-24 15 H24 M-12 -2 V24 M0 -2 V24 M12 -2 V24" stroke="#8B5A3C" stroke-width="2" opacity="0.65"/>',
    '</g>',

    // Сектор 6 (середина справа): Рыжая белка
    '<g transform="translate(244,158)">',
      '<path d="M12 18 C34 12 36 -26 14 -30 C4 -32 2 -14 14 -6 C22 0 18 10 10 12 Z" fill="#D96E2B"/>',
      '<ellipse cx="-2" cy="8" rx="14" ry="18" fill="#E88B38"/>',
      '<circle cx="-8" cy="-12" r="11" fill="#E88B38"/>',
      '<polygon points="-14,-20 -10,-30 -4,-20" fill="#D96E2B"/>',
      '<circle cx="-12" cy="-14" r="2.2" fill="#2E3D48"/>',
      '<circle cx="-20" cy="2" r="5" fill="#8B5A3C"/>',
    '</g>',

    // Сектор 7 (низ слева): Шишка на хвое
    '<g transform="translate(52,254)">',
      '<g stroke="#3E7C48" stroke-width="3.5" stroke-linecap="round">',
        '<line x1="-26" y1="-16" x2="26" y2="-16"/><line x1="-22" y1="-24" x2="18" y2="-6"/>',
        '<line x1="-18" y1="-6" x2="22" y2="-24"/>',
      '</g>',
      '<ellipse cx="0" cy="6" rx="16" ry="22" fill="#7C4E32"/>',
      '<path d="M-12 -4 L0 4 L12 -4 M-14 6 L0 14 L14 6 M-10 16 L0 22 L10 16" fill="none" stroke="#C79663" stroke-width="2.5" stroke-linecap="round"/>',
    '</g>',

    // Сектор 8 (низ центр): Ёжик с яблоком
    '<g transform="translate(150,258)">',
      '<circle cx="4" cy="-24" r="9" fill="#D94545"/>',
      '<path d="M4 -33 Q6 -38 10 -37" fill="none" stroke="#4E8C57" stroke-width="2.5" stroke-linecap="round"/>',
      '<path d="M-12 16 C-14 -14 28 -22 34 16 Z" fill="#6E442B"/>',
      '<path d="M-30 14 Q-16 -4 -4 0 V16 H-28 Z" fill="#D9B182"/>',
      '<circle cx="-29" cy="12" r="3" fill="#2E3D48"/>',
      '<circle cx="-16" cy="4" r="2.2" fill="#2E3D48"/>',
      '<rect x="-14" y="15" width="7" height="6" rx="2" fill="#5A3722"/>',
      '<rect x="10" y="15" width="7" height="6" rx="2" fill="#5A3722"/>',
    '</g>',

    // Сектор 9 (низ справа): Спелая тыква
    '<g transform="translate(246,256)">',
      '<path d="M0 -22 Q4 -34 12 -32" fill="none" stroke="#4E8C57" stroke-width="5" stroke-linecap="round"/>',
      '<ellipse cx="-16" cy="4" rx="16" ry="22" fill="#D97228"/>',
      '<ellipse cx="16" cy="4" rx="16" ry="22" fill="#D97228"/>',
      '<ellipse cx="0" cy="4" rx="18" ry="24" fill="#E88B38"/>',
      '<ellipse cx="-5" cy="0" rx="5" ry="14" fill="#F5C542" opacity="0.45"/>',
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
