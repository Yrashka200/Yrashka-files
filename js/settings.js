const reduceMotion = document.getElementById("reduceMotion");
const themeSelect = document.getElementById("themeSelect");
const availableThemes = new Set(["dark", "light", "green", "new-year"]);
let reduceMotionEnabled = false;
let selectedTheme = "green";

try {
  reduceMotionEnabled = localStorage.getItem("reduceMotion") === "true";
} catch (error) {
  console.warn("Could not load motion preference:", error);
}

try {
  const savedTheme = localStorage.getItem("siteTheme");
  if (savedTheme && availableThemes.has(savedTheme)) {
    selectedTheme = savedTheme;
  } else if (savedTheme) {
    console.warn(`Ignoring unsupported saved theme: ${savedTheme}`);
  }
} catch (error) {
  console.warn("Could not load theme preference:", error);
}

document.body.classList.toggle("reduce-motion", reduceMotionEnabled);
document.documentElement.dataset.theme = selectedTheme;

if (reduceMotion) {
  reduceMotion.checked = reduceMotionEnabled;
  reduceMotion.addEventListener("change", () => {
    document.body.classList.toggle("reduce-motion", reduceMotion.checked);
    try {
      localStorage.setItem("reduceMotion", String(reduceMotion.checked));
    } catch (error) {
      console.warn("Could not save motion preference:", error);
    }
  });
}

if (themeSelect) {
  themeSelect.value = selectedTheme;
  themeSelect.addEventListener("change", () => {
    const theme = themeSelect.value;
    if (!availableThemes.has(theme)) {
      console.warn(`Ignoring unsupported theme selection: ${theme}`);
      themeSelect.value = selectedTheme;
      return;
    }

    selectedTheme = theme;
    document.documentElement.dataset.theme = selectedTheme;
    try {
      localStorage.setItem("siteTheme", selectedTheme);
    } catch (error) {
      console.warn("Could not save theme preference:", error);
    }
  });
}
