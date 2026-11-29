// Original artwork for Focus (Mac): Shih Tzu study buddy, sticker set, floating decorations.
window.ART = (() => {
  const INK = '#3a1f2e';
  const bowSvg = (c, d) => `<g class="bow">
   <path d="M100 36 78 23c-7-3-10 19-1 20Z" fill="${c}"/>
   <path d="m100 36 22-13c7-3 10 19 1 20Z" fill="${c}"/>
   <path d="m84 30 4 8M116 30l-4 8" stroke="${d}" stroke-width="2.5" stroke-linecap="round"/>
   <circle cx="100" cy="35" r="6.5" fill="${d}"/>
  </g>`;
  const flower = (x, y, c) => `<g transform="translate(${x} ${y})"><g fill="${c}"><circle cy="-5" r="4.2"/><circle cx="4.8" cy="-1.5" r="4.2"/><circle cx="3" cy="4" r="4.2"/><circle cx="-3" cy="4" r="4.2"/><circle cx="-4.8" cy="-1.5" r="4.2"/></g><circle r="2.8" fill="#ffd166"/></g>`;
  const HEAD = {
    bow: bowSvg('#ff5fa2', '#ff3d8b'),
    lavbow: bowSvg('#b79cff', '#9a7cf0'),
    flowers: `<path d="M58 58Q100 26 142 58" fill="none" stroke="#59c98c" stroke-width="3"/><g>${flower(62, 55, '#ffb3d1')}${flower(80, 44, '#c9b6ff')}${flower(100, 39, '#ff8fc0')}${flower(120, 44, '#8fd3ff')}${flower(138, 55, '#ffb3d1')}</g><path d="M70 50l-5-5M130 50l5-5M90 41l-3-6M110 41l3-6" stroke="#59c98c" stroke-width="3" stroke-linecap="round"/>`,
    party: `<path d="M84 47 100 4l16 43Z" fill="#a98bff"/><path d="M90 31l17 0M94 20h11M87 39h21" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><circle cx="100" cy="5" r="6" fill="#ffd166"/><path d="M84 47q16 6 32 0" fill="none" stroke="#ff5fa2" stroke-width="3"/>`,
    crown: `<path d="M78 46 80 22l11 12 9-16 9 16 11-12 2 24Z" fill="#ffd166" stroke="#f0b72f" stroke-width="2" stroke-linejoin="round"/><circle cx="100" cy="36" r="3.6" fill="#ff5fa2"/><circle cx="87" cy="39" r="2.6" fill="#8fd3ff"/><circle cx="113" cy="39" r="2.6" fill="#8fd3ff"/><circle cx="100" cy="18" r="2.6" fill="#fff8d9"/>`,
    grad: `<path d="M84 34h32v12q-16 6-32 0Z" fill="#4a2238"/><path d="M66 30 100 18l34 12-34 12Z" fill="#5b2547"/><path d="M100 30l26 4v16" fill="none" stroke="#ffd166" stroke-width="2.4"/><path d="M123 50h6l-1 8h-4Z" fill="#ffd166"/><circle cx="100" cy="30" r="3" fill="#ffd166"/>`,
  };
  const FACE = {
    none: '',
    glasses: `<g class="acc-face" fill="#ffffff" fill-opacity=".18" stroke="${INK}" stroke-width="3"><circle cx="78" cy="100" r="15"/><circle cx="122" cy="100" r="15"/></g><path d="M93 98q7-5 14 0M63 97l-9-4M137 97l9-4" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    stars: `<g fill="#ff5fa2" fill-opacity=".88" stroke="#e0438a" stroke-width="2" stroke-linejoin="round"><path d="M78 82l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z"/><path d="M122 82l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z"/></g><path d="M91 99h18" stroke="#e0438a" stroke-width="3" stroke-linecap="round"/><circle cx="73" cy="93" r="2.4" fill="#fff"/><circle cx="117" cy="93" r="2.4" fill="#fff"/>`,
  };
  const NECK = {
    none: '',
    bandana: `<path d="M66 143q34 14 68 0l-34 32Z" fill="#ff4f7b"/><g fill="#fff"><circle cx="86" cy="151" r="2.4"/><circle cx="100" cy="155" r="2.4"/><circle cx="114" cy="151" r="2.4"/><circle cx="100" cy="166" r="2"/><circle cx="93" cy="160" r="2"/><circle cx="107" cy="160" r="2"/></g>`,
    scarf: `<path d="M62 140q38 16 76 0v12q-38 16-76 0Z" fill="#8fd3ff"/><path d="M74 145v12M87 148v12M100 149v12M113 148v12M126 145v12" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M116 152l6 26 12-3-5-26Z" fill="#7ac2f0"/><path d="M121 176l3 6M127 175l3 6" stroke="#7ac2f0" stroke-width="3" stroke-linecap="round"/>`,
  };
  const OUTFITS = [
    { id: 'bow', slot: 'head', name: 'Pink bow', need: 0 },
    { id: 'lavbow', slot: 'head', name: 'Lavender bow', need: 1 },
    { id: 'glasses', slot: 'face', name: 'Study glasses', need: 2 },
    { id: 'bandana', slot: 'neck', name: 'Berry bandana', need: 3 },
    { id: 'flowers', slot: 'head', name: 'Flower crown', need: 5 },
    { id: 'stars', slot: 'face', name: 'Star shades', need: 7 },
    { id: 'scarf', slot: 'neck', name: 'Cozy scarf', need: 9 },
    { id: 'party', slot: 'head', name: 'Party hat', need: 12 },
    { id: 'crown', slot: 'head', name: 'Tiny crown', need: 16 },
    { id: 'grad', slot: 'head', name: 'Grad cap', need: 24 },
  ];

  const pup = (cls = '', o = {}) => `
<svg class="pup st-idle ${cls}" viewBox="0 0 200 200" role="img" aria-label="Shih Tzu study buddy">
 <g class="body">
  <path d="M54 66C20 72 14 128 26 160c9 22 36 20 41-2 5-28 7-66-13-92Z" fill="#d79f63"/>
  <path d="M146 66c34 6 40 62 28 94-9 22-36 20-41-2-5-28-7-66 13-92Z" fill="#d79f63"/>
  <g fill="none" stroke="#bf8448" stroke-width="2.5" stroke-linecap="round" opacity=".7">
   <path d="M38 96c-4 18-4 36 2 52"/><path d="M50 104c-2 16 0 32 4 46"/>
   <path d="M162 96c4 18 4 36-2 52"/><path d="M150 104c2 16 0 32-4 46"/>
  </g>
  <g fill="#fff4e6">
   <ellipse cx="100" cy="106" rx="58" ry="55"/>
   <circle cx="70" cy="62" r="17"/><circle cx="100" cy="55" r="19"/><circle cx="130" cy="62" r="17"/>
   <circle cx="50" cy="90" r="12"/><circle cx="150" cy="90" r="12"/>
  </g>
  <path d="M90 46c-4-14 24-14 20 0Z" fill="#fff4e6"/>
  ${HEAD[o.head] ?? HEAD.bow}
  <ellipse cx="76" cy="99" rx="21" ry="18" fill="#ebc28f"/>
  <ellipse cx="124" cy="99" rx="21" ry="18" fill="#ebc28f"/>
  <g class="eo">
   <circle cx="78" cy="100" r="10" fill="${INK}"/><circle cx="122" cy="100" r="10" fill="${INK}"/>
   <circle cx="81.5" cy="96" r="3.6" fill="#fff"/><circle cx="125.5" cy="96" r="3.6" fill="#fff"/>
   <circle cx="75" cy="104" r="1.6" fill="#fff"/><circle cx="119" cy="104" r="1.6" fill="#fff"/>
  </g>
  <g class="ec" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round">
   <path d="M69 103q9-11 18 0"/><path d="M113 103q9-11 18 0"/>
  </g>
  <g class="ez" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round">
   <path d="M69 100q9 7 18 0"/><path d="M113 100q9 7 18 0"/>
  </g>
  <g class="es">
   <circle cx="78" cy="102" r="8.5" fill="${INK}"/><circle cx="122" cy="102" r="8.5" fill="${INK}"/>
   <circle cx="80.5" cy="99" r="3" fill="#fff"/><circle cx="124.5" cy="99" r="3" fill="#fff"/>
   <path d="M66 89l18-6M134 89l-18-6" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
   <path class="tear" d="M70 112c4 7 5 11 1 13-4 1-6-3-1-13Z" fill="#8fd3ff"/>
  </g>
  ${FACE[o.face] || ''}
  <ellipse cx="62" cy="121" rx="10" ry="6" fill="#ff9cc4" opacity=".75"/>
  <ellipse cx="138" cy="121" rx="10" ry="6" fill="#ff9cc4" opacity=".75"/>
  <ellipse cx="100" cy="127" rx="27" ry="19" fill="#fffaf3"/>
  <g fill="none" stroke="#ead2b4" stroke-width="2" stroke-linecap="round">
   <path d="M80 128c-6 2-10 6-12 11"/><path d="M120 128c6 2 10 6 12 11"/>
  </g>
  <path d="M91 115q9-6 18 0-2 9-9 10-7-1-9-10Z" fill="${INK}"/>
  <ellipse cx="96" cy="115" rx="3" ry="1.6" fill="#fff" opacity=".6"/>
  <path class="ms" d="M89 131q5.5 6 11 0 5.5 6 11 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <g class="mo"><path d="M88 130q12 18 24 0Z" fill="#7a2a45"/><path d="M94 137q6 9 12 0Z" fill="#ff7aa8"/></g>
  <path class="mf" d="M90 139q10-8 20 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <g class="pen">
   <g transform="rotate(-28 140 160)"><rect x="135" y="128" width="10" height="44" rx="2" fill="#ffd166"/><rect x="135" y="128" width="10" height="7" rx="2" fill="#ff8fc0"/><path d="M135 172h10l-5 10Z" fill="#f7d8b0"/><path d="M138.5 179h3l-1.5 3Z" fill="${INK}"/></g>
  </g>
  <g fill="#fff4e6" stroke="#f0d9bd" stroke-width="2">
   <ellipse cx="76" cy="168" rx="17" ry="12"/><ellipse cx="124" cy="168" rx="17" ry="12"/>
  </g>
  <g stroke="#e6c9a6" stroke-width="2" stroke-linecap="round"><path d="M70 172v-5M76 173v-5M82 172v-5M118 172v-5M124 173v-5M130 172v-5"/></g>
  ${NECK[o.neck] || ''}
 </g>
 <g class="zz" fill="#a98bff" font-family="Fredoka,system-ui,sans-serif" font-weight="600">
  <text x="150" y="58" font-size="20">z</text><text x="164" y="40" font-size="15">z</text><text x="176" y="26" font-size="11">z</text>
 </g>
 <g class="sp">
  <path d="M30 40l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#ffd166"/>
  <path d="M172 50l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5Z" fill="#ff8fc0"/>
  <path d="M168 128l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#8fd3ff"/>
  <path d="M24 130l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#b79cff"/>
 </g>
</svg>`;

  const S = (inner) => `<svg class="stk" viewBox="0 0 64 64" aria-hidden="true">${inner}</svg>`;
  const stickers = [
    { id: 'heart', name: 'Big Heart', svg: S('<path d="M32 55C10 41 5 27 13 18c6-6 14-5 19 3 5-8 13-9 19-3 8 9 3 23-19 37Z" fill="#ff5fa2"/><ellipse cx="21" cy="24" rx="5" ry="3" fill="#fff" opacity=".6" transform="rotate(-35 21 24)"/>') },
    { id: 'star', name: 'Gold Star', svg: S('<path d="M32 5l7.6 16.8 18.4 1.6-14 12.1 4.3 18L32 44l-16.3 9.5 4.3-18L6 23.4l18.4-1.6Z" fill="#ffd166"/><circle cx="26" cy="30" r="2.2" fill="#3a1f2e"/><circle cx="38" cy="30" r="2.2" fill="#3a1f2e"/><path d="M29 35q3 3 6 0" stroke="#3a1f2e" stroke-width="2" fill="none" stroke-linecap="round"/>') },
    { id: 'berry', name: 'Strawberry', svg: S('<path d="M32 59C15 51 9 33 17 24c6-6 24-6 30 0 8 9 2 27-15 35Z" fill="#ff4f7b"/><g fill="#ffe08a"><ellipse cx="24" cy="32" rx="1.4" ry="2"/><ellipse cx="34" cy="30" rx="1.4" ry="2"/><ellipse cx="42" cy="35" rx="1.4" ry="2"/><ellipse cx="28" cy="42" rx="1.4" ry="2"/><ellipse cx="38" cy="45" rx="1.4" ry="2"/><ellipse cx="32" cy="51" rx="1.4" ry="2"/></g><path d="M18 22l9-2 5-9 5 9 9 2-8 4-6-3-6 3Z" fill="#59c98c"/>') },
    { id: 'cupcake', name: 'Cupcake', svg: S('<path d="M15 36h34l-5 21H20Z" fill="#b79cff"/><path d="M22 36l2 21M32 36v21M42 36l-2 21" stroke="#9a7cf0" stroke-width="2"/><path d="M13 37c-2-9 6-14 11-12 1-8 15-9 17-2 7-2 13 6 10 14Z" fill="#ffd1e3"/><circle cx="32" cy="16" r="5" fill="#ff4f7b"/><g stroke-linecap="round" stroke-width="2.4"><path d="M22 30l3-1" stroke="#8fd3ff"/><path d="M36 28l3 1" stroke="#ffd166"/><path d="M42 33l2-2" stroke="#59c98c"/></g>') },
    { id: 'cloud', name: 'Sleepy Cloud', svg: S('<path d="M16 48a10 10 0 0 1 1-20 14 14 0 0 1 27-5 11 11 0 0 1 5 25Z" fill="#e3f2ff"/><path d="M24 37q3 2 6 0M36 37q3 2 6 0" stroke="#3a1f2e" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="41" rx="3" ry="1.8" fill="#ff9cc4"/><ellipse cx="44" cy="41" rx="3" ry="1.8" fill="#ff9cc4"/>') },
    { id: 'rainbow', name: 'Rainbow', svg: S('<g fill="none" stroke-width="6" stroke-linecap="round"><path d="M8 46a24 24 0 0 1 48 0" stroke="#ff5fa2"/><path d="M15 46a17 17 0 0 1 34 0" stroke="#ffd166"/><path d="M22 46a10 10 0 0 1 20 0" stroke="#8fd3ff"/></g><g fill="#fff"><circle cx="9" cy="48" r="6"/><circle cx="16" cy="50" r="5"/><circle cx="55" cy="48" r="6"/><circle cx="48" cy="50" r="5"/></g>') },
    { id: 'bow', name: 'Pink Bow', svg: S('<path d="M32 32 10 18c-6-3-8 24 0 26Z" fill="#ff5fa2"/><path d="m32 32 22-14c6-3 8 24 0 26Z" fill="#ff5fa2"/><path d="M28 34l-7 20 6-3 3 6 4-21Z" fill="#ff3d8b"/><circle cx="32" cy="32" r="7" fill="#ff8fc0"/>') },
    { id: 'flower', name: 'Daisy', svg: S('<g fill="#ffb3d1"><circle cx="32" cy="15" r="10"/><circle cx="48" cy="27" r="10"/><circle cx="42" cy="46" r="10"/><circle cx="22" cy="46" r="10"/><circle cx="16" cy="27" r="10"/></g><circle cx="32" cy="32" r="10" fill="#ffd166"/><circle cx="29" cy="30" r="1.6" fill="#3a1f2e"/><circle cx="35" cy="30" r="1.6" fill="#3a1f2e"/><path d="M29.5 34q2.5 2 5 0" stroke="#3a1f2e" stroke-width="1.6" fill="none" stroke-linecap="round"/>') },
    { id: 'moon', name: 'Moon', svg: S('<path d="M40 8a24 24 0 1 0 17 37A19 19 0 1 1 40 8Z" fill="#ffe08a"/><path d="M22 34q3 2 6 0" stroke="#3a1f2e" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="39" rx="3" ry="1.8" fill="#ff9cc4"/><path d="M50 14l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z" fill="#b79cff"/>') },
    { id: 'donut', name: 'Donut', svg: S('<circle cx="32" cy="34" r="24" fill="#e8b07a"/><path d="M11 30c2-12 12-20 21-20s20 8 21 20c-3 6-7 2-10 6-4 4-8-1-11 3-3-4-7 1-11-3-3-4-7 0-10-6Z" fill="#ff8fc0"/><circle cx="32" cy="32" r="8" fill="#fff"/><g stroke-width="2.4" stroke-linecap="round"><path d="M20 22l3 2" stroke="#ffd166"/><path d="M42 20l-2 3" stroke="#8fd3ff"/><path d="M46 30l3-1" stroke="#fff"/><path d="M18 33l2-2" stroke="#b79cff"/><path d="M30 18l3 0" stroke="#59c98c"/></g>') },
    { id: 'cherry', name: 'Cherries', svg: S('<path d="M22 40C26 24 34 14 46 8M42 42c0-14 2-26 4-34" stroke="#3fa86f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M46 8c6 0 10 4 10 8-6 1-10-2-10-8Z" fill="#59c98c"/><circle cx="21" cy="45" r="11" fill="#ff3d6e"/><circle cx="43" cy="47" r="11" fill="#ff3d6e"/><circle cx="17" cy="41" r="3" fill="#fff" opacity=".6"/><circle cx="39" cy="43" r="3" fill="#fff" opacity=".6"/>') },
    { id: 'icecream', name: 'Ice Cream', svg: S('<path d="M20 34h24L32 60Z" fill="#f4c27a"/><path d="M24 38l12 10M28 34l12 10M40 36l-12 12" stroke="#dba35c" stroke-width="1.8"/><circle cx="24" cy="28" r="10" fill="#b5f0d6"/><circle cx="40" cy="28" r="10" fill="#ffd1e3"/><circle cx="32" cy="17" r="10" fill="#fff4cc"/><circle cx="32" cy="7" r="3.5" fill="#ff4f7b"/>') },
    { id: 'bone', name: 'Treat Bone', svg: S('<g transform="rotate(-30 32 32)"><rect x="16" y="26" width="32" height="12" rx="5" fill="#fff3df"/><circle cx="15" cy="25" r="7" fill="#fff3df"/><circle cx="15" cy="39" r="7" fill="#fff3df"/><circle cx="49" cy="25" r="7" fill="#fff3df"/><circle cx="49" cy="39" r="7" fill="#fff3df"/></g><path d="M24 34q8 5 16-4" stroke="#e3c79f" stroke-width="2" fill="none" stroke-linecap="round"/>') },
    { id: 'paw', name: 'Paw Print', svg: S('<ellipse cx="32" cy="42" rx="14" ry="12" fill="#ff8fc0"/><g fill="#ff8fc0"><ellipse cx="14" cy="28" rx="6" ry="8"/><ellipse cx="25" cy="17" rx="6" ry="8"/><ellipse cx="39" cy="17" rx="6" ry="8"/><ellipse cx="50" cy="28" rx="6" ry="8"/></g><ellipse cx="27" cy="38" rx="4" ry="2.4" fill="#fff" opacity=".5"/>') },
    { id: 'balloon', name: 'Balloon', svg: S('<ellipse cx="32" cy="26" rx="17" ry="20" fill="#b79cff"/><path d="M29 46h6l-3 4Z" fill="#9a7cf0"/><path d="M32 50c-4 4 4 6 0 12" stroke="#a06a8c" stroke-width="1.8" fill="none"/><ellipse cx="25" cy="18" rx="4" ry="6" fill="#fff" opacity=".5" transform="rotate(20 25 18)"/>') },
    { id: 'tea', name: 'Tea Time', svg: S('<ellipse cx="30" cy="54" rx="24" ry="5" fill="#ffd1e3"/><path d="M12 30h36c0 14-8 22-18 22S12 44 12 30Z" fill="#fff" stroke="#ff8fc0" stroke-width="2.5"/><path d="M48 34c8 0 8 10-1 10" stroke="#ff8fc0" stroke-width="3" fill="none"/><circle cx="30" cy="40" r="4" fill="#ff8fc0"/><path d="M22 22c-3-4 3-6 0-11M32 22c-3-4 3-6 0-11" stroke="#c9b6ff" stroke-width="2.4" fill="none" stroke-linecap="round"/>') },
  ];

  // Seasonal sets: only earnable during their months, kept forever once earned.
  const SEASONS = [
    { id: 'winter', name: 'Winter', months: [11, 0, 1], label: 'Dec–Feb' },
    { id: 'spring', name: 'Spring', months: [2, 3, 4], label: 'Mar–May' },
    { id: 'summer', name: 'Summer', months: [5, 6, 7], label: 'Jun–Aug' },
    { id: 'fall', name: 'Fall', months: [8, 9, 10], label: 'Sep–Nov' },
  ];
  const seasonal = [
    { id: 'snow', season: 'winter', name: 'Snowflake', svg: S('<g stroke="#8fd3ff" stroke-width="5" stroke-linecap="round" fill="none"><path d="M32 8v48M11 20l42 24M11 44l42-24"/><path d="M26 12l6 6 6-6M26 52l6-6 6 6M10 28l8-1-3-7M54 36l-8 1 3 7M10 36l8 1-3 7M54 28l-8-1 3-7"/></g><circle cx="32" cy="32" r="5" fill="#fff"/>') },
    { id: 'cocoa', season: 'winter', name: 'Hot Cocoa', svg: S('<path d="M14 22h32v24a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10Z" fill="#ff8fc0"/><path d="M46 28c9 0 9 14 0 14" stroke="#ff8fc0" stroke-width="4" fill="none"/><ellipse cx="30" cy="22" rx="16" ry="4" fill="#8b5a3c"/><rect x="20" y="16" width="7" height="7" rx="2" fill="#fff"/><rect x="31" y="15" width="7" height="7" rx="2" fill="#fff"/><path d="M24 11c-2-3 2-5 0-8M34 11c-2-3 2-5 0-8" stroke="#c9b6ff" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M30 42c-5-4-6-7-4-9 1-1 3-1 4 1 1-2 3-2 4-1 2 2 1 5-4 9Z" fill="#fff"/>') },
    { id: 'mitten', season: 'winter', name: 'Mitten', svg: S('<path d="M20 44V22c0-9 6-14 13-14s13 5 13 14v22Z" fill="#a98bff"/><path d="M20 30c-8-2-12 6-6 12l6 4Z" fill="#a98bff"/><rect x="17" y="44" width="32" height="12" rx="5" fill="#fff"/><path d="M33 34c-6-4-7-8-5-10 2-2 4-1 5 1 1-2 3-3 5-1 2 2 1 6-5 10Z" fill="#ff8fc0"/>') },
    { id: 'tulip', season: 'spring', name: 'Tulip', svg: S('<path d="M32 34v24" stroke="#3fa86f" stroke-width="4"/><path d="M32 52c-10-2-16-10-16-18 8 2 14 8 16 18ZM32 50c8-2 14-8 14-16-7 2-12 7-14 16Z" fill="#59c98c"/><path d="M18 14c4 6 8 8 14 8s10-2 14-8c2 12-4 22-14 22S16 26 18 14Z" fill="#ff5fa2"/><path d="M26 10l6 10 6-10" fill="#ff8fc0"/>') },
    { id: 'butterfly', season: 'spring', name: 'Butterfly', svg: S('<ellipse cx="20" cy="24" rx="13" ry="12" fill="#ffd166"/><ellipse cx="44" cy="24" rx="13" ry="12" fill="#ffd166"/><ellipse cx="22" cy="44" rx="10" ry="9" fill="#ff8fc0"/><ellipse cx="42" cy="44" rx="10" ry="9" fill="#ff8fc0"/><rect x="29" y="16" width="6" height="36" rx="3" fill="#5b2547"/><path d="M30 16c-2-6-6-8-8-8M34 16c2-6 6-8 8-8" stroke="#5b2547" stroke-width="2" fill="none" stroke-linecap="round"/>') },
    { id: 'ladybug', season: 'spring', name: 'Ladybug', svg: S('<circle cx="32" cy="36" r="20" fill="#ff3d6e"/><path d="M32 16v40" stroke="#3a1f2e" stroke-width="2.4"/><circle cx="32" cy="16" r="9" fill="#3a1f2e"/><g fill="#3a1f2e"><circle cx="22" cy="30" r="4"/><circle cx="42" cy="30" r="4"/><circle cx="21" cy="44" r="3.4"/><circle cx="43" cy="44" r="3.4"/></g><circle cx="29" cy="15" r="1.6" fill="#fff"/><circle cx="35" cy="15" r="1.6" fill="#fff"/>') },
    { id: 'melon', season: 'summer', name: 'Watermelon', svg: S('<path d="M6 22h52a26 26 0 0 1-52 0Z" fill="#59c98c"/><path d="M11 22h42a21 21 0 0 1-42 0Z" fill="#ff5f87"/><g fill="#3a1f2e"><ellipse cx="22" cy="30" rx="1.6" ry="2.6"/><ellipse cx="32" cy="36" rx="1.6" ry="2.6"/><ellipse cx="42" cy="30" rx="1.6" ry="2.6"/><ellipse cx="27" cy="40" rx="1.4" ry="2.2"/><ellipse cx="37" cy="40" rx="1.4" ry="2.2"/></g>') },
    { id: 'sun', season: 'summer', name: 'Sunny', svg: S('<g stroke="#ffb547" stroke-width="5" stroke-linecap="round"><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6"/></g><circle cx="32" cy="32" r="16" fill="#ffd166"/><circle cx="26" cy="30" r="2" fill="#3a1f2e"/><circle cx="38" cy="30" r="2" fill="#3a1f2e"/><path d="M27 36q5 5 10 0" stroke="#3a1f2e" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="36" rx="3" ry="1.8" fill="#ff9cc4"/><ellipse cx="42" cy="36" rx="3" ry="1.8" fill="#ff9cc4"/>') },
    { id: 'popsicle', season: 'summer', name: 'Popsicle', svg: S('<rect x="28" y="40" width="8" height="20" rx="4" fill="#f4c27a"/><rect x="16" y="6" width="32" height="40" rx="14" fill="#8fd3ff"/><path d="M16 22c6 4 10-2 16 2s10-2 16 0v10H16Z" fill="#ff8fc0"/><rect x="22" y="12" width="4" height="12" rx="2" fill="#fff" opacity=".6"/>') },
    { id: 'leaf', season: 'fall', name: 'Maple Leaf', svg: S('<path d="M32 4l6 12 10-4-2 12 12 2-8 8 6 8-12-2-2 10-10-8-10 8-2-10-12 2 6-8-8-8 12-2-2-12 10 4Z" fill="#ff9f6b"/><path d="M32 18v40M32 34l-10-6M32 34l10-6" stroke="#e07a45" stroke-width="2.4" stroke-linecap="round"/>') },
    { id: 'pumpkin', season: 'fall', name: 'Pumpkin', svg: S('<path d="M32 16c2-6 6-8 10-8" stroke="#3fa86f" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="38" rx="12" ry="18" fill="#ffa24c"/><ellipse cx="44" cy="38" rx="12" ry="18" fill="#ffa24c"/><ellipse cx="32" cy="38" rx="11" ry="19" fill="#ffb867"/><circle cx="27" cy="36" r="2" fill="#3a1f2e"/><circle cx="37" cy="36" r="2" fill="#3a1f2e"/><path d="M28 42q4 4 8 0" stroke="#3a1f2e" stroke-width="2" fill="none" stroke-linecap="round"/>') },
    { id: 'acorn', season: 'fall', name: 'Acorn', svg: S('<path d="M18 28h28c0 18-6 28-14 30-8-2-14-12-14-30Z" fill="#e8b07a"/><path d="M14 28c0-10 8-16 18-16s18 6 18 16Z" fill="#b07a4a"/><path d="M32 12V5" stroke="#8b5a3c" stroke-width="4" stroke-linecap="round"/><path d="M20 22h24M24 17h16" stroke="#8b5a3c" stroke-width="2" opacity=".6"/><ellipse cx="26" cy="38" rx="3" ry="6" fill="#fff" opacity=".35"/>') },
  ];
  const seasonNow = (d = new Date()) => SEASONS.find(s => s.months.includes(d.getMonth()));

  const deco = {
    heart: c => `<svg viewBox="0 0 24 24"><path d="M12 21C4 15 2 10 5 7c2-2 5-2 7 1 2-3 5-3 7-1 3 3 1 8-7 14Z" fill="${c}"/></svg>`,
    star: c => `<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 16.6l-6.2 3.7 1.6-6.8L2.2 8.9l6.9-.6Z" fill="${c}"/></svg>`,
    sparkle: c => `<svg viewBox="0 0 24 24"><path d="M12 1l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5Z" fill="${c}"/></svg>`,
    cloud: c => `<svg viewBox="0 0 40 24"><path d="M8 22a7 7 0 0 1 0-14 10 10 0 0 1 19-3 8 8 0 0 1 5 17Z" fill="${c}"/></svg>`,
  };
  return { pup, stickers, seasonal, SEASONS, seasonNow, OUTFITS, deco };
})();
