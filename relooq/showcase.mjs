// Reconstructed specimens only. Keep the product colors independent of the site.
const primitives = {
  "gray.10": "#F4F4F4",
  "gray.20": "#E0E0E0",
  "gray.30": "#C6C6C6",
  "gray.70": "#525252",
  "gray.80": "#393939",
  "gray.90": "#262626",
  "gray.100": "#161616",
  white: "#FFFFFF",
  "orange.300": "#F7B27A",
  "orange.500": "#EF6820",
  "orange.700": "#B93815",
};
const semantic = {
  background: ["gray.10", "gray.100"],
  "layer.01": ["white", "gray.90"],
  "text.primary": ["gray.100", "gray.10"],
  "text.secondary": ["gray.70", "gray.30"],
  "border.subtle": ["gray.20", "gray.80"],
  interactive: ["orange.700", "orange.300"],
};
const type = {
  "label.sm": "12px / 16px · 500",
  "body.sm": "14px / 20px · 400",
  "body.md": "16px / 24px · 400",
  "title.sm": "20px / 28px · 500",
  "title.md": "24px / 32px · 600",
};
const layout = {
  "space.01": "4px",
  "space.02": "8px",
  "space.03": "12px",
  "space.04": "16px",
  "space.05": "24px",
  "space.06": "32px",
  "border.subtle": "1px solid",
  "border.focus": "2px solid",
  "radius.control": "0px",
  "radius.round": "50%",
};
const effects = {
  "elevation.base": "none",
  "elevation.menu": "0 2px 6px #00000026",
  "motion.press": "100ms",
  "motion.hover": "480ms",
  "ease.out": "cubic-bezier(.22, 1, .36, 1)",
};

function swatch(color) {
  return `<span class="sample" style="--chip:${color}">${color}</span>`;
}
function inventory(
  title,
  tokens,
  keys = Object.keys(tokens),
  render = (value) => [value],
) {
  const count = Object.keys(tokens).length - keys.length;
  return `<table><caption>${title}${count ? `<span>+${count} more tokens</span>` : ""}</caption>
 <thead><tr><th scope="col">Token</th>${tokens === semantic ? '<th scope="col">Light</th><th scope="col">Dark</th>' : '<th scope="col">Value</th>'}</tr></thead>
 <tbody>${keys
   .map(
     (key) =>
       `<tr><th scope="row">${key}</th>${render(tokens[key])
         .map((cell) => `<td>${cell}</td>`)
         .join("")}</tr>`,
   )
   .join("")}</tbody></table>`;
}
export const themeTokens = Object.entries(semantic)
  .map(
    ([key, [light, dark]]) =>
      `--rq-${key.replace(".", "-")}:light-dark(${primitives[light]},${primitives[dark]})`,
  )
  .join(";");

export function showcase(icon) {
  return `<div class="rq-kit" id="foundations">
 <h3>Design foundations</h3>
 <p>I reconstructed these tokens and examples for this case study. The values illustrate the approach and may differ from the original specifications.</p>
 <div class="inventory">
 ${inventory("Primitive colors", primitives, ["gray.10", "gray.70", "gray.100", "orange.300", "orange.500", "orange.700"], (value) => [swatch(value)])}
 ${inventory("Semantic colors", semantic, undefined, (pair) => pair.map((key) => swatch(primitives[key])))}
 <div class="specimen"><span>Inter</span><strong>Ag 0123</strong><small>Regular 400 · Medium 500 · SemiBold 600</small></div>
 <div class="specimen"><span>IBM Plex Mono</span><strong>Ag 0123</strong><small>Regular 400 · Medium 500 · SemiBold 600</small></div>
 ${inventory("Type scale", type)}
 ${inventory("Spacing & geometry", layout, ["space.01", "space.02", "space.04", "border.subtle", "radius.control"])}
 ${inventory("Elevation & motion", effects)}
 </div></div>
 <div class="rq-demo" id="components" style="${themeTokens}">
 <div class="demo-head"><h3>Component samples</h3>
 <div class="modes" role="radiogroup" aria-label="Component theme">
 ${["Light", "Dark"].map((mode, i) => `<label><input type="radio" name="product-theme" value="${mode}" ${i ? "" : "checked"}><span>${icon(i ? "moon" : "light")}${mode}</span></label>`).join("")}</div></div>
 <form aria-label="Survey component examples" autocomplete="off">
 <div class="examples">
 <div><label for="survey-name">Survey name</label>
 <input id="survey-name" type="text" required pattern=".*\\S.*" maxlength="60" placeholder="Customer satisfaction" aria-describedby="name-error">
 <span id="name-error">Enter a survey name.</span></div>
 <div><label for="sort-surveys">Sort surveys by</label>
 <select id="sort-surveys"><option>Last modified</option><option>Survey name</option><option>Creation date</option></select></div>
 <fieldset><legend>Visible columns</legend>
 <label><input type="checkbox" checked>Owner</label><label><input type="checkbox">Responses</label></fieldset>
 <fieldset><legend>Survey status</legend>
 <label><input type="radio" name="status" checked>Draft</label><label><input type="radio" name="status">Active</label></fieldset>
 <div><span>Notifications</span><label><input type="checkbox" role="switch">Email updates</label></div>
 <div><div class="range-title"><label for="sample-size">Sample size</label>
 <span class="hint"><button type="button" aria-label="About sample size" aria-describedby="size-tip">${icon("information")}</button><span role="tooltip" id="size-tip">Number of interviews to target.</span></span>
 <output for="sample-size">50</output></div>
 <input type="range" min="10" max="100" step="5" value="50" id="sample-size"></div>
 </div>
 <div class="demo-actions"><button type="submit">Apply ${icon("checkmark")}</button><button type="reset">Reset ${icon("reset")}</button><button type="button" disabled>Publish</button><span role="status"></span></div>
 </form></div>`;
}
