/**
 * Cookie consent for Google Analytics.
 *
 * Google Analytics does not load until the visitor accepts. Consent Mode v2
 * starts as "denied". Accept sets analytics_storage to "granted" and loads
 * gtag.js. Reject, or no choice, means GA never loads and sets no cookies.
 *
 * The choice is kept in localStorage, not in a cookie. The "Cookie settings"
 * button in each page footer shows the banner again.
 *
 * The measurement ID belongs to a Google Analytics property for this site
 * only.
 *
 * All of this is in one file, with no inline script, so the
 * Content-Security-Policy does not need 'unsafe-inline' for scripts.
 */
const GA_ID = "G-MXEK8FRNN6";
// The visit cookie of the earlier Analytics property, shared with dominicfrancis.co.uk
const OLD_GA_COOKIE = "_ga_KQEX5744PM";
const CONSENT_KEY = "hi-lo-cookie-consent"; // "granted" or "denied"

window.dataLayer = window.dataLayer || [];

function gtag() {
  window.dataLayer.push(arguments);
}

gtag("consent", "default", {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
});

function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch (error) {
    return null;
  }
}

function storeConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch (error) {
    // The choice holds for this visit only
  }
}

let analyticsLoaded = false;

/**
 * Load gtag.js one time, after consent
 */
function loadAnalytics() {
  if (analyticsLoaded) {
    return;
  }
  analyticsLoaded = true;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
  gtag("js", new Date());
  gtag("config", GA_ID);
}

/**
 * Remove one cookie on every domain that GA can set it on
 */
function removeCookie(name) {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, ".dominicfrancis.co.uk"];
  domains.forEach(domain => {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domain ? `;domain=${domain}` : ""}`;
  });
}

function cookieNames() {
  return document.cookie.split(";").map(cookie => cookie.split("=")[0].trim());
}

/**
 * Remove the cookies that GA set, when the visitor withdraws consent
 */
function clearAnalyticsCookies() {
  cookieNames().filter(name => name.indexOf("_ga") === 0).forEach(removeCookie);
}

/**
 * Remove the visit cookie of the earlier property. The privacy notice
 * no longer lists it, and the new tag does not replace it
 */
function clearOldAnalyticsCookie() {
  if (cookieNames().includes(OLD_GA_COOKIE)) {
    removeCookie(OLD_GA_COOKIE);
  }
}

function grantConsent() {
  gtag("consent", "update", { analytics_storage: "granted" });
  loadAnalytics();
}

function denyConsent() {
  gtag("consent", "update", { analytics_storage: "denied" });
  clearAnalyticsCookies();
}

let banner = null;

/**
 * Build the consent banner. It is a region, not a modal: the page stays usable
 */
function buildBanner() {
  const element = document.createElement("section");
  element.className = "consent";
  element.setAttribute("aria-labelledby", "consent-title");

  const title = document.createElement("h2");
  title.id = "consent-title";
  title.className = "consent-title";
  title.textContent = "Cookies";

  const text = document.createElement("p");
  text.append("Google Analytics shows how people use HI\u00A0|\u00A0LO. It sets cookies only if you accept. Read the ");
  const link = document.createElement("a");
  link.href = "/privacy.html"; // Root-relative: the 404 page can show at any depth
  link.textContent = "privacy notice";
  text.append(link, ".");

  const actions = document.createElement("div");
  actions.className = "consent-actions";
  [["accept", "Accept"], ["reject", "Reject"]].forEach(([value, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip-btn";
    button.dataset.consent = value;
    button.textContent = label;
    actions.append(button);
  });

  element.append(title, text, actions);
  element.addEventListener("click", event => {
    const button = event.target.closest("[data-consent]");
    if (!button) {
      return;
    }
    if (button.dataset.consent === "accept") {
      storeConsent("granted");
      grantConsent();
    } else {
      storeConsent("denied");
      denyConsent();
    }
    element.hidden = true;
    reserveSpace(element);
  });
  return element;
}

/**
 * The banner is fixed over the bottom of the screen. Keep that much space
 * free at the end of the page, so the footer can scroll clear of it.
 * A custom property set through the CSSOM is allowed by the CSP
 */
function reserveSpace(element) {
  const height = element.hidden ? 0 : element.offsetHeight;
  document.documentElement.style.setProperty("--consent-height", `${height}px`);
}

/**
 * Show the banner. It goes first in the page, so it is the first stop after
 * the skip link. It does not take focus, because the game table moves focus
 * to the wager input when the cards are dealt
 */
function showBanner(focus) {
  if (!banner) {
    banner = buildBanner();
    document.body.prepend(banner);
    // The banner wraps to more lines on a narrow screen
    if ("ResizeObserver" in window) {
      new ResizeObserver(() => reserveSpace(banner)).observe(banner);
    }
  }
  banner.hidden = false;
  reserveSpace(banner);
  if (focus) {
    // The banner is fixed on screen, so it needs no scroll
    banner.querySelector("button").focus({ preventScroll: true });
  }
}

function initConsent() {
  clearOldAnalyticsCookie();
  document.querySelectorAll(".cookie-settings").forEach(button => {
    button.addEventListener("click", () => showBanner(true));
  });
  const choice = readConsent();
  if (choice === "granted") {
    grantConsent();
  } else if (choice !== "denied") {
    showBanner(false);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initConsent);
} else {
  initConsent();
}
