/**
 * Light and dark theme.
 *
 * The site follows the device setting (prefers-color-scheme) by default. The
 * "Theme" button in each page footer lets the visitor pick a theme instead:
 * Auto, then Light, then Dark, then Auto again.
 *
 * A picked theme sets data-theme="light" or "dark" on <html>, and styles.css
 * reads it. Auto removes the attribute. The choice is kept in localStorage
 * under hi-lo-theme. It is not a cookie and is never sent anywhere.
 *
 * The page head loads this file without defer, before the stylesheet, so a
 * picked theme applies before the first paint. That stops a white flash on a
 * dark page. It is a file, not an inline script, so the Content-Security-Policy
 * stays free of 'unsafe-inline'.
 */
const THEME_KEY = "hi-lo-theme";
const THEMES = ["auto", "light", "dark"];
const THEME_LABELS = { auto: "Auto", light: "Light", dark: "Dark" };
// The browser bar colour of each theme, the same as --stock in styles.css
const THEME_COLOURS = { light: "#FFFFFF", dark: "#151515" };

/**
 * The theme after the given one, in the order Auto, Light, Dark
 */
function nextTheme(current) {
  const index = THEMES.indexOf(current);
  return THEMES[(index + 1) % THEMES.length];
}

function readTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return THEMES.includes(stored) ? stored : "auto";
  } catch (error) {
    return "auto";
  }
}

function storeTheme(theme) {
  try {
    if (theme === "auto") {
      localStorage.removeItem(THEME_KEY);
    } else {
      localStorage.setItem(THEME_KEY, theme);
    }
  } catch (error) {
    // The choice holds for this visit only
  }
}

/**
 * Put a theme on the page. Auto hands the choice back to the device
 */
function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === "auto") {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = theme;
  }
  // The theme-color tags carry a media query each. A picked theme gives both
  // tags its own colour, so the browser bar agrees with the page
  document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
    if (!meta.dataset.auto) {
      meta.dataset.auto = meta.content;
    }
    meta.content = theme === "auto" ? meta.dataset.auto : THEME_COLOURS[theme];
  });
}

/**
 * Show the current theme on each footer button
 */
function labelButtons(theme) {
  document.querySelectorAll(".theme-toggle").forEach(button => {
    button.textContent = `Theme: ${THEME_LABELS[theme]}`;
    button.setAttribute("aria-label", `Theme: ${THEME_LABELS[theme]}. Change to ${THEME_LABELS[nextTheme(theme)]}`);
  });
}

function initThemeButtons() {
  let theme = readTheme();
  labelButtons(theme);
  document.querySelectorAll(".theme-toggle").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", () => {
      theme = nextTheme(theme);
      storeTheme(theme);
      applyTheme(theme);
      labelButtons(theme);
    });
  });
}

// Before the first paint: apply a picked theme
applyTheme(readTheme());

// After the page is parsed: wire up the footer buttons
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initThemeButtons);
} else {
  initThemeButtons();
}

// Exported for Jest. Guarded so the browser never dereferences `module`.
if (typeof module !== "undefined") {
  module.exports = { nextTheme, readTheme, storeTheme, applyTheme, THEME_KEY };
}
