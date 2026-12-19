const svg = (body, view = "0 0 320 240") =>
  `<svg aria-hidden="true" viewBox="${view}" fill="none" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export function chair(i) {
  const bad = i === 0,
    reading = i === 2;
  const wood = "wood" + i,
    seat = "seat" + i;
  return svg(`<defs>
<linearGradient id="${wood}" x2="1" y2=".3"><stop stop-color="#74402a"/><stop offset=".46" stop-color="#cd8950"/><stop offset=".77" stop-color="#e6ab72"/><stop offset="1" stop-color="#91512c"/></linearGradient>
<linearGradient id="${seat}" x2="0" y2="1"><stop stop-color="#adc4b7"/><stop offset="1" stop-color="#466a61"/></linearGradient></defs>
<ellipse cx="159" cy="214" rx="112" ry="9" fill="#9d764a" opacity=".14"/>
<g opacity="${reading ? 0.52 : 1}" transform="rotate(${bad ? -4 : 0} 158 187)">
<path d="M151 127L138 201M215 121L233 194" stroke="#734428" stroke-linecap="round" stroke-width="9"/>
<path d="M112 122L92 210M190 134L208 ${bad ? 177 : 213}" stroke="url(#${wood})" stroke-width="12" stroke-linecap="round"/>
<path d="M93 41L108 131M161 29L170 119" stroke="#985532" stroke-width="9"/>
<path d="M74 43Q111 19 176 24Q184 25 185 32L188 64Q188 71 181 71Q127 67 83 90Q78 92 76 85L69 53Q68 47 74 43" fill="url(#${wood})"/>
<path d="M74 45Q108 23 178 26M76 53Q111 33 177 32M82 81Q121 63 182 63" fill="none" stroke="#ffe0af" stroke-opacity=".52"/>
<path d="M95 121L237 123V134Q237 143 196 150Q181 153 164 150L101 138Q94 136 95 121" fill="#764329"/>
<path d="M98 121Q114 111 164 108L230 119Q249 125 218 134Q184 144 162 140L103 130Q89 127 98 121" fill="url(#${wood})"/>
${bad ? "" : `<path d="M96 115Q100 102 160 99Q219 102 235 115Q243 126 222 131Q189 141 167 137L102 127Q94 125 96 115" fill="url(#${seat})"/><path d="M98 116Q199 142 234 117" stroke="#cdded3"/>`}
</g>
${bad ? '<path d="M208 198l-7 11m16-13 6 14m1-24 13 3" stroke="#e26539" stroke-width="3" stroke-linecap="round"/>' : reading ? `<g transform="translate(145 48) rotate(-6 60 40)"><path fill="#28569a" d="M0 5H122V73H0Z"/><path fill="#fff5df" stroke="#aa8d67" d="M4 0Q35 -6 61 10Q86 -5 118 0V64Q84 61 61 73Q32 61 4 64Z"/><path stroke="#b19c84" d="M61 10V73"/>${repeat(6, (j) => `<path transform="translate(0 ${j * 7})" d="M13 11Q29 10 51 18M72 18Q92 10 109 11" stroke="#88735b" stroke-width="1.5"/>`)}<path fill="#c45234" d="M84 3L92 1V36L88 31L84 36Z"/></g>` : '<path d="M222 39Q224 61 242 63Q224 65 222 87Q220 65 202 63Q220 61 222 39M249 33L252 42L260 45L252 48L249 57L246 48L238 45L246 42Z" fill="#c69242"/>'}`);
}
export function art({ visual, frames }) {
  const shapes = {
    assembly:
      '<path d="M40 104L160 42 280 104 160 170Z" fill="#ffd6a2"/><path d="M40 104L160 170 280 104V120L160 187 40 120Z" fill="#e48341"/>',
    clarix: repeat(
      14,
      (i) =>
        `<ellipse cx="160" cy="120" rx="98" ry="38" stroke="#b9b1ff" stroke-width="3" transform="rotate(${i * 13} 160 120)"/>`,
    ),
    relooq: repeat(
      23,
      (i) =>
        `<rect x="${48 + i * 10}" y="${120 - 42 * (1 + Math.cos(i * 0.52))}" width="6" height="${6 + 84 * (1 + Math.cos(i * 0.52))}" rx="3" fill="#8ce7ce"/>`,
    ),
  };
  return `<div class="art ${visual}" aria-hidden="true">${frames ? frames.map((f) => `<img loading="lazy" width="320" height="240" src="${f}" alt="">`).join("") : repeat(3, () => svg(shapes[visual]))}</div>`;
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
