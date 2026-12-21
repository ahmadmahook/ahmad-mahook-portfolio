for (const gallery of document.querySelectorAll(".gallery")) {
  const find = (selector) => gallery.querySelector(selector);
  const viewer = find(".viewer"),
    frame = find(".frame"),
    image = frame.firstElementChild;
  const dialog = find("dialog"),
    bar = find(".frame-bar");
  const caption = bar.firstElementChild,
    counter = caption.firstElementChild;
  const thumbs = [...gallery.querySelectorAll(".thumbnails a")];
  const count = thumbs.length;
  const pad = (n) => String(n).padStart(2, "0");
  let index = 0,
    touch;
  bar.append(document.querySelector(".gallery-tools").content.cloneNode(true));
  const prev = find("[data-prev]"),
    next = find("[data-next]");
  const expand = find("[data-expand]"),
    close = find("[data-close]");
  close.hidden = true;
  if (!count) prev.hidden = next.hidden = true;

  function update(i) {
    if (!count || i < 0 || i >= count) return;
    index = i;
    const active = thumbs[i];
    thumbs.forEach((a, n) => a.setAttribute("aria-current", n === i));
    const focused = document.activeElement;
    prev.disabled = !i;
    next.disabled = i === count - 1;
    if (focused === prev && !i) next.focus({ preventScroll: true });
    if (focused === next && next.disabled) prev.focus({ preventScroll: true });
    counter.textContent = pad(i + 1) + " / " + pad(count);
    if (image.src !== active.href) {
      frame.classList.remove("failed", "zoom");
      image.alt = caption.lastChild.data = active.ariaLabel;
      frame.href = image.src = active.href;
      for (const n of [i - 1, i + 1]) {
        if (thumbs[n]) new Image().src = thumbs[n].href;
      }
    }
    if (!dialog.open) {
      const rail = active.parentElement;
      rail.scrollLeft =
        active.offsetLeft - (rail.clientWidth - active.clientWidth) / 2;
    }
  }
  prev.onclick = () => update(index - 1);
  next.onclick = () => update(index + 1);
  thumbs.forEach((a, i) => {
    a.onclick = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      update(i);
    };
    const thumb = a.firstElementChild;
    thumb.onerror = () => (a.textContent = pad(i + 1));
    if (thumb.complete && !thumb.naturalWidth) thumb.onerror();
  });
  image.onerror = () => frame.classList.add("failed");
  image.onload = () => {
    frame.classList.remove("failed");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      image.animate([{ opacity: 0.4 }, { opacity: 1 }], 300);
  };
  if (image.complete && !image.naturalWidth) image.onerror();
  update(0);

  gallery.onkeydown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const i = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (!Number.isInteger(i) || !count || frame.classList.contains("zoom"))
      return;
    event.preventDefault();
    update(i);
    if (thumbs.includes(event.target))
      thumbs[index].focus({ preventScroll: true });
  };
  frame.ontouchstart = (e) => (touch = e.touches.length === 1 && e.touches[0]);
  frame.ontouchend = (e) => {
    if (!touch || frame.classList.contains("zoom")) return;
    const end = e.changedTouches[0],
      dx = touch.clientX - end.clientX;
    if (Math.abs(dx) > Math.max(40, Math.abs(touch.clientY - end.clientY))) {
      e.preventDefault();
      update(index + Math.sign(dx));
    }
  };
  expand.onclick = frame.onclick = (e) => {
    if (e.currentTarget === frame && (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey)) return;
    e.preventDefault();
    if (dialog.open) return frame.classList.toggle("zoom");
    const opener = e.currentTarget;
    gallery.style.minHeight = gallery.getBoundingClientRect().height + "px";
    dialog.append(viewer, document.querySelector("#tip"));
    expand.hidden = true;
    close.hidden = false;
    showPreview(dialog, opener, () => {
      document.body.append(document.querySelector("#tip"));
      frame.classList.remove("zoom");
      find("p").after(viewer);
      gallery.style.minHeight = "";
      close.hidden = true;
      expand.hidden = false;
      update(index);
    });
  };
}
