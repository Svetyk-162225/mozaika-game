(function (global) {
  "use strict";

  var COLORS = {
    "y": "#F5C542", // солнечно-жёлтый
    "o": "#E88B38", // тёплый оранжевый
    "r": "#D94E4E", // яблочно-красный / крыша / ягоды / краб
    "p": "#E87A90", // розовый / глазурь / ракушка
    "w": "#FAF6EB", // молочно-белый
    "g": "#4E8C57", // садовая зелень
    "b": "#8B5A3C", // коричневое дерево / корпус
    "t": "#C79663", // светлое дерево / бисквит / песок
    "c": "#4E8BB8", // голубой / море / чайник
    "s": "#7CC6E8", // светло-голубой / вода / пена
    "d": "#3B4D59"  // графит / якорь / камни
  };

  function toDataUri(parts) {
    return "data:image/svg+xml," + encodeURIComponent(parts.join(""));
  }

  var ART_GARDEN = toDataUri([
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
        '<circle cx="224" cy="46" r="8"/><circle cx="264" cy="34" r="9"/><circle cx="282" cy="68" r="8"/>',
        '<circle cx="244" cy="76" r="9"/><circle cx="214" cy="82" r="7"/>',
      '</g>',
      '<g fill="#FFF5E6" opacity="0.7">',
        '<circle cx="221" cy="43" r="2.2"/><circle cx="261" cy="31" r="2.5"/><circle cx="279" cy="65" r="2.2"/>',
        '<circle cx="241" cy="73" r="2.5"/><circle cx="212" cy="80" r="2"/>',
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
        '<rect x="104" y="162" width="6" height="24" rx="1"/><rect x="84" y="169" width="28" height="3"/>',
        '<rect x="84" y="179" width="28" height="3"/>',
      '</g>',
      '<rect x="65" y="104" width="12" height="24" fill="#8B5A3C"/>',
      '<circle cx="72" cy="96" r="5" fill="#FFFDF6" opacity="0.75"/><circle cx="79" cy="88" r="7" fill="#FFFDF6" opacity="0.6"/>',
      '<rect x="16" y="138" width="68" height="54" fill="#EBD0A4"/>',
      '<polygon points="8,142 50,104 92,142" fill="#CA4C3E"/><polygon points="14,140 50,109 86,140" fill="#D95B4B"/>',
      '<rect x="24" y="150" width="20" height="20" fill="#8ED0EE" stroke="#7D4F32" stroke-width="2.5"/>',
      '<line x1="34" y1="150" x2="34" y2="170" stroke="#7D4F32" stroke-width="2"/>',
      '<line x1="24" y1="160" x2="44" y2="160" stroke="#7D4F32" stroke-width="2"/>',
      '<rect x="54" y="152" width="20" height="40" rx="2" fill="#8B5A3C"/>',
      '<circle cx="69" cy="173" r="2.2" fill="#F5C542"/>',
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
      '<circle cx="20" cy="30" r="6" fill="#3B2B22"/>',
      '<rect x="15" y="40" width="10" height="3" rx="1.5" fill="#7C5035"/>',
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
        '<circle cx="-12" cy="0" r="6" fill="#FAF6EB"/><circle cx="12" cy="0" r="6" fill="#FAF6EB"/>',
        '<circle cx="0" cy="0" r="7" fill="#F5C542"/>',
      '</g>',
      '<g transform="translate(78,268) scale(0.62)">',
        '<circle cx="0" cy="-12" r="6" fill="#FAF6EB"/><circle cx="0" cy="12" r="6" fill="#FAF6EB"/>',
        '<circle cx="-12" cy="0" r="6" fill="#FAF6EB"/><circle cx="12" cy="0" r="6" fill="#FAF6EB"/>',
        '<circle cx="0" cy="0" r="7" fill="#F5C542"/>',
      '</g>',
    '</g>',
    '<g>',
      '<circle cx="118" cy="264" r="18" fill="#3D7B47"/><circle cx="132" cy="276" r="16" fill="#4E8F56"/>',
      '<circle cx="192" cy="260" r="16" fill="#3D7B47"/>',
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
      '<circle cx="242" cy="246" r="3.5" fill="#FFFDF5"/><circle cx="256" cy="240" r="4" fill="#FFFDF5"/>',
      '<circle cx="268" cy="248" r="3.2" fill="#FFFDF5"/>',
      '<rect x="220" y="272" width="8" height="14" rx="2" fill="#F4E5C8"/>',
      '<path d="M212 274 C212 262 236 262 236 274 Z" fill="#D6453D"/>',
      '<circle cx="222" cy="268" r="2" fill="#FFFDF5"/><circle cx="229" cy="270" r="1.8" fill="#FFFDF5"/>',
      '<path d="M236 286 L232 274 M272 286 L278 274 M286 288 L290 276" stroke="#6DB367" stroke-width="3" stroke-linecap="round"/>',
    '</g>',
    '<rect width="300" height="300" fill="url(#mosaic)"/>',
    '</svg>'
  ]);

  var ART_KITCHEN = toDataUri([
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="kwall" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#F7E5C8"/>',
        '<stop offset="100%" stop-color="#EDD0A8"/>',
      '</linearGradient>',
      '<linearGradient id="ktable" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#D9A875"/>',
        '<stop offset="100%" stop-color="#B07948"/>',
      '</linearGradient>',
      '<pattern id="kmosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(42,30,18,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',
    // Стена и обои в лёгкую полоску
    '<rect width="300" height="300" fill="url(#kwall)"/>',
    '<g fill="#E6C79C" opacity="0.35">',
      '<rect x="20" y="0" width="12" height="185"/><rect x="60" y="0" width="12" height="185"/>',
      '<rect x="100" y="0" width="12" height="185"/><rect x="140" y="0" width="12" height="185"/>',
      '<rect x="180" y="0" width="12" height="185"/><rect x="220" y="0" width="12" height="185"/>',
      '<rect x="260" y="0" width="12" height="185"/>',
    '</g>',
    // Стол и скатерть
    '<rect x="0" y="178" width="300" height="122" fill="url(#ktable)"/>',
    '<rect x="0" y="178" width="300" height="8" fill="#8E5B35"/>',
    '<path d="M0 218 H300 V300 H0 Z" fill="#FAF2E4"/>',
    '<g fill="#E68A98" opacity="0.28">',
      '<rect x="0" y="228" width="300" height="12"/><rect x="0" y="264" width="300" height="12"/>',
      '<rect x="30" y="218" width="14" height="82"/><rect x="110" y="218" width="14" height="82"/>',
      '<rect x="190" y="218" width="14" height="82"/><rect x="260" y="218" width="14" height="82"/>',
    '</g>',

    // Сектор 1 (верх слева): Часы-будильник / настенные часы
    '<g transform="translate(50,52)">',
      '<circle cx="-18" cy="-22" r="9" fill="#E88B38"/><circle cx="18" cy="-22" r="9" fill="#E88B38"/>',
      '<circle cx="0" cy="0" r="28" fill="#8B5A3C"/><circle cx="0" cy="0" r="22" fill="#FAF6EB"/>',
      '<line x1="0" y1="0" x2="0" y2="-13" stroke="#3B4D59" stroke-width="3" stroke-linecap="round"/>',
      '<line x1="0" y1="0" x2="11" y2="5" stroke="#3B4D59" stroke-width="2.5" stroke-linecap="round"/>',
      '<circle cx="0" cy="0" r="3" fill="#D94E4E"/>',
    '</g>',

    // Сектор 2 (верх центр): Подвесная лампа
    '<g transform="translate(150,0)">',
      '<rect x="-2" y="0" width="4" height="34" fill="#6B442A"/>',
      '<ellipse cx="0" cy="68" rx="36" ry="26" fill="#FFE896" opacity="0.35"/>',
      '<path d="M-32 62 Q-26 32 0 32 Q26 32 32 62 Z" fill="#E88B38"/>',
      '<path d="M-24 60 Q-18 38 0 38 Q18 38 24 60 Z" fill="#F5B44C"/>',
      '<circle cx="0" cy="64" r="9" fill="#FFF2A6"/>',
    '</g>',

    // Сектор 3 (верх справа): Полка с банкой варенья
    '<g>',
      '<rect x="206" y="84" width="84" height="8" rx="2" fill="#8B5A3C"/>',
      '<rect x="224" y="38" width="46" height="46" rx="10" fill="#D94E4E"/>',
      '<rect x="234" y="52" width="26" height="18" rx="3" fill="#FAF6EB"/>',
      '<circle cx="247" cy="61" r="4" fill="#D94E4E"/>',
      '<path d="M222 40 Q247 22 272 40 Z" fill="#E87A90"/>',
      '<rect x="226" y="38" width="42" height="5" rx="2" fill="#8B5A3C"/>',
    '</g>',

    // Сектор 4 (середина слева): Чайник
    '<g transform="translate(52,158)">',
      '<path d="M-20 8 Q-36 -6 -40 -16" fill="none" stroke="#4E8BB8" stroke-width="8" stroke-linecap="round"/>',
      '<path d="M22 -8 Q40 -8 40 8 Q40 22 22 22" fill="none" stroke="#3B7199" stroke-width="6" stroke-linecap="round"/>',
      '<ellipse cx="0" cy="8" rx="28" ry="24" fill="#4E8BB8"/>',
      '<ellipse cx="-8" cy="2" rx="7" ry="12" fill="#7CC6E8" opacity="0.5"/>',
      '<rect x="-16" y="-20" width="32" height="8" rx="4" fill="#8B5A3C"/>',
      '<circle cx="0" cy="-24" r="5" fill="#8B5A3C"/>',
      '<rect x="-18" y="28" width="36" height="6" rx="3" fill="#8B5A3C"/>',
    '</g>',

    // Сектор 5 (центр): Праздничный торт
    '<g transform="translate(150,162)">',
      '<ellipse cx="0" cy="26" rx="42" ry="8" fill="#8B5A3C"/>',
      '<rect x="-32" y="-14" width="64" height="38" rx="5" fill="#C79663"/>',
      '<rect x="-32" y="2" width="64" height="8" fill="#E87A90"/>',
      '<path d="M-34 -14 H34 V-2 Q24 6 16 -2 Q8 6 0 -2 Q-8 6 -16 -2 Q-24 6 -34 -2 Z" fill="#FAF6EB"/>',
      '<circle cx="-18" cy="-18" r="5" fill="#D94E4E"/><circle cx="18" cy="-18" r="5" fill="#D94E4E"/>',
      '<rect x="-3" y="-34" width="6" height="18" rx="2" fill="#F5C542"/>',
      '<ellipse cx="0" cy="-40" rx="4" ry="7" fill="#E88B38"/>',
    '</g>',

    // Сектор 6 (середина справа): Чашка с блюдцем и паром
    '<g transform="translate(248,162)">',
      '<path d="M-10 -26 Q-14 -38 -6 -46 M8 -26 Q4 -38 12 -46" fill="none" stroke="#FAF6EB" stroke-width="3" stroke-linecap="round" opacity="0.85"/>',
      '<path d="M18 -6 Q32 -6 32 6 Q32 16 18 16" fill="none" stroke="#8B5A3C" stroke-width="5" stroke-linecap="round"/>',
      '<path d="M-22 -16 H22 V10 Q22 24 0 24 Q-22 24 -22 10 Z" fill="#4E8BB8"/>',
      '<rect x="-14" y="-10" width="6" height="20" rx="3" fill="#7CC6E8" opacity="0.45"/>',
      '<ellipse cx="0" cy="25" rx="32" ry="6" fill="#8B5A3C"/>',
    '</g>',

    // Сектор 7 (низ слева): Груша на скатерти
    '<g transform="translate(52,254)">',
      '<path d="M0 -30 Q4 -42 10 -44" fill="none" stroke="#8B5A3C" stroke-width="3" stroke-linecap="round"/>',
      '<ellipse cx="14" cy="-34" rx="10" ry="5" transform="rotate(-24 14 -34)" fill="#4E8C57"/>',
      '<path d="M0 -30 C14 -30 16 -12 22 4 C28 20 18 32 0 32 C-18 32 -28 20 -22 4 C-16 -12 -14 -30 0 -30 Z" fill="#F5C542"/>',
      '<ellipse cx="-8" cy="6" rx="5" ry="11" transform="rotate(-10 -8 6)" fill="#FFF4B8" opacity="0.65"/>',
    '</g>',

    // Сектор 8 (низ центр): Кекс с вишенкой
    '<g transform="translate(150,256)">',
      '<polygon points="-24,0 24,0 18,30 -18,30" fill="#C79663"/>',
      '<line x1="-10" y1="2" x2="-8" y2="28" stroke="#8B5A3C" stroke-width="2" opacity="0.5"/>',
      '<line x1="0" y1="2" x2="0" y2="28" stroke="#8B5A3C" stroke-width="2" opacity="0.5"/>',
      '<line x1="10" y1="2" x2="8" y2="28" stroke="#8B5A3C" stroke-width="2" opacity="0.5"/>',
      '<path d="M-28 2 C-28 -18 28 -18 28 2 Z" fill="#E87A90"/>',
      '<circle cx="0" cy="-20" r="8" fill="#D94E4E"/>',
      '<circle cx="-2" cy="-22" r="2.2" fill="#FAF6EB" opacity="0.7"/>',
    '</g>',

    // Сектор 9 (низ справа): Рыжий котик
    '<g transform="translate(248,258)">',
      '<path d="M22 24 Q40 20 38 -4 Q36 -16 28 -12" fill="none" stroke="#E88B38" stroke-width="7" stroke-linecap="round"/>',
      '<ellipse cx="0" cy="14" rx="26" ry="20" fill="#E88B38"/>',
      '<polygon points="-20,-16 -14,-36 -2,-20" fill="#E88B38"/>',
      '<polygon points="20,-16 14,-36 2,-20" fill="#E88B38"/>',
      '<circle cx="0" cy="-12" r="18" fill="#E88B38"/>',
      '<circle cx="-7" cy="-14" r="2.6" fill="#3B4D59"/><circle cx="7" cy="-14" r="2.6" fill="#3B4D59"/>',
      '<polygon points="-3,-8 3,-8 0,-4" fill="#E87A90"/>',
      '<ellipse cx="-10" cy="30" rx="8" ry="5" fill="#FAF6EB"/><ellipse cx="10" cy="30" rx="8" ry="5" fill="#FAF6EB"/>',
    '</g>',

    '<rect width="300" height="300" fill="url(#kmosaic)"/>',
    '</svg>'
  ]);

  var ART_SEA = toDataUri([
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">',
    '<defs>',
      '<linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#76BEE6"/>',
        '<stop offset="100%" stop-color="#D7F0FA"/>',
      '</linearGradient>',
      '<linearGradient id="ssea" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#3F82B5"/>',
        '<stop offset="100%" stop-color="#69B5DC"/>',
      '</linearGradient>',
      '<linearGradient id="ssand" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0%" stop-color="#F2D9A2"/>',
        '<stop offset="100%" stop-color="#D9B472"/>',
      '</linearGradient>',
      '<pattern id="smosaic" width="10" height="10" patternUnits="userSpaceOnUse">',
        '<path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>',
        '<path d="M0 10H10V0" fill="none" stroke="rgba(25,45,65,0.16)" stroke-width="0.9"/>',
      '</pattern>',
    '</defs>',
    // Небо, море, песчаный берег
    '<rect width="300" height="118" fill="url(#ssky)"/>',
    '<rect y="114" width="300" height="102" fill="url(#ssea)"/>',
    '<path d="M0 212 Q75 198 150 210 T300 202 V300 H0 Z" fill="url(#ssand)"/>',
    '<path d="M0 210 Q75 196 150 208 T300 200 V214 Q225 220 150 216 T0 218 Z" fill="#FAF6EB" opacity="0.8"/>',

    // Сектор 1 (верх слева): Чайка в небе
    '<g transform="translate(52,48)">',
      '<path d="M-34 -8 Q-18 -24 0 -4 Q18 -24 34 -8 Q18 -10 0 6 Q-18 -10 -34 -8 Z" fill="#FAF6EB"/>',
      '<path d="M-6 2 L0 10 L6 2" fill="#E88B38"/>',
    '</g>',

    // Сектор 2 (верх центр): Солнце и декоративный якорь / буёк на горизонте
    '<circle cx="150" cy="46" r="24" fill="#FFF0A8" opacity="0.5"/>',
    '<g transform="translate(150,56)" stroke="#3B4D59" stroke-width="4.5" fill="none" stroke-linecap="round">',
      '<circle cx="0" cy="-24" r="6"/>',
      '<line x1="0" y1="-18" x2="0" y2="20"/>',
      '<line x1="-14" y1="-8" x2="14" y2="-8"/>',
      '<path d="M-22 6 Q-18 24 0 24 Q18 24 22 6"/>',
    '</g>',

    // Сектор 3 (верх справа): Маяк на скале
    '<g transform="translate(252,18)">',
      '<polygon points="-46,24 -14,18 -14,32 -46,38" fill="#FFF2A6" opacity="0.55"/>',
      '<polygon points="46,24 14,18 14,32 46,38" fill="#FFF2A6" opacity="0.55"/>',
      '<polygon points="-14,16 0,2 14,16" fill="#D94E4E"/>',
      '<rect x="-10" y="16" width="20" height="14" fill="#FAF6EB"/>',
      '<rect x="-14" y="30" width="28" height="14" fill="#D94E4E"/>',
      '<rect x="-16" y="44" width="32" height="14" fill="#FAF6EB"/>',
      '<rect x="-18" y="58" width="36" height="16" fill="#D94E4E"/>',
      '<path d="M-38 96 Q-20 72 0 74 Q24 72 42 96 Z" fill="#3B4D59"/>',
    '</g>',

    // Сектор 4 (середина слева): Парусник
    '<g transform="translate(52,158)">',
      '<line x1="0" y1="-34" x2="0" y2="12" stroke="#8B5A3C" stroke-width="3.5"/>',
      '<polygon points="-2,-32 -26,8 -2,8" fill="#D94E4E"/>',
      '<polygon points="2,-26 24,8 2,8" fill="#FAF6EB"/>',
      '<polygon points="-32,10 32,10 22,26 -22,26" fill="#8B5A3C"/>',
      '<path d="M-38 28 Q-20 22 0 28 T38 28" fill="none" stroke="#7CC6E8" stroke-width="4" stroke-linecap="round"/>',
    '</g>',

    // Сектор 5 (центр): Кит с фонтанчиком
    '<g transform="translate(150,162)">',
      '<path d="M-8 -18 Q-12 -32 -20 -34 M-8 -18 Q-4 -32 4 -34" fill="none" stroke="#7CC6E8" stroke-width="3.5" stroke-linecap="round"/>',
      '<path d="M22 4 Q38 -6 40 -20 Q30 -14 26 -6 Q36 2 42 -4" fill="#4E8BB8"/>',
      '<ellipse cx="-4" cy="4" rx="30" ry="18" fill="#4E8BB8"/>',
      '<path d="M-28 12 Q-6 22 18 14 Q-4 10 -28 12 Z" fill="#FAF6EB"/>',
      '<circle cx="-18" cy="2" r="2.8" fill="#3B4D59"/>',
    '</g>',

    // Сектор 6 (середина справа): Рыбка
    '<g transform="translate(248,162)">',
      '<polygon points="18,0 36,-16 36,16" fill="#E88B38"/>',
      '<ellipse cx="-4" cy="0" rx="26" ry="16" fill="#E88B38"/>',
      '<path d="M-8 -15 Q-2 0 -8 15 M6 -14 Q12 0 6 14" fill="none" stroke="#F5C542" stroke-width="5"/>',
      '<circle cx="-16" cy="-4" r="3" fill="#3B4D59"/>',
    '</g>',

    // Сектор 7 (низ слева): Ракушка
    '<g transform="translate(52,256)">',
      '<path d="M-28 6 C-30 -20 30 -20 28 6 L16 24 H-16 Z" fill="#E87A90"/>',
      '<g stroke="#FAF6EB" stroke-width="2.2" opacity="0.75">',
        '<line x1="0" y1="22" x2="0" y2="-14"/>',
        '<line x1="-6" y1="22" x2="-16" y2="-10"/>',
        '<line x1="6" y1="22" x2="16" y2="-10"/>',
      '</g>',
      '<rect x="-18" y="20" width="36" height="8" rx="4" fill="#D9657D"/>',
    '</g>',

    // Сектор 8 (низ центр): Краб
    '<g transform="translate(150,258)">',
      '<g stroke="#D94E4E" stroke-width="4" fill="none" stroke-linecap="round">',
        '<path d="M-18 -8 Q-30 -18 -26 -28"/><path d="M18 -8 Q30 -18 26 -28"/>',
        '<path d="M-22 4 L-34 14"/><path d="M-18 12 L-28 24"/>',
        '<path d="M22 4 L34 14"/><path d="M18 12 L28 24"/>',
      '</g>',
      '<circle cx="-26" cy="-28" r="7" fill="#D94E4E"/><circle cx="26" cy="-28" r="7" fill="#D94E4E"/>',
      '<ellipse cx="0" cy="4" rx="24" ry="15" fill="#D94E4E"/>',
      '<circle cx="-8" cy="-12" r="3.2" fill="#3B4D59"/><circle cx="8" cy="-12" r="3.2" fill="#3B4D59"/>',
    '</g>',

    // Сектор 9 (низ справа): Морская звезда
    '<g transform="translate(248,256)">',
      '<polygon points="0,-32 9,-10 32,-8 14,7 20,30 0,17 -20,30 -14,7 -32,-8 -9,-10" fill="#E88B38"/>',
      '<circle cx="0" cy="0" r="6" fill="#F5C542"/>',
      '<circle cx="0" cy="-15" r="2.2" fill="#FAF6EB"/><circle cx="14" cy="-4" r="2.2" fill="#FAF6EB"/>',
      '<circle cx="-14" cy="-4" r="2.2" fill="#FAF6EB"/><circle cx="9" cy="14" r="2.2" fill="#FAF6EB"/>',
      '<circle cx="-9" cy="14" r="2.2" fill="#FAF6EB"/>',
    '</g>',

    '<rect width="300" height="300" fill="url(#smosaic)"/>',
    '</svg>'
  ]);

  var PUZZLE_SETS = {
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
        "size": "8×8",
        "name": "Часы",
        "bg": "#F6EAD7",
        "rows": [
          "oo....oo",
          "o.bbbb.o",
          ".bwwwwb.",
          "bww.dwwb",
          "bww..wwb",
          ".bwwwwb.",
          "..bbbb..",
          ".b....b."
        ],
        "d": 0
      },
      {
        "id": "kitchen-v1-2",
        "size": "8×8",
        "name": "Лампа",
        "bg": "#F6EAD7",
        "rows": [
          "...bb...",
          "...bb...",
          "..oooo..",
          ".ooyyoo.",
          "oooyyooo",
          "oooooooo",
          "..yyyy..",
          "...yy..."
        ],
        "d": 0
      },
      {
        "id": "kitchen-v1-3",
        "size": "8×8",
        "name": "Варенье",
        "bg": "#F6EAD7",
        "rows": [
          "..pppp..",
          ".pppppp.",
          "p.bbbb.p",
          ".rrrrrr.",
          ".r.ww.r.",
          ".r.ww.r.",
          ".rrrrrr.",
          "..rrrr.."
        ],
        "d": 0
      },
      {
        "id": "kitchen-v1-4",
        "size": "10×10",
        "name": "Чайник",
        "bg": "#F3E8D8",
        "rows": [
          "....bb....",
          "...bbbb...",
          "..cccccc..",
          "cc.ccccc..",
          ".cccccccc.",
          "..cccccc.c",
          "..cccccc.c",
          "..cccccccc",
          "...ccccc..",
          "..bbbbbb.."
        ],
        "d": 1
      },
      {
        "id": "kitchen-v1-5",
        "size": "10×10",
        "name": "Торт",
        "bg": "#F5EAE0",
        "rows": [
          "....oo....",
          "....yy....",
          "..r.yy.r..",
          ".wwwwwwww.",
          ".tttttttt.",
          ".pppppppp.",
          ".tttttttt.",
          ".wwwwwwww.",
          "bbbbbbbbbb",
          "..bbbbbb.."
        ],
        "d": 1
      },
      {
        "id": "kitchen-v1-6",
        "size": "10×10",
        "name": "Чашка",
        "bg": "#EFE6D8",
        "rows": [
          "...w..w...",
          "..w..w....",
          ".cccccc...",
          ".ccccccbb.",
          ".cccccc..b",
          ".cccccc..b",
          ".ccccccbb.",
          "..ccccc...",
          "bbbbbbbbbb",
          "..bbbbbb.."
        ],
        "d": 1
      },
      {
        "id": "kitchen-v1-7",
        "size": "10×10",
        "name": "Груша",
        "bg": "#F7EFE1",
        "rows": [
          "....b.ggg.",
          "...b..gggg",
          "..yyyyy...",
          "..yyyyy...",
          ".yyyyyyy..",
          "yyyyyyyyy.",
          "yyyy.yyyy.",
          "yyyyyyyyy.",
          ".yyyyyyy..",
          "..yyyyy..."
        ],
        "d": 1
      },
      {
        "id": "kitchen-v1-8",
        "size": "10×10",
        "name": "Кекс",
        "bg": "#F8ECE6",
        "rows": [
          "....rr....",
          "...rrrr...",
          "..pppppp..",
          ".pppppppp.",
          "pppppppppp",
          ".tt.tt.tt.",
          ".tt.tt.tt.",
          "..tttttt..",
          "..t.tt.t..",
          "..tttttt.."
        ],
        "d": 2
      },
      {
        "id": "kitchen-v1-9",
        "size": "10×10",
        "name": "Котик",
        "bg": "#F5ECD8",
        "rows": [
          ".o...o....",
          ".oo.oo....",
          ".ooooo....",
          ".o.o.o....",
          ".ooooo..oo",
          "..ooo....o",
          ".ooooo...o",
          "oooooooo.o",
          "oooooooooo",
          ".ooo.ooo.."
        ],
        "d": 2
      }
    ],
    "sea": [
      {
        "id": "sea-v1-1",
        "size": "8×8",
        "name": "Чайка",
        "bg": "#CFEAF7",
        "rows": [
          ".ww..ww.",
          "www..www",
          "ww.ww.ww",
          "..wwww..",
          "...ww...",
          "..cccc..",
          "cccccccc",
          ".cc..cc."
        ],
        "d": 0
      },
      {
        "id": "sea-v1-2",
        "size": "8×8",
        "name": "Якорь",
        "bg": "#D9EFF8",
        "rows": [
          "..dddd..",
          "..d..d..",
          "..dddd..",
          ".dddddd.",
          "...dd...",
          "d..dd..d",
          "dd.dd.dd",
          "..dddd.."
        ],
        "d": 0
      },
      {
        "id": "sea-v1-3",
        "size": "10×10",
        "name": "Маяк",
        "bg": "#CFEAF7",
        "rows": [
          "....rr....",
          "...rrrr...",
          "yy.wwww.yy",
          "...rrrr...",
          "...wwww...",
          "..rrrrrr..",
          "..wwwwww..",
          "..rrrrrr..",
          ".dddddddd.",
          "dddddddddd"
        ],
        "d": 1
      },
      {
        "id": "sea-v1-4",
        "size": "10×10",
        "name": "Парусник",
        "bg": "#D7EFFA",
        "rows": [
          "....r.....",
          "....rw....",
          "...rrww...",
          "..rrrwww..",
          ".rrrrwwww.",
          "....b.....",
          "bbbbbbbbbb",
          ".bbbbbbbb.",
          "cc.cccc.cc",
          ".cccccccc."
        ],
        "d": 1
      },
      {
        "id": "sea-v1-5",
        "size": "10×10",
        "name": "Кит",
        "bg": "#DCEFF9",
        "rows": [
          "..s..s....",
          "...ss.....",
          "...s......",
          "..ccccc..c",
          ".cccccc.cc",
          "cc.ccccccc",
          "cccccccccc",
          ".ccccccc..",
          "..wwwww...",
          ".ssssssss."
        ],
        "d": 1
      },
      {
        "id": "sea-v1-6",
        "size": "10×10",
        "name": "Рыбка",
        "bg": "#CBE8F6",
        "rows": [
          "....oo....",
          "...oooo...",
          "..oooooo.o",
          ".o.ooooooo",
          "ooyyoooyoo",
          "ooyyoooyoo",
          ".ooooooooo",
          "..oooooo.o",
          "...oooo...",
          "....oo...."
        ],
        "d": 1
      },
      {
        "id": "sea-v1-7",
        "size": "10×10",
        "name": "Ракушка",
        "bg": "#F5E6C8",
        "rows": [
          "...pppp...",
          ".pppppppp.",
          "pp.pppp.pp",
          "pp.p..p.pp",
          "pp.p..p.pp",
          ".p.p..p.p.",
          ".pp.pp.pp.",
          "..pppppp..",
          "...pppp...",
          "..pppppp.."
        ],
        "d": 2
      },
      {
        "id": "sea-v1-8",
        "size": "10×10",
        "name": "Краб",
        "bg": "#F5E6C8",
        "rows": [
          "rr......rr",
          "rr.r..r.rr",
          ".r.rrrr.r.",
          ".rrrrrrrr.",
          "rrrrrrrrrr",
          ".rrrrrrrr.",
          "r.rrrrrr.r",
          "r.r.rr.r.r",
          "r..r..r..r",
          "...r..r..."
        ],
        "d": 2
      },
      {
        "id": "sea-v1-9",
        "size": "10×10",
        "name": "Звезда",
        "bg": "#F5E6C8",
        "rows": [
          "....oo....",
          "...oooo...",
          "..oooooo..",
          "oooooooooo",
          ".oo.oo.oo.",
          "..oooooo..",
          "..oo..oo..",
          ".ooo..ooo.",
          ".oo....oo.",
          "oo.ssss.oo"
        ],
        "d": 2
      }
    ]
  };

  var PANELS = [
    {
      id: "garden",
      title: "Уютный сад",
      art: ART_GARDEN,
      puzzles: PUZZLE_SETS.garden
    },
    {
      id: "kitchen",
      title: "Уютная кухня",
      art: ART_KITCHEN,
      puzzles: PUZZLE_SETS.kitchen
    },
    {
      id: "sea",
      title: "Морской берег",
      art: ART_SEA,
      puzzles: PUZZLE_SETS.sea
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
