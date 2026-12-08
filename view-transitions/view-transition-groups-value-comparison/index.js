if (!CSS.supports("view-transition-group", "contain")) {
  document.getElementById("unsupported").style.display = "block";
}

document.getElementById("run").addEventListener("click", () => {
  if (document.startViewTransition) {
    document.startViewTransition();
  }
});
