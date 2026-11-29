[Return to the Hi-Lo card game README.md](https://github.com/dvfrancis/hi-lo-card-game/blob/main/README.md)

# Testing

The 2026 redesign (issue #79) changed the site. Most screenshots and manual tests below record the original design. They stay as a record of the original build.

- A note below each manual test table names the tests that the redesign changed.
- The redesign removed `index.js` and its Jest test.
- The Jest suite now has 3 suites and 45 tests. All tests pass.

## Index

1. [Code Validation](#code-validation)
    1. [HTML](#html)
        1. [index.html](#indexhtml)
        2. [game.html](#gamehtml)
        3. [faq.html](#faqhtml)
        4. [404.html](#404html)
    2. [CSS](#css)
        1. [index.html](#indexhtml-1)
        2. [game.html](#gamehtml-1)
        3. [faq.html](#faqhtml-1)
        4. [404.html](#404html-1)
    3. [JavaScript](#javascript)
        1. [general.js](#generaljs)
        2. [index.js (removed)](#indexjs)
        3. [game.js](#gamejs)
2. [Manual Validation](#manual-validation)
    1. [index.html](#indexhtml-2)
    2. [game.html](#gamehtml-2)
    3. [faq.html](#faqhtml-2)
    4. [404.html](#404html-2)
    5. [general.js](#generaljs-1)
    6. [index.js (removed)](#indexjs-1)
    7. [game.js](#gamejs-1)
3. [Automated Validation](#automated-validation)
    1. [general.js](#generaljs-2)
    2. [index.js (removed)](#indexjs-2)
    3. [game.js](#gamejs-2)
4. [User Story Validation](#user-story-validation)
    1. [First Time Visitor Goals](#first-time-visitor-goals)
    2. [Returning Visitor Goals](#returning-visitor-goals)
    3. [Frequent Visitor Goals](#frequent-visitor-goals)
5. [User Personas](#user-personas)
    1. [User 1](#user-1)
    2. [User 2](#user-2)
    3. [User 3](#user-3)
    4. [User 4](#user-4)
6. [Browser Compatibility](#browser-compatibility)
    1. [Google Chrome](#google-chrome)
    2. [Microsoft Edge](#microsoft-edge)
    3. [Firefox](#firefox)
    4. [Opera](#opera)
    5. [Safari (on an iPad)](#safari-on-an-ipad)
7. [Accessibility](#accessibility)
    1. [index.html](#indexhtml-3)
    2. [game.html](#gamehtml-3)
    3. [faq.html](#faqhtml-3)
    4. [404.html](#404html-3)
8. [Responsiveness](#responsiveness)
    1. [index.html](#indexhtml-4)
    2. [game.html](#gamehtml-4)
    3. [faq.html](#faqhtml-4)
    4. [404.html](#404html-4)
9. [Performance](#performance)
    1. [index.html](#indexhtml-5)
    2. [game.html](#gamehtml-5)
    3. [faq.html](#faqhtml-5)
    4. [404.html](#404html-5)
10. [Fixed Bugs](#fixed-bugs)
11. [Unfixed Bugs](#unfixed-bugs)

## Code Validation

### HTML

Below are the results of HTML validation for each page, using the [W3C Markup Validation Service](https://validator.w3.org):

These reports record the original design. The redesigned pages need a new validation run.

#### index.html

<details>
<summary>Click here to see the HTML validation report for index.html</summary>

![HTML validation of index.html](documentation/validation/html/html-validation-index-page.webp)
</details>

#### game.html

<details>
<summary>Click here to see the HTML validation report for game.html</summary>

![HTML validation of game.html](documentation/validation/html/html-validation-game-page.webp)
</details>

#### faq.html

<details>
<summary>Click here to see the HTML validation report for faq.html</summary>

![HTML validation of faq.html](documentation/validation/html/html-validation-faq-page.webp)
</details>

#### 404.html

<details>
<summary>Click here to see the HTML validation report for 404.html</summary>

![HTML validation of 404.html](documentation/validation/html/html-validation-404-page.webp)
</details>

### CSS

Below are the results of CSS validation for each page, using the [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator).

These reports record the original design. The redesigned stylesheet needs a new validation run.

#### index.html

<details>
<summary>Click here to see the CSS validation report for index.html</summary>

![CSS validation of index.html](documentation/validation/css/css-validation-index-page.webp)
</details>

#### game.html

<details>
<summary>Click here to see the CSS validation report for game.html</summary>

![CSS validation of game.html](documentation/validation/css/css-validation-game-page.webp)
</details>

#### faq.html

<details>
<summary>Click here to see the CSS validation report for faq.html</summary>

![CSS validation of faq.html](documentation/validation/css/css-validation-faq-page.webp)
</details>

#### 404.html

<details>
<summary>Click here to see the CSS validation report for 404.html</summary>

![CSS validation of 404.html](documentation/validation/css/css-validation-404-page.webp)
</details>

### JavaScript

Below are the results of JavaScript validation for each script file, using [JSHint](https://jshint.com/).

These reports record the original scripts. The redesigned `game.js` needs a new validation run.

#### general.js

<details>
<summary>Click here to see the JavaScript validation report for general.js</summary>

![JavaScript validation of general.js](documentation/validation/javascript/js-validation-general.webp)
</details>

#### index.js

The redesign removed `index.js`. This report records the original file.

<details>
<summary>Click here to see the JavaScript validation report for index.js</summary>

![JavaScript validation of index.js](documentation/validation/javascript/js-validation-index.webp)
</details>

#### game.js

<details>
<summary>Click here to see the JavaScript validation report for game.js</summary>

![JavaScript validation of game.js](documentation/validation/javascript/js-validation-game.webp)
</details>

## Manual Validation

### index.html

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Navigation bar link - "Home" | Click to open index.html | The user is directed to index.html | The user is directed to index.html | WORKS AS EXPECTED |
| Navigation bar link - "Game" | Click to open game.html | The user is directed to game.html | The user is directed to game.html | WORKS AS EXPECTED |
| Navigation bar link - "FAQ" | Click to open faq.html | The user is directed to faq.html | The user is directed to faq.html | WORKS AS EXPECTED |
| Button link - "Play"" | Click to open game.html | The user is directed to game.html | The user is directed to game.html | WORKS AS EXPECTED |
| Social media icon - Threads | Click to open Threads in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Social media icon - Instagram | Click to open Instagram in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Social media icon - Facebook | Click to open Facebook in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Footer link - "Dominic Francis" | Click to open dominicfrancis.co.uk in a new tab | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |

Redesign notes for index.html:

- The redesign changed the navigation. It now has two links: "Play" (index.html) and "How to play" (faq.html).
- The redesign removed the "Play" button. The home page is now the game table, so the game.html tests below now apply to index.html.
- The redesign removed all social media icons. Hi-Lo has no social media accounts.
- The footer link to dominicfrancis.co.uk now opens in the same tab.

### game.html

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Navigation bar link - "Home" | Click to open index.html | The user is asked if they want to leave the game. If they click 'Yes', they are directed to index.html, following a five second delay. If they click 'No' the modal dialog disappears, and they remain on game.html  | The user is asked if they want to leave the game. If they click 'Yes', they are directed to index.html, following a five second delay. If they click 'No' the modal dialog disappears, and they remain on game.html | WORKS AS EXPECTED |
| Navigation bar link - "Game" | Click to open game.html | The user is asked if they want to leave the game. If they click 'Yes', game.html is reloaded in the same window (and a new game begins), following a five second delay. If they click 'No' the modal dialog disappears, and they continue their current game on game.html |  The user is asked if they want to leave the game. If they click 'Yes', game.html is reloaded in the same window (and a new game begins), following a five second delay. If they click 'No' the modal dialog disappears, and they continue their current game on game.html | WORKS AS EXPECTED |
| Navigation bar link - "FAQ" | Click to open faq.html | The user is asked if they want to leave the game. If they click 'Yes', they are directed to faq.html, following a five second delay. If they click 'No' the modal dialog disappears, and they remain on game.html | The user is asked if they want to leave the game. If they click 'Yes', they are directed to faq.html, following a five second delay. If they click 'No' the modal dialog disappears, and they remain on game.html | WORKS AS EXPECTED |
| Game - wager entry field (with a valid entry - more than zero and less than total player points) | Enter a valid wager amount, and click 'OK' to submit | The player's wager is accepted, and they are prompted to guess if the next card is higher or lower | The player's wager is accepted, and they are prompted to guess if the next card is higher or lower | WORKS AS EXPECTED |
| Game - wager entry field (with an invalid entry - more than total player points / a zero amount / a blank entry / a text entry) | Enter an invalid wager amount, and click 'OK' to submit | The player's wager is rejected, the field is cleared, a message is displayed "Your wager must be a number between 1 and `playerPoints`. Please try again.", and they are able to re-enter a new amount | The player's wager is rejected, the field is cleared, a message is displayed "Your wager must be a number between 1 and `playerPoints`. Please try again.", and they are able to re-enter a new amount | WORKS AS EXPECTED |
| Game - "Is the next card HIGHER or LOWER than your card?" (with a valid guess) | Player guesses "HIGH" or "LOW" correctly | The next card is displayed, and the game continues | The next card is displayed, and the game continues | WORKS AS EXPECTED |
| Game - "Is the next card HIGHER or LOWER than your card?" (with an invalid guess) | Player guesses "HIGH" or "LOW" incorrectly | The next card is displayed but a modal dialog appears to inform the player that they have lost the round and asks if they want to continue. If they click "YES" a new deck of cards is dealt, and they make their next guess (The ROUND number increases / the CARD number increases / their POINTS are decreased by the wager amount / the WAGER is reset to zero); if they click "NO", the CARD number increases, their POINTS are decreased by the wager amount, their final score is displayed, and they are directed to index.html after five seconds | The next card is displayed but a modal dialog appears to inform the player that they have lost the round and asks if they want to continue. If they click "YES" a new deck of cards is dealt, and they make their next guess (The ROUND number increases / the CARD number increases / their POINTS are decreased by the wager amount / the WAGER is reset to zero); if they click "NO", the CARD number increases, their POINTS are decreased by the wager amount, their final score is displayed, and they are directed to index.html after five seconds | WORKS AS EXPECTED |
| Game - "Is the next card HIGHER or LOWER than your card?" (when it's a draw) | Player guesses "HIGH" or "LOW" correctly | The next card is displayed, but a modal dialog appears to inform the player that it was a draw. The player does not lose their wager, and their points are not reduced | The next card is displayed, but a modal dialog appears to inform the player that it was a draw. The player does not lose their wager, and their points are not reduced | WORKS AS EXPECTED |
| Game - "Is the next card HIGHER or LOWER than your card?" (when a round is completed successfully) | Player guesses "HIGH" or "LOW" correctly on the final card of a round | A modal dialog appears to inform the player that they won the round and asks if they want to continue. If they click "YES" a new deck of cards is dealt, and they make their next guess (The ROUND number increases / the CARD number increases / their POINTS are increased by the wager amount / the WAGER is reset to zero); if they click "NO", the CARD number increases, their POINTS are increased by the wager amount, their final score is displayed, and they are directed to index.html after five seconds | A modal dialog appears to inform the player that they won the round and asks if they want to continue. If they click "YES" a new deck of cards is dealt, and they make their next guess (The ROUND number increases / the CARD number increases / their POINTS are increased by the wager amount / the WAGER is reset to zero); if they click "NO", the CARD number increases, their POINTS are increased by the wager amount, their final score is displayed, and they are directed to index.html after five seconds.  | WORKS AS EXPECTED |
| Game - "Is the next card HIGHER or LOWER than your card?" (on the penultimate round of a game) | Player guesses "HIGH" or "LOW" correctly on round nine of ten | A modal dialog appears to inform the player that the next round of cards is the final round and asks if they want to continue. If they click "YES" the final deck of cards is dealt, and they make their next guess (The ROUND number increases / the CARD number increases / their POINTS are increased by the wager amount / the WAGER is reset to zero); if they click "NO", the CARD number increases, their POINTS are increased by the wager amount, their final score is displayed, and they are directed to index.html after five seconds | A modal dialog appears to inform the player that the next round of cards is the final round and asks if they want to continue. If they click "YES" the final deck of cards is dealt, and they make their next guess (The ROUND number increases / the CARD number increases / their POINTS are increased by the wager amount / the WAGER is reset to zero); if they click "NO", the CARD number increases, their POINTS are increased by the wager amount, their final score is displayed, and they are directed to index.html after five seconds | WORKS AS EXPECTED |
| Game - "Is the next card HIGHER or LOWER than your card?" (on the final round of a game) | Player guesses "HIGH" or "LOW" correctly or incorrectly on round ten | A modal dialog appears to inform the player that the game has finished, and displays their score for that game as well as their highest score of all the games they have played. The player is also asked if they want to continue; if they click "YES" a new game begins, and they make their next guess (The ROUND number resets to one / the CARD number resets to one / their POINTS are reset to 100 / the WAGER is reset to zero); if they click "NO", they are directed to index.html immediately | A modal dialog appears to inform the player that the game has finished, and displays their score for that game as well as their highest score of all the games they have played. The player is also asked if they want to continue; if they click "YES" a new game begins, and they make their next guess (The ROUND number resets to one / the CARD number resets to one / their POINTS are reset to 100 / the WAGER is reset to zero); if they click "NO", they are directed to index.html immediately | WORKS AS EXPECTED |
| Social media icon - Threads | Click to open Threads in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Social media icon - Instagram | Click to open Instagram in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Social media icon - Facebook | Click to open Facebook in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Footer link - "Dominic Francis" | Click to open dominicfrancis.co.uk in a new tab | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |

Redesign notes for game.html:

- The game is now on index.html. game.html sends the user to index.html at once, for old links and bookmarks.
- Navigation links: the navigation now has two links, "Play" and "How to play". For the "How to play" link, a native `<dialog>` now asks "Leave the table?". "Leave" opens the link at once, with no five second delay. "Keep playing" closes the dialog.
- The dialog shows only when a game is in progress. It does not show before the first wager or after the game ends.
- Wager entry: the button is now "Deal". Quick wager buttons fill in 10, 25, half of the points, or all of the points.
- An invalid wager now shows the message "Enter a whole number from 1 to `playerPoints`."
- The player can now call with the keyboard: H or the Up arrow for higher, L or the Down arrow for lower.
- Round results: the redesign replaced the modal dialogs. The result now shows in the controls area of the table.
- After a round, the player selects "Deal round n" to continue, or "Cash out" to stop. "Cash out" shows the final points on the table and does not change the page.
- Penultimate round: the button to continue says "Deal the last round". No dialog shows.
- Final round: the table shows the final points and the best score, with a "Play again" button.
- The redesign removed all social media icons.

### faq.html

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Navigation bar link - "Home" | Click to open index.html | The user is directed to index.html | The user is directed to index.html | WORKS AS EXPECTED |
| Navigation bar link - "Game" | Click to open game.html | The user is directed to game.html | The user is directed to game.html | WORKS AS EXPECTED |
| Navigation bar link - "FAQ" | Click to open faq.html | The user is directed to faq.html | The user is directed to faq.html | WORKS AS EXPECTED |
| Accordion header - "What is HI LO?" | Click to expand / collapse the section | The section expands / collapses  | The section expands / collapses | WORKS AS EXPECTED |
| Accordion header - "How do I play?" | Click to expand / collapse the section | The section expands / collapses  | The section expands / collapses | WORKS AS EXPECTED |
| Accordion header - "Is there a minimum or maximum wager for each round?" | Click to expand / collapse the section | The section expands / collapses  | The section expands / collapses | WORKS AS EXPECTED |
| Accordion header - "Are Aces considered high or low?" | Click to expand / collapse the section | The section expands / collapses  | The section expands / collapses | WORKS AS EXPECTED |
| Social media icon - Threads | Click to open Threads in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Social media icon - Instagram | Click to open Instagram in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Social media icon - Facebook | Click to open Facebook in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Footer link - "Dominic Francis" | Click to open dominicfrancis.co.uk in a new tab | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |

Redesign notes for faq.html:

- The page is now "How to play". The navigation has two links: "Play" and "How to play".
- The redesign replaced the accordion with eight numbered rules and five questions in `<details>` elements.
- The Aces answer now says that Aces are high or low at random in each round. The original text said "each game", which did not agree with the code.
- A "Play your cards right" button at the bottom of the page opens the game table.
- The redesign removed all social media icons.

### 404.html

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Navigation bar link - "Home" | Click to open index.html | The user is directed to index.html | The user is directed to index.html | WORKS AS EXPECTED |
| Navigation bar link - "Game" | Click to open game.html | The user is directed to game.html | The user is directed to game.html | WORKS AS EXPECTED |
| Navigation bar link - "FAQ" | Click to open faq.html | The user is directed to faq.html | The user is directed to faq.html | WORKS AS EXPECTED |
| Navigation link in text - "Alternatively, you might want to play your cards right by visiting the FAQ" | Click to open faq.html | The user is directed to faq.html | The user is directed to faq.html | WORKS AS EXPECTED |
| Auto redirect (after 15 seconds) | The page is automatically redirected to index.html after 15 seconds have elapsed | The index.html page loads after 15 seconds | The index.html page loads after 15 seconds | WORKS AS EXPECTED |
| Social media icon - Threads | Click to open Threads in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Social media icon - Instagram | Click to open Instagram in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Social media icon - Facebook | Click to open Facebook in a new tab  | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |
| Footer link - "Dominic Francis" | Click to open dominicfrancis.co.uk in a new tab | The link opens in a new tab  | The link opens in a new tab | WORKS AS EXPECTED |

Redesign notes for 404.html:

- The navigation now has two links: "Play" and "How to play".
- The redesign replaced the text link to the FAQ with a "Deal me back in" button. It opens the game table.
- The redesign removed the automatic redirect after 15 seconds. A timed redirect does not agree with WCAG 2.2.1 (Timing Adjustable).
- The redesign replaced the stock photo with a drawn misprint card.
- The redesign removed all social media icons.

### general.js

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Function `updateCopyrightYear()` | Keep copyright year current, in each page footer | The copyright year is set to the current year, in all footer sections | The copyright year is set to the current year, in all footer sections | WORKS AS EXPECTED |

### index.js

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Function `startGame()` | Start the game when 'PLAY' is clicked | User is taken to game.html and a new game begins | User is taken to game.html and a new game begins | WORKS AS EXPECTED |

Redesign note: the redesign removed `index.js` and the "Play" button. The game starts when index.html opens.

### game.js

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Function `displayPoints()` | Read `playerPoints` and display on game.html | The player's points are shown on game.html | The player's points are shown on game.html | WORKS AS EXPECTED |
| Function `decideAces()` | Generate a True or False value, store as "HIGH" or "LOW", and pass value when calling `amendCardsObject()`  | acesValue stores "HIGH" or "LOW" and this is passed to `amendCardsObject()` | acesValue stores "HIGH" or "LOW" and this is passed to `amendCardsObject()` | WORKS AS EXPECTED |
| Function `amendCardsObject()` | Update `cardsObject` so the value of any Aces are either 1 or 14 | `cardsObject` contains Aces that have a value of either 1 or 14 | `cardsObject` contains Aces that have a value of either 1 or 14 | WORKS AS EXPECTED |
| Function `displayAces()` | Read `acesValue` and display on game.html | "ACES ARE LOW" or "ACES ARE HIGH" is displayed on game.html  | "ACES ARE LOW" or "ACES ARE HIGH" is displayed on game.html | WORKS AS EXPECTED |
| Function `createModal()` | Create and store a Bootstrap modal dialog, insert at the end of the HTML file | The modal is inserted into the HTML, and `messageModal` contains a DOM reference to the newly created modal | The modal is inserted into the HTML, and `messageModal` contains a DOM reference to the newly created modal | WORKS AS EXPECTED |
| Function `displayModal()` | If `messageModal` exists then make it visible, or log an error message | The modal is displayed on the page, or an error is logged | The modal is displayed on the page, or an error is logged | WORKS AS EXPECTED |
| Function `deleteModal()` | If `messageModal` exists then delete it, or log an error message | The modal is deleted from the HTML file, or an error is logged | The modal is deleted from the HTML file, or an error is logged | WORKS AS EXPECTED |
| Function `shuffleCards()` | Make an API call to shuffle a new pack of cards, set initial variables for the game, and call `drawCards()` | A new deck of cards is generated, variables initialised, and `drawCards()` called | A new deck of cards is generated, variables initialised, and `drawCards()` called | WORKS AS EXPECTED |
| Function `drawCards()` | Draw five cards, create the initial card view and display the first card, display the wager, reset all initial variables before the round starts, decide and display value of Aces for the round, display round and card number, and call `getWager()` | Five cards are displayed, along with all other relevant information, and `getWager()` is called | Five cards are displayed, along with all other relevant information, and `getWager()` is called | WORKS AS EXPECTED |
| Function `displayRound()` | Read `roundCount` and display on game.html | The current round number is displayed | The current round number is displayed | WORKS AS EXPECTED |
| Function `initialView()` | Create and display the initial card view | The initial card view is displayed | The initial card view is displayed | WORKS AS EXPECTED |
| Function `getWager()` | Get the player's wager, and pass value when calling `handleWagerSubmit()` | Get a wager amount from the player, and pass value when calling `handleWagerSubmit()` | Get a wager amount from the player, and pass value when calling `handleWagerSubmit()` | WORKS AS EXPECTED |
| Function `handleWagerSubmit()` | Check that the player's wager is valid | A valid wager is stored in `playerWager`, the current card number is displayed on game.html, the current wager is displayed on game.html, and `playerChoice()` is called | A valid wager is stored in `playerWager`, the current card number is displayed on game.html, the current wager is displayed on game.html, and `playerChoice()` is called | WORKS AS EXPECTED |
| Function `displayWager()` | Read `playerWager` and display on game.html | The current wager is displayed | The current wager is displayed | WORKS AS EXPECTED |
| Function `playerChoice()` | Get the player's higher or lower choice, and pass the value when calling `flipCard()`  | The player's choice is passed to `flipCard()` | The player's choice is passed to `flipCard()` | WORKS AS EXPECTED |
| Function `flipCard()` | Use `playerChoice()` to reveal each card, based on whether the choice was valid or not. Display the card and call `playerChoice()` | The card is revealed | The card is revealed | WORKS AS EXPECTED |
| Function `displayCard()` | Read `totalCards` and display on game.html | The current card number is displayed | The current card number is displayed | WORKS AS EXPECTED |
| Function `calculateOutcome()` | Calculate if the player's choice was correct and what the next step should be | The player's choice is evaluated and they are then directed to the next step (based on that calculation) | The player's choice is evaluated and they are then directed to the next step (based on that calculation) | WORKS AS EXPECTED |
| Function `continueGame()` | Display the appropriate modal dialog asking if the player wishes to continue, based on the result of their last guess | The correct modal dialog is displayed | The correct modal dialog is displayed | WORKS AS EXPECTED |
| Function `decideGameState()` | Determine where the player is in the game | Player is guided along the correct decision path based on their position in the game | Player is guided along the correct decision path based on their position in the game | WORKS AS EXPECTED |
| Function `gameOver()` | Display modal dialog at the end of a game, asking what the player wants to do next | Modal dialog is displayed, and player decides whether to play again or exit the game | Modal dialog is displayed, and player decides whether to play again or exit the game | WORKS AS EXPECTED |
| Function `displayScore()` | If player exits a game early, display their final score and redirect to index.html | Final score is displayed, and player is directed to the correct page according to their choice | Final score is displayed, and player is directed to the correct page according to their choice | WORKS AS EXPECTED |
| Function `finalRound()` | Display a modal dialog informing the player they have reached the final round, and ask if they want to continue | A modal dialog is displayed and player chooses next step | A modal dialog is displayed and player chooses next step | WORKS AS EXPECTED |
| Function `noPoints()` | End the game if the player has exhausted their points | A modal dialog is displayed informing the player they have no points remaining, and asking what they wish to do next | A modal dialog is displayed informing the player they have no points remaining, and asking what they wish to do next | WORKS AS EXPECTED |
| Function `leaveGame()` | Display a modal dialog asking the player if they want to abandon the game | A modal dialog is displayed and player chooses next step; if they want to leave, their final score is displayed and they are redirected to index.html after five seconds; if not, they remain on the same page | A modal dialog is displayed and player chooses next step; if they want to leave, their final score is displayed and they are redirected to index.html after five seconds; if not, they remain on the same page | WORKS AS EXPECTED |

Redesign notes for game.js:

- The redesign removed these functions:
    - `displayPoints()`, `displayAces()`, `displayRound()`, `displayWager()` and `displayCard()`. `displayStats()` now updates the game status line.
    - `createModal()`, `displayModal()` and `deleteModal()`. `showResult()` now shows each result in the controls area.
- `finalRound()` now deals the last round. It does not show a dialog.
- `leaveGame()` now only opens the given address. `confirmLeave()` opens the "Leave the table?" dialog.
- `displayScore()` now shows the final points on the table after "Cash out". It does not change the page.
- `drawCards()` and `flipCard()` now use `faceMarkup()`, which draws each card face from its API card code. The site does not use the card images of the API.
- New functions: `quickWager()` fills in a quick wager, and `handleKeys()` reads the H, L, Up and Down keys.
- `isValidCardCode()` and `isValidHand()` check each draw from the API. A reply that does not hold five valid card codes shows the connection error.

## Automated Validation

I originally did one test for each of the three JavaScript files (general.js, index.js, and game,js) as, unfortunately, I ran out of time to do any more.

After the audit, the suite had 2 suites and 40 tests: 1 test for general.js and 39 tests for game.js. The redesign removed index.js, so its test is gone. The website audit added 11 tests for the card code check, `cardName()` and `faceMarkup()`. Dark mode added theme.test.js, with 5 tests for the theme button in theme.js. The suite now has 3 suites and 45 tests. Run the tests with `npm test`.

A bare `module.exports` command at the end of each JavaScript file, which is what Jest needs in order to import the functions, causes an `Uncaught ReferenceError: module is not defined` in the browser. This is because it is Node.js-specific and part of the CommonJS module system, whereas the browser uses the ES6 module system. I originally worked around this by adding the export lines before a test run and deleting them afterwards. The export is now wrapped in a `typeof module` guard instead, so the browser skips the block entirely and the tests can be run at any time with `npm test`. This doesn't affect the functioning of the website in any way.

Shown below are the exact commands used in each file, alongside the tests used by the test files.

### general.js

Export command for Jest testing (guarded, so it is skipped in the browser)

```
if (typeof module !== "undefined") {
    module.exports = {
        updateCopyrightYear
    };
}
```

Jest tests from general.test.js:

```
describe('updating the copyright year', () => {
    beforeEach(() => {
        document.body.innerHTML = '<div id="copyright"></div>'; // Create mock DOM element for testing
    });

    test('should update copyright year', () => {
        const {
            updateCopyrightYear
        } = require('../general'); // Import JavaScript file
        updateCopyrightYear(); // Run function to be tested
        const yearNow = new Date().getFullYear(); // Create yearNow variable for testing below
        expect(document.getElementById('copyright').innerHTML).toBe(` ${yearNow} `); // Assert the result
    });
});
```

### index.js

Removed in the redesign. The redesign removed `index.js` and `index.test.js`, because the "Play" button no longer exists. This record shows the original test.

Export command for Jest testing (guarded, so it is skipped in the browser)

```
if (typeof module !== "undefined") {
  module.exports = {
    startGame
  };
}
```

Jest tests from index.test.js:

```
describe('starting the game', () => {
    beforeEach(() => {
        document.body.innerHTML = '<input type="submit" id="play-game" value="PLAY">'; // Create mock DOM element for testing
        delete window.location; // Remove current window object
        window.location = {
            href: ''
        }; // Create mock window object
    });

    test('should navigate to game.html when play-game button clicked', () => {
        const {
            startGame
        } = require('../index'); // Import JavaScript file
        startGame(); // Run function to be tested
        const playGame = document.getElementById("play-game");
        playGame.click(); // Simulate play-game button click
        expect(window.location.href).toBe("game.html"); // Assert the result
    });
});
```

### game.js

`game.js` keeps the game logic and the DOM code in the same functions. To make the
logic testable, each decision is now a small function of its own. The decision
functions take their inputs as arguments and return a value. They touch no DOM and no
module state, so a test can call them directly. The functions that hold the DOM code
call them and keep their existing behaviour.

The decision functions are:

- `judgeGuess` compares two card values against the player's choice.
- `roundIsWon` reports whether the player has four correct guesses.
- `isValidWager` reports whether a wager is a number from 1 to the player's points.
- `aceValueFor` gives the value of an Ace for the current round.
- `nextGameState` names the next action after a round.
- `resolveHighScore` compares the new score against the stored high score.

Export command for Jest testing (guarded, so it is skipped in the browser)

```
if (typeof module !== "undefined") {
  module.exports = {
    leaveGame,
    aceValueFor,
    amendCardsObject,
    decideAces,
    isValidWager,
    judgeGuess,
    roundIsWon,
    nextGameState,
    resolveHighScore,
    cardsObject,
    cardName,
    faceMarkup,
    isValidCardCode,
    isValidHand,
    PIP_LAYOUTS
  };
}
```

Jest tests from game.test.js:

```
describe('gameplay', () => {
    beforeEach(() => {
        document.body.innerHTML = '<input type="submit" id="play-game" value="PLAY">';
        delete window.location;
        window.location = {
            href: ''
        };
    });

    test("leaveGame function should navigate to specified URL", () => {
        const {
            leaveGame
        } = require('../game');
        const testUrl = "index.html";
        leaveGame(testUrl);
        expect(window.location.href).toBe(testUrl);
    });
});

describe('judging a guess', () => {
    const {
        judgeGuess
    } = require('../game');

    test('a higher card with a HIGH guess is correct', () => {
        expect(judgeGuess(5, 9, "Higher")).toBe("correct");
    });

    test('a higher card with a LOW guess is wrong', () => {
        expect(judgeGuess(5, 9, "Lower")).toBe("wrong");
    });

    test('a lower card with a LOW guess is correct', () => {
        expect(judgeGuess(9, 5, "Lower")).toBe("correct");
    });

    test('a lower card with a HIGH guess is wrong', () => {
        expect(judgeGuess(9, 5, "Higher")).toBe("wrong");
    });

    test('two cards of the same value are a draw whatever the guess', () => {
        expect(judgeGuess(7, 7, "Higher")).toBe("draw");
        expect(judgeGuess(7, 7, "Lower")).toBe("draw");
    });

    test('a guess that was never made is wrong', () => {
        expect(judgeGuess(5, 9, "")).toBe("wrong");
    });
});

describe('winning a round', () => {
    const {
        roundIsWon
    } = require('../game');

    test('the round is won on the fourth correct guess only', () => {
        expect(roundIsWon(0)).toBe(false);
        expect(roundIsWon(3)).toBe(false);
        expect(roundIsWon(4)).toBe(true);
        expect(roundIsWon(5)).toBe(false);
    });
});

describe('validating a wager', () => {
    const {
        isValidWager
    } = require('../game');

    test('accepts a wager from 1 up to the player points', () => {
        expect(isValidWager(1, 100)).toBe(true);
        expect(isValidWager(50, 100)).toBe(true);
        expect(isValidWager(100, 100)).toBe(true);
    });

    test('rejects a wager above the player points', () => {
        expect(isValidWager(101, 100)).toBe(false);
    });

    test('rejects zero and negative wagers', () => {
        expect(isValidWager(0, 100)).toBe(false);
        expect(isValidWager(-10, 100)).toBe(false);
    });

    test('rejects a wager that is not a number', () => {
        expect(isValidWager(NaN, 100)).toBe(false);
    });
});

describe('valuing the Aces', () => {
    const {
        aceValueFor,
        amendCardsObject,
        decideAces,
        cardsObject
    } = require('../game');
    const aceKeys = ["cardAC", "cardAD", "cardAH", "cardAS"];

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test('an Ace is worth 14 when high and 1 otherwise', () => {
        expect(aceValueFor("HIGH")).toBe(14);
        expect(aceValueFor("LOW")).toBe(1);
    });

    test('amendCardsObject sets all four Aces to the round value', () => {
        amendCardsObject("HIGH");
        aceKeys.forEach(key => expect(cardsObject[key]).toBe(14));
        amendCardsObject("LOW");
        aceKeys.forEach(key => expect(cardsObject[key]).toBe(1));
    });

    test('amendCardsObject leaves the other cards alone', () => {
        amendCardsObject("HIGH");
        expect(cardsObject.cardKS).toBe(13);
        expect(cardsObject.card0H).toBe(10);
        expect(cardsObject.card2C).toBe(2);
    });

    test('decideAces makes the Aces high on a low random draw', () => {
        jest.spyOn(Math, 'random').mockReturnValue(0.4);
        decideAces();
        aceKeys.forEach(key => expect(cardsObject[key]).toBe(14));
    });

    test('decideAces makes the Aces low on a high random draw', () => {
        jest.spyOn(Math, 'random').mockReturnValue(0.9);
        decideAces();
        aceKeys.forEach(key => expect(cardsObject[key]).toBe(1));
    });
});

describe('deciding the next game state', () => {
    const {
        nextGameState
    } = require('../game');

    test('a finished game goes to game over whatever the deck holds', () => {
        expect(nextGameState(true, 30, 100)).toBe("gameOver");
        expect(nextGameState(true, 7, 0)).toBe("gameOver");
    });

    test('a deck between 8 and 47 cards draws again', () => {
        expect(nextGameState(false, 8, 100)).toBe("drawCards");
        expect(nextGameState(false, 47, 100)).toBe("drawCards");
    });

    test('a deck of exactly 7 cards triggers the final round', () => {
        expect(nextGameState(false, 7, 100)).toBe("finalRound");
    });

    test('a player with no points is bankrupt', () => {
        expect(nextGameState(false, 30, 0)).toBe("noPoints");
        expect(nextGameState(false, 7, -5)).toBe("noPoints");
    });

    test('a full deck of 48 or more does nothing', () => {
        expect(nextGameState(false, 48, 100)).toBe("none");
    });

    test('an empty deck with points left does nothing', () => {
        expect(nextGameState(false, 0, 100)).toBe("none");
    });
});

describe('resolving the high score', () => {
    const {
        resolveHighScore
    } = require('../game');

    test('any score beats an empty store', () => {
        expect(resolveHighScore(null, 120)).toEqual({
            highScore: 120,
            improved: true
        });
    });

    test('a better score replaces the stored one', () => {
        expect(resolveHighScore("100", 150)).toEqual({
            highScore: 150,
            improved: true
        });
    });

    test('a worse score keeps the stored one', () => {
        expect(resolveHighScore("200", 150)).toEqual({
            highScore: 200,
            improved: false
        });
    });

    test('an equal score is not an improvement', () => {
        expect(resolveHighScore("150", 150)).toEqual({
            highScore: 150,
            improved: false
        });
    });

    test('a stored zero is beaten by any positive score', () => {
        expect(resolveHighScore("0", 1)).toEqual({
            highScore: 1,
            improved: true
        });
    });
});

describe('checking card codes from the API', () => {
    const {
        isValidCardCode,
        isValidHand
    } = require('../game');

    test('should accept every code in a 52-card deck', () => {
        const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'J', 'Q', 'K'];
        const suits = ['H', 'D', 'S', 'C'];
        ranks.forEach(rank => suits.forEach(suit => {
            expect(isValidCardCode(rank + suit)).toBe(true);
        }));
    });

    test('should refuse codes that are not cards', () => {
        ['', '1H', 'AX', 'ah', 'AHS', '10H', '<img>', null, undefined, 7].forEach(code => {
            expect(isValidCardCode(code)).toBe(false);
        });
    });

    test('should accept a hand of five valid cards', () => {
        const cards = ['AS', '0H', 'KD', '2C', '7S'].map(code => ({ code }));
        expect(isValidHand({ cards })).toBe(true);
    });

    test('should refuse a hand with a missing, extra or bad card', () => {
        const good = ['AS', '0H', 'KD', '2C', '7S'].map(code => ({ code }));
        expect(isValidHand({ cards: good.slice(0, 4) })).toBe(false);
        expect(isValidHand({ cards: [...good, { code: '3H' }] })).toBe(false);
        expect(isValidHand({ cards: [...good.slice(0, 4), { code: '<b>' }] })).toBe(false);
        expect(isValidHand({ cards: [...good.slice(0, 4), null] })).toBe(false);
        expect(isValidHand({})).toBe(false);
        expect(isValidHand(null)).toBe(false);
    });
});

describe('naming and drawing cards', () => {
    const {
        cardName,
        faceMarkup,
        PIP_LAYOUTS
    } = require('../game');

    test('should name cards in full, with 0 as ten', () => {
        expect(cardName('QS')).toBe('Queen of Spades');
        expect(cardName('0H')).toBe('Ten of Hearts');
        expect(cardName('AD')).toBe('Ace of Diamonds');
        expect(cardName('2C')).toBe('Two of Clubs');
    });

    test('should print one pip for each point on a number card', () => {
        ['2', '3', '4', '5', '6', '7', '8', '9', '0'].forEach(rank => {
            const pips = faceMarkup(rank + 'S').match(/class="pip /g) || [];
            expect(pips.length).toBe(rank === '0' ? 10 : Number(rank));
        });
    });

    test('should print a court letter for J, Q and K, and one large pip for an Ace', () => {
        expect(faceMarkup('KH')).toContain('<span class="court"><b>K</b>');
        expect(faceMarkup('AH')).toContain('<span class="ace">');
        expect(faceMarkup('AH')).not.toContain('class="pip ');
    });

    test('should show 10 as the index of a ten', () => {
        expect(faceMarkup('0C')).toContain('<b>10</b>');
    });

    test('should use the suit symbol of the card', () => {
        expect(faceMarkup('5D')).toContain('href="#suit-D"');
    });

    test('should place pips with classes, not inline styles', () => {
        const markup = faceMarkup('9H');
        expect(markup).not.toContain('style=');
        expect(markup).toContain('px-50 py-50');
    });

    test('should only use pip positions that styles.css defines', () => {
        const xs = new Set([0, 50, 100]);
        const ys = new Set([0, 17, 25, 33, 50, 67, 75, 83, 100]);
        Object.values(PIP_LAYOUTS).flat().forEach(([x, y]) => {
            expect(xs.has(x)).toBe(true);
            expect(ys.has(y)).toBe(true);
        });
    });
});
```

### theme.js

Added with dark mode. `theme.js` keeps the theme choice of the footer "Theme" button.

Export command for Jest testing (guarded, so it is skipped in the browser)

```
if (typeof module !== "undefined") {
  module.exports = { nextTheme, readTheme, storeTheme, applyTheme, THEME_KEY };
}
```

Jest tests from theme.test.js:

```
describe('choosing a theme', () => {
    const {
        nextTheme,
        readTheme,
        storeTheme,
        applyTheme,
        THEME_KEY
    } = require('../theme');

    beforeEach(() => {
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    test('should move from Auto to Light to Dark and back to Auto', () => {
        expect(nextTheme('auto')).toBe('light');
        expect(nextTheme('light')).toBe('dark');
        expect(nextTheme('dark')).toBe('auto');
    });

    test('should read Auto when nothing, or something unknown, is stored', () => {
        expect(readTheme()).toBe('auto');
        localStorage.setItem(THEME_KEY, 'purple');
        expect(readTheme()).toBe('auto');
    });

    test('should keep Light and Dark, and forget Auto', () => {
        storeTheme('dark');
        expect(readTheme()).toBe('dark');
        storeTheme('auto');
        expect(localStorage.getItem(THEME_KEY)).toBeNull();
    });

    test('should set data-theme for a picked theme and remove it for Auto', () => {
        applyTheme('dark');
        expect(document.documentElement.dataset.theme).toBe('dark');
        applyTheme('auto');
        expect(document.documentElement.dataset.theme).toBeUndefined();
    });

    test('should give the theme-color tags the picked colour, then restore them', () => {
        document.head.innerHTML =
            '<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">' +
            '<meta name="theme-color" content="#151515" media="(prefers-color-scheme: dark)">';
        applyTheme('dark');
        const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
        expect(metas.map(meta => meta.content)).toEqual(['#151515', '#151515']);
        applyTheme('auto');
        expect(metas.map(meta => meta.content)).toEqual(['#FFFFFF', '#151515']);
    });
});
```

All 45 tests in 3 suites pass.

The screenshot below shows the run of 3 suites and 45 tests, after dark mode.

![Automated test results](documentation/validation/automated/automated-validation-results.webp)

## User Story Validation

### First Time Visitor Goals

“What is this website about?”

<details>
<summary>Click here to see proof of first time visitor goal number 1</summary>

![First time visitor goal 1](documentation/validation/user-stories-personas/first-time-visitor-goal-1.webp)
</details>

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Home page | Scroll down to the text box | View information about the website | View information about the website | WORKS AS EXPECTED |

Redesign note: the redesign removed the text box from the home page. The home page is now the game table, and the question line tells the player what to do.

“How do you play the game?”, “What are the rules of the game?”, and "What can I win?"

<details>
<summary>Click here to see proof of first time visitor goals 2 to 4</summary>

![First time visitor goal 2 to 4](documentation/validation/user-stories-personas/first-time-visitor-goal-2-to-4.webp)
</details>

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| FAQ page | Navigate to the FAQ page using the navigation link at the top of each page, and scroll down to the FAQ accordion | View information about the game and how to play it | View information about the game and how to play it | WORKS AS EXPECTED |

Redesign note: the navigation link is now "How to play". The page shows eight rules and five questions in `<details>` elements, in place of the accordion.

### Returning Visitor Goals

“Will I be able to beat my score from the last time I played?”

<details>
<summary>Click here to see proof of the returning visitor goal</summary>

![Returning visitor goal](documentation/validation/user-stories-personas/returning-visitor-goal.webp)
</details>

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Game page | Complete a game of 10 rounds of five cards | Modal dialog displays current game score, and highest previous score | Modal dialog displays current game score, and highest previous score | WORKS AS EXPECTED |

Redesign note: the result now shows in the controls area of the table, in place of the modal dialog. The "Best" cell in the game status line also shows the best score at all times.

### Frequent Visitor Goals

“I would like to play the game on my mobile device, while travelling”

<details>
<summary>Click here to see proof of the frequent visitor goal</summary>

![Frequent visitor goal](documentation/validation/user-stories-personas/frequent-visitor-goal.webp)
</details>

| ITEM | PROCESS | EXPECTED RESULT | ACTUAL RESULT | STATUS |
| --- | --- | --- | --- | --- |
| Game page | Navigate to the game page on a mobile device | The game adapts to the screen size and can still be played | The game adapts to the screen size and can still be played | WORKS AS EXPECTED | 

Redesign note: the game is now on the home page (index.html).

## User Personas

The redesign replaced Bootstrap with hand-written CSS and media queries. The acceptance criteria below still apply.

### User 1

| ACCEPTANCE CRITERIA | TASKS | STATUS |
| --- | --- | --- |
| The website is responsive and displays correctly on a mobile device | Style a responsive website using Bootstrap and / or media queries | COMPLETED SUCCESSFULLY |
| All messages are clearly displayed and easy to read on smaller screens | Display any system messages in a larger format | COMPLETED SUCCESSFULLY |

### User 2

| ACCEPTANCE CRITERIA | TASKS | STATUS |
| --- | --- | --- |
| The website is quick to load | Ensure the website has excellent load performance on Google Lighthouse | COMPLETED SUCCESSFULLY |
| The game can be abandoned, if necessary | Add ability to navigate away from the game at any point | COMPLETED SUCCESSFULLY |

### User 3

| ACCEPTANCE CRITERIA | TASKS | STATUS |
| --- | --- | --- |
| Gameplay is streamlined and easy to understand, offering an easy distraction to daily life | Add an FAQ page that explains the game and its rules, and guide the user through the game via messages on screen | COMPLETED SUCCESSFULLY |

### User 4

| ACCEPTANCE CRITERIA | TASKS | STATUS |
| --- | --- | --- |
| The game has a visually interesting design | Implement a design that is bright and colourful | COMPLETED SUCCESSFULLY |
| Cards and scores are displayed clearly and are easy to understand | Display scores clearly on all screen sizes and ensure cards are easy to see and understand | COMPLETED SUCCESSFULLY |

## Browser Compatibility

The following browsers have been used to test the website (screenshots taken from a Windows desktop setup for a clearer view - there is no Windows version of Safari):

These screenshots show the original design.

### Google Chrome

<details>
<summary>Click here to view the site in Google Chrome</summary>

![Website in Google Chrome](documentation/validation/browsers/preview-in-google-chrome.webp)
</details>

### Microsoft Edge

<details>
<summary>Click here to view the site in Microsoft Edge</summary>

![Website in Microsoft Edge](documentation/validation/browsers/preview-in-microsoft-edge.webp)
</details>

### Firefox

<details>
<summary>Click here to view the site in Firefox</summary>

![Website in Firefox](documentation/validation/browsers/preview-in-firefox.webp)
</details>

### Opera

<details>
<summary>Click here to view the site in Opera</summary>

![Website in Opera](documentation/validation/browsers/preview-in-opera.webp)
</details>

### Safari (on an iPad)

Unfixed bug 76 (below) relates to this screenshot.

<details>
<summary>Click here to view the site in Safari (on an iPad)</summary>

![Website in Opera](documentation/validation/browsers/preview-in-safari-on-ipad.webp)
</details>

## Accessibility

Accessibility was tested on all pages with the [Wave Accessibility Evaluation Tool (WAVE)](https://wave.webaim.org):

These reports record the original design. The redesigned pages need a new WAVE run.

#### index.html

<details>
<summary>Click here to see the accessibility report for index.html</summary>

![Accessibility of index.html](documentation/validation/accessibility/accessibility-index-page.webp)
</details>

#### game.html

<details>
<summary>Click here to see the accessibility report for game.html</summary>

![Accessibility of game.html](documentation/validation/accessibility/accessibility-game-page.webp)
</details>

#### faq.html

<details>
<summary>Click here to see the accessibility report for faq.html</summary>

![Accessibility of faq.html](documentation/validation/accessibility/accessibility-faq-page.webp)
</details>

#### 404.html

The error is caused by the auto-redirect on this page, which is a design feature. The alert is for a possible redundant tag, linking to faq.html, which is also part of the intended design:

Redesign note: the redesign removed the auto-redirect and the link to faq.html, so this error and this alert no longer apply.

<details>
<summary>Click here to see the accessibility report for 404.html</summary>

![Accessibility of 404.html](documentation/validation/accessibility/accessibility-404-page.webp)
</details>

## Responsiveness

Pages were tested for responsiveness on mobile (Apple iPhone 6s Plus/7 Plus - 414px x 736px), tablet (Amazon Kindle Fire - 768px 1024px), and desktop (24" - 1920px x 1200px), using the [Responsive Web Design Checker](https://responsivedesignchecker.com/). On the game.html page, the playing cards are not appearing as the Responsive Web Design Checker is not pulling them from the API (although they appear as expected in all browsers tested).

These reports record the original design. The redesigned pages need a new responsiveness check. The redesign draws the card faces in code, so the cards no longer depend on images from the API.

### index.html

#### Mobile

<details>
<summary>Click here to see the responsiveness report for index.html, on a mobile device</summary>

![Responsiveness report for index.html](documentation/validation/responsiveness/mobile-responsiveness-index-page.webp)
</details>

#### Tablet

<details>
<summary>Click here to see the responsiveness report for index.html, on a tablet device</summary>

![Responsiveness report for index.html](documentation/validation/responsiveness/tablet-responsiveness-index-page.webp)
</details>

#### Desktop

<details>
<summary>Click here to see the responsiveness report for index.html, on a desktop device</summary>

![Responsiveness report for index.html](documentation/validation/responsiveness/desktop-responsiveness-index-page.webp)
</details>

### game.html

#### Mobile

<details>
<summary>Click here to see the responsiveness report for game.html, on a mobile device</summary>

![Responsiveness report for game.html](documentation/validation/responsiveness/mobile-responsiveness-game-page.webp)
</details>

#### Tablet

<details>
<summary>Click here to see the responsiveness report for game.html, on a tablet device</summary>

![Responsiveness report for game.html](documentation/validation/responsiveness/tablet-responsiveness-game-page.webp)
</details>

#### Desktop

<details>
<summary>Click here to see the responsiveness report for game.html, on a desktop device</summary>

![Responsiveness report for game.html](documentation/validation/responsiveness/desktop-responsiveness-game-page.webp)
</details>

### faq.html

#### Mobile

<details>
<summary>Click here to see the responsiveness report for faq.html, on a mobile device</summary>

![Responsiveness report for faq.html](documentation/validation/responsiveness/mobile-responsiveness-faq-page.webp)
</details>

#### Tablet

<details>
<summary>Click here to see the responsiveness report for faq.html, on a tablet device</summary>

![Responsiveness report for faq.html](documentation/validation/responsiveness/tablet-responsiveness-faq-page.webp)
</details>

#### Desktop

<details>
<summary>Click here to see the responsiveness report for faq.html, on a desktop device</summary>

![Responsiveness report for faq.html](documentation/validation/responsiveness/desktop-responsiveness-faq-page.webp)
</details>

### 404.html

#### Mobile

<details>
<summary>Click here to see the responsiveness report for 404.html, on a mobile device</summary>

![Responsiveness report for 404.html](documentation/validation/responsiveness/mobile-responsiveness-404-page.webp)
</details>

#### Tablet

<details>
<summary>Click here to see the responsiveness report for 404.html, on a tablet device</summary>

![Responsiveness report for 404.html](documentation/validation/responsiveness/tablet-responsiveness-404-page.webp)
</details>

#### Desktop

<details>
<summary>Click here to see the responsiveness report for 404.html, on a desktop device</summary>

![Responsiveness report for 404.html](documentation/validation/responsiveness/desktop-responsiveness-404-page.webp)
</details>

## Performance

Mobile and desktop page performance was assessed using the [Google Lighthouse](https://developer.chrome.com/docs/lighthouse/):

These reports record the original design. The redesigned pages need a new Lighthouse run.

### index.html

#### Mobile

<details>
<summary>Click here to see the mobile performance report for index.html</summary>

![Mobile performance report for index.html](documentation/validation/performance/mobile-performance-index-page.webp)
</details>

#### Desktop

<details>
<summary>Click here to see the desktop performance report for index.html</summary>

![Desktop performance report for index.html](documentation/validation/performance/desktop-performance-index-page.webp)
</details>

### game.html

#### Mobile

<details>
<summary>Click here to see the mobile performance report for game.html</summary>

![Mobile performance report for game.html](documentation/validation/performance/mobile-performance-game-page.webp)
</details>

#### Desktop

<details>
<summary>Click here to see the desktop performance report for game.html</summary>

![Desktop performance report for game.html](documentation/validation/performance/desktop-performance-game-page.webp)
</details>

### faq.html

#### Mobile

<details>
<summary>Click here to see the mobile performance report for faq.html</summary>

![Mobile performance report for faq.html](documentation/validation/performance/mobile-performance-faq-page.webp)
</details>

#### Desktop

<details>
<summary>Click here to see the desktop performance report for faq.html</summary>

![Desktop performance report for faq.html](documentation/validation/performance/desktop-performance-faq-page.webp)
</details>

### 404.html

As the site design requires an automatic redirect on this page, it results in a slightly lower accessibility score for both metrics.

Redesign note: the redesign removed the automatic redirect.

#### Mobile

<details>
<summary>Click here to see the mobile performance report for 404.html</summary>

![Mobile performance report for 404.html](documentation/validation/performance/mobile-performance-404-page.webp)
</details>

#### Desktop

<details>
<summary>Click here to see the desktop performance report for 404.html</summary>

![Desktop performance report for 404.html](documentation/validation/performance/desktop-performance-404-page.webp)
</details>

## Fixed Bugs

The fixed bugs listed here are numbered to match the cases logged in the GitGub repository project (they do not follow a set sequential order).

### Bug 47

<details>
<summary>Click here to see a screenshot showing the result of bug 47</summary>

![Fixed Bug 47](documentation/bugs/bug-47-padding-on-nav-link.webp)
</details>

| Bug | Fix |
| --- | --- |
| Nav link is too close to right-hand side edge of the page | The following code below was added to remove extraneous padding elsewhere but this also affected the padding on the nav link `.row > * { padding-left: 0 !important; padding-right: 0 !important; }`. I added this selector beneath the above to over-ride its effects `#nav { padding-right: 15px !important; }` |

### Bug 52

<details>
<summary>Click here to see a screenshot showing the result of bug 52</summary>

![Fixed Bug 52](documentation/bugs/bug-52-cards-not-displayed.webp)
</details>

| Bug | Fix |
| --- | --- |
| The initial card view is not displaying any playing cards | I renamed some classes and IDs in JavaScript and HTML but forgot to use the correct names in my initial JavaScript variable declarations. Once I had updated those the cards were displayed correctly |

### Bug 61

<details>
<summary>Click here to see a screenshot showing the result of bug 61</summary>

![Fixed Bug 61](documentation/bugs/bug-61-cards-not-resizing-correctly-on-flip.webp)
</details>

| Bug | Fix |
| --- | --- |
| Renamed some classes and IDs to help in coding but now cards are not resizing correctly when flipped | This is the code I amended to auto-generate the id name based on array position `cards[cardIndex].innerHTML = <img id="card-${dealtCards.cards[cardIndex]}" src="${dealtCards.cards[cardIndex].images.png}" alt="The first card">;`. However, looking at this in the browser console it appears the name is not generating as I expected - it says `id="card-[object Object]"` when it should be `id="card-1"` or `id=card-2`, etc. What I needed to do was simplify the code to just use the currentCard variable (which stores the index of the currently flipped card) - `cards[cardIndex].innerHTML = <img id="card-${currentCard}" src="${dealtCards.cards[cardIndex].images.png}" alt="The first card">; // Flip the next card`. Now the cards are targeted by the CSS correctly, and display at their correct size |

### Bug 62

<details>
<summary>Click here to see a screenshot showing the result of bug 62</summary>

![Fixed Bug 62](documentation/bugs/bug-62-game-finishes-before-last-card-is-flipped-unfixed.webp)
</details>

<details>
<summary>Click here to see a screenshot showing the result when bug 62 was fixed</summary>

![Fixed Bug 62](documentation/bugs/bug-62-game-finishes-before-last-card-is-flipped-fixed.webp)
</details>

| Bug | Fix |
| --- | --- |
| When playing the game it should get to the last (known as the fourth) card and then calculate if you have won or lost. At the moment it gets to the third card and then calculates if you have won or lost | The correctGuesses variable needs to be of value 4 before the game calculates if you have won or lost. However, it was only reaching 3 because there was a section of unnecessary code in the flipCard function that was from an earlier version of the code. Once removed, correctGuesses could correctly increment to 4 and the game could complete successfully |

### Bug 63

<details>
<summary>Click here to see a screenshot showing the result of bug 63</summary>

![Fixed Bug 63](documentation/bugs/bug-63-multiple-card-decks-being-drawn-at-once.webp)
</details>

| Bug | Fix |
| --- | --- |
| When a round is won, instead of drawing a new deck of cards the game appears to be drawing a random number of decks. The console.log output after four winning rounds shows the multiple drawn decks | When a player wins a round they are asked if they wish to continue. My code uses a Bootstrap modal template that is stored in a variable, and an event listener is added to the 'Yes' button of this modal each time the round is completed. I hadn't removed this event listener between rounds and so, as the game progressed, additional event listeners were being added to the button and then all of them were calling the drawCards function when the 'Yes' button was clicked. I added the following into my code to remove any previous event listener `bsBtn1.removeEventListener("click", handleClick);`. I also added this to the drawCards function, using a variable called cardsDrawn to act as a true or false checkpoint. The cardsDrawn variable is set to true when the drawCards function runs (preventing the drawCards function being called multiple times in a short space of time), and to false by the continueGame function (to allow a new deck to be drawn from the current card pile) `if (cardsDrawn) {return;} // Additional check to ensure that the drawCards function is not called multiple times` |

### Bug 66

<details>
<summary>Click here to see a screenshot showing the result of bug 66</summary>

![Fixed Bug 66](documentation/bugs/bug-66-points-reset-incorrectly.webp)
</details>

| Bug | Fix |
| --- | --- |
| Points reset at the start of each round instead of at the start of a new game, and points are not updating correctly at the start of the new round | I was declaring the code shown above with all the variables at the top of the code, and it was picking up the default value for playerPoints from there everytime the HTML was inserted into the game.html page, when I moved it into the getWager function the problem was resolved |

### Bug 67

<details>
<summary>Click here to see a screenshot showing the multiple modal elements in game.html caused by bug 67 (in the lower centre of the image)</summary>

![Fixed Bug 67](documentation/bugs/bug-67-game-continues-when-no-cards-remaining-unfixed-showing-multiple-modal-elements-created-in-game-page-html.webp)
</details>

<details>
<summary>Click here to see a screenshot showing the API error caused by bug 67 (on the bottom right of the image)</summary>

![Fixed Bug 67](documentation/bugs/bug-67-game-continues-when-no-cards-remaining-unfixed-showing-the-error-generated-by-the-API.webp)
</details>

<details>
<summary>Click here to see a screenshot showing the newly generated pack of cards when bug 67 was fixed (on the bottom right of the image)</summary>

![Fixed Bug 67](documentation/bugs/bug-67-game-continues-when-no-cards-remaining-fixed-showing-the-newly-generated-pack-at-the-end-of-a-game.webp)
</details>

| Bug | Fix |
| --- | --- |
| When you play all ten rounds of the game it should display a modal that asks if you wish to start a new game. What it is actually doing is trying to carry on drawing cards from the exhausted deck, and this prompts the API to return an error | In the hideModal function (later renamed to deleteModal) I was using code to hide all modal windows created during program use. Unfortunately, this was only hiding them and, as more modals were added to the document, it was having a negative effect on the way the game ran - for example, the modal that asks if you wish to start a new game was not being displayed at the end of the game. I altered the code to completely remove the modal using `messageModal.remove()` once it had been displayed, and this fixed the problem. Now when the pack is empty the modal that asks if you wish to start a new game is displayed so that the player can start a new game (and create a new pack of cards in the process) |

### Bug 71

| Bug | Fix |
| --- | --- |
| When `noPoints()` or `finalRound()` are called they immediately redirect to index.html | In both functions, I was calling the leaveGame() function via an addEventListerner event `bsBtn2.addEventListener("click", leaveGame("index.html"));`. However, this immediately runs the called function, so I had to wrap them in an anonymous function so they were only called when the associated button was clicked, and not when the script file itself was loaded `bsBtn2.addEventListener("click", function () {leaveGame("index.html")});` |

### Bug 72

<details>
<summary>Click here to see a screenshot showing the result of bug 72</summary>

![Fixed Bug 72](documentation/bugs/bug-72-blocked-aria-hidden-on-an-element.webp)
</details>

| Bug | Fix |
| --- | --- |
| Blocked aria-hidden on an element | I removed `aria-hidden="true"` from the code shown above |

### Bug 75

<details>
<summary>Click here to see a screenshot showing the first part of the result of bug 75</summary>

![Fixed Bug 75](documentation/bugs/bug-75-fetch-error-part-one.webp)
</details>

<details>
<summary>Click here to see a screenshot showing the second part of the result of bug 75</summary>

![Fixed Bug 75](documentation/bugs/bug-75-fetch-error-part-two.webp)
</details>

| Bug | Fix |
| --- | --- |
| Fetch error in console when using Jest tests | Although the Jest test run as expected, this error was caused by `console.error('Fetch error:', error);`, which is used in a try / catch statement. When the line is commented out, the error disappears (However, I cannot remove the line completely as it is essential to the code). Since resolved: `game.js` calls `shuffleCards()` as soon as it is imported, and jsdom supplies no `fetch`, so the request failed and hit that catch block. `jest.setup.js` now stubs `global.fetch`, and `jest.config.js` loads it via `setupFiles`, so the console stays clean and the `console.error` line is untouched |

## Unfixed Bugs

The unfixed bugs listed here are numbered to match the cases logged in the GitGub repository project (they do not follow a set sequential order). Despite best efforts, I was unable to fix them.

Redesign note: the redesign removed the code of both bugs. The background image of bug 74 and the 'PLAY' button of bug 76 no longer exist.

### Bug 74

<details>
<summary>Click here to see a screenshot of the console error produced by bug 74</summary>

![Unfixed Bug 74](documentation/bugs/bug-74-background-image-not-loading.webp)
</details>

| Bug | Fix |
| --- | --- |
| The background image that is being loaded using `background: #1A4E04 url("assets/images/playing-cards-background.webp") center cover no-repeat;` is not loading, and is instead returnng an error in the console | I tried using the following - a combined background selector command, a separate background selector commands, the full file path, the relative file path, a different image location, recreating the image, compressing the image, checking all spelling, checking all tags were closed. None of these fixed the issue. I also brought it up with my mentor, Julia Konovalova, and she couldn't work out why it wasn't working either. She did suggest it might be something to do with Bootstrap. Ultimately, I decided not to use an image on the page |

### Bug 76

<details>
<summary>Click here to see a screenshot showing the result of bug 76</summary>

![Unfixed Bug 74](documentation/bugs/bug-76-misaligned-button-text.webp)
</details>

| Bug | Fix |
| --- | --- |
| The button text on the 'PLAY' button on index.html is misaligned only when using the Safari browser | I ran out of time to fix this issue |