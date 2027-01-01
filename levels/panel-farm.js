(function (global) {
  "use strict";

  var FARM_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#83C9EA"/>',
        '<stop offset="68%" stop-color="#CBEAF7"/>',
        '<stop offset="100%" stop-color="#F6ECC8"/>',
      '</linearGradient>',
      '<linearGradient id="fhill" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#86C26A"/>',
        '<stop offset="100%" stop-color="#4A874B"/>',
      '</linearGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Небо, облака и дальние холмы
    '<rect width="300" height="300" fill="url(#fsky)"/>',
    '<g fill="#FFFDF6" opacity="0.9">',
      '<circle cx="44" cy="30" r="10"/><circle cx="58" cy="26" r="13"/><circle cx="72" cy="30" r="9"/>',
      '<rect x="42" y="30" width="32" height="9" rx="4.5"/>',
      '<circle cx="206" cy="28" r="9"/><circle cx="220" cy="24" r="12"/><circle cx="234" cy="28" r="8"/>',
      '<rect x="204" y="28" width="32" height="8" rx="4"/>',
    '</g>',
    '<path d="M0 138 Q82 110 162 128 T300 118 V300 H0 Z" fill="#A2CF7E"/>',

    // Ветряная мельница на дальнем холме (пересекает сектора 2 и 5)
    '<g transform="translate(136,104)">',
      '<polygon points="-18,38 -11,-22 11,-22 18,38" fill="#8B5A3C"/>',
      '<polygon points="-15,-20 0,-36 15,-20" fill="#C43B3B"/>',
      '<rect x="-6" y="18" width="12" height="20" rx="5" fill="#3B4D59"/>',
      '<rect x="-4" y="-8" width="8" height="8" rx="1.5" fill="#F5C542"/>',
      '<g stroke="#C79663" stroke-width="4.5" stroke-linecap="round">',
        '<line x1="-28" y1="-34" x2="28" y2="22"/>',
        '<line x1="28" y1="-34" x2="-28" y2="22"/>',
      '</g>',
      '<circle cx="0" cy="-6" r="4.5" fill="#5A3722"/>',
    '</g>',

    // Красный амбар на правом холме (пересекает сектора 3 и 6)
    '<g transform="translate(242,126)">',
      '<polygon points="-38,0 -24,-24 0,-38 24,-24 38,0" fill="#B53838"/>',
      '<rect x="-34" y="-2" width="68" height="44" fill="#D94E4E"/>',
      '<rect x="-9" y="-20" width="18" height="14" fill="#FAF6EB" stroke="#8B5A3C" stroke-width="2"/>',
      '<rect x="-15" y="12" width="30" height="30" fill="#B53838" stroke="#FAF6EB" stroke-width="2.5"/>',
      '<line x1="-15" y1="12" x2="15" y2="42" stroke="#FAF6EB" stroke-width="2"/>',
      '<line x1="15" y1="12" x2="-15" y2="42" stroke="#FAF6EB" stroke-width="2"/>',
    '</g>',

    // Ближний луг и просёлочная дорога от амбара к трактору
    '<path d="M0 168 Q92 150 186 164 T300 158 V300 H0 Z" fill="url(#fhill)"/>',
    '<path d="M226 168 Q194 198 206 244 L234 300 H300 V248 Q266 210 256 168 Z" fill="#DEC292"/>',

    // Пруд справа с уточкой (сектор 6)
    '<g>',
      '<ellipse cx="262" cy="198" rx="46" ry="18" fill="#5BAED4"/>',
      '<path d="M234 198 Q250 194 266 198 M252 206 Q268 202 284 206" stroke="#D9F2FA" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.8"/>',
      '<g transform="translate(254,190) scale(0.75)">',
        '<ellipse cx="2" cy="6" rx="16" ry="10" fill="#F5C542"/>',
        '<circle cx="-10" cy="-5" r="8" fill="#F5C542"/>',
        '<ellipse cx="-19" cy="-4" rx="5.5" ry="2.8" fill="#E88B38"/>',
        '<circle cx="-12" cy="-7" r="1.6" fill="#2E3D48"/>',
      '</g>',
    '</g>',

    // Высокие подсолнухи за плетнём слева (пересекают сектора 1 и 4)
    '<g>',
      '<g transform="translate(36,120)">',
        '<line x1="0" y1="0" x2="0" y2="62" stroke="#4E8C57" stroke-width="5"/>',
        '<ellipse cx="-12" cy="30" rx="10" ry="5" transform="rotate(-24 -12 30)" fill="#5BA460"/>',
        '<g fill="#F5C542">',
          '<ellipse cx="0" cy="-18" rx="5.5" ry="9"/><ellipse cx="0" cy="14" rx="5.5" ry="9"/>',
          '<ellipse cx="-16" cy="-2" rx="9" ry="5.5"/><ellipse cx="16" cy="-2" rx="9" ry="5.5"/>',
          '<ellipse cx="-11" cy="-13" rx="6" ry="6"/><ellipse cx="11" cy="-13" rx="6" ry="6"/>',
          '<ellipse cx="-11" cy="9" rx="6" ry="6"/><ellipse cx="11" cy="9" rx="6" ry="6"/>',
        '</g>',
        '<circle cx="0" cy="-2" r="10" fill="#5A3722"/>',
      '</g>',
      '<g transform="translate(68,138) scale(0.76)">',
        '<line x1="0" y1="0" x2="0" y2="54" stroke="#4E8C57" stroke-width="5"/>',
        '<g fill="#F5C542">',
          '<ellipse cx="0" cy="-18" rx="5.5" ry="9"/><ellipse cx="0" cy="14" rx="5.5" ry="9"/>',
          '<ellipse cx="-16" cy="-2" rx="9" ry="5.5"/><ellipse cx="16" cy="-2" rx="9" ry="5.5"/>',
        '</g>',
        '<circle cx="0" cy="-2" r="10" fill="#5A3722"/>',
      '</g>',
    '</g>',

    // Плетень слева и петушок на столбике (сектор 4)
    '<g>',
      '<rect x="0" y="168" width="112" height="5" fill="#8B5A3C"/>',
      '<rect x="0" y="182" width="112" height="5" fill="#8B5A3C"/>',
      '<rect x="14" y="160" width="7" height="36" rx="2" fill="#A67445"/>',
      '<rect x="44" y="160" width="7" height="36" rx="2" fill="#A67445"/>',
      '<rect x="74" y="160" width="7" height="36" rx="2" fill="#A67445"/>',
      '<rect x="102" y="160" width="7" height="36" rx="2" fill="#A67445"/>',
      '<g transform="translate(96,144) scale(0.78)">',
        '<path d="M8 4 Q24 -12 22 8 Q16 12 10 10 Z" fill="#D94E4E"/>',
        '<ellipse cx="0" cy="6" rx="14" ry="10" fill="#F5C542"/>',
        '<circle cx="-11" cy="-6" r="7.5" fill="#F5C542"/>',
        '<circle cx="-11" cy="-14" r="3" fill="#D94E4E"/><circle cx="-7" cy="-13" r="2.8" fill="#D94E4E"/>',
        '<polygon points="-18,-7 -24,-4 -18,-1" fill="#E88B38"/>',
        '<circle cx="-13" cy="-7" r="1.5" fill="#2E3D48"/>',
        '<line x1="-3" y1="14" x2="-3" y2="21" stroke="#E88B38" stroke-width="2.5"/>',
        '<line x1="4" y1="14" x2="4" y2="21" stroke="#E88B38" stroke-width="2.5"/>',
      '</g>',
    '</g>',

    // Деревянный колодец в центре (сектор 5)
    '<g transform="translate(158,188) scale(0.84)">',
      '<rect x="-22" y="6" width="44" height="24" rx="2" fill="#C79663"/>',
      '<path d="M-22 14 H22 M-22 22 H22" stroke="#8B5A3C" stroke-width="2"/>',
      '<rect x="-18" y="-20" width="5" height="28" fill="#7C4E32"/>',
      '<rect x="13" y="-20" width="5" height="28" fill="#7C4E32"/>',
      '<line x1="0" y1="-18" x2="0" y2="-2" stroke="#5A3722" stroke-width="2"/>',
      '<rect x="-6" y="-5" width="12" height="10" rx="2" fill="#4E8BB8"/>',
      '<polygon points="-28,-16 0,-38 28,-16" fill="#8B5A3C"/>',
      '<polygon points="-22,-17 0,-33 22,-17" fill="#A67445"/>',
    '</g>',

    // Телега с сеном слева на переднем плане (сектор 7)
    '<g transform="translate(56,256)">',
      '<ellipse cx="2" cy="24" rx="34" ry="7" fill="#366B3B" opacity="0.4"/>',
      '<ellipse cx="4" cy="-14" rx="23" ry="13" fill="#F5C542"/>',
      '<line x1="-22" y1="2" x2="-42" y2="6" stroke="#7C4E32" stroke-width="4" stroke-linecap="round"/>',
      '<rect x="-22" y="-10" width="48" height="19" rx="2" fill="#C79663" stroke="#8B5A3C" stroke-width="2.2"/>',
      '<circle cx="-10" cy="17" r="10" fill="none" stroke="#3B4D59" stroke-width="3.8"/>',
      '<circle cx="15" cy="17" r="10" fill="none" stroke="#3B4D59" stroke-width="3.8"/>',
      '<circle cx="-10" cy="17" r="2.8" fill="#8B5A3C"/><circle cx="15" cy="17" r="2.8" fill="#8B5A3C"/>',
    '</g>',

    // Пасущаяся овечка в центре (сектор 8)
    '<g transform="translate(154,262)">',
      '<ellipse cx="0" cy="22" rx="24" ry="6" fill="#366B3B" opacity="0.38"/>',
      '<rect x="-12" y="10" width="4.5" height="14" rx="2" fill="#3B4D59"/>',
      '<rect x="7" y="10" width="4.5" height="14" rx="2" fill="#3B4D59"/>',
      '<g fill="#FAF6EB">',
        '<circle cx="-9" cy="0" r="11"/><circle cx="5" cy="-2" r="12"/><circle cx="14" cy="4" r="9.5"/>',
        '<circle cx="-2" cy="7" r="10"/><circle cx="9" cy="9" r="9.5"/>',
      '</g>',
      '<ellipse cx="-20" cy="2" rx="9" ry="7" fill="#3B4D59"/>',
      '<ellipse cx="-14" cy="-4" rx="5" ry="2.6" transform="rotate(-25 -14 -4)" fill="#3B4D59"/>',
      '<circle cx="-22" cy="0" r="1.8" fill="#FAF6EB"/>',
    '</g>',

    // Красный трактор на дороге справа (сектор 9)
    '<g transform="translate(246,258)">',
      '<ellipse cx="-2" cy="24" rx="34" ry="7" fill="#8B6E48" opacity="0.38"/>',
      '<rect x="-24" y="-18" width="4" height="15" fill="#3B4D59"/>',
      '<rect x="-2" y="-24" width="24" height="22" rx="2" fill="#D94E4E"/>',
      '<rect x="2" y="-20" width="16" height="13" fill="#BBE4F5"/>',
      '<rect x="-28" y="-6" width="52" height="17" rx="3" fill="#D94E4E"/>',
      '<circle cx="-16" cy="15" r="9.5" fill="#3B4D59"/><circle cx="-16" cy="15" r="4" fill="#F5C542"/>',
      '<circle cx="14" cy="11" r="13" fill="#3B4D59"/><circle cx="14" cy="11" r="5.5" fill="#F5C542"/>',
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
