const svg = (body, view = "0 0 320 240") =>
  `<svg aria-hidden="true" viewBox="${view}" fill="none" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export function chair(index) {
  const [name, alt] = [
    ["bad", "Rigid chair with a rectangular back and straight legs"],
    ["good", "Sculptural chair with sweeping curved armrests"],
    ["great", "Minimal ergonomic chair with a contoured seat"],
  ][index];
  return `<img src="chair-${name}.webp" width="640" height="640" loading="lazy" decoding="async" alt="${alt}">`;
}
function modularArt() {
  // Three planes share a single module size and alignment.
  return `<g transform="matrix(1 .5 -1 .5 160 24)" stroke="currentColor" stroke-width="1.5">
    <rect x="64" y="64" width="128" height="128" fill="currentColor" fill-opacity=".09"/>
    <g fill="var(--paper)">
      <rect x="32" y="32" width="60" height="128"/>
      <rect x="100" y="32" width="60" height="128"/>
    </g>
    <rect width="128" height="128" fill="var(--paper)" stroke="none"/>
    <g fill="currentColor">
      <rect width="60" height="60"/>
      <rect x="68" width="60" height="60"/>
      <rect y="68" width="60" height="60"/>
      <rect x="68" y="68" width="60" height="60" fill="#EF6820" stroke="none"/>
    </g>
  </g>`;
}
export function art({ visual, cover }, studyCover = false) {
  const shapes = {
    assembly:
      '<path d="M40 104L160 42 280 104 160 170Z" fill="#ffd6a2"/><path d="M40 104L160 170 280 104V120L160 187 40 120Z" fill="#e48341"/>',
    relooq: studyCover ? modularArt() :
      '<g fill="currentColor"><rect x="78" y="38" width="78" height="164"/><rect x="164" y="38" width="78" height="78"/><rect x="164" y="124" width="78" height="78" fill="#EF6820"/></g>',
  };
  const image = cover
    ? `<img class="${cover.logo ? "logo" : "cover"}" loading="lazy" src="${cover.src}" width="${cover.width}" height="${cover.height}" alt="">`
    : svg(shapes[visual]);
  return `<div class="art" aria-hidden="true">${image}</div>`;
}
export function illustration(id, expanded = false) {
  const drawings = {
    design:
      '<circle cx="206" cy="89" r="52" fill="#d75c3a"/><path d="M60 106H240Q231 180 173 189H127Q69 177 60 106" fill="#fffdf5"/><path d="M119 193H181" stroke="#594d42" stroke-width="6"/>',
    journey:
      repeat(
        7,
        (i) =>
          `<path fill="hsl(32 98% ${85 - i * 7}%)" d="M${26 + i * 38} 212v-${24 + i * 24}h38V212Z"/>`,
      ) + '<circle cx="82" cy="58" r="24" fill="#ffdf91"/>',
    sports:
      repeat(
        6,
        (i) =>
          `<path d="M-20 ${88 + i * 16} Q84 ${218 + i * 16} 340 ${101 + i * 16}" stroke="#c1d9ff" stroke-width="2"/>`,
      ) +
      repeat(
        4,
        (i) =>
          `<g transform="translate(${96 + i * 43} 126)"><path d="M-14 -36L-5 -9H6L-1 -36M14 -36L6 -9H-5L1 -36" fill="#e1edff"/><circle r="17" fill="${i ? "#b4c6de" : "#f9b635"}" stroke="#fff" stroke-width="2"/><circle r="12" stroke="${i ? "#758dab" : "#cc7a0d"}"/><path d="M-11 0A11 11 0 0 1 0 -11" stroke="white" stroke-width="2"/></g>`,
      ),
    chess:
      '<path fill="#fff4d8" d="M76 206L86 182H230L244 206ZM99 177Q108 127 168 104L142 84 90 119 66 93 131 43 124 17 158 34Q257 46 223 177Z"/><circle cx="133" cy="59" r="5" fill="#263930"/>',
    cinema:
      '<path d="M0 26H320V214H0Z" fill="#141414"/>' +
      repeat(
        13,
        (i) =>
          `<path d="M${i * 26} 33h14v10h-14zm0 164h14v10h-14z" fill="#f3dcc3"/>`,
      ) +
      '<text x="160" y="169" fill="#fb5535" font-family="Georgia" font-size="154" text-anchor="middle">8½</text>',
    music: repeat(
      3,
      (i) =>
        `<g transform="translate(${84 + i * 76} 120)"><circle r="77" fill="#191919"/>${repeat(12, (j) => `<circle r="${32 + j * 3.5}" stroke="#414141"/>`)}<circle r="28" fill="${["#f59454", "#f4e3ba", "#ea5044"][i]}"/><circle r="5"/></g>`,
    ),
    nature: repeat(
      24,
      (i) =>
        `<path d="M160 234Q${i * 17 - 38} 171 ${i * 16 - 27} -22Q${i * 14} 124 160 234" fill="hsl(${84 + i * 2} 57% ${30 + (i % 5) * 9}%)"/>`,
    ),
  };
  if (["carpet", "mahook"].includes(id))
    return `<img loading="lazy" width="320" height="240" alt="" src="${id === "carpet" ? "rug.webp" : "iran.svg"}">`;
  const extra = {
    design:
      '<img class="mark" loading="lazy" src="muji.png" alt="MUJI" width="400" height="288">',
    sports:
      '<img class="mark" loading="lazy" src="chelsea.webp" alt="Chelsea FC crest" width="320" height="320">',
    nature:
      '<img loading="lazy" src="leaf.webp" alt="Sunlight shining through the veins of a taro leaf" width="1100" height="801">',
  };
  return svg(drawings[id]) + (expanded ? extra[id] || "" : "");
}
