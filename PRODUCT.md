# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and JavaScript, with no build step for the site.

- The redesign removes Bootstrap 5.3.3. Hand-written CSS replaces it.
- The game logic in `assets/scripts/game.js` stays. Its Jest tests must continue to pass. The suite has 45 tests after the website audit added the card tests and dark mode added the theme tests.
- `build.sh` deploys an allowlist of pages and the `assets/` folder to S3 and CloudFront.
- A new top-level page ships only after it is added to the `PAGES` array in `build.sh`.

## Users

The site has two audiences.

- **Primary: people who evaluate Dominic Francis's work.** These are prospective clients and employers. They look at the site as evidence of design and build quality.
- **Secondary: casual players of any age.** They want a quick, easy game to relax with, often on a phone while they travel or wait.

Player goals from the original research:

- Understand what the site is and how to play.
- Learn the rules.
- Beat their previous score.
- Play on a mobile device.
- Leave a game at any point.

## Product Purpose

Hi-Lo is a higher-or-lower card game. The player sees one card and wagers points that they can predict the next four cards.

The site is a portfolio showcase. Success means that a visitor who evaluates the work sees a finished, well-made product. A player must also find the game easy to start and enjoyable to play.

## Positioning

Hi-Lo is a complete, working game built from first principles in vanilla JavaScript. It uses real card data from the Deck of Cards API. It started as Code Institute Milestone 2 Project work and now continues as a maintained, deployed product.

## Operating Context

- The live site is at `https://hi-lo.dominicfrancis.co.uk`, a CloudFront alias.
- A push to `main` that changes `*.html`, `assets/**` or `build.sh` deploys the site automatically.
- Card images and deck data come from `https://www.deckofcardsapi.com/` at runtime.
- Sessions are short. Many players use a phone.

## Capabilities and Constraints

Pages:

- `index.html`: the game table. The home page is the game, so a visitor reaches play in one action.
- `game.html`: a redirect to `index.html`. It keeps old links and bookmarks working.
- `faq.html`: "How to play". The rules and five questions and answers.
- `404.html`: the error page. It links back to the table. It does not redirect automatically, because a timed redirect fails WCAG 2.2.1.

Game rules the redesign must keep:

- The player starts with 100 points.
- Each round deals 5 cards. The player wagers from 1 to their current points.
- The player guesses HIGHER or LOWER for each of the next 4 cards.
- Four correct guesses win the wager. A wrong guess loses it. Equal cards are a draw.
- Aces are high or low at random each round.
- A game has 10 rounds, or ends early when the player has no points.
- The high score persists in `localStorage` under the key `high-score`.

Terminology:

- The game name is "HI | LO" in the interface and "Hi-Lo" in prose.
- The player's balance is "points". The stake is the "wager".

Open decisions:

- `README.md` and `TESTING.md` contain screenshots, wireframes and test evidence of the original design. They are Code Institute assessment deliverables. The redesign makes that evidence out of date. It is not yet decided whether to refresh it or keep it as a record of the original build.
- The site has `robots.txt`, `sitemap.xml` (#82), Google Analytics behind cookie consent, and a `privacy.html` page (#83).

## Brand Commitments

- Hi-Lo keeps its own identity as a game. It does not use the Doubleslash brand or the dominicfrancis.co.uk identity.
- The name "HI | LO" stays.
- Existing copy uses card-game wordplay, for example "It's a Busted Flush!", "You've been dealt a bad hand" and "Play your cards right". This voice is part of the current identity.

Site requirements that apply to every website Dominic Francis builds:

- Meet the standards of the website-audit skill.
- Include an up-to-date sitemap for Google Search Console.
- Keep structure, style and behaviour in separate files.
- Do not show AI indicators. These include serif fonts, numbered sections, unrelated photos, eyebrow text, em dashes and incorrect brand colours.
- Include an up-to-date README.md.
- Include a Google Analytics tag.
- Include a valid cookie consent and privacy policy that cover any analytics.

The current site loads Lora, a serif font. That conflicts with the requirement above.

## Evidence on Hand

- A working game with live card data from the Deck of Cards API.
- Game screenshots in `assets/images/` (won, lost, drawn, last and completed rounds, abandon, FAQ and 404). README.md uses them. The pages do not.
- `assets/images/error-404.webp` and `assets/images/favicon.ico`, which the pages use.
- Wireframes, flowcharts and validation reports in `documentation/`.

Absences that future work must not fill with invented content:

- There are no testimonials, player counts, reviews or press.
- Hi-Lo has no social media accounts. The site must not show social media links or icons.
- There is nothing to win. The game uses points only, with no money or prizes.

## Product Principles

1. The game is the proof. A visitor must reach a playable game in one action.
2. Clarity before ornament. Cards, points, wager and round must be readable at a glance on a phone.
3. Every state is designed. Wins, losses, draws, the last round, bankruptcy and the end of the game each have a deliberate treatment.
4. Keep the game honest. Show only real features and real data.

## Accessibility & Inclusion

- Meet WCAG 2.1 AA.
- Players range from teenagers to people aged 80. Text, cards and controls must be large and clear.
- Every control works by keyboard and has a visible focus state.
- The site works on small phone screens without horizontal scrolling.
