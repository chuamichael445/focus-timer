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
  HEAD.beret = `<g transform="rotate(-12 100 40)"><ellipse cx="100" cy="44" rx="34" ry="13" fill="#ff4f7b"/><ellipse cx="100" cy="40" rx="30" ry="10" fill="#ff6b8f"/><g fill="#ffe08a"><ellipse cx="86" cy="40" rx="1.6" ry="2.4"/><ellipse cx="100" cy="37" rx="1.6" ry="2.4"/><ellipse cx="114" cy="41" rx="1.6" ry="2.4"/><ellipse cx="93" cy="46" rx="1.6" ry="2.4"/><ellipse cx="108" cy="47" rx="1.6" ry="2.4"/></g><path d="M100 30c-2-6 2-9 6-10" stroke="#3fa86f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M104 22c6-3 10 0 10 3-5 2-8 0-10-3Z" fill="#59c98c"/></g>`;
  HEAD.bunny = `<path d="M62 60Q100 30 138 60" fill="none" stroke="#ff8fc0" stroke-width="6" stroke-linecap="round"/><g transform="rotate(-14 78 46)"><ellipse cx="78" cy="18" rx="11" ry="30" fill="#fff"/><ellipse cx="78" cy="20" rx="5.5" ry="22" fill="#ffc2da"/></g><g transform="rotate(14 122 46)"><ellipse cx="122" cy="18" rx="11" ry="30" fill="#fff"/><ellipse cx="122" cy="20" rx="5.5" ry="22" fill="#ffc2da"/></g>`;
  HEAD.rainbow = `<defs><linearGradient id="rbw" x1="0" x2="1"><stop offset="0" stop-color="#ff6b8f"/><stop offset=".25" stop-color="#ffd166"/><stop offset=".5" stop-color="#7fd8be"/><stop offset=".75" stop-color="#8fd3ff"/><stop offset="1" stop-color="#b79cff"/></linearGradient></defs>` + bowSvg('url(#rbw)', '#b79cff');
  HEAD.nightcap = `<path d="M58 56Q90 0 150 38Q120 52 58 56Z" fill="#7a6ad6"/><path d="M58 56q46-12 92-18" stroke="#efe3ff" stroke-width="8" stroke-linecap="round"/><path d="M92 30l3 3M112 26l3 3M126 36l3 3" stroke="#b9a8ff" stroke-width="3" stroke-linecap="round"/><circle cx="158" cy="40" r="10" fill="#efe3ff"/>`;
  const FACE = {
    none: '',
    glasses: `<g class="acc-face" fill="#ffffff" fill-opacity=".18" stroke="${INK}" stroke-width="3"><circle cx="78" cy="100" r="15"/><circle cx="122" cy="100" r="15"/></g><path d="M93 98q7-5 14 0M63 97l-9-4M137 97l9-4" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    stars: `<g fill="#ff5fa2" fill-opacity=".88" stroke="#e0438a" stroke-width="2" stroke-linejoin="round"><path d="M78 82l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z"/><path d="M122 82l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z"/></g><path d="M91 99h18" stroke="#e0438a" stroke-width="3" stroke-linecap="round"/><circle cx="73" cy="93" r="2.4" fill="#fff"/><circle cx="117" cy="93" r="2.4" fill="#fff"/>`,
  };
  FACE.hearts = `<g fill="#ff3d8b" fill-opacity=".9" stroke="#e0438a" stroke-width="2" stroke-linejoin="round"><path d="M78 116C62 106 60 96 66 91c4-3 9-2 12 3 3-5 8-6 12-3 6 5 4 15-12 25Z"/><path d="M122 116c-16-10-18-20-12-25 4-3 9-2 12 3 3-5 8-6 12-3 6 5 4 15-12 25Z"/></g><path d="M90 97h20" stroke="#e0438a" stroke-width="3" stroke-linecap="round"/><ellipse cx="71" cy="96" rx="3" ry="2" fill="#fff" opacity=".8"/><ellipse cx="115" cy="96" rx="3" ry="2" fill="#fff" opacity=".8"/>`;
  const NECK = {
    none: '',
    bandana: `<path d="M66 143q34 14 68 0l-34 32Z" fill="#ff4f7b"/><g fill="#fff"><circle cx="86" cy="151" r="2.4"/><circle cx="100" cy="155" r="2.4"/><circle cx="114" cy="151" r="2.4"/><circle cx="100" cy="166" r="2"/><circle cx="93" cy="160" r="2"/><circle cx="107" cy="160" r="2"/></g>`,
    scarf: `<path d="M62 140q38 16 76 0v12q-38 16-76 0Z" fill="#8fd3ff"/><path d="M74 145v12M87 148v12M100 149v12M113 148v12M126 145v12" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M116 152l6 26 12-3-5-26Z" fill="#7ac2f0"/><path d="M121 176l3 6M127 175l3 6" stroke="#7ac2f0" stroke-width="3" stroke-linecap="round"/>`,
  };
  NECK.pearls = `<path d="M66 146q34 16 68 0" fill="none" stroke="#f3e6ee" stroke-width="1.5"/><g fill="#fff3f8" stroke="#d9a9c2" stroke-width="1.2">${[0,1,2,3,4,5,6,7,8].map(i => { const t = i / 8, x = 66 + 68 * t, y = 146 + 32 * t * (1 - t); return `<circle cx="${x.toFixed(1)}" cy="${(y).toFixed(1)}" r="${i === 4 ? 6 : 4.4}"/>`; }).join('')}</g><circle cx="98.5" cy="152" r="1.6" fill="#fff"/>`;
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
    { id: 'beret', slot: 'head', name: 'Strawberry beret', box: true },
    { id: 'bunny', slot: 'head', name: 'Bunny-ear headband', box: true },
    { id: 'hearts', slot: 'face', name: 'Heart sunglasses', box: true },
    { id: 'pearls', slot: 'neck', name: 'Pearl necklace', box: true },
    { id: 'rainbow', slot: 'head', name: 'Rainbow bow', shiny: 10 },
    { id: 'gold', slot: 'fur', name: 'Golden fur', shiny: 'all' },
  ];

  const pupBase = (cls = '', o = {}) => `
<svg class="pup st-idle ${cls}" viewBox="0 0 200 200" role="img" aria-label="Shih Tzu study buddy">
 <g class="body">
  <path d="M54 66C20 72 14 128 26 160c9 22 36 20 41-2 5-28 7-66-13-92Z" fill="#4b4649"/>
  <path d="M146 66c34 6 40 62 28 94-9 22-36 20-41-2-5-28-7-66 13-92Z" fill="#4b4649"/>
  <g fill="none" stroke="#77706f" stroke-width="2.5" stroke-linecap="round" opacity=".7">
   <path d="M38 96c-4 18-4 36 2 52"/><path d="M50 104c-2 16 0 32 4 46"/>
   <path d="M162 96c4 18 4 36-2 52"/><path d="M150 104c2 16 0 32-4 46"/>
  </g>
  <g fill="#fbf8f6">
   <ellipse cx="100" cy="106" rx="58" ry="55"/>
   <circle cx="70" cy="62" r="17"/><circle cx="100" cy="55" r="19"/><circle cx="130" cy="62" r="17"/>
   <circle cx="50" cy="90" r="12"/><circle cx="150" cy="90" r="12"/>
  </g>
  <path d="M90 46c-4-14 24-14 20 0Z" fill="#fbf8f6"/>
  <path d="M74 66q26-16 52 0q-26 10-52 0Z" fill="#d9d0cf" opacity=".55"/>
  ${HEAD[o.head] ?? HEAD.bow}
  <ellipse cx="76" cy="99" rx="21" ry="18" fill="#d9d0cf"/>
  <ellipse cx="124" cy="99" rx="21" ry="18" fill="#d9d0cf"/>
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
  <g fill="none" stroke="#e2dada" stroke-width="2" stroke-linecap="round">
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
  <g fill="#fbf8f6" stroke="#e6e0dc" stroke-width="2">
   <ellipse cx="76" cy="168" rx="17" ry="12"/><ellipse cx="124" cy="168" rx="17" ry="12"/>
  </g>
  <g stroke="#dcd4d0" stroke-width="2" stroke-linecap="round"><path d="M70 172v-5M76 173v-5M82 172v-5M118 172v-5M124 173v-5M130 172v-5"/></g>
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
  const AURA = `<g class="aura">${[[22,70,7,'#ffd166'],[178,82,6,'#ff8fc0'],[30,150,5,'#8fd3ff'],[172,160,6,'#b79cff'],[44,24,5,'#ff8fc0'],[158,22,5,'#ffd166']].map(([x,y,r,c],i)=>`<path style="animation-delay:${(i*.35).toFixed(2)}s" d="M${x} ${y-r*1.6}l${r*.45} ${r*1.15} ${r*1.15} ${r*.45}-${r*1.15} ${r*.45}-${r*.45} ${r*1.15}-${r*.45}-${r*1.15}-${r*1.15}-${r*.45} ${r*1.15}-${r*.45}Z" fill="${c}"/>`).join('')}</g>`;
  const pup = (cls = '', o = {}) => {
    let out = pupBase(cls, o);
    if (o.aura) out = out.replace('</svg>', AURA + '</svg>');
    if (o.fur === 'gold') out = out.split('#4b4649').join('#efb43a').split('#77706f').join('#d4952a').split('#fbf8f6').join('#fff3cc').split('#d9d0cf').join('#ffd166');
    return out;
  };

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
  // Special stickers (mystery box)
  const special = [
    { id: 'goldbone', name: 'Golden Bone', svg: S('<g transform="rotate(-30 32 32)"><rect x="16" y="26" width="32" height="12" rx="5" fill="#ffc83d"/><circle cx="15" cy="25" r="7" fill="#ffc83d"/><circle cx="15" cy="39" r="7" fill="#ffc83d"/><circle cx="49" cy="25" r="7" fill="#ffc83d"/><circle cx="49" cy="39" r="7" fill="#ffc83d"/><rect x="18" y="28" width="26" height="3" rx="1.5" fill="#fff3b8"/></g><path d="M50 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#fff"/><path d="M12 48l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5Z" fill="#ffd166"/>') },
  ];
  const SHINY_REWARDS = [
    { n: 1, id: 'frame', name: 'Holo sticker-book frame' },
    { n: 5, id: 'aura', name: 'Sparkle aura' },
    { n: 10, id: 'rainbow', name: 'Rainbow bow' },
    { n: 20, id: 'holowall', name: 'Holo room wallpaper' },
    { n: 'all', id: 'gold', name: 'Golden fur' },
  ];
  // Mochi's room: unlocked by total study hours
  const ROOM = [
    { id: 'cushion', name: 'Cozy cushion', hours: 1 },
    { id: 'lamp', name: 'Desk lamp', hours: 3 },
    { id: 'rug', name: 'Fluffy rug', hours: 6 },
    { id: 'garland', name: 'Heart garland', hours: 10 },
    { id: 'shelf', name: 'Bookshelf', hours: 15 },
    { id: 'plant', name: 'Potted plant', hours: 20 },
    { id: 'window', name: 'Window and curtains', hours: 30 },
    { id: 'lights', name: 'Fairy lights', hours: 40 },
    { id: 'bed', name: 'Tiny bed', hours: 55 },
    { id: 'record', name: 'Record player', hours: 70 },
    { id: 'tank', name: 'Aquarium', hours: 90 },
    { id: 'stars', name: 'Starry ceiling', hours: 120 },
  ];
  const EXCLUSIVES = [
    { id: 'beret', name: 'Strawberry beret', kind: 'outfit' },
    { id: 'bunny', name: 'Bunny-ear headband', kind: 'outfit' },
    { id: 'hearts', name: 'Heart sunglasses', kind: 'outfit' },
    { id: 'pearls', name: 'Pearl necklace', kind: 'outfit' },
    { id: 'teacart', name: 'Bubble tea cart', kind: 'room' },
  ];
  const teacartSvg = `<g><rect x="468" y="226" width="64" height="30" rx="6" fill="#ff8fc0"/><rect x="468" y="226" width="64" height="8" rx="4" fill="#ffd1e3"/><path d="M466 222h68" stroke="#ff5fa2" stroke-width="4" stroke-linecap="round"/><circle cx="478" cy="260" r="6" fill="#5b2547"/><circle cx="522" cy="260" r="6" fill="#5b2547"/><g><path d="M480 200h14l-2 22h-10Z" fill="#fff" stroke="#e7c7d6"/><rect x="480" y="206" width="14" height="16" fill="#e9c9a6" opacity=".9"/><g fill="#5b2547"><circle cx="484" cy="219" r="1.8"/><circle cx="489" cy="218" r="1.8"/><circle cx="487" cy="214" r="1.8"/></g><path d="M490 200l4-12" stroke="#ff5fa2" stroke-width="2.4"/></g><g><path d="M504 200h14l-2 22h-10Z" fill="#fff" stroke="#e7c7d6"/><rect x="504" y="206" width="14" height="16" fill="#ffc2da"/><g fill="#5b2547"><circle cx="508" cy="219" r="1.8"/><circle cx="513" cy="218" r="1.8"/></g><path d="M514 200l4-12" stroke="#8fd3ff" stroke-width="2.4"/></g></g>`;
  const room = (have, o = {}) => {
    const h = id => have.has(id);
    const wall = o.holowall ? 'url(#holoWall)' : '#ffe6f0';
    let g = `<svg class="room" viewBox="0 0 600 300" role="img" aria-label="Study room"><defs><pattern id="rdots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="2" fill="#ffd1e3"/></pattern><linearGradient id="holoWall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd6ec"/><stop offset=".3" stop-color="#e3dcff"/><stop offset=".55" stop-color="#d6f3ff"/><stop offset=".8" stop-color="#fff2c9"/><stop offset="1" stop-color="#ffd6ec"/></linearGradient></defs>
<rect width="600" height="210" fill="${wall}"/><rect width="600" height="210" fill="url(#rdots)" opacity="${o.holowall ? .5 : 1}"/>`;
    if (h('stars')) g += `<rect width="600" height="58" fill="#4a3a78"/><path d="M0 58q300 18 600 0" fill="#4a3a78"/><circle cx="548" cy="26" r="13" fill="#fff3c4"/><circle cx="554" cy="22" r="11" fill="#4a3a78"/>` + [[40,18],[96,34],[150,14],[210,30],[268,12],[330,36],[390,16],[446,30],[500,12],[120,48],[360,50],[250,46]].map(([x,y],i)=>`<path d="M${x} ${y-5}l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4Z" fill="${i%3?'#fff':'#ffd166'}"/>`).join('');
    g += `<rect y="200" width="600" height="100" fill="#f6d5c0"/><path d="M0 232h600M0 266h600M120 200v32M300 232v34M480 200v32M60 266v34M420 266v34" stroke="#ecc3aa" stroke-width="2"/><rect y="196" width="600" height="7" fill="#ffd1e3"/>`;
    if (h('lights')) g += `<path d="M0 ${h('stars')?66:16}Q75 ${h('stars')?88:38} 150 ${h('stars')?66:16}T300 ${h('stars')?66:16}T450 ${h('stars')?66:16}T600 ${h('stars')?66:16}" fill="none" stroke="#c99bb3" stroke-width="2"/>` + Array.from({length:16},(_,i)=>{const x=18+i*37.5,base=h('stars')?66:16,y=base+11*Math.sin(Math.PI*((x%150)/150))*1.9;return `<circle class="bulb" style="animation-delay:${(i%4)*.4}s" cx="${x.toFixed(1)}" cy="${(y+5).toFixed(1)}" r="5" fill="${['#ffd166','#ff8fc0','#8fd3ff','#b79cff'][i%4]}"/>`}).join('');
    if (h('window')) g += `<path d="M222 34h156v112H222Z" fill="#fff"/><rect x="230" y="42" width="140" height="96" fill="#cfeaff"/><circle cx="340" cy="70" r="12" fill="#fff6c9"/><path d="M244 110c10-8 20-8 30 0 8-6 18-6 26 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M300 42v96M230 90h140" stroke="#fff" stroke-width="5"/><path d="M216 30c18 30 18 80 8 122h-12V30Z" fill="#ff8fc0"/><path d="M384 30c-18 30-18 80-8 122h12V30Z" fill="#ff8fc0"/><rect x="208" y="24" width="184" height="8" rx="4" fill="#ff5fa2"/><rect x="216" y="146" width="168" height="8" rx="3" fill="#fff"/>`;
    if (h('garland')) g += `<path d="M392 ${h('stars')?78:44}q80 22 168 0" fill="none" stroke="#e7a9c4" stroke-width="2"/>` + [404,428,452,476,500,524,548].map((x,i)=>{const y=(h('stars')?78:44)+18*Math.sin(Math.PI*(x-392)/168)*0.55+8;return `<path d="M${x} ${y+9}c-7-4-9-8-6-11 2-2 5-1 6 1 1-2 4-3 6-1 3 3 1 7-6 11Z" fill="${i%2?'#ff5fa2':'#ffb3d1'}"/>`}).join('');
    if (h('tank')) g += `<rect x="40" y="128" width="130" height="7" rx="3" fill="#e8b8d0"/><rect x="50" y="76" width="110" height="52" rx="6" fill="#bfe6ff" stroke="#8fd3ff" stroke-width="3"/><rect x="50" y="76" width="110" height="10" rx="5" fill="#a7dcfb"/><path d="M60 126c0-14 6-20 4-30M70 126c2-10-2-16 2-24" stroke="#45c08a" stroke-width="4" fill="none" stroke-linecap="round"/><g class="fish"><path d="M100 102c8-8 20-8 24 0-4 8-16 8-24 0Zm24 0 8-6v12Z" fill="#ff9f6b"/><circle cx="106" cy="100" r="1.6" fill="#5b2547"/></g><g class="fish f2"><path d="M128 116c5-5 13-5 16 0-3 5-11 5-16 0Zm16 0 5-4v8Z" fill="#ff8fc0"/></g><circle cx="90" cy="92" r="2.5" fill="#fff" opacity=".8"/><circle cx="94" cy="84" r="1.8" fill="#fff" opacity=".8"/>`;
    if (h('shelf')) g += `<rect x="470" y="84" width="84" height="124" rx="4" fill="#e8a9c6"/><rect x="476" y="90" width="72" height="112" fill="#f7cfe0"/><path d="M476 126h72M476 164h72" stroke="#e8a9c6" stroke-width="5"/>` + [[480,98,9,26,'#b79cff'],[491,102,8,22,'#8fd3ff'],[501,96,10,28,'#ff8fc0'],[513,100,8,24,'#ffd166'],[480,136,10,26,'#7fd8be'],[492,140,9,22,'#ff9f6b'],[503,134,8,28,'#b79cff'],[522,140,18,10,'#fff'],[482,172,26,10,'#ff8fc0'],[484,162,22,10,'#8fd3ff'],[514,172,10,28,'#ffd166'],[526,168,9,32,'#b79cff']].map(([x,y,w,hh,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="1.5" fill="${c}"/>`).join('');
    if (h('bed')) g += `<rect x="28" y="196" width="18" height="62" rx="5" fill="#e8a9c6"/><rect x="34" y="214" width="150" height="34" rx="8" fill="#fff"/><rect x="40" y="206" width="40" height="18" rx="8" fill="#ffe0ec"/><path d="M84 212h96a6 6 0 0 1 6 6v30H84Z" fill="#c9b6ff"/><path d="M96 220h80M96 232h80" stroke="#b39cff" stroke-width="2" stroke-dasharray="4 6"/><rect x="34" y="246" width="152" height="10" rx="4" fill="#e8a9c6"/><rect x="40" y="254" width="8" height="14" fill="#d48fb0"/><rect x="172" y="254" width="8" height="14" fill="#d48fb0"/>`;
    if (h('plant')) g += `<path d="M562 186c-14-20-6-36 4-40 2 14 0 26-4 40Zm8 0c4-22 18-30 26-26-6 12-14 20-26 26Zm-4-2c-4-26 2-40 8-44 4 16 0 30-8 44Z" fill="#45c08a"/><path d="M552 184h34l-5 26h-24Z" fill="#ff9f6b"/><rect x="550" y="180" width="38" height="8" rx="3" fill="#ffb37f"/>`;
    if (h('lamp')) g += `<ellipse cx="206" cy="246" rx="18" ry="5" fill="#d48fb0"/><path d="M206 244V120" stroke="#d48fb0" stroke-width="4"/><path d="M186 120h40l-8-26h-24Z" fill="#ffd166"/><path d="M190 120h32" stroke="#f0b72f" stroke-width="3"/><circle cx="206" cy="130" r="${o.lampGlow?22:0}" fill="#fff6c9" opacity=".5"/>`;
    if (h('rug')) g += `<ellipse cx="300" cy="262" rx="120" ry="24" fill="#c9b6ff"/><ellipse cx="300" cy="262" rx="98" ry="17" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>`;
    if (h('record')) g += `<rect x="376" y="204" width="74" height="44" rx="5" fill="#ffd1e3"/><path d="M413 208v36" stroke="#f3b5cf" stroke-width="2"/><circle cx="394" cy="226" r="2" fill="#e08ab0"/><circle cx="432" cy="226" r="2" fill="#e08ab0"/><rect x="380" y="190" width="66" height="14" rx="3" fill="#fff"/><ellipse cx="408" cy="191" rx="22" ry="5" fill="#3a1f2e"/><ellipse cx="408" cy="191" rx="6" ry="1.6" fill="#ff5fa2"/><path d="M436 186l-12 6" stroke="#b4a0ad" stroke-width="2"/><g fill="#b79cff"><path d="M454 168v-14l8-2v12"/><circle cx="452" cy="168" r="3"/><circle cx="460" cy="164" r="3"/></g>`;
    if (h('teacart')) g += teacartSvg;
    if (h('cushion')) g += `<ellipse cx="300" cy="252" rx="54" ry="15" fill="#ff5fa2"/><ellipse cx="300" cy="246" rx="50" ry="12" fill="#ff8fc0"/>`;
    g += (o.pup || '').replace('<svg class="pup', '<svg x="235" y="128" width="130" height="130" class="pup');
    return g + '</svg>';
  };
  const jar = (n, max = 20) => {
    const slots = []; for (let i = 0; i < max; i++) { const row = Math.floor(i / 4), col = i % 4; slots.push([24 + col * 15 + (row % 2) * 4, 118 - row * 13]); }
    return `<svg class="jar" viewBox="0 0 100 130" aria-hidden="true"><rect x="22" y="8" width="56" height="12" rx="4" fill="#ff8fc0"/><rect x="26" y="18" width="48" height="6" fill="#ff5fa2"/><path d="M18 30q0-6 6-6h52q6 0 6 6v84q0 12-12 12H30q-12 0-12-12Z" fill="#eef8ff" stroke="#a7dcfb" stroke-width="3"/>${slots.map(([x, y], i) => i < n ? `<g transform="rotate(${(i * 37) % 50 - 25} ${x + 6} ${y})"><rect x="${x}" y="${y - 3}" width="12" height="6" rx="3" fill="#e8b07a"/><circle cx="${x}" cy="${y - 2}" r="3" fill="#e8b07a"/><circle cx="${x}" cy="${y + 2}" r="3" fill="#e8b07a"/><circle cx="${x + 12}" cy="${y - 2}" r="3" fill="#e8b07a"/><circle cx="${x + 12}" cy="${y + 2}" r="3" fill="#e8b07a"/></g>` : '').join('')}<path d="M26 40v60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>`;
  };
  const mbox = () => `<svg class="mbox" viewBox="0 0 120 120" aria-hidden="true"><rect x="18" y="52" width="84" height="58" rx="8" fill="#ff8fc0"/><rect x="12" y="38" width="96" height="20" rx="6" fill="#ff5fa2"/><rect x="52" y="38" width="16" height="72" fill="#ffd166"/><path d="M60 38c-10-18-30-18-28-6 2 8 18 8 28 6Zm0 0c10-18 30-18 28-6-2 8-18 8-28 6Z" fill="#ffd166" stroke="#f0b72f" stroke-width="2"/><text x="35" y="94" font-family="Fredoka,system-ui,sans-serif" font-size="30" font-weight="700" fill="#fff">?</text><text x="76" y="94" font-family="Fredoka,system-ui,sans-serif" font-size="30" font-weight="700" fill="#fff">?</text><path d="M104 22l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#ffd166"/><path d="M14 18l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z" fill="#b79cff"/></svg>`;
  const treatIcon = () => `<svg class="ticon" viewBox="0 0 40 40" aria-hidden="true"><g transform="rotate(-25 20 20)"><rect x="9" y="16" width="22" height="8" rx="4" fill="#c98a4f"/><circle cx="9" cy="15" r="5" fill="#c98a4f"/><circle cx="9" cy="25" r="5" fill="#c98a4f"/><circle cx="31" cy="15" r="5" fill="#c98a4f"/><circle cx="31" cy="25" r="5" fill="#c98a4f"/><rect x="11" y="18" width="16" height="2.4" rx="1.2" fill="#e6b783"/></g></svg>`;
  return { PARTS: { head: HEAD, face: FACE, neck: NECK }, teacartSvg, pup, stickers, seasonal, special, SEASONS, seasonNow, OUTFITS, SHINY_REWARDS, ROOM, EXCLUSIVES, room, jar, mbox, treatIcon, deco };
})();
