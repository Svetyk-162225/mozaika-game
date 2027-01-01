(function (global) {
  "use strict";

  var COLORS = {
    "y": "#F5C542", // солнечно-жёлтый / самовар / мёд / луч маяка
    "o": "#E88B38", // тёплый оранжевый / рыбка / звезда
    "r": "#D94E4E", // красный / крыша / кастрюля / маяк / краб
    "p": "#E87A90", // розовый / глазурь / ракушка
    "w": "#FAF6EB", // молочно-белый / пар / парус / чайка
    "g": "#4E8C57", // садовая зелень / пальма
    "b": "#8B5A3C", // коричневое дерево / скала / ствол
    "t": "#C79663", // светлое дерево / песок / бисквит
    "c": "#4E8BB8", // голубой / чайник / кувшин
    "s": "#7CC6E8", // светло-голубой / вода / волна
    "d": "#3B4D59"  // графит / глаза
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
      '<linearGradient id="kwall" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#F7EBD5"/>',
        '<stop offset="100%" stop-color="#E7CFA8"/>',
      '</linearGradient>',
      '<linearGradient id="kwin" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#8FD0EE"/>',
        '<stop offset="100%" stop-color="#D7F0E4"/>',
      '</linearGradient>',
      '<pattern id="tilebg" width="20" height="20" patternUnits="userSpaceOnUse">',
        '<rect width="20" height="20" fill="#F9F2E4"/>',
        '<path d="M20 0H0V20" fill="none" stroke="#E2CFB1" stroke-width="1"/>',
      '</pattern>',
      '<pattern id="cloth" width="20" height="20" patternUnits="userSpaceOnUse">',
        '<rect width="20" height="20" fill="#FAF4E8"/>',
        '<rect width="10" height="10" fill="#E8B2A2" opacity="0.6"/>',
        '<rect x="10" y="10" width="10" height="10" fill="#E8B2A2" opacity="0.6"/>',
      '</pattern>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Стена и кафельный фартук
    '<rect width="300" height="170" fill="url(#kwall)"/>',
    '<rect y="114" width="300" height="58" fill="url(#tilebg)"/>',
    '<rect y="166" width="300" height="14" fill="#B07A49"/>',

    // Солнечное кухонное окно слева (пересекает сектора 1 и 4)
    '<g>',
      '<rect x="14" y="14" width="96" height="96" rx="3" fill="url(#kwin)" stroke="#FAF6EB" stroke-width="5"/>',
      '<circle cx="42" cy="96" r="22" fill="#6DB367"/><circle cx="84" cy="100" r="24" fill="#5BA460"/>',
      '<circle cx="84" cy="36" r="12" fill="#FAD24B"/>',
      '<line x1="62" y1="14" x2="62" y2="110" stroke="#FAF6EB" stroke-width="4"/>',
      '<line x1="14" y1="62" x2="110" y2="62" stroke="#FAF6EB" stroke-width="4"/>',
      '<path d="M10 14 Q36 28 18 82 H8 Z" fill="#E87A90" opacity="0.88"/>',
      '<path d="M114 14 Q88 28 106 82 H116 Z" fill="#E87A90" opacity="0.88"/>',
      '<rect x="8" y="108" width="108" height="7" rx="2" fill="#FAF6EB"/>',
    '</g>',

    // Деревянная полка справа (сектора 2 и 3) с чайником, банкой и тарелками
    '<g>',
      '<rect x="132" y="84" width="156" height="9" rx="2" fill="#8B5A3C"/>',
      '<rect x="142" y="93" width="6" height="14" fill="#6E442B"/>',
      '<rect x="272" y="93" width="6" height="14" fill="#6E442B"/>',
      // Декоративная тарелка на полке
      '<circle cx="158" cy="64" r="18" fill="#FAF6EB" stroke="#4E8BB8" stroke-width="3"/>',
      '<circle cx="158" cy="64" r="8" fill="#7CC6E8" opacity="0.5"/>',
      // Голубой чайник на полке
      '<g transform="translate(212,62)">',
        '<path d="M-13 6 Q-27 0 -25 -10" fill="none" stroke="#4E8BB8" stroke-width="5" stroke-linecap="round"/>',
        '<path d="M13 -6 Q27 -6 27 5 Q27 16 13 14" fill="none" stroke="#3D749E" stroke-width="4"/>',
        '<ellipse cx="0" cy="6" rx="18" ry="16" fill="#4E8BB8"/>',
        '<ellipse cx="-6" cy="2" rx="4" ry="7" fill="#7CC6E8" opacity="0.65"/>',
        '<ellipse cx="0" cy="-10" rx="11" ry="4" fill="#3D749E"/>',
        '<circle cx="0" cy="-15" r="4" fill="#7CC6E8"/>',
      '</g>',
      // Маленькая баночка со специями
      '<rect x="256" y="54" width="22" height="30" rx="5" fill="#F5C542"/>',
      '<rect x="254" y="48" width="26" height="7" rx="2" fill="#D94E4E"/>',
    '</g>',

    // Красная кастрюля на задней столешнице (центр, пар поднимается вверх)
    '<g transform="translate(154,148)">',
      '<path d="M-8 -28 Q-12 -38 -6 -46 M8 -28 Q4 -38 10 -46" fill="none" stroke="#FFFDF6" stroke-width="3" stroke-linecap="round" opacity="0.85"/>',
      '<rect x="-28" y="-8" width="8" height="7" rx="2" fill="#8B5A3C"/>',
      '<rect x="20" y="-8" width="8" height="7" rx="2" fill="#8B5A3C"/>',
      '<rect x="-22" y="-10" width="44" height="32" rx="5" fill="#D94E4E"/>',
      '<path d="M-24 -10 Q0 -22 24 -10 Z" fill="#C43B3B"/>',
      '<circle cx="0" cy="-19" r="4" fill="#8B5A3C"/>',
    '</g>',

    // Широкий обеденный стол со скатертью (занимает всю нижнюю половину)
    '<polygon points="0,180 300,180 300,300 0,300" fill="url(#cloth)"/>',
    '<rect y="176" width="300" height="8" fill="#D9A875"/>',
    '<path d="M0 284 Q30 296 60 284 T120 284 T180 284 T240 284 T300 284 V300 H0 Z" fill="#B07A49"/>',

    // Золотой самовар слева на столе (пересекает сектора 4 и 7)
    '<g transform="translate(56,184)">',
      '<ellipse cx="0" cy="40" rx="28" ry="7" fill="#8B5A3C" opacity="0.25"/>',
      '<path d="M-4 -46 Q-8 -58 -2 -66 M6 -46 Q2 -58 8 -66" fill="none" stroke="#FFFDF6" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>',
      '<rect x="-18" y="30" width="36" height="8" rx="2" fill="#C98A2B"/>',
      '<rect x="-8" y="18" width="16" height="14" fill="#D99B34"/>',
      '<ellipse cx="0" cy="0" rx="23" ry="25" fill="#F0B83D"/>',
      '<ellipse cx="-7" cy="-3" rx="6" ry="14" fill="#FFF0A8" opacity="0.55"/>',
      '<path d="M-21 -8 Q-32 -8 -32 2 Q-32 10 -21 8 M21 -8 Q32 -8 32 2 Q32 10 21 8" fill="none" stroke="#7D4F32" stroke-width="3.5"/>',
      '<rect x="-13" y="-30" width="26" height="8" rx="2" fill="#D99B34"/>',
      '<rect x="-7" y="-38" width="14" height="10" fill="#F0B83D"/>',
      '<path d="M0 8 H12 V14" fill="none" stroke="#8B5A3C" stroke-width="3.5" stroke-linecap="round"/>',
    '</g>',

    // Красная чашка в горошек перед самоваром
    '<g transform="translate(64,252)">',
      '<ellipse cx="0" cy="14" rx="22" ry="5" fill="#FAF6EB" stroke="#D9C7AE" stroke-width="1.5"/>',
      '<path d="M11 -4 Q21 -4 21 4 Q21 12 11 11" fill="none" stroke="#C43B3B" stroke-width="3.5"/>',
      '<rect x="-14" y="-10" width="27" height="24" rx="4" fill="#D94E4E"/>',
      '<circle cx="-6" cy="0" r="2.2" fill="#FAF6EB"/><circle cx="4" cy="5" r="2.2" fill="#FAF6EB"/><circle cx="4" cy="-4" r="2" fill="#FAF6EB"/>',
    '</g>',

    // Праздничный торт на подставке в центре стола (сектора 5 и 8)
    '<g transform="translate(154,234)">',
      '<ellipse cx="0" cy="30" rx="38" ry="8" fill="#8B5A3C" opacity="0.22"/>',
      '<rect x="-7" y="16" width="14" height="12" fill="#FAF6EB"/>',
      '<ellipse cx="0" cy="28" rx="20" ry="5" fill="#E8DCC8"/>',
      '<ellipse cx="0" cy="16" rx="36" ry="7" fill="#FAF6EB" stroke="#D9C7AE" stroke-width="1.5"/>',
      '<rect x="-28" y="-8" width="56" height="24" rx="4" fill="#D9A066"/>',
      '<rect x="-28" y="1" width="56" height="5" fill="#D94E4E"/>',
      '<rect x="-20" y="-26" width="40" height="18" rx="4" fill="#E87A90"/>',
      '<path d="M-20 -18 Q-12 -12 -4 -18 T12 -18 T20 -18" fill="none" stroke="#FAF6EB" stroke-width="2.5"/>',
      '<rect x="-2.5" y="-38" width="5" height="12" rx="1" fill="#FAF6EB"/>',
      '<ellipse cx="0" cy="-43" rx="3.5" ry="6" fill="#F5C542"/>',
    '</g>',

    // Кекс с вишенкой рядом с тортом
    '<g transform="translate(110,256)">',
      '<polygon points="-12,2 12,2 9,15 -9,15" fill="#C79663"/>',
      '<path d="M-14 4 C-15 -9 -6 -14 0 -14 C6 -14 15 -9 14 4 Z" fill="#E87A90"/>',
      '<circle cx="0" cy="-16" r="4" fill="#D93E45"/>',
    '</g>',

    // Голубой кувшин, банка мёда и спелая груша справа на столе (сектора 6 и 9)
    '<g transform="translate(260,188)">',
      '<path d="M12 -12 Q26 -12 26 4 Q26 18 12 16" fill="none" stroke="#3D749E" stroke-width="4.5"/>',
      '<path d="M-14 -24 L-20 -19 L-12 -14 V-4 C-20 4 -20 22 -10 28 H10 C20 22 20 4 12 -4 V-24 Z" fill="#4E8BB8"/>',
      '<ellipse cx="-5" cy="8" rx="4" ry="10" fill="#7CC6E8" opacity="0.55"/>',
      '<ellipse cx="0" cy="-24" rx="13" ry="3.5" fill="#7CC6E8"/>',
    '</g>',
    '<g transform="translate(224,228)">',
      '<rect x="-17" y="-10" width="34" height="34" rx="8" fill="#F5B838"/>',
      '<rect x="-12" y="-2" width="24" height="17" rx="2" fill="#FAF6EB"/>',
      '<circle cx="0" cy="6" r="4.5" fill="#E88B38"/>',
      '<rect x="-14" y="-17" width="28" height="7" rx="2" fill="#D94E4E"/>',
      '<rect x="-16" y="-23" width="32" height="7" rx="2" fill="#8B5A3C"/>',
    '</g>',
    '<g transform="translate(256,258)">',
      '<ellipse cx="0" cy="14" rx="24" ry="6" fill="#FAF6EB" stroke="#D9C7AE" stroke-width="1.5"/>',
      '<path d="M0 -18 C7 -18 8 -8 12 1 C16 10 11 17 0 17 C-11 17 -16 10 -12 1 C-8 -8 -7 -18 0 -18 Z" fill="#E8C23A"/>',
      '<path d="M0 -18 Q2 -25 5 -26" fill="none" stroke="#7D4F32" stroke-width="2.5" stroke-linecap="round"/>',
      '<ellipse cx="9" cy="-22" rx="7" ry="3.5" transform="rotate(-24 9 -22)" fill="#4E8C57"/>',
    '</g>',

    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ].join("");

  var SEA_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#6BBCE6"/>',
        '<stop offset="72%" stop-color="#BEE6F6"/>',
        '<stop offset="100%" stop-color="#FAF0D2"/>',
      '</linearGradient>',
      '<linearGradient id="water" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#2E7FAD"/>',
        '<stop offset="55%" stop-color="#48A2C6"/>',
        '<stop offset="100%" stop-color="#76CAD9"/>',
      '</linearGradient>',
      '<linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#F4DBA4"/>',
        '<stop offset="100%" stop-color="#D6AA69"/>',
      '</linearGradient>',
      '<pattern id="mosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,35,28,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',

    // Небо, солнце, облака
    '<rect width="300" height="124" fill="url(#ssky)"/>',
    '<circle cx="42" cy="40" r="30" fill="#FFF2B2" opacity="0.5"/>',
    '<circle cx="42" cy="40" r="18" fill="#FAD24B"/>',
    '<g fill="#FFFDF6" opacity="0.9">',
      '<circle cx="96" cy="30" r="10"/><circle cx="110" cy="26" r="13"/><circle cx="125" cy="30" r="9"/>',
      '<rect x="94" y="30" width="33" height="9" rx="4.5"/>',
      '<circle cx="182" cy="26" r="8"/><circle cx="194" cy="23" r="11"/><circle cx="206" cy="27" r="7"/>',
      '<rect x="180" y="27" width="28" height="7" rx="3.5"/>',
    '</g>',

    // Чайки над морем
    '<g fill="none" stroke="#FAF6EB" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">',
      '<path d="M26 78 Q36 66 45 78 Q54 66 64 78"/>',
      '<path d="M74 60 Q81 52 87 60 Q93 52 100 60" stroke-width="2.2"/>',
      '<path d="M138 48 Q144 41 149 48 Q154 41 160 48" stroke-width="2"/>',
    '</g>',

    // Море и волны
    '<rect y="114" width="300" height="140" fill="url(#water)"/>',
    '<g stroke="#B8E7F5" stroke-width="2.5" stroke-linecap="round" opacity="0.6">',
      '<path d="M14 134 Q32 129 50 134 M124 130 Q144 126 164 130 M18 164 Q38 159 58 164"/>',
      '<path d="M90 156 Q110 152 130 156 M16 196 Q36 191 56 196"/>',
    '</g>',

    // Скалистый мыс справа с высоким маяком (пересекает сектора 3 и 6)
    '<g>',
      '<path d="M196 126 Q226 102 268 104 L300 112 V154 H186 Z" fill="#6F5B4B"/>',
      '<path d="M210 124 Q240 108 286 112 L300 118 V142 H200 Z" fill="#8A725E"/>',
      '<g transform="translate(244,96)">',
        '<polygon points="-10,-48 -64,-68 -64,-30" fill="#FFF0A8" opacity="0.38"/>',
        '<polygon points="10,-48 56,-64 56,-34" fill="#FFF0A8" opacity="0.38"/>',
        '<polygon points="-14,16 -9,-40 9,-40 14,16" fill="#FAF6EB"/>',
        '<polygon points="-12,4 -11,-8 11,-8 12,4" fill="#D94E4E"/>',
        '<polygon points="-10,-20 -9,-32 9,-32 10,-20" fill="#D94E4E"/>',
        '<rect x="-8" y="-52" width="16" height="12" fill="#F5C542"/>',
        '<polygon points="-11,-52 0,-66 11,-52" fill="#D94E4E"/>',
        '<rect x="-2.5" y="-16" width="5" height="6" rx="2.5" fill="#3B4D59"/>',
      '</g>',
    '</g>',

    // Парусник на море (пересекает сектора 2 и 5)
    '<g transform="translate(122,126)">',
      '<ellipse cx="0" cy="14" rx="34" ry="5" fill="#23658C" opacity="0.35"/>',
      '<line x1="0" y1="-58" x2="0" y2="2" stroke="#7C5035" stroke-width="3"/>',
      '<polygon points="0,-56 16,-50 0,-44" fill="#D94E4E"/>',
      '<polygon points="-2,-52 -34,-6 -2,-6" fill="#FAF6EB"/>',
      '<polygon points="2,-42 26,-6 2,-6" fill="#F2E2C4"/>',
      '<path d="M-32 0 H32 L22 14 H-22 Z" fill="#8B5A3C"/>',
      '<rect x="-26" y="4" width="52" height="3.5" fill="#D94E4E"/>',
    '</g>',

    // Рыбка в прозрачной воде слева
    '<g transform="translate(46,184)">',
      '<polygon points="12,0 24,-9 24,9" fill="#E88B38"/>',
      '<ellipse cx="0" cy="0" rx="17" ry="10" fill="#E88B38"/>',
      '<path d="M-5 -9 Q-2 0 -5 9 M3 -8 Q6 0 3 8" fill="none" stroke="#F5C542" stroke-width="3"/>',
      '<circle cx="-9" cy="-2" r="2.2" fill="#FAF6EB"/><circle cx="-10" cy="-2" r="1.1" fill="#3B4D59"/>',
      '<circle cx="-22" cy="-9" r="2" fill="#FAF6EB" opacity="0.75"/>',
      '<circle cx="-26" cy="-16" r="2.6" fill="#FAF6EB" opacity="0.6"/>',
    '</g>',

    // Песчаный берег, уходящий по диагонали вверх-вправо (единая береговая линия)
    '<path d="M0 236 Q78 224 148 192 Q216 160 300 166 V300 H0 Z" fill="url(#sand)"/>',
    '<path d="M0 236 Q78 224 148 192 Q216 160 300 166" fill="none" stroke="#FAF6EB" stroke-width="6" opacity="0.85"/>',

    // Пляжный зонтик и полотенце на берегу (сектора 5 и 8)
    '<g>',
      '<polygon points="104,226 164,216 184,238 122,248" fill="#4E8BB8"/>',
      '<polygon points="116,224 152,218 172,240 134,246" fill="#FAF6EB"/>',
      '<polygon points="128,222 142,220 160,242 146,244" fill="#E87A90"/>',
      '<g transform="translate(152,188)">',
        '<line x1="0" y1="-22" x2="-6" y2="40" stroke="#8B5A3C" stroke-width="4" stroke-linecap="round"/>',
        '<path d="M-40 -2 C-38 -34 38 -34 40 -2 Z" fill="#D94E4E"/>',
        '<path d="M-18 -2 C-16 -30 16 -30 18 -2 Z" fill="#F5C542"/>',
        '<path d="M-5 -2 C-4 -28 4 -28 5 -2 Z" fill="#FAF6EB"/>',
        '<circle cx="0" cy="-27" r="3.5" fill="#8B5A3C"/>',
      '</g>',
    '</g>',

    // Высокая пальма справа (пересекает сектора 3, 6, 9 — как яблоня в саду)
    '<g>',
      '<path d="M266 244 Q244 190 258 134" fill="none" stroke="#8B5A3C" stroke-width="12" stroke-linecap="round"/>',
      '<path d="M254 220 L264 218 M250 198 L260 196 M248 176 L258 174 M250 154 L260 152" stroke="#6E442B" stroke-width="2.2"/>',
      '<g fill="#4E8C57">',
        '<path d="M258 134 Q226 116 206 140 Q232 136 258 134 Z"/>',
        '<path d="M258 134 Q222 140 212 168 Q236 150 258 134 Z"/>',
        '<path d="M258 134 Q282 114 300 138 Q276 136 258 134 Z"/>',
        '<path d="M258 134 Q286 142 296 170 Q274 150 258 134 Z"/>',
        '<path d="M258 134 Q264 104 242 100 Q248 120 258 134 Z"/>',
      '</g>',
      '<circle cx="252" cy="140" r="4.5" fill="#6E442B"/><circle cx="262" cy="141" r="4.5" fill="#6E442B"/>',
    '</g>',

    // Передний план на песке: морская звезда, розовая ракушка и краб
    '<g transform="translate(52,266)">',
      '<polygon points="0,-20 6,-7 20,-5 9,4 12,18 0,11 -12,18 -9,4 -20,-5 -6,-7" fill="#E88B38" stroke="#C96D24" stroke-width="1.8" stroke-linejoin="round"/>',
      '<circle cx="0" cy="0" r="4" fill="#F5C542"/>',
    '</g>',
    '<g transform="translate(132,272)">',
      '<path d="M-18 4 C-20 -12 -9 -18 0 -18 C9 -18 20 -12 18 4 L8 14 H-8 Z" fill="#E87A90"/>',
      '<path d="M-9 14 H9 L11 19 H-11 Z" fill="#D4627A"/>',
      '<g stroke="#FAF6EB" stroke-width="1.8" stroke-linecap="round" opacity="0.8">',
        '<line x1="0" y1="11" x2="0" y2="-15"/><line x1="-4" y1="11" x2="-10" y2="-12"/><line x1="4" y1="11" x2="10" y2="-12"/>',
      '</g>',
    '</g>',
    '<g transform="translate(232,270)">',
      '<g stroke="#C43B3B" stroke-width="3" stroke-linecap="round" fill="none">',
        '<path d="M-14 5 L-24 12 M-12 9 L-20 17 M14 5 L24 12 M12 9 L20 17"/>',
        '<path d="M-14 -3 Q-22 -10 -20 -18 M14 -3 Q22 -10 20 -18"/>',
      '</g>',
      '<circle cx="-20" cy="-20" r="5" fill="#D94E4E"/><circle cx="20" cy="-20" r="5" fill="#D94E4E"/>',
      '<ellipse cx="0" cy="2" rx="17" ry="11" fill="#D94E4E"/>',
      '<circle cx="-6" cy="-12" r="3" fill="#FAF6EB"/><circle cx="6" cy="-12" r="3" fill="#FAF6EB"/>',
      '<circle cx="-6" cy="-12" r="1.4" fill="#3B4D59"/><circle cx="6" cy="-12" r="1.4" fill="#3B4D59"/>',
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
    ],
    "sea": [
      {
        "id": "sea-v1-1",
        "size": "5×5",
        "name": "Чайка",
        "bg": "#CFEAF7",
        "rows": [
          ".w.w.",
          "w.w.w",
          "..w..",
          ".sss.",
          "sssss"
        ],
        "d": 0
      },
      {
        "id": "sea-v1-2",
        "size": "8×8",
        "name": "Парусник",
        "bg": "#CBE8F6",
        "rows": [
          "....r...",
          "...ww...",
          "..www...",
          ".wwww.r.",
          ".wwwwrr.",
          "....b...",
          "bbbbbbbb",
          ".bbbbbb."
        ],
        "d": 0
      },
      {
        "id": "sea-v1-3",
        "size": "8×8",
        "name": "Маяк",
        "bg": "#CFE8F5",
        "rows": [
          "...rr...",
          "y.yyyy.y",
          "..rrrr..",
          "..w..w..",
          "..rrrr..",
          ".wwwwww.",
          ".rrrrrr.",
          "bbbbbbbb"
        ],
        "d": 0
      },
      {
        "id": "sea-v1-4",
        "size": "10×10",
        "name": "Рыбка",
        "bg": "#CBE9F4",
        "rows": [
          "....oo....",
          "...oyyo...",
          "..ooyyoo.o",
          ".oo.yyoooo",
          "oooyyooooy",
          "oooyyooooy",
          ".ooyyooooy",
          "..ooyyoo.o",
          "...oyyo...",
          "....oo...."
        ],
        "d": 1
      },
      {
        "id": "sea-v1-5",
        "size": "10×10",
        "name": "Зонтик",
        "bg": "#D9F0FA",
        "rows": [
          "....rr....",
          "..rrrrrr..",
          ".rryyyyrr.",
          "rryyyyyyrr",
          "rryy..yyrr",
          "....bb....",
          "....bb....",
          "....bb....",
          "..ttbbtt..",
          "tttttttttt"
        ],
        "d": 1
      },
      {
        "id": "sea-v1-6",
        "size": "10×10",
        "name": "Пальма",
        "bg": "#D8EFF9",
        "rows": [
          "..gg..gg..",
          "gggggggggg",
          "gg.gggg.gg",
          "g...bb...g",
          "....bb....",
          "....bb....",
          "...bb.....",
          "...bb.....",
          "..bbbbbb..",
          "tttttttttt"
        ],
        "d": 1
      },
      {
        "id": "sea-v1-7",
        "size": "10×10",
        "name": "Звезда",
        "bg": "#F7EBD2",
        "rows": [
          "....oo....",
          "...oooo...",
          "...oooo...",
          "oooooooooo",
          ".oooyyooo.",
          "..ooyyoo..",
          "..oooooo..",
          ".ooo..ooo.",
          "oo......oo",
          "tttttttttt"
        ],
        "d": 1
      },
      {
        "id": "sea-v1-8",
        "size": "10×10",
        "name": "Ракушка",
        "bg": "#F7EBD2",
        "rows": [
          "...pppp...",
          ".pppppppp.",
          "pp.pwwp.pp",
          "p..p..p..p",
          "pp.p..p.pp",
          ".ppwwwwpp.",
          ".pp.pp.pp.",
          "..pppppp..",
          "...pppp...",
          "..pppppp.."
        ],
        "d": 2
      },
      {
        "id": "sea-v1-9",
        "size": "10×10",
        "name": "Краб",
        "bg": "#F6E9CE",
        "rows": [
          "rr......rr",
          "r.r....r.r",
          "rrr.dd.rrr",
          ".rrrrrrrr.",
          "..rrrrrr..",
          "rrrrrrrrrr",
          "r.rrrrrr.r",
          "r..rrrr..r",
          ".r.r..r.r.",
          ".r.r..r.r."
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
    },
    {
      id: "sea",
      title: "Морской берег",
      art: "data:image/svg+xml," + encodeURIComponent(SEA_SVG),
      puzzles: PANELS_PUZZLES.sea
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
