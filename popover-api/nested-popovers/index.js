const mainpopover = document.getElementById("mainpopover");
const subpopover = document.getElementById("subpopover");

// Hide the popover menus when a link is selected in either of them
mainpopover.addEventListener("click", (event) => {
  if (!event.target.closest("a")) {
    return;
  }

  if (subpopover.matches(":popover-open")) {
    subpopover.hidePopover();
  }

  if (mainpopover.matches(":popover-open")) {
    mainpopover.hidePopover();
  }
});
