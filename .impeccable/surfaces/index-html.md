---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["faq.html","404.html","game.html"]
---

# Surface: the table (index.html)

Scope: the home page is the game table. `game.html` becomes a redirect to it. `faq.html` (How to play) and `404.html` share the world.

Mode: Experience. The visitor is inside the work: the game itself is the portfolio proof.

Audience and job: evaluators judge build quality in one viewport; casual players, often on a phone, place a wager and call HIGHER or LOWER without reading instructions.

Constraints: keep `game.js` logic and its pure helpers; no Bootstrap; no Font Awesome; no social media links anywhere; sans-serif faces only; WCAG 2.1 AA; card faces drawn in code from the API card code.

Memorable moment: the next card turns over on its die line when the player calls it.

## Direction contract

THESIS: Hi-Lo is a printer's uncut press sheet of playing cards, laid out on white stock with crop marks and colour bars. It refuses the green felt casino table and the generic centred hero with a Play button.

OWN-WORLD: white stock, black ink, process red #D7262E and process cyan #00A3DA. Big Shoulders Display for numbers, ranks and the masthead; Archivo for labels. Hairline trim lines, dashed cyan die lines, registration targets, tint colour bars, a cyan misregistration plate under the live card. Card backs alternate red crosshatch and cyan halftone around a HI LO diamond medal.

STORY: the visitor sees five cards and the game state at once, understands the rule from the question line, places a wager, and calls each card until the round settles.

FIRST VIEWPORT: masthead HI | LO top left; slug line top right with Points (red), Wager, Round n / 10, Card n / 5; five card slots across the sheet with captions and numbers; lower left the question sentence and the Aces chip; lower right two die-cut tabs, HIGHER red and LOWER cyan, as the primary action. Wager entry replaces the tabs in the same place before each round.

FORM: the uncut press sheet, position 2 on the ordered list, seed:d83b09da1ce1f3e6. Signature interaction: a 3D turn of the called card on its die line; keyboard H or Up for higher, L or Down for lower. Motion grammar: one turn per call, a short ink settle on stat changes, nothing else; reduced motion swaps the turn for a cut.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
