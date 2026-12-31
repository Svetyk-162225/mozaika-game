(function (global) {
  "use strict";

  var FARM_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#87CBEB"/>',
        '<stop offset="65%" stop-color="#CBEAF7"/>',
        '<stop offset="100%" stop-color="#F6EBC8"/>',
      '</linearGradient>',
      '<linearGradient id="fhill" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#8AC46D"/>',
        '<stop offset="100%" stop-color="#4D8A4E"/>',
      '</linearGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Небо, дальние холмы, пруд и луг
    '<rect width="300" height="300" fill="url(#fsky)"/>',
    '<path d="M0 132 Q80 112 160 128 T300 120 V300 H0 Z" fill="#A5D182"/>',
    '<path d="M0 166 Q95 148 190 164 T300 156 V300 H0 Z" fill="url(#fhill)"/>',
    '<ellipse cx="252" cy="86" rx="44" ry="15" fill="#68B5D8"/>',
    '<path d="M226 86 Q244 82 262 86 M246 92 Q264 89 280 92" stroke="#D9F2FA" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.8"/>',

    // Лёгкие облака
    '<g fill="#FFFDF6" opacity="0.88">',
      '<circle cx="102" cy="24" r="9"/><circle cx="114" cy="21" r="12"/><circle cx="128" cy="25" r="8"/>',
      '<rect x="100" y="25" width="30" height="8" rx="4"/>',
      '<circle cx="198" cy="26" r="8"/><circle cx="210" cy="23" r="11"/><circle cx="222" cy="27" r="7"/>',
      '<rect x="196" y="26" width="28" height="8" rx="4"/>',
    '</g>',

    // Сектор 1 (верх слева): Подсолнух
    '<g transform="translate(48,54)">',
      '<line x1="0" y1="8" x2="0" y2="44" stroke="#4E8C57" stroke-width="5" stroke-linecap="round"/>',
      '<ellipse cx="-12" cy="28" rx="10" ry="5" transform="rotate(-24 -12 28)" fill="#5BA460"/>',
      '<ellipse cx="12" cy="30" rx="10" ry="5" transform="rotate(24 12 30)" fill="#5BA460"/>',
      '<g fill="#F5C542">',
        '<ellipse cx="0" cy="-22" rx="6" ry="10"/><ellipse cx="0" cy="14" rx="6" ry="10"/>',
        '<ellipse cx="-18" cy="-4" rx="10" ry="6"/><ellipse cx="18" cy="-4" rx="10" ry="6"/>',
        '<ellipse cx="-13" cy="-17" rx="7" ry="7"/><ellipse cx="13" cy="-17" rx="7" ry="7"/>',
        '<ellipse cx="-13" cy="9" rx="7" ry="7"/><ellipse cx="13" cy="9" rx="7" ry="7"/>',
      '</g>',
      '<circle cx="0" cy="-4" r="12" fill="#5A3722"/>',
      '<circle cx="-3" cy="-7" r="2" fill="#8B5A3C"/><circle cx="4" cy="-3" r="2" fill="#8B5A3C"/><circle cx="-1" cy="2" r="2" fill="#8B5A3C"/>',
    '</g>',

    // Сектор 2 (верх центр): Петушок на плетне
    '<g transform="translate(150,56)">',
      '<rect x="-34" y="20" width="68" height="6" rx="2" fill="#8B5A3C"/>',
      '<rect x="-24" y="14" width="6" height="24" rx="1" fill="#A67445"/>',
      '<rect x="18" y="14" width="6" height="24" rx="1" fill="#A67445"/>',
      '<path d="M10 4 Q28 -14 26 8 Q20 12 12 10 Z" fill="#D94E4E"/>',
      '<path d="M12 2 Q26 -2 22 14" fill="none" stroke="#E88B38" stroke-width="4" stroke-linecap="round"/>',
      '<ellipse cx="0" cy="6" rx="15" ry="11" fill="#F5C542"/>',
      '<circle cx="-12" cy="-6" r="8" fill="#F5C542"/>',
      '<circle cx="-12" cy="-15" r="3.5" fill="#D94E4E"/><circle cx="-7" cy="-14" r="3" fill="#D94E4E"/>',
      '<polygon points="-19,-7 -26,-4 -19,-1" fill="#E88B38"/>',
      '<circle cx="-14" cy="-7" r="1.6" fill="#2E3D48"/>',
      '<line x1="-4" y1="15" x2="-4" y2="21" stroke="#E88B38" stroke-width="2.5"/>',
      '<line x1="4" y1="15" x2="4" y2="21" stroke="#E88B38" stroke-width="2.5"/>',
    '</g>',

    // Сектор 3 (верх справа): Уточка на пруду
    '<g transform="translate(248,68)">',
      '<ellipse cx="2" cy="8" rx="18" ry="11" fill="#F5C542"/>',
      '<circle cx="-11" cy="-5" r="9" fill="#F5C542"/>',
      '<ellipse cx="-21" cy="-4" rx="6" ry="3" fill="#E88B38"/>',
      '<circle cx="-13" cy="-7" r="1.8" fill="#2E3D48"/>',
      '<path d="M-4 6 Q6 2 14 8" fill="none" stroke="#E8A938" stroke-width="2.5" stroke-linecap="round"/>',
    '</g>',

    // Сектор 4 (середина слева): Деревянный колодец
    '<g transform="translate(50,154)">',
      '<rect x="-24" y="6" width="48" height="28" rx="2" fill="#C79663"/>',
      '<path d="M-24 14 H24 M-24 23 H24" stroke="#8B5A3C" stroke-width="2"/>',
      '<rect x="-20" y="-22" width="5" height="30" fill="#7C4E32"/>',
      '<rect x="15" y="-22" width="5" height="30" fill="#7C4E32"/>',
      '<line x1="0" y1="-20" x2="0" y2="-2" stroke="#5A3722" stroke-width="2"/>',
      '<rect x="-7" y="-6" width="14" height="11" rx="2" fill="#4E8BB8"/>',
      '<polygon points="-30,-18 0,-42 30,-18" fill="#8B5A3C"/>',
      '<polygon points="-24,-19 0,-37 24,-19" fill="#A67445"/>',
    '</g>',

    // Сектор 5 (центр): Мельница
    '<g transform="translate(150,156)">',
      '<polygon points="-20,38 -12,-22 12,-22 20,38" fill="#8B5A3C"/>',
      '<polygon points="-16,-20 0,-36 16,-20" fill="#C43B3B"/>',
      '<rect x="-7" y="16" width="14" height="22" rx="6" fill="#3B4D59"/>',
      '<rect x="-5" y="-8" width="10" height="10" rx="2" fill="#F5C542"/>',
      '<g stroke="#C79663" stroke-width="5" stroke-linecap="round">',
        '<line x1="-26" y1="-34" x2="26" y2="18"/>',
        '<line x1="26" y1="-34" x2="-26" y2="18"/>',
      '</g>',
      '<circle cx="0" cy="-8" r="5" fill="#5A3722"/>',
    '</g>',

    // Сектор 6 (середина справа): Красный амбар
    '<g transform="translate(248,156)">',
      '<polygon points="-32,0 -20,-24 0,-36 20,-24 32,0" fill="#B53838"/>',
      '<rect x="-28" y="-2" width="56" height="40" fill="#D94E4E"/>',
      '<rect x="-8" y="-20" width="16" height="14" fill="#FAF6EB" stroke="#8B5A3C" stroke-width="2"/>',
      '<rect x="-14" y="10" width="28" height="28" fill="#B53838" stroke="#FAF6EB" stroke-width="2.5"/>',
      '<line x1="-14" y1="10" x2="14" y2="38" stroke="#FAF6EB" stroke-width="2"/>',
      '<line x1="14" y1="10" x2="-14" y2="38" stroke="#FAF6EB" stroke-width="2"/>',
    '</g>',

    // Сектор 7 (низ слева): Телега с сеном
    '<g transform="translate(54,254)">',
      '<ellipse cx="4" cy="-14" rx="24" ry="14" fill="#F5C542"/>',
      '<line x1="-22" y1="2" x2="-40" y2="4" stroke="#7C4E32" stroke-width="4" stroke-linecap="round"/>',
      '<rect x="-22" y="-10" width="50" height="20" rx="2" fill="#C79663" stroke="#8B5A3C" stroke-width="2.5"/>',
      '<circle cx="-10" cy="18" r="11" fill="none" stroke="#3B4D59" stroke-width="4"/>',
      '<circle cx="16" cy="18" r="11" fill="none" stroke="#3B4D59" stroke-width="4"/>',
      '<circle cx="-10" cy="18" r="3" fill="#8B5A3C"/><circle cx="16" cy="18" r="3" fill="#8B5A3C"/>',
    '</g>',

    // Сектор 8 (низ центр): Овечка на лугу
    '<g transform="translate(152,256)">',
      '<rect x="-14" y="12" width="5" height="16" rx="2" fill="#3B4D59"/>',
      '<rect x="8" y="12" width="5" height="16" rx="2" fill="#3B4D59"/>',
      '<g fill="#FAF6EB">',
        '<circle cx="-10" cy="0" r="13"/><circle cx="6" cy="-2" r="14"/><circle cx="16" cy="4" r="11"/>',
        '<circle cx="-2" cy="8" r="12"/><circle cx="10" cy="10" r="11"/>',
      '</g>',
      '<ellipse cx="-22" cy="2" rx="10" ry="8" fill="#3B4D59"/>',
      '<ellipse cx="-16" cy="-5" rx="6" ry="3" transform="rotate(-25 -16 -5)" fill="#3B4D59"/>',
      '<circle cx="-25" cy="0" r="2" fill="#FAF6EB"/>',
    '</g>',

    // Сектор 9 (низ справа): Трактор
    '<g transform="translate(248,256)">',
      '<rect x="-24" y="-20" width="4" height="16" fill="#3B4D59"/>',
      '<rect x="-2" y="-26" width="24" height="24" rx="2" fill="#D94E4E"/>',
      '<rect x="2" y="-22" width="16" height="14" fill="#BBE4F5"/>',
      '<rect x="-28" y="-6" width="52" height="18" rx="3" fill="#D94E4E"/>',
      '<circle cx="-16" cy="16" r="10" fill="#3B4D59"/><circle cx="-16" cy="16" r="4" fill="#F5C542"/>',
      '<circle cx="14" cy="12" r="14" fill="#3B4D59"/><circle cx="14" cy="12" r="6" fill="#F5C542"/>',
    '</g>',

    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ].join("");

  var PANEL_PUZZLES = [
    {
      "id": "farm-v1-1",
      "size": "10×10",
      "name": "Подсолнух",
      "bg": "#DDF0FA",
      "rows": [
        "...yyyy...",
        ".yybbbbyy.",
        "yybddddbyy",
        "yybddddbyy",
        ".yybbbbyy.",
        "...yyyy...",
        "....gg....",
        ".gg.gg.gg.",
        "..gggggg..",
        "....gg...."
      ],
      "d": 1
    },
    {
      "id": "farm-v1-2",
      "size": "10×10",
      "name": "Петушок",
      "bg": "#E1F1FA",
      "rows": [
        ".rrr......",
        ".rrr...rrr",
        "oooy..rrrr",
        ".yyyyyrrrr",
        ".yyyyyrroo",
        ".yyyyyyyoo",
        "..yyyyyy..",
        "...yyyy...",
        "...o..o...",
        ".googgogg."
      ],
      "d": 1
    },
    {
      "id": "farm-v1-3",
      "size": "10×10",
      "name": "Уточка",
      "bg": "#DCEFFA",
      "rows": [
        "..yyy.....",
        ".ydyyy....",
        "ooyyyy....",
        "..yyy....y",
        "..yyyyyyyy",
        ".yyyyyyyyy",
        ".yywyyyyy.",
        "..yyyyyy..",
        "ssssssssss",
        ".ss.ss.ss."
      ],
      "d": 1
    },
    {
      "id": "farm-v1-4",
      "size": "10×10",
      "name": "Колодец",
      "bg": "#E8F3E6",
      "rows": [
        "....bb....",
        "..bbbbbb..",
        ".bbbbbbbb.",
        "bbbbbbbbbb",
        ".b..cc..b.",
        ".b..cc..b.",
        ".b......b.",
        ".tttttttt.",
        ".tttttttt.",
        "gttttttttg"
      ],
      "d": 1
    },
    {
      "id": "farm-v1-5",
      "size": "15×15",
      "name": "Мельница",
      "bg": "#E1F0F8",
      "rows": [
        "tt...........tt",
        "ttt...rrr...ttt",
        ".ttt.rrrrr.ttt.",
        "..tttrrrrrttt..",
        "...ttbbbbbtt...",
        "....bbbbbbb....",
        "...ttbbbbbtt...",
        "..tttbbbbbttt..",
        ".ttt.bbybb.ttt.",
        "ttt..bbbbb..ttt",
        "tt..bbbbbbb..tt",
        "....bbdddbb....",
        "...bbbdddbbb...",
        "..bbbbdddbbbb..",
        "ggggggggggggggg"
      ],
      "d": 2
    },
    {
      "id": "farm-v1-6",
      "size": "15×15",
      "name": "Амбар",
      "bg": "#E5F2E8",
      "rows": [
        "......rrr......",
        "....rrrrrrr....",
        "..rrr.....rrr..",
        ".rr..wwwww..rr.",
        "rrr..w...w..rrr",
        "rrr..wwwww..rrr",
        ".rrrrrrrrrrrrr.",
        ".rr..wwwww..rr.",
        ".rr..w.r.w..rr.",
        ".rr..wrrrw..rr.",
        ".rr..w.r.w..rr.",
        ".rr..w.r.w..rr.",
        ".rr..wwwww..rr.",
        ".rrrrrrrrrrrrr.",
        "ggggggggggggggg"
      ],
      "d": 2
    },
    {
      "id": "farm-v1-7",
      "size": "15×15",
      "name": "Телега",
      "bg": "#F2F4E4",
      "rows": [
        "......yyyyy....",
        ".....yyyyyyy...",
        "....yyyyyyyyy..",
        "...yyyyyyyyyyy.",
        "...bbbbbbbbbbb.",
        "...btttttttttb.",
        "...btttttttttb.",
        "bbbbtttttttttb.",
        "b..bbbbbbbbbbb.",
        "....ddd...ddd..",
        "...dd.dd.dd.dd.",
        "...d.d.d.d.d.d.",
        "...dd.dd.dd.dd.",
        "....ddd...ddd..",
        "ggggggggggggggg"
      ],
      "d": 2
    },
    {
      "id": "farm-v1-8",
      "size": "15×15",
      "name": "Овечка",
      "bg": "#DCF0F7",
      "rows": [
        ".....wwwww.....",
        "....wwwwwww....",
        ".ddwwwwwwwww...",
        "dddwwwwwwwwww..",
        "ddwdwwwwwwwwww.",
        "ddddwwwwwwwwwww",
        ".dddwwwwwwwww..",
        "..ddwwwwwwww...",
        "....wwwwwwww...",
        ".....wwwwwww...",
        ".....dd...dd...",
        ".....dd...dd...",
        ".....dd...dd...",
        "....ddd..ddd...",
        "ggggggggggggggg"
      ],
      "d": 2
    },
    {
      "id": "farm-v1-9",
      "size": "15×15",
      "name": "Трактор",
      "bg": "#E8F3E6",
      "rows": [
        ".......rrrrrrr.",
        ".......rrrrrrr.",
        "..d....r.....r.",
        "..d....r.....r.",
        "..d....r.....r.",
        ".rrrrrrrrrrrrr.",
        "rrrrrrrrrrrrrrr",
        "rrrrrrrrrrrrrrr",
        "rrrrrrrrrrrrrrr",
        "rrrdddrrrddddd.",
        "..dd.dd..dd.dd.",
        "..ddddd.dd...dd",
        "..dd.dd.dd.y.dd",
        "...ddd...ddddd.",
        "ggggggggggggggg"
      ],
      "d": 2
    }
  ];

  if (global.MOZAIKA_DATA && Array.isArray(global.MOZAIKA_DATA.PANELS)) {
    global.MOZAIKA_DATA.PANELS.push({
      id: "farm",
      title: "Деревенское подворье",
      art: "data:image/svg+xml," + encodeURIComponent(FARM_SVG),
      puzzles: PANEL_PUZZLES
    });
  }
})(window);
