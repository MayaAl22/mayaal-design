const menuButton = document.querySelector("#menu-button");
const desktop = window.matchMedia("(min-width: 1133px)");

function setMenuExpanded(expanded) {
  menuButton.setAttribute("aria-expanded", String(expanded));
  menuButton.setAttribute("aria-label", expanded ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => {
  setMenuExpanded(menuButton.getAttribute("aria-expanded") === "false");
});

desktop.addEventListener("change", () => setMenuExpanded(false));
