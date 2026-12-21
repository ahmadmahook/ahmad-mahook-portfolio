function showPreview(dialog, opener, restore) {
  const y = scrollY;
  dialog.className = "lightbox";
  dialog.showModal();
  dialog.querySelector("[data-close]").focus({preventScroll:true});
  async function close(e) {
    e.preventDefault();
    if (dialog.classList.contains("leaving")) return;
    dialog.classList.add("leaving");
    await Promise.allSettled(dialog.getAnimations().map(a => a.finished));
    dialog.close();
    restore();
    opener.focus({preventScroll:true});
    scrollTo({top:y,behavior:"instant"});
  }
  dialog.oncancel = close;
  dialog.onclick = e => {
    if (!e.target.closest("img,button:not([data-close])")) close(e);
  };
}

for (const link of document.querySelectorAll(".study a[href$='.webp']:not(.gallery *), .photos a")) {
  link.onclick = e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    const d = document.createElement("dialog");
    const img = new Image();
    img.src = link.href;
    img.alt = link.querySelector("img")?.alt ||
      link.closest(".comparison").ariaLabel + " " + link.textContent;
    d.ariaLabel = img.alt;
    d.innerHTML = '<button data-close aria-label="Close preview">×</button><div></div>';
    d.lastChild.append(img);
    img.tabIndex = 0;
    img.role = "button";
    img.ariaLabel = "Zoom image";
    img.ariaPressed = "false";
    img.onclick = () => img.ariaPressed = d.classList.toggle("zoom");
    img.onkeydown = e => {
      if (["Enter"," "].includes(e.key)) { e.preventDefault(); img.click(); }
    };
    (document.fullscreenElement || document.body).append(d);
    if (link.closest(".photos")) {
      const items = [...link.parentElement.children];
      let i = items.indexOf(link);
      d.onkeydown = e => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !["ArrowLeft","ArrowRight"].includes(e.key)) return;
        e.preventDefault();
        i = (i + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
        d.classList.remove("zoom");
        img.ariaPressed = "false";
        img.src = items[i].href;
        d.ariaLabel = img.alt = items[i].firstChild.alt;
      };
    }
    showPreview(d, link, () => d.remove());
  };
}
