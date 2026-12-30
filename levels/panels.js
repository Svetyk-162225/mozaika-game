(function (global) {
  "use strict";

  var COLORS = {
    "y": "#F5C542", // солнечно-жёлтый / самовар / мёд / груша
    "o": "#E88B38", // тёплый оранжевый
    "r": "#D94E4E", // красный / крыша / кастрюля / ягоды
    "p": "#E87A90", // розовый / глазурь
    "w": "#FAF6EB", // молочно-белый / пар / блик
    "g": "#4E8C57", // садовая зелень / листок
    "b": "#8B5A3C", // коричневое дерево
    "t": "#C79663", // светлое дерево / бисквит / стены
    "c": "#4E8BB8", // голубой / чайник / кувшин
    "s": "#7CC6E8", // светло-голубой / вода
    "d": "#3B4D59"  // графит
  };

  var GARDEN_SVG = [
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
    '<rect width="300" height="300" fill="url(#sky)"/>',
    '<path d="M0 148 Q75 124 155 142 T300 134 V300 H0 Z" fill="#95C97F"/>',
    '<path d="M0 162 Q100 148 200 160 T300 154 V300 H0 Z" fill="url(#meadow)"/>',
    '<circle cx="46" cy="46" r="34" fill="#FFF0A8" opacity="0.55"/>',
    '<g stroke="#F09A3A" stroke-width="4" stroke-linecap="round">',
      '<line x1="46" y1="10" x2="46" y2="18"/><line x1="46" y1="74" x2="46" y2="82"/>',
      '<line x1="10" y1="46" x2="18" y2="46"/><line x1="74" y1="46" x2="82" y2="46"/>',
      '<line x1="20" y1="20" x2="26" y2="26"/><line x1="66" y1="66" x2="72" y2="72"/>',
      '<line x1="72" y1="20" x2="66" y2="26"/><line x1="26" y1="66" x2="20" y2="72"/>',
    '</g>',
    '<circle cx="46" cy="46" r="20" fill="#FAD24B"/>',
    '<circle cx="40" cy="40" r="6" fill="#FFF4B8" opacity="0.65"/>',
    '<g fill="#FFFDF6" opacity="0.9">',
      '<circle cx="96" cy="34" r="11"/><circle cx="110" cy="30" r="14"/><circle cx="126" cy="34" r="10"/>',
      '<rect x="94" y="34" width="34" height="10" rx="5"/>',
      '<circle cx="164" cy="24" r="9"/><circle cx="176" cy="22" r="11"/><circle cx="188" cy="26" r="8"/>',
      '<rect x="162" y="25" width="28" height="8" rx="4"/>',
    '</g>',
    '<g transform="translate(150,64)">',
      '<ellipse cx="-15" cy="-8" rx="14" ry="11" transform="rotate(-20 -15 -8)" fill="#EC8B37"/>',
      '<ellipse cx="15" cy="-8" rx="14" ry="11" transform="rotate(20 15 -8)" fill="#EC8B37"/>',
      '<circle cx="-15" cy="-8" r="5" fill="#F8D254"/><circle cx="15" cy="-8" r="5" fill="#F8D254"/>',
      '<ellipse cx="-11" cy="8" rx="10" ry="8" transform="rotate(15 -11 8)" fill="#E77B90"/>',
      '<ellipse cx="11" cy="8" rx="10" ry="8" transform="rotate(-15 11 8)" fill="#E77B90"/>',
      '<rect x="-3" y="-12" width="6" height="26" rx="3" fill="#3B4D59"/>',
      '<path d="M-2 -11 Q-8 -21 -12 -20 M2 -11 Q8 -21 12 -20" fill="none" stroke="#3B4D59" stroke-width="2" stroke-linecap="round"/>',
    '</g>',
    '<path d="M244 102 Q252 162 240 232 H274 Q264 162 268 102 Z" fill="#7C5035"/>',
    '<path d="M246 138 Q226 134 210 144" fill="none" stroke="#7C5035" stroke-width="8" stroke-linecap="round"/>',
    '<path d="M254 128 V218 M262 142 V222" stroke="#623D27" stroke-width="2" opacity="0.5"/>',
    '<g>',
      '<circle cx="222" cy="56" r="34" fill="#3E7C48"/><circle cx="262" cy="44" r="42" fill="#4C9154"/>',
      '<circle cx="290" cy="74" r="34" fill="#3E7C48"/><circle cx="246" cy="82" r="34" fill="#5BA460"/>',
      '<circle cx="212" cy="88" r="22" fill="#5BA460"/>',
      '<g fill="#D94545">',
        '<circle cx="224" cy="46" r="8"/><circle cx="264" cy="34" r="9"/>',
        '<circle cx="282" cy="68" r="8"/><circle cx="244" cy="76" r="9"/><circle cx="214" cy="82" r="7"/>',
      '</g>',
      '<g fill="#FFF5E6" opacity="0.7">',
        '<circle cx="221" cy="43" r="2.2"/><circle cx="261" cy="31" r="2.5"/>',
        '<circle cx="279" cy="65" r="2.2"/><circle cx="241" cy="73" r="2.5"/><circle cx="212" cy="80" r="2"/>',
      '</g>',
    '</g>',
    '<path d="M72 192 Q132 194 146 232 T138 300 H196 Q194 234 164 190 Q144 166 106 168 Z" fill="#DEC69E"/>',
    '<g fill="#C9AD81" opacity="0.75">',
      '<ellipse cx="122" cy="182" rx="12" ry="5"/><ellipse cx="150" cy="208" rx="14" ry="6"/>',
      '<ellipse cx="164" cy="242" rx="16" ry="7"/><ellipse cx="166" cy="278" rx="18" ry="8"/>',
    '</g>',
    '<g>',
      '<g fill="#E7D3B0" stroke="#B69365" stroke-width="1">',
        '<rect x="86" y="162" width="6" height="24" rx="1"/><rect x="95" y="162" width="6" height="24" rx="1"/>',
        '<rect x="104" y="162" width="6" height="24" rx="1"/><rect x="84" y="169" width="28" height="3"/><rect x="84" y="179" width="28" height="3"/>',
      '</g>',
      '<rect x="65" y="104" width="12" height="24" fill="#8B5A3C"/>',
      '<circle cx="72" cy="96" r="5" fill="#FFFDF6" opacity="0.75"/><circle cx="79" cy="88" r="7" fill="#FFFDF6" opacity="0.6"/>',
      '<rect x="16" y="138" width="68" height="54" fill="#EBD0A4"/>',
      '<polygon points="8,142 50,104 92,142" fill="#CA4C3E"/><polygon points="14,140 50,109 86,140" fill="#D95B4B"/>',
      '<rect x="24" y="150" width="20" height="20" fill="#8ED0EE" stroke="#7D4F32" stroke-width="2.5"/>',
      '<line x1="34" y1="150" x2="34" y2="170" stroke="#7D4F32" stroke-width="2"/>',
      '<line x1="24" y1="160" x2="44" y2="160" stroke="#7D4F32" stroke-width="2"/>',
      '<rect x="54" y="152" width="20" height="40" rx="2" fill="#8B5A3C"/><circle cx="69" cy="173" r="2.2" fill="#F5C542"/>',
    '</g>',
    '<g transform="translate(132,140)">',
      '<path d="M12 10 Q24 -6 36 10" fill="none" stroke="#3D749E" stroke-width="4" stroke-linecap="round"/>',
      '<path d="M36 14 Q48 16 48 28 Q48 38 36 38" fill="none" stroke="#3D749E" stroke-width="4" stroke-linecap="round"/>',
      '<path d="M10 34 L-12 16" stroke="#4E8BB8" stroke-width="6" stroke-linecap="round"/>',
      '<ellipse cx="-14" cy="14" rx="4" ry="7" transform="rotate(-38 -14 14)" fill="#7CC6E8"/>',
      '<rect x="8" y="10" width="30" height="32" rx="4" fill="#4E8BB8"/>',
      '<rect x="13" y="15" width="5" height="20" rx="2" fill="#7CC6E8" opacity="0.65"/>',
      '<circle cx="-18" cy="28" r="2.5" fill="#7CC6E8"/><circle cx="-12" cy="36" r="2.2" fill="#7CC6E8"/>',
    '</g>',
    '<g transform="translate(212,134)">',
      '<rect x="6" y="18" width="28" height="32" rx="2" fill="#D5A670"/>',
      '<polygon points="0,20 20,2 40,20" fill="#CA4C3E"/>',
      '<circle cx="20" cy="30" r="6" fill="#3B2B22"/><rect x="15" y="40" width="10" height="3" rx="1.5" fill="#7C5035"/>',
    '</g>',
    '<g>',
      '<path d="M0 248 Q45 232 98 252 V300 H0 Z" fill="#3E7C48"/>',
      '<path d="M48 295 V248 M22 296 Q24 278 22 268 M78 296 Q76 280 78 268" stroke="#64A862" stroke-width="3" fill="none"/>',
      '<g transform="translate(48,244)">',
        '<ellipse cx="0" cy="-14" rx="5" ry="9" fill="#FAF6EB"/><ellipse cx="0" cy="14" rx="5" ry="9" fill="#FAF6EB"/>',
        '<ellipse cx="-14" cy="0" rx="9" ry="5" fill="#FAF6EB"/><ellipse cx="14" cy="0" rx="9" ry="5" fill="#FAF6EB"/>',
        '<ellipse cx="-10" cy="-10" rx="6" ry="6" fill="#FAF6EB"/><ellipse cx="10" cy="-10" rx="6" ry="6" fill="#FAF6EB"/>',
        '<ellipse cx="-10" cy="10" rx="6" ry="6" fill="#FAF6EB"/><ellipse cx="10" cy="10" rx="6" ry="6" fill="#FAF6EB"/>',
        '<circle cx="0" cy="0" r="8" fill="#F5C542"/>',
      '</g>',
      '<g transform="translate(22,266) scale(0.62)">',
        '<circle cx="0" cy="-12" r="6" fill="#FAF6EB"/><circle cx="0" cy="12" r="6" fill="#FAF6EB"/>',
        '<circle cx="-12" cy="0" r="6" fill="#FAF6EB"/><circle cx="12" cy="0" r="6" fill="#FAF6EB"/><circle cx="0" cy="0" r="7" fill="#F5C542"/>',
      '</g>',
      '<g transform="translate(78,268) scale(0.62)">',
        '<circle cx="0" cy="-12" r="6" fill="#FAF6EB"/><circle cx="0" cy="12" r="6" fill="#FAF6EB"/>',
        '<circle cx="-12" cy="0" r="6" fill="#FAF6EB"/><circle cx="12" cy="0" r="6" fill="#FAF6EB"/><circle cx="0" cy="0" r="7" fill="#F5C542"/>',
      '</g>',
    '</g>',
    '<g>',
      '<circle cx="118" cy="264" r="18" fill="#3D7B47"/><circle cx="132" cy="276" r="16" fill="#4E8F56"/><circle cx="192" cy="260" r="16" fill="#3D7B47"/>',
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
    '<g>',
      '<path d="M204 256 Q254 242 300 256 V300 H204 Z" fill="#3E7C48"/>',
      '<path d="M245 256 L242 284 Q256 288 268 284 L265 256 Z" fill="#F4E5C8"/>',
      '<path d="M228 258 C228 232 282 232 282 258 Z" fill="#D6453D"/>',
      '<circle cx="242" cy="246" r="3.5" fill="#FFFDF5"/><circle cx="256" cy="240" r="4" fill="#FFFDF5"/><circle cx="268" cy="248" r="3.2" fill="#FFFDF5"/>',
      '<rect x="220" y="272" width="8" height="14" rx="2" fill="#F4E5C8"/>',
      '<path d="M212 274 C212 262 236 262 236 274 Z" fill="#D6453D"/>',
      '<circle cx="222" cy="268" r="2" fill="#FFFDF5"/><circle cx="229" cy="270" r="1.8" fill="#FFFDF5"/>',
      '<path d="M236 286 L232 274 M272 286 L278 274 M286 288 L290 276" stroke="#6DB367" stroke-width="3" stroke-linecap="round"/>',
    '</g>',
    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ].join("");

  var KITCHEN_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#F7EBD5"/>',
        '<stop offset="100%" stop-color="#EAD4B2"/>',
      '</linearGradient>',
      '<linearGradient id="table" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#D9A875"/>',
        '<stop offset="100%" stop-color="#B07A49"/>',
      '</linearGradient>',
      '<pattern id="tilebg" width="20" height="20" patternUnits="userSpaceOnUse">',
        '<rect width="20" height="20" fill="#F9F2E4"/>',
        '<path d="M20 0H0V20" fill="none" stroke="#E2CFB1" stroke-width="1"/>',
      '</pattern>',
      '<pattern id="cloth" width="20" height="20" patternUnits="userSpaceOnUse">',
        '<rect width="20" height="20" fill="#FAF4E8"/>',
        '<rect width="10" height="10" fill="#E8B8A8" opacity="0.55"/>',
        '<rect x="10" y="10" width="10" height="10" fill="#E8B8A8" opacity="0.55"/>',
      '</pattern>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Стена, фартук и стол со скатертью
    '<rect width="300" height="168" fill="url(#wall)"/>',
    '<rect y="84" width="300" height="84" fill="url(#tilebg)"/>',
    '<rect y="166" width="300" height="134" fill="url(#table)"/>',
    '<path d="M0 206 Q75 196 150 206 T300 206 V300 H0 Z" fill="url(#cloth)"/>',
    '<path d="M0 206 Q75 196 150 206 T300 206" fill="none" stroke="#D18F7C" stroke-width="3"/>',

    // Деревянная полка через верхние сектора 1-2-3
    '<rect x="0" y="82" width="300" height="10" fill="#8B5A3C"/>',
    '<rect x="0" y="82" width="300" height="3" fill="#B07A56"/>',

    // Сектор 1 (верх слева): Красная чашка с паром
    '<g transform="translate(48,54)">',
      '<path d="M-8 -18 Q-12 -28 -6 -36 M6 -18 Q2 -28 8 -36" fill="none" stroke="#FFFDF6" stroke-width="3" stroke-linecap="round" opacity="0.85"/>',
      '<path d="M14 -4 Q26 -4 26 7 Q26 18 14 18" fill="none" stroke="#C43B3B" stroke-width="4.5"/>',
      '<rect x="-18" y="-12" width="34" height="36" rx="5" fill="#D94E4E"/>',
      '<circle cx="-8" cy="4" r="3" fill="#FAF6EB"/><circle cx="4" cy="10" r="3" fill="#FAF6EB"/><circle cx="4" cy="-2" r="2.5" fill="#FAF6EB"/>',
      '<ellipse cx="-1" cy="26" rx="24" ry="4" fill="#FAF6EB" stroke="#D9C7AE" stroke-width="1.5"/>',
    '</g>',

    // Сектор 2 (верх центр): Кекс с вишенкой
    '<g transform="translate(150,58)">',
      '<polygon points="-18,4 18,4 13,24 -13,24" fill="#C79663"/>',
      '<path d="M-12 4 V24 M-4 4 V24 M4 4 V24 M12 4 V24" stroke="#A67445" stroke-width="1.5"/>',
      '<path d="M-22 6 C-24 -12 -10 -20 0 -20 C10 -20 24 -12 22 6 Z" fill="#E87A90"/>',
      '<circle cx="-9" cy="-6" r="2.2" fill="#FFFDF6"/><circle cx="8" cy="-4" r="2.2" fill="#FFFDF6"/><circle cx="0" cy="-12" r="2" fill="#F5C542"/>',
      '<circle cx="0" cy="-24" r="6" fill="#D93E45"/>',
      '<circle cx="-2" cy="-26" r="1.8" fill="#FFF5E6"/>',
    '</g>',

    // Сектор 3 (верх справа): Голубой чайник
    '<g transform="translate(248,54)">',
      '<path d="M-16 8 Q-34 2 -32 -12" fill="none" stroke="#4E8BB8" stroke-width="6" stroke-linecap="round"/>',
      '<path d="M16 -8 Q34 -8 34 6 Q34 20 16 18" fill="none" stroke="#3D749E" stroke-width="5"/>',
      '<ellipse cx="0" cy="8" rx="22" ry="20" fill="#4E8BB8"/>',
      '<ellipse cx="-7" cy="2" rx="5" ry="9" fill="#7CC6E8" opacity="0.65"/>',
      '<ellipse cx="0" cy="-12" rx="14" ry="5" fill="#3D749E"/>',
      '<circle cx="0" cy="-19" r="5" fill="#7CC6E8"/>',
    '</g>',

    // Сектор 4 (середина слева): Золотой самовар
    '<g transform="translate(52,150)">',
      '<rect x="-18" y="34" width="36" height="8" rx="2" fill="#C98A2B"/>',
      '<rect x="-8" y="22" width="16" height="14" fill="#D99B34"/>',
      '<ellipse cx="0" cy="2" rx="24" ry="26" fill="#F0B83D"/>',
      '<ellipse cx="-8" cy="-2" rx="6" ry="15" fill="#FFF0A8" opacity="0.55"/>',
      '<path d="M-22 -8 Q-34 -8 -34 2 Q-34 12 -22 10 M22 -8 Q34 -8 34 2 Q34 12 22 10" fill="none" stroke="#7D4F32" stroke-width="4"/>',
      '<rect x="-14" y="-30" width="28" height="8" rx="2" fill="#D99B34"/>',
      '<rect x="-8" y="-40" width="16" height="12" fill="#F0B83D"/>',
      '<path d="M0 10 H12 V16" fill="none" stroke="#8B5A3C" stroke-width="4" stroke-linecap="round"/>',
    '</g>',

    // Сектор 5 (центр): Красная кастрюля с паром
    '<g transform="translate(150,156)">',
      '<path d="M-10 -34 Q-14 -44 -8 -52 M8 -34 Q4 -44 10 -52" fill="none" stroke="#FFFDF6" stroke-width="3" stroke-linecap="round" opacity="0.85"/>',
      '<rect x="-34" y="-8" width="10" height="8" rx="3" fill="#8B5A3C"/>',
      '<rect x="24" y="-8" width="10" height="8" rx="3" fill="#8B5A3C"/>',
      '<rect x="-26" y="-12" width="52" height="38" rx="6" fill="#D94E4E"/>',
      '<rect x="-20" y="-6" width="8" height="24" rx="3" fill="#F28A8A" opacity="0.45"/>',
      '<path d="M-28 -12 Q0 -26 28 -12 Z" fill="#C43B3B"/>',
      '<circle cx="0" cy="-22" r="5" fill="#8B5A3C"/>',
    '</g>',

    // Сектор 6 (середина справа): Банка мёда
    '<g transform="translate(248,154)">',
      '<rect x="-22" y="-14" width="44" height="44" rx="10" fill="#F5B838"/>',
      '<rect x="-16" y="-4" width="32" height="22" rx="3" fill="#FAF6EB"/>',
      '<circle cx="0" cy="7" r="6" fill="#E88B38"/>',
      '<rect x="-18" y="-22" width="36" height="9" rx="2" fill="#D94E4E"/>',
      '<rect x="-20" y="-30" width="40" height="10" rx="3" fill="#8B5A3C"/>',
      '<circle cx="0" cy="-33" r="4" fill="#B07A56"/>',
    '</g>',

    // Сектор 7 (низ слева): Голубой кувшин
    '<g transform="translate(52,248)">',
      '<path d="M14 -14 Q32 -14 32 4 Q32 22 14 20" fill="none" stroke="#3D749E" stroke-width="5"/>',
      '<path d="M-16 -28 L-24 -22 L-14 -16 V-4 C-24 4 -24 24 -12 32 H12 C24 24 24 4 14 -4 V-28 Z" fill="#4E8BB8"/>',
      '<ellipse cx="-6" cy="10" rx="5" ry="12" fill="#7CC6E8" opacity="0.55"/>',
      '<ellipse cx="0" cy="-28" rx="15" ry="4" fill="#7CC6E8"/>',
    '</g>',

    // Сектор 8 (низ центр): Праздничный торт со свечой
    '<g transform="translate(150,254)">',
      '<ellipse cx="0" cy="26" rx="36" ry="7" fill="#8B5A3C"/>',
      '<rect x="-28" y="0" width="56" height="26" rx="4" fill="#D9A066"/>',
      '<rect x="-28" y="10" width="56" height="5" fill="#D94E4E"/>',
      '<rect x="-20" y="-20" width="40" height="20" rx="4" fill="#E87A90"/>',
      '<path d="M-20 -12 Q-12 -6 -4 -12 T12 -12 T20 -12" fill="none" stroke="#FAF6EB" stroke-width="3"/>',
      '<rect x="-3" y="-34" width="6" height="14" rx="1" fill="#FAF6EB"/>',
      '<ellipse cx="0" cy="-40" rx="4" ry="7" fill="#F5C542"/>',
      '<ellipse cx="0" cy="-39" rx="2" ry="4" fill="#E88B38"/>',
    '</g>',

    // Сектор 9 (низ справа): Спелая груша на блюдце
    '<g transform="translate(248,254)">',
      '<ellipse cx="0" cy="24" rx="32" ry="7" fill="#FAF6EB" stroke="#D9C7AE" stroke-width="2"/>',
      '<path d="M0 -24 C10 -24 12 -10 18 2 C24 14 16 26 0 26 C-16 26 -24 14 -18 2 C-12 -10 -10 -24 0 -24 Z" fill="#E8C23A"/>',
      '<ellipse cx="-7" cy="8" rx="4" ry="9" transform="rotate(-12 -7 8)" fill="#FFF4B8" opacity="0.7"/>',
      '<path d="M0 -24 Q2 -34 6 -36" fill="none" stroke="#7D4F32" stroke-width="3.5" stroke-linecap="round"/>',
      '<ellipse cx="12" cy="-30" rx="9" ry="5" transform="rotate(-24 12 -30)" fill="#4E8C57"/>',
    '</g>',

    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ].join("");

  var PANELS_PUZZLES = {
    "garden": [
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
    ],
    "kitchen": [
      {
        "id": "kitchen-v1-1",
        "size": "5×5",
        "name": "Чашка",
        "bg": "#F7EFE2",
        "rows": [
          ".w.w.",
          "rrrr.",
          "rrrrr",
          "rrrr.",
          ".rrr."
        ],
        "d": 0
      },
      {
        "id": "kitchen-v1-2",
        "size": "8×8",
        "name": "Кекс",
        "bg": "#F7EFE2",
        "rows": [
          "...rr...",
          "..pppp..",
          ".pppppp.",
          "pppppppp",
          ".tttttt.",
          ".t.tt.t.",
          "..tttt..",
          "..tttt.."
        ],
        "d": 0
      },
      {
        "id": "kitchen-v1-3",
        "size": "8×8",
        "name": "Чайник",
        "bg": "#F7EFE2",
        "rows": [
          "...cc...",
          "..cccc..",
          "c.cccccc",
          "cccccc.c",
          ".ccccc.c",
          ".ccccccc",
          "..cccc..",
          "..cccc.."
        ],
        "d": 0
      },
      {
        "id": "kitchen-v1-4",
        "size": "10×10",
        "name": "Самовар",
        "bg": "#F5ECE0",
        "rows": [
          "...yyyy...",
          "....oo....",
          "..yyyyyy..",
          "b.yoyyoy.b",
          "b.yoyyoy.b",
          "bbyyyyyybb",
          "..yoooyy..",
          "...yyyy...",
          "....oo....",
          "..oooooo.."
        ],
        "d": 1
      },
      {
        "id": "kitchen-v1-5",
        "size": "10×10",
        "name": "Кастрюля",
        "bg": "#F3EBE0",
        "rows": [
          "...w..w...",
          "...w.ww...",
          "....rr....",
          "..rrrrrr..",
          "rrrrrrrrrr",
          "r.rrrrrr.r",
          ".rrrrrrrr.",
          ".rrrrrrrr.",
          ".rrrrrrrr.",
          "..rrrrrr.."
        ],
        "d": 1
      },
      {
        "id": "kitchen-v1-6",
        "size": "10×10",
        "name": "Банка мёда",
        "bg": "#F8F0DF",
        "rows": [
          "....bb....",
          "..bbbbbb..",
          "...rrrr...",
          "..yyyyyy..",
          "yyyyyyyyyy",
          "yy..oo..yy",
          "yy..oo..yy",
          "yyyyyyyyyy",
          ".yyyyyyyy.",
          "..yyyyyy.."
        ],
        "d": 1
      },
      {
        "id": "kitchen-v1-7",
        "size": "10×10",
        "name": "Кувшин",
        "bg": "#EFE9DF",
        "rows": [
          "..ccccc...",
          "...cccc...",
          "...cccc...",
          "..ccccccc.",
          ".cccccc..c",
          "ccccccc..c",
          "ccccccc..c",
          "ccccccccc.",
          ".cccccc...",
          "..ccccc..."
        ],
        "d": 1
      },
      {
        "id": "kitchen-v1-8",
        "size": "10×10",
        "name": "Торт",
        "bg": "#F8ECE6",
        "rows": [
          "....oo....",
          "....ww....",
          "..pppppp..",
          "..p.pp.p..",
          "..pppppp..",
          ".tttttttt.",
          "tttttttttt",
          "tt.rrrr.tt",
          "tttttttttt",
          ".bbbbbbbb."
        ],
        "d": 2
      },
      {
        "id": "kitchen-v1-9",
        "size": "10×10",
        "name": "Груша",
        "bg": "#F3F2E2",
        "rows": [
          "....b.gg..",
          "....bggg..",
          "...yyyy...",
          "...yyyy...",
          "..yyyyyy..",
          ".yywyyyyy.",
          "yyyyyyyyyy",
          "yyyyyyyyyy",
          ".yyyyyyyy.",
          "..yyyyyy.."
        ],
        "d": 2
      }
    ]
  };

  var PANELS = [
    {
      id: "garden",
      title: "Уютный сад",
      art: "data:image/svg+xml," + encodeURIComponent(GARDEN_SVG),
      puzzles: PANELS_PUZZLES.garden
    },
    {
      id: "kitchen",
      title: "Уютная кухня",
      art: "data:image/svg+xml," + encodeURIComponent(KITCHEN_SVG),
      puzzles: PANELS_PUZZLES.kitchen
    }
  ];

  global.MOZAIKA_DATA = {
    COLORS: COLORS,
    PANELS: PANELS,
    PANEL_TITLE: PANELS[0].title,
    PANEL_ART: PANELS[0].art,
    PUZZLES: PANELS[0].puzzles
  };
})(window);
