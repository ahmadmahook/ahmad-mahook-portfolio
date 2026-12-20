const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

// Keep the original frame links accessible before enhancement and without JS.
export function galleries(flows, tool) {
  const controls = [
    ["Previous frame", "arrow-left", "prev"],
    ["Next frame", "arrow-right", "next"],
    ["Expand screenshot", "arrows-maximize", "expand"],
    ["Close preview", "x", "close"],
  ]
    .map(([label, icon, key]) =>
      tool(label, icon, "", `type="button" data-${key}`),
    )
    .join("");
  return (
    `<template class="gallery-tools">${controls}</template>` +
    flows
      .map(({ title, description, frames, width = 2560, height = 1664 }) => {
        const first = frames[0];
        const thumbs =
          frames.length > 1
            ? `<div class="thumbnails">${frames
                .map(
                  ({ src, thumb, caption }) =>
                    `<a href="${escape(src)}" aria-label="${escape(caption)}"><img loading="lazy" src="${escape(thumb || src.replace(/\.webp$/, "-thumb.webp"))}" width="${width}" height="${height}" alt=""></a>`,
                )
                .join("")}</div>`
            : "";
        return `<section class="gallery" aria-label="${escape(title)}" aria-roledescription="carousel">
      <h3>${escape(title)}</h3><p>${escape(description)}</p>
      <div class="viewer">
        <a class="frame" href="${escape(first.src)}" style="aspect-ratio:${width}/${height}">
          <img loading="lazy" width="${width}" height="${height}" src="${escape(first.src)}" alt="${escape(first.caption)}">
        </a>
        <div class="frame-bar"><div aria-live="polite" aria-atomic="true"><span></span>${escape(first.caption)}</div></div>
      </div>${thumbs}
      <dialog aria-label="${escape(title)} preview"></dialog>
    </section>`;
      })
      .join("")
  );
}
