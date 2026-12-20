# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Hi-Lo (higher-or-lower) card game — a static site originally built as a Code Institute
portfolio project. Vanilla JavaScript, no framework, no bundler, no build step for the
application itself, and no third-party CSS. The only third-party script is Google Analytics,
which `consent.js` loads only after the visitor accepts cookies. The 2026 redesign (#79)
removed Bootstrap and Font Awesome. Fonts (Big Shoulders Display, Archivo) are self-hosted in
`assets/fonts/`, with their OFL licence texts beside them.
Card data comes from the [Deck of Cards API](https://www.deckofcardsapi.com/); the card faces
are drawn in code from each card's API code, not taken from the API's images.

Pages at the repo root: `index.html` (the game table, which is the home page), `faq.html`
("How to play"), `privacy.html` (privacy and cookies), `404.html`, and `game.html` (a redirect
to `index.html` for old links).
The visual world is an uncut printer's press sheet; see `.impeccable/surfaces/index-html.md`
for the direction contract and `DESIGN.md` for tokens.
Dark mode follows `prefers-color-scheme` unless the visitor picks a theme with the footer
"Theme" button. `assets/scripts/theme.js` (loaded in the head without `defer`, so a picked theme
applies before first paint) sets `data-theme="light"` or `"dark"` on `<html>` and stores it in
`localStorage` under `hi-lo-theme`. Every dark rule exists twice in `styles.css`: under
`@media (prefers-color-scheme: dark)` scoped to `:root:not([data-theme="light"])`, and again
under `:root[data-theme="dark"]`. Change both copies together. The token block sits under
Tokens, with a `.card` rule that restores the light print so cards stay white stock; component
overrides sit at the end of the file so they win on source order. Use tokens for any new
colour, never a literal.

## Commands

```bash
npm install          # dev dependencies (Jest toolchain only; the site itself has none)
npm test             # 3 suites, 45 tests, all passing
npx jest assets/scripts/tests/general.test.js   # single suite
npx jest -t "should update copyright year"      # single test by name
./build.sh           # build static site into deploy/
./build.sh --deploy  # build, then sync to S3 (prompts before touching the bucket)
```

There is no lint step and no dev server. Open the HTML files directly, or serve the repo
root with any static server; the pages use relative paths and work either way.

## Tests

Three suites, 45 tests, all passing. They live in `assets/scripts/tests/` and cover
`updateCopyrightYear` and `leaveGame`, plus the pure decision helpers
extracted from `game.js` in #84 — `judgeGuess`, `roundIsWon`, `isValidWager`,
`aceValueFor`/`amendCardsObject`/`decideAces`, `nextGameState` and `resolveHighScore` —
and the card helpers `isValidCardCode`, `isValidHand`, `cardName` and `faceMarkup` (#97),
and the theme helpers in `theme.js` (`theme.test.js`).
Those helpers hold the decisions only; the callers keep every DOM and state side effect,
so the tests never stand up a game DOM. The rest of `game.js` stays uncovered, which is
why statement coverage sits around 24%.

Each script file ends with a guarded export so Jest can `require()` it without breaking the
browser, which never dereferences `module`:

```js
if (typeof module !== "undefined") { module.exports = { updateCopyrightYear }; }
```

This replaced an earlier workflow in which the export lines were added by hand before a test
run and deleted before committing. A bare `module.exports` throws
`Uncaught ReferenceError: module is not defined` in the browser, which is why it was removed
in `c616128`; the guard keeps the export permanently without that cost. [TESTING.md](TESTING.md)
(around line 280) reflects the current arrangement.

`assets/scripts/game.js` starts a game only when the page has a `#table` element
(`initTable()`), so requiring it in a suite does nothing. `jest.setup.js` still stubs
`global.fetch` with a promise that never settles, as a guard, through `setupFiles` in
`jest.config.js`.

## Architecture

**`assets/scripts/game.js`** holds effectively all the game logic in module-level mutable
state (`playerPoints`, `roundCount`, `currentCardIndex`, `dealtCards`, `gameEnded`, …) with
functions mutating it directly. There is no state container — functions like
`calculateOutcome()` update the score and then call `continueGame()`, which shows the round
result. Reading one function rarely tells you the whole story; trace the call chain.
`initTable()` collects every element into the `ui` object once.

The round flow is: `shuffleCards()` → `drawCards()` (fetches 5 cards) → `getWager()` →
`handleWagerSubmit()` → `playerChoice()` → `flipCard()` → `calculateOutcome()` →
`continueGame()` → `decideGameState()`, which either draws again, triggers `finalRound()`
(7 cards remaining), `noPoints()` (bankrupt), or `gameOver()` (round 10). `makeCall()` sits
between the HIGHER/LOWER buttons (or the H, L and arrow keys) and `flipCard()`; it waits for
the card-turn animation before `calculateOutcome()`.

Card faces come from `faceMarkup()`. Pips are placed with `px-*`/`py-*` classes, not inline
styles, so a strict Content-Security-Policy can block inline styles. Every draw goes through
`isValidHand()` before any card code reaches the page.

Card values live in `cardsObject`, keyed by the API's card codes (`cardAS`, `card0H` — note
`0` means ten). Aces are re-valued 1 or 14 at random each round by `decideAces()` →
`amendCardsObject()`, so the same key can mean different things between rounds.

The controls are four panels written in `index.html` (`#panel-loading`, `#panel-wager`,
`#panel-call`, `#panel-result`). `showPanel()` shows one and sets `body[data-state]`, which
CSS and `markSlots()` read. Round results show inline through `showResult()`, which assigns
`onclick` (not `addEventListener`) so handlers never pile up. The only modal is the native
`<dialog id="leave-dialog">`, opened by `confirmLeave()` when a nav link would abandon a
game in progress.

The high score is the only persisted game state, in `localStorage` under `high-score`.

`general.js` (copyright year, loaded on every page) is a few lines.

## Build and deployment

`build.sh` copies an **allowlist** into `deploy/` — the `PAGES` array, plus `assets/`. A new
top-level page will not ship until it is added to that array. `deploy/` is wiped on every
run and is gitignored. Assets are copied into `deploy/assets/<hash>/`, where the hash comes
from their content, and the HTML is rewritten to point there. This is what lets the
one-year immutable cache work: a changed file always gets a new URL. `assets/scripts/tests/`
is excluded. `assets/images/` is mostly README screenshots, so the build copies only the
images that a page, the stylesheet or a script names. The share image (`og-image.png`) and
the touch icon are captured from the HTML sources in `documentation/redesign/share/`. `404.html` uses root-relative paths (`/assets/...`) because CloudFront serves it
for missing URLs at any depth, so open it through a server, not from the file system.

Deployment is S3 + CloudFront in `eu-west-2` (bucket `portfolio-dominicfrancis`, folder
`hi-lo`, distribution `E3BVAHCA09RLS3`). The bucket holds several sites, one folder each.
The distribution reads the folder through an origin path, so page addresses do not change. `.github/workflows/deploy.yml` runs the same `build.sh` on
every push to `main` that touches `*.html`, `assets/**`, `build.sh`, or the workflow itself,
authenticating via OIDC — no stored keys. The IAM role is defined in
`infra/deploy-role.yaml` (CloudFormation stack `hi-lo-card-game-deploy-role`) and is scoped
to the `hi-lo` folder and that one distribution, trusting only this repo's `main` branch. It
cannot touch another site's folder, so a wrong path in `build.sh` cannot erase one.

Because CI and local deploys run the identical script, they cannot drift. Assets upload with
a one-year immutable `Cache-Control`; HTML uploads last with `no-cache`, so a page never goes
live referencing an asset that has not uploaded yet.

CloudFront adds the security headers and the Content-Security-Policy from a response headers
policy in `infra/security-headers.yaml` (stack `hi-lo-card-game-security-headers`,
`us-east-1`). The template's `CspMode` parameter is `report-only` or `enforce`. The CSP allows
no inline scripts and no style attributes, so keep scripts in files and style with classes. A
new third-party host must be added to the CSP in that template.

## Analytics and consent

`assets/scripts/consent.js` (loaded with `defer` on every page except `game.html`) sets Consent
Mode to denied, shows a banner, and loads gtag.js only after Accept. The choice is in
`localStorage` under `hi-lo-cookie-consent`; the footer's "Cookie settings" button shows the
banner again. The banner is fixed over the bottom of the screen, so it never moves the page.
While it shows, `consent.js` sets `--consent-height` on `<html>` through the CSSOM. The CSP does
not block CSSOM writes, and this is the one script-set style; style everything else with
classes. The `body` padding and the `html` `scroll-padding-bottom` read that property.
The measurement ID `G-MXEK8FRNN6` belongs to a GA4 property for this site only. GA4 names
its state cookie after the ID (`_ga_MXEK8FRNN6`), so a new ID means a privacy notice update.
`consent.js` removes `_ga_KQEX5744PM`, the cookie of the earlier shared property, on each page
load. `privacy.html` lists every cookie and storage item; update it when that changes.

The live site is at `hi-lo.dominicfrancis.co.uk`, a CloudFront alias. GitHub Pages served the
original deployment and README.md still documents that setup as history, under its own
heading.

## Repo conventions and leftovers

- Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`), and work
  merges to `main` via PR.
- `documentation/` is Code Institute assessment material (wireframes, flowcharts, validation
  reports, bug log). It is not part of the site and `build.sh` deliberately excludes it.
- `README.md` and `TESTING.md` are assessment deliverables and are long and structured. Keep
  their existing format if you edit them.
- The Code Institute template scaffolding (`.vscode/`, `.gitpod.yml`, `.gitpod.dockerfile`)
  was removed in #85. It configured Python, Postgres, Mongo and Heroku, none of which this
  project uses. `.gitignore` no longer carries the Python entries either.

## Commit credits

Commits and pull requests must not credit an AI tool. Do not add a `Co-Authored-By` trailer, a session link or a "Generated by" line. `.claude/settings.json` sets this for cloud sessions, which cannot read the settings on a local machine. The author of each commit is Dominic Francis.
