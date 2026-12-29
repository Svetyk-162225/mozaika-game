(function (global) {
  "use strict";

  var COLORS = {
    "y": "#F5C542", // солнечно-жёлтый / песок / латунь
    "o": "#E88B38", // тёплый оранжевый / рыбка / звезда
    "r": "#D94E4E", // красный / крыша / ягоды / краб
    "p": "#E87A90", // розовый / крем / ракушка
    "w": "#FAF6EB", // молочно-белый / пар / парус
    "g": "#4E8C57", // садовая зелень / пальма
    "b": "#8B5A3C", // тёмное дерево / лодка / штурвал
    "t": "#C79663", // светлое дерево / бисквит / кувшин
    "c": "#4E8BB8", // морской голубой / чайник / лейка
    "s": "#7CC6E8", // светло-голубой / вода / блик
    "d": "#3B4D59"  // графит / якорь / глазки
  };

  function svgDataUrl(parts) {
    return "data:image/svg+xml," + encodeURIComponent(parts.join(""));
  }

  /* ==================== ПАННО 1: УЮТНЫЙ САД ==================== */
  var ART_GARDEN = svgDataUrl([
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
      '<ellipse cx="11" cy="8" rx="10" ry="8" transform="rotate(-15 11 8)" fill="#E
