const menuTrigger = document.getElementById("menuTrigger");
const optionsMenu = document.getElementById("optionsMenu");

function setMenuOpen(open) {
  optionsMenu.hidden = !open;
  menuTrigger.setAttribute("aria-expanded", String(open));
  menuTrigger.setAttribute("aria-label", open ? "Close options menu" : "Open options menu");
}

menuTrigger.addEventListener("click", () => setMenuOpen(optionsMenu.hidden));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !optionsMenu.hidden) {
    setMenuOpen(false);
    menuTrigger.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!optionsMenu.hidden && !optionsMenu.contains(event.target) && !menuTrigger.contains(event.target)) {
    setMenuOpen(false);
  }
});
