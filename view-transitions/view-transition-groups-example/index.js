const root = document.documentElement;
const nest = document.getElementById("nest");
const toggle = document.getElementById("toggle");
const panel = document.querySelector(".panel");

if (!CSS.supports("view-transition-group", "contain")) {
  document.getElementById("unsupported").style.display = "block";
}

nest.addEventListener("change", () => {
  root.classList.toggle("flat", !nest.checked);
});

toggle.addEventListener("click", () => {
  const growing = !panel.classList.contains("expanded");

  // Tell the CSS which direction we're going in
  root.classList.toggle("growing", growing);
  root.classList.toggle("shrinking", !growing);

  const update = () => {
    panel.classList.toggle("expanded");
  };

  if (!document.startViewTransition) {
    update();
    return;
  }
  document.startViewTransition(update);
});
