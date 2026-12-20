const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
export const image = ({ src, width, height, alt }) =>
  `<img loading="lazy" decoding="async" src="${escape(src)}" width="${width}" height="${height}" alt="${escape(alt)}">`;
export function themed(asset, caption) {
  const variant = (src, cls) =>
    caption
      ? `<a class="${cls}" href="${escape(src)}">${caption}</a>`
      : `<div class="${cls}">${image({ ...asset, src })}</div>`;
  return asset.dark
    ? variant(asset.src, "plate-day") + variant(asset.dark, "plate-night")
    : variant(asset.src, "plate-single");
}
export function ImageComparison({
  before,
  after,
  label = "Compare before and after",
  id,
}) {
  if (!before?.src || !after?.src) return "";
  if (
    !(
      before.width > 0 &&
      before.height > 0 &&
      after.width > 0 &&
      after.height > 0
    ) ||
    before.width * after.height !== after.width * before.height
  )
    throw Error("Comparison images must have matching aspect ratios");
  const name = escape(label);
  const key = "mask-" + (id || after.src).replace(/[^a-z0-9-]/gi, "-");
  const slider = (suffix) =>
    `<input type="range" min="0" max="100" step="0.1" value="50" aria-label="${name}${suffix}">`;
  return `<div class="comparison" dir="ltr" role="group" aria-label="${name}" style="--ratio:${before.width / before.height}">
 <div class="compare-bar">${themed(before, "Before ↗")}${themed(after, "After ↗")}</div>
 <div class="compare-frame">
 ${themed(after)}
 <div class="compare-original" style="clip-path:url(#${key})">${themed(before)}</div>
 <svg class="compare-line" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
 <defs><clipPath id="${key}" clipPathUnits="objectBoundingBox"><path transform="scale(.01)" d="M50 0V100H0V0Z"/></clipPath></defs>
 <path d="M50 0V100" vector-effect="non-scaling-stroke"/></svg>
 ${slider(", drag divider")}<i aria-hidden="true">↔</i></div>
 <div class="compare-tools">${slider(", before image percentage")}<button type="button" class="center">Reset</button><button type="button" class="expand">Full screen</button></div></div>`;
}
