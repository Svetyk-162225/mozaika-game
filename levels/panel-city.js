(function (global) {
  "use strict";

  var CITY_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="csky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#87C7E8"/>',
        '<stop offset="60%" stop-color="#D4EAF5"/>',
        '<stop offset="100%" stop-color="#F7E4C4"/>',
      '</linearGradient>',
      '<linearGradient id="croad" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#A6A09A"/>',
        '<stop offset="100%" stop-color="#7A746E"/>',
      '</linearGradient>',
      '<radialGradient id="slglow" cx="50%" cy="50%" r="50%">',
        '<stop offset="0%" stop-color="#FFE787" stop-opacity="0.62"/>',
        '<stop offset="100%" stop-color="#FFE787" stop-opacity="0"/>',
      '</radialGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Тёплое предзакатное небо и облака
    '<rect width="300" height="300" fill="url(#csky)"/>',
    '<g fill="#FFFDF6" opacity="0.88">',
      '<circle cx="48" cy="26" r="10"/><circle cx="62" cy="22" r="13"/><circle cx="76" cy="26" r="9"/>',
      '<rect x="46" y="26" width="32" height="9" rx="4.5"/>',
      '<circle cx="222" cy="28" r="9"/><circle cx="236" cy="24" r="12"/><circle cx="249" cy="28" r="8"/>',
      '<rect x="220" y="28" width="31" height="8" rx="4"/>',
    '</g>',

    // Голуби в небе справа
    '<g fill="none" stroke="#4D6270" stroke-width="2.4" stroke-linecap="round">',
      '<path d="M236 52 Q243 44 249 52 Q255 44 262 52"/>',
      '<path d="M208 66 Q213 60 218 66 Q223 60 228 66" stroke-width="2"/>',
    '</g>',

    // Центральная башня с часами и каменной аркой (сектора 2 и 5)
    '<g>',
      '<polygon points="150,12 122,52 178,52" fill="#3B4D59"/>',
      '<rect x="148" y="4" width="4" height="12" fill="#3B4D59"/>',
      '<rect x="124" y="50" width="52" height="156" fill="#E6CFA8" stroke="#C7A97C" stroke-width="1.5"/>',
      // Циферблат часов
      '<circle cx="150" cy="82" r="18" fill="#FAF6EB" stroke="#8B5A3C" stroke-width="3.5"/>',
      '<line x1="150" y1="82" x2="150" y2="70" stroke="#3B4D59" stroke-width="2.8" stroke-linecap="round"/>',
      '<line x1="150" y1="82" x2="160" y2="85" stroke="#3B4D59" stroke-width="2.5" stroke-linecap="round"/>',
      '<circle cx="150" cy="82" r="2.2" fill="#D94E4E"/>',
      // Каменная арка внизу башни
      '<path d="M120 206 V146 Q150 116 180 146 V206 Z" fill="#C7A97C"/>',
      '<path d="M132 206 V154 Q150 132 168 154 V206 Z" fill="#7D96A8"/>',
      '<path d="M132 206 L144 176 H156 L168 206 Z" fill="#D8C39E"/>',
    '</g>',

    // Левый старинный дом с балконом и кофейней (сектора 1, 4)
    '<g>',
      '<polygon points="0,70 54,40 120,70" fill="#B84B3E"/>',
      '<rect x="0" y="70" width="118" height="138" fill="#E8C698"/>',
      // Верхнее окно и кованый балкон с цветами
      '<rect x="28" y="82" width="44" height="48" rx="2" fill="#8CC5DE" stroke="#FAF6EB" stroke-width="3.5"/>',
      '<line x1="50" y1="82" x2="50" y2="130" stroke="#FAF6EB" stroke-width="2.5"/>',
      '<line x1="28" y1="106" x2="72" y2="106" stroke="#FAF6EB" stroke-width="2.5"/>',
      // Цветы на балконе
      '<g fill="#4E8C57">',
        '<circle cx="30" cy="126" r="7"/><circle cx="42" cy="125" r="8"/><circle cx="56" cy="125" r="8"/><circle cx="68" cy="126" r="7"/>',
      '</g>',
      '<g fill="#D94E4E">',
        '<circle cx="32" cy="122" r="3"/><circle cx="46" cy="120" r="3.2"/><circle cx="64" cy="122" r="3"/>',
      '</g>',
      '<circle cx="39" cy="124" r="2.8" fill="#E87A90"/><circle cx="55" cy="121" r="3" fill="#F5C542"/>',
      // Решётка балкона
      '<rect x="20" y="128" width="60" height="16" fill="none" stroke="#3B4D59" stroke-width="2.5"/>',
      '<path d="M30 128 V144 M40 128 V144 M50 128 V144 M60 128 V144 M70 128 V144" stroke="#3B4D59" stroke-width="2"/>',
      '<rect x="18" y="144" width="64" height="5" rx="1" fill="#C79663"/>',
      // Кофейня внизу слева: полосатый навес, витрина и дверь
      '<rect x="10" y="168" width="52" height="38" fill="#7CC6E8" stroke="#8B5A3C" stroke-width="3"/>',
      '<rect x="72" y="168" width="32" height="40" fill="#8B5A3C"/>',
      '<circle cx="97" cy="188" r="2.2" fill="#F5C542"/>',
      '<polygon points="4,168 112,168 106,154 10,154" fill="#D94E4E"/>',
      '<g fill="#FAF6EB">',
        '<polygon points="20,154 32,154 30,168 18,168"/>',
        '<polygon points="44,154 56,154 56,168 44,168"/>',
        '<polygon points="68,154 80,154 82,168 70,168"/>',
        '<polygon points="92,154 102,154 104,168 94,168"/>',
      '</g>',
    '</g>',

    // Правый дом (сектора 3, 6)
    '<g>',
      '<polygon points="184,78 242,48 300,78" fill="#C45947"/>',
      '<rect x="184" y="78" width="116" height="130" fill="#DFB282"/>',
      '<rect x="200" y="96" width="26" height="34" rx="2" fill="#8CC5DE" stroke="#FAF6EB" stroke-width="3"/>',
      '<rect x="244" y="96" width="26" height="34" rx="2" fill="#8CC5DE" stroke="#FAF6EB" stroke-width="3"/>',
      '<rect x="200" y="148" width="26" height="34" rx="2" fill="#F5D78E" stroke="#FAF6EB" stroke-width="3"/>',
      '<rect x="244" y="148" width="26" height="34" rx="2" fill="#F5D78E" stroke="#FAF6EB" stroke-width="3"/>',
    '</g>',

    // Тротуар и мостовая с трамвайными рельсами (сектора 7, 8, 9)
    '<rect y="204" width="300" height="18" fill="#D4C7B4"/>',
    '<rect y="220" width="300" height="80" fill="url(#croad)"/>',
    '<g stroke="#635D57" stroke-width="2.5">',
      '<line x1="0" y1="262" x2="300" y2="262"/>',
      '<line x1="0" y1="276" x2="300" y2="276"/>',
    '</g>',
    '<g fill="#8F8982" opacity="0.55">',
      '<rect x="16" y="232" width="16" height="6" rx="2"/><rect x="52" y="242" width="18" height="6" rx="2"/>',
      '<rect x="210" y="236" width="16" height="6" rx="2"/><rect x="256" y="248" width="18" height="6" rx="2"/>',
      '<rect x="128" y="284" width="20" height="6" rx="2"/><rect x="190" y="286" width="18" height="6" rx="2"/>',
    '</g>',

    // Высокий старинный фонарь справа (пересекает сектора 6 и 9)
    '<g transform="translate(262,158)">',
      '<circle cx="0" cy="-26" r="36" fill="url(#slglow)"/>',
      '<rect x="-3.5" y="0" width="7" height="72" fill="#2E3D48"/>',
      '<rect x="-10" y="68" width="20" height="6" rx="2" fill="#2E3D48"/>',
      '<polygon points="-11,-28 11,-28 8,2 -8,2" fill="#FFE787"/>',
      '<path d="M-11 -28 L11 -28 L8 2 L-8 2 Z" fill="none" stroke="#2E3D48" stroke-width="2.5"/>',
      '<polygon points="-15,-28 0,-40 15,-28" fill="#2E3D48"/>',
    '</g>',

    // Трамвайчик на рельсах в центре (сектора 5 и 8)
    '<g transform="translate(152,226)">',
      '<line x1="-152" y1="-54" x2="148" y2="-54" stroke="#3B4D59" stroke-width="1.5" opacity="0.6"/>',
      '<polygon points="0,-54 -12,-38 12,-38" fill="none" stroke="#3B4D59" stroke-width="2.5"/>',
      '<rect x="-46" y="-38" width="92" height="66" rx="8" fill="#D94E4E"/>',
      '<rect x="-46" y="-4" width="92" height="14" fill="#F5C542"/>',
      '<rect x="-38" y="-30" width="22" height="20" rx="3" fill="#BBE4F5"/>',
      '<rect x="-11" y="-30" width="22" height="20" rx="3" fill="#BBE4F5"/>',
      '<rect x="16" y="-30" width="22" height="20" rx="3" fill="#BBE4F5"/>',
      '<circle cx="-26" cy="30" r="8" fill="#3B4D59"/><circle cx="26" cy="30" r="8" fill="#3B4D59"/>',
      '<circle cx="-26" cy="30" r="3" fill="#A6A09A"/><circle cx="26" cy="30" r="3" fill="#A6A09A"/>',
      '<circle cx="-36" cy="18" r="3.5" fill="#FFF0A8"/><circle cx="36" cy="18" r="3.5" fill="#FFF0A8"/>',
    '</g>',

    // Велосипед с корзинкой у кофейни слева (сектор 7)
    '<g transform="translate(52,238)">',
      '<circle cx="-18" cy="14" r="12" fill="none" stroke="#3B4D59" stroke-width="3.2"/>',
      '<circle cx="18" cy="14" r="12" fill="none" stroke="#3B4D59" stroke-width="3.2"/>',
      '<path d="M-18 14 L-4 -4 H14 L18 14 M-4 -4 L0 14 L14 -4 M14 -4 L12 -14 H20 M-4 -4 L-7 -12" fill="none" stroke="#4E8BB8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
      '<rect x="-13" y="-14" width="11" height="4" rx="2" fill="#7C4E32"/>',
      '<rect x="16" y="-10" width="11" height="9" rx="2" fill="#C79663"/>',
      '<circle cx="21" cy="-12" r="3" fill="#E87A90"/>',
    '</g>',

    // Голубь на мостовой (сектор 7/8)
    '<g transform="translate(96,276)">',
      '<ellipse cx="0" cy="4" rx="11" ry="7" fill="#5D7485"/>',
      '<circle cx="8" cy="-4" r="5" fill="#5D7485"/>',
      '<polygon points="12,-5 17,-3 12,-2" fill="#E88B38"/>',
      '<circle cx="9" cy="-5" r="1.2" fill="#FAF6EB"/>',
      '<line x1="-2" y1="10" x2="-3" y2="15" stroke="#E88B38" stroke-width="1.8"/>',
      '<line x1="3" y1="10" x2="4" y2="15" stroke="#E88B38" stroke-width="1.8"/>',
    '</g>',

    // Яркий зонтик у фонаря справа (сектор 9)
    '<g transform="translate(232,248) rotate(-14)">',
      '<path d="M0 -24 V24 Q0 32 -8 32" fill="none" stroke="#7C4E32" stroke-width="3.5" stroke-linecap="round"/>',
      '<path d="M-28 0 C-26 -24 26 -24 28 0 Z" fill="#D94E4E"/>',
      '<path d="M-12 0 C-10 -22 10 -22 12 0 Z" fill="#FAF6EB"/>',
    '</g>',

    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ].join("");

  var PANEL_PUZZLES = [
    {
      "id": "city-v1-1",
      "size": "15×15",
      "name": "Балкон",
      "bg": "#E9F2F7",
      "rows": [
        "..ttttttttttt..",
        "..t.sssssss.t..",
        "..t.sss.sss.t..",
        "..t.sss.sss.t..",
        "..t.sssssss.t..",
        "..t.sss.sss.t..",
        "..t.sss.sss.t..",
        "..t.r.p.r.p.t..",
        "..t.ggggggg.t..",
        "ddddddddddddddd",
        "d.d.d.d.d.d.d.d",
        "d.d.d.d.d.d.d.d",
        "ddddddddddddddd",
        ".ttttttttttttt.",
        "...tt.....tt..."
      ],
      "d": 2
    },
    {
      "id": "city-v1-2",
      "size": "15×15",
      "name": "Башня с часами",
      "bg": "#DDEFF8",
      "rows": [
        ".......d.......",
        "......ddd......",
        ".....ddddd.....",
        "....ddddddd....",
        "...ddddddddd...",
        "..ttttttttttt..",
        "..tt.wwwww.tt..",
        "..tt.wwdww.tt..",
        "..tt.wwddd.tt..",
        "..tt.wwwww.tt..",
        "..ttttttttttt..",
        "..tttt...tttt..",
        "..tttt...tttt..",
        ".tttttt.tttttt.",
        "ddddddddddddddd"
      ],
      "d": 2
    },
    {
      "id": "city-v1-3",
      "size": "15×15",
      "name": "Голубь",
      "bg": "#DCEFF9",
      "rows": [
        "........dddd...",
        "........ddwdd..",
        "........ddddoo.",
        "........dddd...",
        ".......ddddd...",
        ".ccc..cccccc...",
        ".ccc.cccccccc..",
        ".ccccccccccccc.",
        ".ccccccccccccc.",
        "..ccccccccccc..",
        "...ccccccccc...",
        ".....cccccc....",
        "......o..o.....",
        ".....oo..oo....",
        "ddddddddddddddd"
      ],
      "d": 2
    },
    {
      "id": "city-v1-4",
      "size": "15×15",
      "name": "Кофейня",
      "bg": "#F5ECE0",
      "rows": [
        ".....rrrrr.....",
        "..rrrrrrrrrrr..",
        ".rrrrrrrrrrrrr.",
        "rrr.rrr.rrr.rrr",
        ".ttttttttttttt.",
        ".t.sss.t.bbb.t.",
        ".t.sss.t.bbb.t.",
        ".t.sss.t.bbb.t.",
        ".t.....t.bbb.t.",
        ".t.....t.byb.t.",
        ".t.ooo.t.bbb.t.",
        ".t.ooo.t.bbb.t.",
        ".t.ttt.t.bbb.t.",
        ".ttttttt.bbb.t.",
        "ddddddddddddddd"
      ],
      "d": 2
    },
    {
      "id": "city-v1-5",
      "size": "15×15",
      "name": "Арка",
      "bg": "#EFE9DF",
      "rows": [
        ".ttttttttttttt.",
        "ttt.ttt.ttt.ttt",
        "ttttttttttttttt",
        "tttt.......tttt",
        "ttt...ddd...ttt",
        "tt...ddddd...tt",
        "tt....ddd....tt",
        "tt.....d.....tt",
        "tt...........tt",
        "tt...........tt",
        "tt....ggg....tt",
        "tt...ggggg...tt",
        "tt...ddddd...tt",
        "ttt.ddddddd.ttt",
        "ddddddddddddddd"
      ],
      "d": 2
    },
    {
      "id": "city-v1-6",
      "size": "15×15",
      "name": "Фонарь",
      "bg": "#2B4666",
      "rows": [
        ".......d.......",
        "......ddd......",
        ".....ddddd.....",
        "...ddddddddd...",
        "....d.yyy.d....",
        "....dyyyyyd....",
        "....dyyyyyd....",
        "....d.yyy.d....",
        "..ddddddddddd..",
        ".dd.ddddddd.dd.",
        ".dd..ddddd..dd.",
        "..dd..ddd..dd..",
        ".ggg.ddddd.ggg.",
        "ggggdddddddgggg",
        "ddddddddddddddd"
      ],
      "d": 2
    },
    {
      "id": "city-v1-7",
      "size": "15×15",
      "name": "Велосипед",
      "bg": "#F2ECE2",
      "rows": [
        "..........ddddd",
        ".bbbb.....ddppp",
        "..bb......ddrrr",
        ".cccccccccccrrr",
        ".ccc....ccc.rrr",
        "..ccc..ccc..cc.",
        "...cccccc..ccc.",
        ".ddd.cccc..ddd.",
        "dd.dd.ccc.dd.dd",
        "d.y.dcccccd.y.d",
        "dd.dd.ccc.dd.dd",
        ".ddd..ccc..ddd.",
        ".ddd.......ddd.",
        ".ttttttttttttt.",
        "ddddddddddddddd"
      ],
      "d": 2
    },
    {
      "id": "city-v1-8",
      "size": "15×15",
      "name": "Трамвайчик",
      "bg": "#EAE6DF",
      "rows": [
        "......ddd......",
        ".....d...d.....",
        "......ddd......",
        "..rrrrrrrrrrr..",
        ".rrrrrrrrrrrrr.",
        ".r.sss.s.sss.r.",
        ".r.sss.s.sss.r.",
        ".r.sss.s.sss.r.",
        ".rrrrrrrrrrrrr.",
        ".yyyyyyyyyyyyy.",
        ".rrrrrrrrrrrrr.",
        ".rrrrrrrrrrrrr.",
        "..ddd.....ddd..",
        "..ddd.....ddd..",
        "ddddddddddddddd"
      ],
      "d": 2
    },
    {
      "id": "city-v1-9",
      "size": "15×15",
      "name": "Зонтик",
      "bg": "#DFEDF5",
      "rows": [
        ".......d.......",
        ".....rrrrr.....",
        "...rrrrrrrrr...",
        "..rrrwwwwwrrr..",
        ".rrrwwwwwwwrrr.",
        "rrrwwwwwwwwwrrr",
        "rrrwwwwwwwwwrrr",
        "rrrwwwwwwwwwrrr",
        "rr.www.d.www.rr",
        ".......d.......",
        "....bb.d.......",
        "....bb.d.......",
        "....bbbb.......",
        "..sssssssssss..",
        "sssssssssssssss"
      ],
      "d": 2
    }
  ];

  if (global.MOZAIKA_DATA && Array.isArray(global.MOZAIKA_DATA.PANELS)) {
    global.MOZAIKA_DATA.PANELS.push({
      id: "city",
      title: "Старинный город",
      art: "data:image/svg+xml," + encodeURIComponent(CITY_SVG),
      puzzles: PANEL_PUZZLES
    });
  }
})(window);
