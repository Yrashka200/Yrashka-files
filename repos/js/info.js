const infoTrigger = document.getElementById("infoTrigger");
const infoPanel = document.getElementById("infoPanel");
const infoClose = document.getElementById("infoClose");

function setInfoPanelOpen(open, restoreFocus = false) {
  infoPanel.hidden = !open;
  infoTrigger.setAttribute("aria-expanded", String(open));
  if (open) infoClose.focus();
  else if (restoreFocus) infoTrigger.focus();
}

infoTrigger.addEventListener("click", () => {
  setInfoPanelOpen(infoPanel.hidden);
});

infoClose.addEventListener("click", () => setInfoPanelOpen(false, true));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !infoPanel.hidden) setInfoPanelOpen(false, true);
});

document.addEventListener("click", (event) => {
  if (!infoPanel.hidden && !infoPanel.contains(event.target) && !infoTrigger.contains(event.target)) {
    setInfoPanelOpen(false);
  }
});
