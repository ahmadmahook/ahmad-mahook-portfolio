const picker = all(".picker button"),
  scenes = all(".demo article");
function select(i) {
  $(".picker")?.style.setProperty("--choice", i);
  picker.forEach((b, j) => {
    b.ariaPressed = String(i === j);
    if (scenes[j]) scenes[j].ariaHidden = String(i !== j);
  });
}
picker.forEach((b, i) => (b.onclick = () => select(i)));
select(0);
$(".demo")?.classList.add("ready");
