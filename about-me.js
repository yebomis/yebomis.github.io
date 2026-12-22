const themeToggle = document.querySelector(".theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function syncThemeControl() {
  if (!themeToggle) return;
  const isDark = document.documentElement.dataset.theme === "dark";
  const icon = themeToggle.querySelector("span");
  if (icon) icon.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  themeMeta?.setAttribute("content", isDark ? "#080e1b" : "#ffffff");
}

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("yebom-theme-v3", nextTheme);
  syncThemeControl();
});

syncThemeControl();

document.querySelectorAll(".home-section-menu a").forEach((link) => {
  link.addEventListener("click", () => link.closest("details")?.removeAttribute("open"));
});

const sketchbookStage = document.querySelector(".sketchbook-stage");
const loveButtons = [...document.querySelectorAll("[data-love]")];
const lovePanels = [...document.querySelectorAll("[data-love-panel]")];
const hoverCapable = window.matchMedia("(hover: hover) and (pointer: fine)");
let pinnedLove = "";

function showLove(id = "") {
  if (!sketchbookStage) return;
  sketchbookStage.dataset.activeLove = id;
  loveButtons.forEach((button) => {
    button.setAttribute("aria-expanded", button.dataset.love === id ? "true" : "false");
  });
  lovePanels.forEach((panel) => {
    const active = panel.dataset.lovePanel === id;
    panel.classList.toggle("is-active", active);
    panel.setAttribute("aria-hidden", active ? "false" : "true");
  });
}

function closeLove({ restoreFocus = false } = {}) {
  const previous = pinnedLove || sketchbookStage?.dataset.activeLove;
  pinnedLove = "";
  showLove();
  if (restoreFocus && previous) {
    loveButtons.find((button) => button.dataset.love === previous)?.focus();
  }
}

loveButtons.forEach((button) => {
  const id = button.dataset.love;

  button.addEventListener("pointerenter", () => {
    if (hoverCapable.matches && !pinnedLove) showLove(id);
  });
  button.addEventListener("pointerleave", () => {
    if (hoverCapable.matches && !pinnedLove) showLove();
  });
  button.addEventListener("focus", () => {
    if (!pinnedLove) showLove(id);
  });
  button.addEventListener("blur", () => {
    if (!pinnedLove) showLove();
  });
  button.addEventListener("click", () => {
    if (pinnedLove === id) {
      closeLove();
      return;
    }
    pinnedLove = id;
    showLove(id);
  });
});

document.querySelectorAll(".reveal-close").forEach((button) => {
  button.addEventListener("click", () => closeLove({ restoreFocus: true }));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && (pinnedLove || sketchbookStage?.dataset.activeLove)) {
    closeLove({ restoreFocus: true });
  }
});
