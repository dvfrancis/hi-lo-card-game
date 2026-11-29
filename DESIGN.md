---
name: HI | LO
description: A higher-or-lower card game printed as an uncut press sheet in black, process red and process cyan on white stock.
colors:
  stock: "#FFFFFF"
  ink: "#111111"
  red: "#D7262E"
  red-deep: "#B51D24"
  red-on-ink: "#FF5A5F"
  cyan: "#00A3DA"
  cyan-deep: "#008CBC"
  hair: "rgba(17, 17, 17, 0.28)"
  dark-stock: "#151515"
  dark-ink: "#F3F1EC"
  dark-red: "#FF5A5F"
  dark-red-deep: "#FF8286"
  dark-cyan: "#2DBDEE"
  dark-cyan-deep: "#6BD0F3"
  dark-hair: "rgba(243, 241, 236, 0.3)"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3.2rem, 9vw, 7.75rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 4.5rem)"
    fontWeight: 900
    lineHeight: 0.95
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.75rem)"
    fontWeight: 900
    lineHeight: 0.98
  numeral:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 5.4vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.9
    fontFeature: "tnum"
  tab:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 5.4vw, 5.25rem)"
    fontWeight: 900
    lineHeight: 1
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1.8vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(0.8125rem, 1.4vw, 1.25rem)"
    fontWeight: 500
    lineHeight: 1.5
  label-strong:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  none: "0px"
  die-line: "7cqi"
spacing:
  gutter: "clamp(16px, 4vw, 58px)"
  gap: "clamp(8px, 2.4vw, 36px)"
  sheet-row: "clamp(20px, 3.4vw, 40px)"
  touch: "44px"
components:
  tab-higher:
    backgroundColor: "{colors.red}"
    textColor: "{colors.stock}"
    typography: "{typography.tab}"
    rounded: "{rounded.none}"
    padding: "0 clamp(14px, 2vw, 30px)"
    height: "clamp(104px, 13vw, 180px)"
  tab-higher-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.stock}"
  tab-lower:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.ink}"
    typography: "{typography.tab}"
    rounded: "{rounded.none}"
    padding: "0 clamp(14px, 2vw, 30px)"
    height: "clamp(104px, 13vw, 180px)"
  tab-lower-hover:
    backgroundColor: "{colors.cyan-deep}"
    textColor: "{colors.ink}"
  tab-deal:
    backgroundColor: "{colors.red}"
    textColor: "{colors.stock}"
    rounded: "{rounded.none}"
    padding: "14px clamp(20px, 3vw, 40px) 10px"
    height: "64px"
  tab-deal-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.stock}"
  chip-wager:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    typography: "{typography.label-strong}"
    rounded: "{rounded.none}"
    padding: "4px 14px"
    height: "44px"
  chip-wager-hover:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.ink}"
  input-wager:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.none}"
    padding: "4px 12px 0"
  button-text:
    textColor: "{colors.ink}"
    typography: "{typography.label-strong}"
    padding: "0"
    height: "44px"
  button-text-hover:
    textColor: "{colors.red-deep}"
  card-face:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  card-face-live:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
    rounded: "{rounded.none}"
  dialog-leave:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(20px, 4vw, 36px)"
    width: "min(32rem, calc(100% - 32px))"
---

# Design System: HI | LO

## Overview

**Creative North Star: "The Uncut Press Sheet"**

HI | LO is a sheet of playing cards straight off the press, before anyone has cut it. White stock carries black ink and two process colours, red and cyan. Around the edge sit the marks a printer uses to check a run: registration targets, tint colour bars, a hairline trim line and crop marks. The cards sit across the middle of the sheet with dashed cyan die lines that show where the corners would be cut.

Everything on the page is a printed thing. Numbers, ranks and the masthead are set in a tall condensed display face, the way a sheet would carry a big slug of type. Labels and running text are set in a plain grotesque. The buttons are die-cut tabs with a chamfered top. Depth comes from print effects such as a plate printed slightly out of register. Shadows, gradients-as-light and soft corners play no part. The game table rejects the green casino felt and the generic centred hero with one Play button.

The density is high and deliberate. A visitor sees five cards, the score, the round, the question and the two calls in one viewport on a desktop.

**Key Characteristics:**
- Four inks only: white stock, black ink, process red, process cyan.
- Square corners everywhere except the dashed die line on each card.
- Two self-hosted variable sans-serif faces with fixed roles.
- Printer's furniture frames every page.
- One authored motion, the card turn on its die line, plus a short ink settle on the Points and Wager numbers when they change.

## Colors

The palette is a four-colour print run, with each process colour given one job in the game.

### Primary
- **Process Red** (#D7262E): the ink of action and of score. HIGHER and Deal tabs, the Points figure, the red pipe in the masthead, the current nav underline, the arrow over the card being called, and red suits (hearts and diamonds).
- **Press Red** (#B51D24): the hover and error shade of Process Red. Tab hover, link hover, text button hover and the wager error message.

### Secondary
- **Process Cyan** (#00A3DA): the second plate. LOWER tab, the halftone card back, the die line, the misregistration plate under the live card, the Aces chip, selection highlight and the chip hover fill.
- **Deep Cyan** (#008CBC): LOWER tab hover only.

### Neutral
- **Stock White** (#FFFFFF): the sheet, every card face, inputs, chips and the dialog.
- **Press Black** (#111111): all text, rules, borders, focus rings, registration targets and crop marks. Also the reversed background of the live card.
- **Trim Hairline** (rgba(17, 17, 17, 0.28)): the trim line round the sheet, card face borders, row dividers in lists and the slug line cell dividers.
- **Red on Ink** (#FF5A5F): red suits printed on the reversed live card, where Process Red would be too dark against black.

Tints of the three inks at 75, 50 and 25 percent appear only inside the colour bars and plate swatches.

### Dark mode
The site follows the visitor's `prefers-color-scheme` setting. The "Theme" button in the footer overrides it with Light or Dark, and Auto hands the choice back to the device. In dark mode the sheet is printed in reverse: the ink is a solid flood, and type, rules and marks knock out to stock. The tokens are remapped, not inverted.

- **Flood** (#151515): the sheet background. It takes the place of Stock White.
- **Knockout** (#F3F1EC): text, rules, borders, focus rings and marks. It takes the place of Press Black.
- **Process Red** goes to #FF5A5F, with #FF8286 for hover and error. **Process Cyan** goes to #2DBDEE, with #6BD0F3 for hover.
- **Hairline** is rgba(243, 241, 236, 0.3).
- The cards keep the light print. A `.card` rule resets the tokens, so every face, back and medal stays white card stock.
- The live card gets a 1px knockout edge, because it is black on the black flood.
- Type on a red or cyan fill (the tabs, the Aces chip, the chip hover) prints in the flood colour. Each pair is 5.98:1 or more.
- The Black swatch in the plate legend stays #111111, with a hairline edge.

### Named Rules
**The Four Inks Rule.** Use stock, ink, red and cyan and their listed shades. A new colour is a new plate on the press, and the sheet has only three.

**The One Job Rule.** Red means act or score. Cyan means the second plate, the lower call and the live card. Do not swap them.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow, sans-serif), self-hosted variable woff2, weights 700 to 900.
**Body Font:** Archivo (with Helvetica Neue, Arial, sans-serif), self-hosted variable woff2, weights 400 to 700.

**Character:** a tall poster condensed face for anything you count or call, set against a sturdy grotesque that reads like the small print on a press sheet. Both files are split into latin and latin-ext subsets and the latin files are preloaded.

### Hierarchy
- **Display** (900, clamp(3.2rem, 9vw, 7.75rem), 0.86, fixed at 7rem from 1100px): the HI | LO masthead.
- **Headline** (900, clamp(2.4rem, 6vw, 4.5rem), 0.95): the main heading on text pages, balanced wrap.
- **Title** (900, clamp(2rem, 4.4vw, 3.75rem), 0.98): the question line on the table, limited to 18ch, and round results.
- **Numeral** (800, clamp(2rem, 5.4vw, 4.5rem), 0.9, tabular figures): slug line figures and the wager input.
- **Tab** (900, uppercase, clamp(2.6rem, 5.4vw, 5.25rem), 1): HIGHER and LOWER. Deal uses clamp(2rem, 3.8vw, 3.25rem).
- **Body** (400, 1.0625rem, 1.5): running text. Text pages cap at 68ch and result text at 40ch.
- **Lead** (400, clamp(1.125rem, 1.8vw, 1.375rem)): the opening sentence on text pages.
- **Label** (500, clamp(0.8125rem, 1.4vw, 1.25rem)): slug line terms and card captions.
- **Label Strong** (700, 1.125rem): text buttons, chips, nav links and FAQ questions.

Card faces scale their type in container units: corner rank 22cqi, court letter 78cqi, compact rank 56cqi, medal 13cqi.

### Named Rules
**The Count and Call Rule.** Big Shoulders Display sets anything a player counts or calls: ranks, scores, wagers, tabs, headings. Archivo sets everything a player reads.

**The Sans Only Rule.** Both faces are sans-serif. No serif face appears anywhere on the site.

## Layout

The page is a single sheet, max 1440px wide and at least one small-viewport height tall, with padding set by the gutter (clamp(16px, 4vw, 58px)). The press marks sit on an absolute layer inset clamp(6px, 1vw, 12px) from the sheet edge. The sheet is a grid of masthead, slug line, table and footer.

Five card slots sit in a five-column grid with a gap of clamp(8px, 2.4vw, 36px) at every width. The cards shrink with the viewport and never stack.

Below 760px the sheet drops the face-down captions, the plate legend, the tab crop marks and the last three colour bar patches. From 760px the vertical colour bars, the mid-edge cyan and red registration targets and the card corner crop marks appear. From 1100px the full press sheet layout runs: the masthead spans two rows on the left, the nav and slug line sit to its right, the cards span the width at up to 212px each, and the question and the controls share a row with the controls column capped at 744px.

Every interactive target is at least 44px high. On a touch screen the keyboard hint is hidden.

## Elevation & Depth

The sheet is flat. No element has a box shadow. Depth comes from print effects:

- The live card has a solid cyan plate behind it, offset 5cqi right and down, like a plate printed out of register.
- The 404 misprint offsets a cyan copy of the text 3cqi by 2cqi behind the red text.
- The leave dialog darkens the page with a backdrop of rgba(17, 17, 17, 0.6).
- Cards turn in 3D with a perspective of 1400px.

### Named Rules
**The Misregistration Rule.** When something must lift off the sheet, print a cyan plate under it at a small offset. Never use a shadow.

## Shapes

Corners are square (0px) on every tab, chip, input, card face, dialog and rule. The one curve is the dashed cyan die line inside each card face, inset 4.5cqi with a 7cqi radius, which marks where the corner would be cut.

The tab silhouette is a die-cut chamfer: a clip-path polygon that cuts 18px off each top corner and leaves the bottom square. The card back medal is a square rotated 45 degrees into a diamond with a 2.6cqi border in the plate colour. Borders are 2px solid ink for controls and containers and 1px hairline for dividers.

## Components

### Die-cut tabs
Bold, loud and printed in a solid process colour.
- **Shape:** chamfered top corners (18px clip-path cut), square bottom.
- **HIGHER:** Process Red with white text and an up arrow. **LOWER:** Process Cyan with black text and a down arrow. Both fill half the controls width at clamp(104px, 13vw, 180px) high, 136px from 1100px.
- **Deal:** the same red tab at 64px minimum height. It also serves Next round, Leave and Deal me back in.
- **Hover / Active:** the fill shifts to Press Red or Deep Cyan over 160ms. Press moves the tab down 2px.
- **Crop marks:** from 760px each call tab carries small ink crop marks under its bottom corners.

### Playing card
- **Proportion:** 5:7, built as a CSS container so every part scales in cqi units.
- **Face:** Stock White with a hairline border and the dashed cyan die line. Red suits use Process Red. Pips, aces and court letters are drawn in code from the API card code.
- **Compact face:** under 120px wide the card prints one big rank and one big suit in place of the corner index and pips.
- **Turn:** a rotateY turn of 520ms on cubic-bezier(0.16, 1, 0.3, 1). Reduced motion removes the transition, so the card cuts straight to its face.
- **Ink settle:** a changed Points or Wager value fades in from 40% opacity and a 2px blur over 320ms on the same curve. Reduced motion removes it.
- **Live card:** the last turned card prints in reverse (black face, white ink, Red on Ink suits, a pale die line) with the cyan plate behind it.
- **Next card:** a red downward triangle sits above the slot being called.
- **Caption:** a label and a display numeral under each card.

### Card backs
- **Red back:** a 45 and minus 45 degree crosshatch in Process Red.
- **Cyan back:** an offset halftone dot field in Process Cyan.
- Backs alternate red, cyan, red, cyan, red. Each carries the HI LO medal: a white diamond with a plate-colour border and the letters in the display face.

### Press-sheet furniture
- **Registration targets:** ink crosshair targets at the four corners. From 760px a cyan and red pair sits at mid-height on each edge.
- **Colour bars:** a horizontal strip of ink, red and cyan at 100, 75, 50 and 25 percent along the top. From 760px vertical red and cyan strips sit on the side edges.
- **Trim line:** a hairline rectangle just inside the sheet edge.
- **Crop marks:** short ink ticks at the card corners from 760px, and under the call tabs.
- **Plate legend:** three small swatches named Black, Red and Cyan in the footer, hidden on phones.

### Favicon
- A square Stock White card face with a Press Black border. A Process Red up arrow (HIGHER) sits above a Process Cyan down arrow (LOWER), the same triangles as the call tabs.
- A Process Cyan plate sits behind the card, offset right and down, after the Misregistration Rule.
- `assets/images/favicon.svg` is the source. Its edges sit on a 4-unit grid in a 64-unit view box, so they stay sharp at 16px. `favicon.ico` (16, 32 and 48px) and `apple-touch-icon.png` (180px) are rendered from it.

### Slug line
The game statistics in one ruled row: Points, Wager, Round, Card and Best. A 2px ink rule sits above and a 1px ink rule below, with hairline dividers between cells. Terms use Label and figures use Numeral with tabular figures. Points prints in Process Red.

### Quick-wager chips
- **Style:** Stock White fill, 2px ink border, Label Strong text, at least 44px by 56px.
- **Hover:** the fill turns Process Cyan.

### Wager input
A large numeric field set in the Numeral style with a 2px ink border and square corners. Spin buttons are removed. An invalid value turns the border and focus ring Process Red, and the error text below prints in Press Red.

### Text buttons
Secondary actions such as Cash out and Keep playing. Label Strong text with a 2px underline at a 5px offset, no fill, at least 44px high. Hover turns the text Press Red.

### Navigation
Two links in Label Strong at clamp(1rem, 1.6vw, 1.375rem). Each is at least 44px high with a 3px bottom border. The current page has a Process Red border, and hover shows an ink border.

### Leave dialog
A native dialog of Stock White with a 2px ink border, square corners and clamp(20px, 4vw, 36px) padding, up to 32rem wide. The heading uses the display face. The actions are a red Leave tab and a Keep playing text button, which has focus when the dialog opens.

### Rules list and FAQ
Ruled lists under a 2px ink rule with hairline row dividers. FAQ questions use Label Strong at least 56px high. A red chevron drawn from two borders turns from down to up over 200ms when a question opens.

### Focus
Every focusable element shows a 3px solid ink outline at a 4px offset. The wager input draws its ring inside at minus 6px.

## Do's and Don'ts

### Do:
- **Do** keep every colour to the eight tokens: stock, ink, red, red-deep, red-on-ink, cyan, cyan-deep and hair. Dark mode remaps them to the dark- values, except on cards, which keep the light print.
- **Do** set ranks, scores, wagers, tabs and headings in Big Shoulders Display, and all reading text in Archivo.
- **Do** use the die-cut tab (18px chamfer) for every primary action, red for go and cyan only for LOWER.
- **Do** frame each new page with the press marks: registration targets, colour bars and the trim line.
- **Do** size card internals in cqi units so a card reads at any width, with the compact face under 120px.
- **Do** keep touch targets at 44px or more and the 3px ink focus ring on every control.
- **Do** honour reduced motion by removing the card turn and other transitions.

### Don't:
- **Don't** add box shadows, glows or soft gradients. Lift an element with a cyan offset plate.
- **Don't** round corners on controls, cards or containers. The die line is the only curve.
- **Don't** use a serif face, or any face outside the two self-hosted families.
- **Don't** add green felt, casino chips or other table-game imagery.
- **Don't** add social media links or icons.
- **Don't** add motion beyond the card turn, the ink settle, the tab fill change and the FAQ chevron.
