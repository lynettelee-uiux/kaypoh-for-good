/* Sticker art for cause stamps and badges.
   Each sticker is drawn in a 100 x 100 box: a white rim, a coloured disc and a small drawing.
   Objects and symbols only (no faces or characters), so every cause is shown respectfully. */
(function (K) {
  'use strict';
  const I = '#17150F', T = '#FF5B3A', Y = '#FFC531', G = '#4F9A2A', B = '#3D8FD1', W = '#FFFFFF', BR = '#9A6239';
  const g = (inner) => `<g stroke="${I}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const heart = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 8 C-9 2 -10 -4 -6 -6 C-3 -7.5 -1 -6 0 -3.5 C1 -6 3 -7.5 6 -6 C10 -4 9 2 0 8Z" fill="${fill}"/>`;

  const CAUSE = {
    environment: ['#CFF26B', g(`<circle cx="30" cy="32" r="7" fill="${Y}"/>
      <path d="M30 72 Q50 62 70 72Z" fill="${BR}"/><path d="M50 70 V44" fill="none"/>
      <path d="M50 58 Q32 58 30 42 Q46 41 50 58Z" fill="${G}"/><path d="M50 50 Q53 32 71 30 Q71 47 50 50Z" fill="${G}"/>`)],
    heritage: ['#F6D9C9', g(`<path d="M30 74 V40 L50 26 L70 40 V74Z" fill="#FFE28A"/>
      <path d="M26 42 L50 24 L74 42" fill="none" stroke-width="4"/>
      <path d="M36 54 V48 Q40 43 44 48 V54Z M56 54 V48 Q60 43 64 48 V54Z" fill="#7CC3D6"/>
      <path d="M44 74 V64 Q50 58 56 64 V74Z" fill="${T}"/>`)],
    'mental-health': ['#E3DBFF', g(`<circle cx="60" cy="38" r="11" fill="${Y}"/>
      <path d="M60 20 V16 M76 38 H80 M72 26 L75 23 M72 50 L75 53" stroke-width="2.5"/>
      <path d="M28 66 Q20 66 20 58 Q20 50 29 50 Q30 40 42 40 Q52 40 55 48 Q59 45 64 47 Q72 49 71 57 Q76 58 76 62 Q76 66 70 66Z" fill="${W}"/>
      ${heart(46, 56, 0.8, T)}`)],
    // Befriending and care: two hands holding a heart.
    seniors: ['#FFE28A', g(`<path d="M22 58 Q30 72 50 72 Q70 72 78 58 L70 52 Q62 62 50 62 Q38 62 30 52Z" fill="#F3C9A8"/>
      <path d="M30 52 L24 44 M70 52 L76 44" fill="none"/>${heart(50, 42, 1.9, T)}`)],
    animals: ['#FFD3C4', g(`<ellipse cx="50" cy="60" rx="15" ry="12" fill="${BR}"/>
      <ellipse cx="32" cy="44" rx="6" ry="8" fill="${BR}"/><ellipse cx="44" cy="34" rx="6" ry="8" fill="${BR}"/>
      <ellipse cx="56" cy="34" rx="6" ry="8" fill="${BR}"/><ellipse cx="68" cy="44" rx="6" ry="8" fill="${BR}"/>${heart(50, 60, 0.8, '#FFD3C4')}`)],
    'migrant-workers': ['#BFE6F0', g(`<path d="M28 50 Q28 26 50 26 Q72 26 72 50Z" fill="${Y}"/><path d="M22 50 H78" stroke-width="5"/>
      <path d="M50 26 V44 M40 30 V46 M60 30 V46" stroke-width="2.5"/>${heart(50, 64, 1.3, T)}`)],
    'food-rescue': ['#FFE8B0', g(`<path d="M42 26 Q38 32 42 38 M50 24 Q46 31 50 38 M58 26 Q54 32 58 38" fill="none" stroke-width="2.5"/>
      <path d="M24 46 H76 Q74 72 50 72 Q26 72 24 46Z" fill="${W}"/><path d="M24 46 H76" stroke-width="4"/>
      <path d="M28 46 Q50 38 72 46" fill="#FFF7E0"/>${heart(50, 58, 1, T)}`)],
    civic: ['#D6F0E0', g(`<path d="M24 28 H54 Q58 28 58 32 V48 Q58 52 54 52 H36 L28 60 V52 H24 Q20 52 20 48 V32 Q20 28 24 28Z" fill="${W}"/>
      <path d="M46 42 H76 Q80 42 80 46 V62 Q80 66 76 66 H72 V74 L64 66 H46 Q42 66 42 62 V46 Q42 42 46 42Z" fill="${T}"/>
      <circle cx="53" cy="54" r="1.8" fill="${I}" stroke="none"/><circle cx="61" cy="54" r="1.8" fill="${I}" stroke="none"/><circle cx="69" cy="54" r="1.8" fill="${I}" stroke="none"/>`)],
    youth: ['#FFD7E5', g(`<path d="M50 20 Q64 32 62 56 H38 Q36 32 50 20Z" fill="${W}"/><circle cx="50" cy="40" r="5" fill="#7CC3D6"/>
      <path d="M38 48 L30 60 L38 58Z M62 48 L70 60 L62 58Z" fill="${T}"/><path d="M42 58 Q50 80 58 58Z" fill="${Y}"/>`)],
    arts: ['#FFF0C2', g(`<path d="M50 26 Q76 26 76 48 Q76 60 64 58 Q56 57 58 66 Q59 74 48 74 Q24 72 24 50 Q24 26 50 26Z" fill="${W}"/>
      <circle cx="38" cy="42" r="5" fill="${T}"/><circle cx="52" cy="36" r="5" fill="${Y}"/><circle cx="64" cy="44" r="5" fill="${B}"/><circle cx="36" cy="58" r="5" fill="${G}"/>`)],
    tech: ['#D9E7FF', g(`<rect x="26" y="30" width="48" height="32" rx="4" fill="${W}"/><path d="M20 68 H80 L76 72 H24Z" fill="#3B3226"/>
      <path d="M34 40 L28 46 L34 52 M66 40 L72 46 L66 52" fill="none" stroke="${B}"/>${heart(50, 46, 1.1, T)}`)],
    inclusion: ['#E8F7C8', g(`<circle cx="40" cy="50" r="17" fill="${T}" fill-opacity=".85"/><circle cx="60" cy="50" r="17" fill="${Y}" fill-opacity=".85"/>
      ${heart(50, 50, 0.9, W)}`)],
    education: ['#DDEBFF', g(`<path d="M50 38 Q38 30 22 32 V68 Q38 66 50 74 Q62 66 78 68 V32 Q62 30 50 38Z" fill="${W}"/><path d="M50 38 V74" />
      <path d="M30 42 H42 M30 50 H42 M58 42 H70 M58 50 H70" stroke-width="2"/>
      <path d="M50 18 l3 6 l6.5 1 l-4.7 4.6 l1.1 6.5 l-5.9 -3.1 l-5.9 3.1 l1.1 -6.5 l-4.7 -4.6 l6.5 -1Z" fill="${Y}" stroke-width="2"/>`)],
    health: ['#FFDCD3', g(`${heart(50, 50, 3, T)}<path d="M24 52 H38 L43 42 L50 62 L56 48 L60 52 H76" fill="none" stroke="${W}" stroke-width="3.5"/>`)],
    families: ['#CFE9F5', g(`${heart(38, 46, 1.6, T)}${heart(60, 50, 1.25, Y)}${heart(50, 66, 0.85, W)}`)],
    other: ['#EFE8DA', g(`<path d="M50 22 L56 42 L76 44 L60 56 L66 76 L50 64 L34 76 L40 56 L24 44 L44 42Z" fill="${Y}"/>`)],
  };

  const BADGE = {
    first: ['#FFE8B0', g(`<path d="M36 70 Q28 70 28 58 Q28 46 36 46 Q44 46 44 58 Q44 70 36 70Z" fill="${T}"/>
      <circle cx="30" cy="40" r="3" fill="${T}"/><circle cx="37" cy="38" r="3" fill="${T}"/><circle cx="43" cy="41" r="2.6" fill="${T}"/>
      <path d="M62 56 Q54 56 54 44 Q54 32 62 32 Q70 32 70 44 Q70 56 62 56Z" fill="${T}" fill-opacity=".55"/>
      <circle cx="57" cy="26" r="2.8" fill="${T}" fill-opacity=".55"/><circle cx="64" cy="24" r="2.8" fill="${T}" fill-opacity=".55"/><circle cx="70" cy="27" r="2.4" fill="${T}" fill-opacity=".55"/>`)],
    present: ['#CFF26B', g(`<path d="M50 20 L57 28 L68 26 L69 37 L78 43 L72 52 L76 62 L65 65 L61 75 L50 70 L39 75 L35 65 L24 62 L28 52 L22 43 L31 37 L32 26 L43 28Z" fill="${W}"/>
      <path d="M38 50 L47 59 L64 41" fill="none" stroke-width="6"/>`)],
    explorer: ['#D6F0E0', g(`<circle cx="50" cy="50" r="24" fill="${W}"/><path d="M50 30 V34 M50 66 V70 M30 50 H34 M66 50 H70" stroke-width="2.5"/>
      <path d="M50 34 L56 50 L50 66 L44 50Z" fill="${T}"/><path d="M50 50 L56 50 L50 66 L44 50Z" fill="#3B3226"/><circle cx="50" cy="50" r="2.5" fill="${W}"/>`)],
    hopper: ['#D9E7FF', g(`<rect x="32" y="26" width="36" height="40" rx="9" fill="${W}"/><rect x="37" y="32" width="26" height="14" rx="4" fill="#7CC3D6"/>
      <path d="M32 52 H68" stroke="${T}" stroke-width="5"/><circle cx="40" cy="59" r="2.6" fill="${Y}"/><circle cx="60" cy="59" r="2.6" fill="${Y}"/>
      <path d="M38 66 L32 76 M62 66 L68 76 M35 72 H65" />`)],
    jio: ['#FFD7E5', g(`<path d="M26 44 H36 L62 30 V70 L36 56 H26Z" fill="${Y}"/><path d="M32 56 L36 70 H44 L40 56" fill="${W}"/>
      <path d="M68 40 Q74 50 68 60 M74 34 Q84 50 74 66" fill="none" stroke="${T}" stroke-width="3.5"/>`)],
    early: ['#FFE28A', g(`<path d="M22 70 A28 28 0 0 1 78 70Z" fill="${T}" fill-opacity=".85"/><path d="M18 70 H82" />
      <path d="M50 32 V24 M30 40 L25 35 M70 40 L75 35 M22 56 H16 M78 56 H84" stroke-width="2.5"/>
      <circle cx="50" cy="52" r="12" fill="${W}"/><path d="M50 45 V52 L55 55" fill="none" stroke-width="2.5"/>`)],
    regular3: ['#E3DBFF', g(`${[[30, 64, 0.7], [50, 50, 0.85], [70, 34, 1]].map(([x, y, s]) =>
      `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -14 L4 -5 L14 -4 L6.5 3 L8.5 13 L0 8 L-8.5 13 L-6.5 3 L-14 -4 L-4 -5Z" fill="${Y}" stroke-width="2.5"/>`).join('')}`)],
    regular: ['#F6D9C9', g(`<path d="M40 22 Q36 28 40 34 M50 20 Q46 27 50 34 M60 22 Q56 28 60 34" fill="none" stroke-width="2.5"/>
      <path d="M30 40 H70 L66 66 Q64 70 60 70 H40 Q36 70 34 66Z" fill="${W}"/><path d="M68 46 Q80 46 78 54 Q76 61 66 60" fill="none" stroke-width="4"/>
      <path d="M32 46 H68 L67 52 H33Z" fill="${BR}"/><path d="M24 74 H76" stroke-width="4"/>`)],
  };

  // kind: 'cause' | 'badge'. on: collected/earned. booked: cause signed up for but not yet attended.
  K.sticker = (kind, id, { on = false, booked = false, size = 72, tilt = 0, cls = '' } = {}) => {
    const art = (kind === 'badge' ? BADGE : CAUSE)[id] || CAUSE.other;
    const state = on ? 'on' : booked ? 'booked' : 'off';
    return `<svg class="stk ${state} ${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true" style="--tilt:${on ? tilt : 0}deg">
      <circle class="rim" cx="50" cy="50" r="46.5" fill="#fff" stroke="${I}" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="39" fill="${art[0]}"/>${art[1]}</svg>`;
  };
  // A small, fixed tilt per item so stamps look hand-pressed but don't jump around on each visit.
  K.stickerTilt = (id) => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) | 0; return (Math.abs(h) % 15) - 7; };
})(window.KFG);
