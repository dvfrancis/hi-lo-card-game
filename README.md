# Higher-or-Lower Card Game

## Overview

Higher-or-lower is a deceptively simple card game where the player has to decide if the next face-down card (in a sequence of cards) is higher or lower than the current face-up card.

The player places a wager on whether or not they can guess the next card correctly until they either guess all cards correctly, or they lose their wager and have to start again; the game ends when all cards, in the pack, have been played, or the player has used up all of their points.

For this website, the gameplay reflects a slightly amended version of higher-or-lower, where the player is dealt five cards at a time (instead of just two). This helps to speed up the gameplay, while introducing a more exciting feel; for example, a player risks losing their wager if they manage to guess four cards correctly but not the fifth.

In the UK, higher-or-lower was the basis for the popular 1980s television game show [Play Your Cards Right](https://en.wikipedia.org/wiki/Play_Your_Cards_Right#:~:text=Learn%20about%20the%20British%20television%20game), where contestants answered questions to guess a longer sequence of cards than that typically used in the classic higher-or-lower card game.

### Site Preview

![The Hi-Lo game table on a desktop screen, with five cards, the score line and the wager controls](documentation/redesign/home-after-desktop.webp)

### Site Link

[live site]: https://hi-lo.dominicfrancis.co.uk
The [live site] is hosted on Amazon S3 and served through Amazon CloudFront.

## Redesign

In 2026, issue #79 replaced the original design of the site. The original design used Bootstrap and Google Fonts. The game was on a separate page behind a Play button. The redesign puts the game on the home page, so a visitor can play with one action. The new look is an uncut printer's press sheet of playing cards.

The game rules did not change. The sections below describe the site after the redesign. The wireframes, flowcharts and strategy record the original planning.

For the site before the redesign, read [the original README](documentation/README-original.md).

| | Before | After |
| --- | --- | --- |
| Desktop | ![The original home page on a desktop screen: a red header, a green background, the HI LO title, a large Play button and a welcome text box](documentation/redesign/home-before-desktop.webp) | ![The redesigned home page on a desktop screen: the game table on white stock, with five cards, the score line, the question and the wager controls](documentation/redesign/home-after-desktop.webp) |
| Mobile | ![The original home page on a mobile screen: a red header, a green background, a large Play button and the start of a welcome text box](documentation/redesign/home-before-mobile.webp) | ![The redesigned home page on a mobile screen: the score line, five small cards in one row, the question and the wager controls](documentation/redesign/home-after-mobile.webp) |

## Index

1. [Overview](#overview)
    1. [Site Preview](#site-preview)
    2. [Site Link](#site-link)
2. [Redesign](#redesign)
3. [User Experience Design](#user-experience-design)
    1. [Strategy](#strategy)
        1. [Key Business Goals](#key-business-goals)
        2. [Key User Goals](#key-user-goals)
        3. [User Experience](#user-experience)
        4. [User Expectations](#user-expectations)
        5. [User Stories](#user-stories)
        6. [User Personas](#user-personas)
    2. [Scope](#scope)
        1. [Existing Features](#existing-features)
        2. [Future Features](#future-features)
    3. [Structure](#structure)
        1. [User Flow Diagram](#user-flow-diagram)
        2. [Logic Flowchart](#logic-flowchart)
    4. [Skeleton](#skeleton)
        1. [Wireframes](#wireframes)
            1. [Mobile](#mobile)
            2. [Tablet](#tablet)
            3. [Desktop](#desktop)
    5. [Surface](#surface)
        1. [Colours](#colours)
        2. [Typography](#typography)
        3. [Media](#media)
        4. [Content](#content)
4. [Testing](#testing)
5. [Technologies Used](#technologies-used)
6. [Deployment](#deployment)
    1. [Amazon S3 and CloudFront](#amazon-s3-and-cloudfront)
    2. [Security headers](#security-headers)
    3. [GitHub Pages (original deployment)](#github-pages-original-deployment)
    4. [Forks](#forks)
    5. [Local Clones](#local-clones)
7. [Credits and References](#credits-and-references)
8. [Acknowledgements](#acknowledgements)

## User Experience Design

### Strategy

#### Key Business Goals

- To attract players to the game and provide a fun experience.
- The value provided to the website owner is from increasing visitor numbers to the website.
- The call to action on the website's home page will be “Play”.

#### Key User Goals

- Users of all ages visit the website as a way to relax and enjoy playing an easy to understand, and exciting, game.

#### User Experience

- Target audience:
    - Any age.
    - Could be a student, employed, or retired.
    - A casual or firm interest in puzzles.
    - Possibly casual or serious gamer.
    - Those looking for ways to relax and have fun.
 
#### User Expectations

- The website:
    - functions as expected; for example, buttons are easy to identify, and behave like buttons.
    - is accessible and responsive.
    - is easy to navigate.
    - has an appropriate and appealing visual design that reinforces the purpose of the site.

#### User Stories

##### First time visitor goals
    
- “What is this website about?”
- “How do you play the game?”
- “What are the rules of the game?”
- "What can I win?"
        
##### Returning visitor goals
    
- “Will I be able to beat my score from the last time I played?”
    
##### Frequent visitor goals
    
- “I would like to play the game on my mobile device, while travelling”

#### User Personas

The website is designed to appeal to all demographics, but the following personas are meant to represent a range of potential users:

- User 1: Male, student, age 18-21.
- User 2: Female, works part-time, mother of young children, age 25-30.
- User 3: Male, works full-time, professional qualification, age 35-55.
- User 4: Female, retired, grandmother, age 60-80.

##### User 1

“As a student, I want something I can play during my journey to university, so that I’m not bored”

###### Acceptance Criteria

- The website is responsive and displays correctly on a mobile device.
- All messages are clearly displayed and easy to read on smaller screens.
    
###### Tasks

- Style a responsive website using Bootstrap and / or media queries.
- Display any system messages in a larger format.
    
##### User 2

“As a mother of two, I want an easy, quick game to play while looking after my children.”

###### Acceptance Criteria

- The website is quick to load.
- The game can be abandoned, if necessary.
    
###### Tasks

- Ensure the website has excellent load performance on Google Lighthouse.
- Add ability to navigate away from the game at any point. 

##### User 3

“As a project manager, I want a game that I can play to take my mind off my stressful job”

###### Acceptance Criteria

- Gameplay is streamlined and easy to understand.
- The game offers an easy distraction to daily life.
    
###### Tasks

- Add an FAQ page that explains the game and its rules.

##### User 4

“As a retired schoolteacher, I want a fun game that I can enjoy but also possibly use to teach my grand-children about numbers”

###### Acceptance Criteria

- The game has a visually interesting design.
- Cards and scores are displayed clearly and are easy to understand.
    
###### Tasks

- Implement a design that is bright and colourful.
- Display scores clearly on all screen sizes.
- Ensure cards are easy to see and understand.

### Scope

#### Existing Features

- General:

    - All pages are responsive. The layout changes to fit the screen size of the device.
    - The five cards stay in one row at all screen sizes. They become smaller on a small screen.
    - All pages use the same press sheet frame: crop marks and colour bars around the edge, as on a printer's sheet.
    - All controls work with a keyboard and show a visible focus state.
    - Each interactive target is at least 44px high.
    - The site loads no third-party CSS. The only third-party script is Google Analytics, and it loads only after the visitor accepts cookies.
    - Each page has Open Graph and Twitter card tags, with a 1200 x 630 share image, so a shared link shows a preview card.
    - The screenshots in this section come from the original design, unless the text says otherwise. The [Redesign](#redesign) section shows the current home page.

- Browser Tab:

    <details>
    <summary>Click to view the browser tab, showing the custom favicon</summary>

    ![Website favicon](assets/images/website-favicon.webp)
    </details>

    - This screenshot shows the original design.
    - A favicon helps users find the site among other tabs, and in a list of bookmarks or favourites.
    - The redesign replaces the favicon with a card face. A red HIGHER arrow sits above a cyan LOWER arrow, and a cyan plate prints out of register behind the card.
    - `favicon.svg` is the source. `favicon.ico` holds 16, 32 and 48 px copies for browsers that do not show SVG icons. `apple-touch-icon.png` is the 180 px icon for phone home screens.

- Header:

    <details>
    <summary>Click to view the desktop header</summary>

    ![Website desktop header](assets/images/website-desktop-header.webp)
    </details>
    <details>
    <summary>Click to view the mobile header</summary>

    ![Website mobile header](assets/images/website-mobile-header.webp)
    </details>

    - These screenshots show the original design.
    - The masthead shows the name of the game, HI | LO, in large black type with a red bar between the two words.
    - On the How to play page and the error page, the masthead is a link back to the game table.
    - The navigation contains two links:
        - Play: opens the game table (index.html).
        - How to play: opens the rules and questions page (faq.html).
    - A red underline shows the current page.
    - If the user opens a page that does not exist, the custom error page (404.html) opens. The navigation does not show a link to this page.

- Game status line:

    - The status line is below the navigation on the game table. It shows five cells:
        - Points: the points of the player, in red.
        - Wager: the wager for the current round.
        - Round: the current round, out of 10.
        - Card: the current card, out of 5.
        - Best: the best score that the device keeps.

- Footer:

    - The footer shows the copyright year and a link to the website of Dominic Francis.
    - On the game table and the How to play page, the footer also shows a legend of the three inks: black, red and cyan. Screens narrower than 760px do not show the legend.
    - The footer has no social media links. Hi-Lo has no social media accounts.

- Game table (index.html):

    <details>
    <summary>Click to view the game page, when starting a game</summary>

    ![Website game page](assets/images/game-page.webp)
    </details>

    - This screenshot shows the original design. The [Redesign](#redesign) section shows the current game table.
    - The home page is the game table. A new game starts when the page opens, so a visitor can play with one action.
    - The table shows five cards in a row. The first card is face up. The other four cards are face down.
    - The site draws each card face in code from the card code that the Deck of Cards API sends. The site does not use the card images of the API.
    - The card backs alternate between a red crosshatch and a cyan halftone, with a HI LO medal in the centre.
    - The current card is black, with a cyan plate printed slightly out of register behind it.
    - The question line tells the player what to do next. For example: "Round 1. Place your wager on the Six of Hearts."
    - A chip below the question shows whether Aces are high or low in the current round.
    - Before each round, the player enters a wager and selects Deal:
        - The wager must be a whole number from 1 to the points of the player.
        - Quick wager buttons fill in 10, 25, half of the points, or all of the points (All in).
        - If the wager is not valid, a message shows the permitted range.
    - After the Deal, the HIGHER (red) and LOWER (cyan) tabs replace the wager form in the same place.
    - The player can also use the keyboard: H or the Up arrow for higher, L or the Down arrow for lower. Touch screens do not show this keyboard hint.
    - The called card turns over in 3D. If the user selects reduced motion on their device, the card changes without the turn.
    - If the site cannot get the cards from the API, the table shows a message and a button to try again.

    <details>
    <summary>Click to view the game page, when winning a round</summary>

    ![Website game page when winning a round](assets/images/game-page-won-round.webp)
    </details>
    <details>
    <summary>Click to view the game page, when a round is lost</summary>

    ![Website game page when a round is lost](assets/images/game-page-lost-round.webp)
    </details>

    <details>
    <summary>Click to view the game page, when a round is a draw</summary>

    ![Website game page when a round is a draw](assets/images/game-page-drawn-round.webp)
    </details>

    - These screenshots show the original design, which showed results in a pop-up modal.
    - The result of each round now shows in the controls area, in the place of the HIGHER and LOWER tabs:
        - Four right calls win the round, and the player wins the wager.
        - One wrong call loses the round, and the player loses the wager.
        - A card of the same value is a draw. The points of the player do not change.
    - After each round, the player can deal the next round or select Cash out.
    - Cash out ends the game and shows the final points. Only a full game of 10 rounds can set a best score.

    <details>
    <summary>Click to view the game page, when reaching the penultimate round</summary>

    ![Website game page when reaching the penultimate round](assets/images/game-page-last-round.webp)
    </details>

    - This screenshot shows the original design.
    - After round 9, the button to continue says "Deal the last round".

    <details>
    <summary>Click to view the game page, when the game is completed</summary>

    ![Website game page when game completed](assets/images/game-page-completed.webp)
    </details>

    - This screenshot shows the original design.
    - After 10 rounds, the table shows the final points and the best score. If the final points are higher than the best score, the table shows "A new best score".
    - The best score stays on the device in `localStorage`, under the key `high-score`.
    - If the player has no points left, the game ends with the message "It's a Busted Flush!". The player can start again with 100 points.

    <details>
    <summary>Click to view the game page, when navigating away via any link in the header</summary>

    ![Website game page when navigating away](assets/images/abandon-game-page.webp)
    </details>

    <details>
    <summary>Click to view the game page, when leaving the game after any round, and before the end of a game</summary>

    ![Website game page when leaving or abandoning the game after any round, before the end of the game](assets/images/leave-game-page.webp)
    </details>

    - These screenshots show the original design.
    - If a game is in progress and the player selects the How to play link, a dialog asks "Leave the table?":
        - Leave: the player goes to the page of the link. The points of that game are lost. The best score stays.
        - Keep playing: the dialog closes, and the game continues.
    - This dialog is a native HTML `<dialog>` element. It is the only dialog on the site.
    - The browser tab displays the custom favicon and the title "HI | LO: the higher-or-lower card game".

- Old game page (game.html):

    - The game is now on the home page. game.html sends the user to index.html at once, so old links and bookmarks continue to work.

- How to play (faq.html):

    <details>
    <summary>Click to view the FAQ page</summary>

    ![Website FAQ page](assets/images/faq-page.webp)
    </details>

    - This screenshot shows the original design.
    - The How to play page explains the game in eight numbered rules.
    - Below the rules, five questions open and close in `<details>` elements:
        - Are Aces high or low?
        - Is there a minimum or maximum wager?
        - Can I stop part way through?
        - Where do the cards come from?
        - Is there anything to win?
    - The answer about Aces says that Aces are high or low at random in each round. This agrees with the game code. The original text said "each game".
    - A button at the bottom of the page, "Play your cards right", opens the game table.
    - The browser tab displays the custom favicon and the title "How to play HI | LO".

- Custom 404 (404.html):

    <details>
    <summary>Click to view the custom error page</summary>

    ![Website custom error page](assets/images/custom-404.webp)
    </details>

    - This screenshot shows the original design, with the stock photo.
    - If a user opens a page that does not exist, the custom error page opens.
    - It shows a drawn misprint card with the text 404, printed in red over a cyan copy that is out of register.
    - The heading says "You've been dealt a bad hand".
    - The button "Deal me back in" opens the game table.
    - The page does not go to another page automatically. The original page went to the home page after 15 seconds, which did not agree with WCAG 2.2.1 (Timing Adjustable).
    - The page uses root-relative paths, so its styles load at any depth of address.
    - The browser tab displays the custom favicon and the title "Page not found | HI | LO".

- Privacy and cookies (privacy.html):

    - The page tells the visitor what the site stores, which services receive data, and how to change the cookie choice.
    - It lists each cookie and each local storage item, with its purpose and how long it lasts.
    - A link to the page is in the footer of each page.

- Cookie consent:

    - On the first visit, a banner at the bottom of the screen asks the visitor to accept or reject analytics cookies.
    - Reject takes one click, the same as Accept.
    - Google Analytics loads only after Accept. With Reject, or no choice, it never loads and sets no cookies.
    - The "Cookie settings" button in each footer shows the banner again. A reject after an accept removes the Google Analytics cookies.
    - The choice is kept in local storage, under `hi-lo-cookie-consent`.
    - The site uses the Google Analytics measurement ID of dominicfrancis.co.uk. The reports for this site are filtered by host name.

- Dark mode:

    - The site follows the light or dark setting of the device.
    - The "Theme" button in each footer changes the mode by hand: Auto, then Light, then Dark. Auto follows the device again.
    - A picked theme is kept in local storage, under `hi-lo-theme`, and applies before the page draws.
    - In dark mode, the sheet is printed in reverse: a black flood with light type, rules and marks.
    - The cards stay white card stock, so their faces read the same in both modes.
    - Each text colour has a contrast of 5.98:1 or more in dark mode.

- No JavaScript:

    - The game needs JavaScript. When JavaScript is off, the game table shows a message that tells the visitor to turn it on.

#### Future Features

- Add the ability to play the classic version of higher-or-lower.
- Add the ability to play the switch version of higher-or-lower.
- Add the ability to play the premium version of higher-or-lower.
- Add ability for a player to create an account.
- Add ability to track and display multiple players' high scores.
- Expand site to include different card games.
- Allow players to place real wagers in a currency of their choice.

### Structure

#### User Flow Diagram

<details>
<summary>Click to view the user flow diagram</summary>

![User flow diagram](documentation/flowcharts/user-flow.webp)
</details>

User flow diagram of potential user-website interaction routes - optional pathways indicated by dashed lines.

#### Logic Flowchart

<details>
<summary>Click to view the gameplay logic flowchart</summary>

![Hi-Lo gameplay logic flowchart](documentation/flowcharts/game-logic.webp)
</details>

Flowchart explaining the logic behind the HI | LO game, and used to formulate the JavaScript code.

### Skeleton

The wireframes below record the original design, and the 2026 redesign replaced them.

#### Wireframes

Wireframe diagrams of my initial ideas:

##### Mobile

###### Home

<details>
<summary>Click to view the mobile home page wireframe</summary>

![Mobile home page wireframe](documentation/wireframes/mobile/mobile-home.webp)
</details>

###### Game

<details>
<summary>Click to view the mobile game page wireframe</summary>

![Mobile game page wireframe](documentation/wireframes/mobile/mobile-game.webp)
</details>

###### FAQ

<details>
<summary>Click to view the mobile FAQ page wireframe</summary>

![Mobile FAQ page wireframe](documentation/wireframes/mobile/mobile-faq.webp)
</details>

###### 404

<details>
<summary>Click to view the mobile custom error page wireframe</summary>

![Mobile custom error page wireframe](documentation/wireframes/mobile/mobile-404.webp)
</details>

##### Tablet

###### Home

<details>
<summary>Click to view the tablet home page wireframe</summary>

![Tablet home page wireframe](documentation/wireframes/tablet/tablet-home.webp)
</details>

###### Game

<details>
<summary>Click to view the tablet game page wireframe</summary>

![Tablet game page wireframe](documentation/wireframes/tablet/tablet-game.webp)
</details>

###### FAQ

<details>
<summary>Click to view the tablet FAQ page wireframe</summary>

![Tablet FAQ page wireframe](documentation/wireframes/tablet/tablet-faq.webp)
</details>

###### 404

<details>
<summary>Click to view the tablet custom error page wireframe</summary>

![Tablet custom error page wireframe](documentation/wireframes/tablet/tablet-404.webp)
</details>

##### Desktop

###### Home

<details>
<summary>Click to view the desktop home page wireframe</summary>

![Desktop home page wireframe](documentation/wireframes/desktop/desktop-home.webp)
</details>

###### Game

<details>
<summary>Click to view the desktop game page wireframe</summary>

![Desktop game page wireframe](documentation/wireframes/desktop/desktop-game.webp)
</details>

###### FAQ

<details>
<summary>Click to view the desktop FAQ page wireframe</summary>

![Desktop FAQ page wireframe](documentation/wireframes/desktop/desktop-faq.webp)
</details>

###### 404

<details>
<summary>Click to view the desktop custom error page wireframe</summary>

![Desktop custom error page wireframe](documentation/wireframes/desktop/desktop-404.webp)
</details>

### Surface

#### Colours

The redesign uses four inks, as on a printing press:

| Ink | Value | Use |
| --- | --- | --- |
| Stock White | #FFFFFF | The page, the card faces, inputs and the dialog. |
| Press Black | #111111 | All text, rules, borders, focus rings and crop marks. |
| Process Red | #D7262E | The HIGHER and Deal tabs, the Points figure, the current page underline, hearts and diamonds. |
| Process Cyan | #00A3DA | The LOWER tab, the halftone card back, the plate behind the current card and the Aces chip. |

- Press Red (#B51D24) is the hover shade of Process Red. It is also the colour of the wager error message.
- Deep Cyan (#008CBC) is the hover shade of the LOWER tab.
- Red on Ink (#FF5A5F) shows red suits on the black current card.
- Tints of 75, 50 and 25 percent show only in the colour bars.

<details>
<summary>Click to view the original colour scheme</summary>

![Website colour scheme](assets/images/website-colours.webp)

</details>

- The original colours came from the Sarah Renae Clarke Colour Catalogue (Volume 2), card 406. The redesign does not use them.

#### Typography

The site uses two sans-serif fonts. Both are self-hosted in `assets/fonts/` as variable woff2 files, so the site sends no requests to Google Fonts:

- [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) (weights 700 to 900): the masthead, headings, numbers, card ranks and the HIGHER and LOWER tabs.
- [Archivo](https://fonts.google.com/specimen/Archivo) (weights 400 to 700): labels and running text.

Each font has a latin file and a latin-ext file. The pages preload the latin files.

Both fonts use the SIL Open Font License 1.1. The licence texts are in `assets/fonts/OFL-BigShouldersDisplay.txt` and `assets/fonts/OFL-Archivo.txt`, and they ship with the fonts.

The original design used Montserrat, Lora and Hind Madurai from Google Fonts. The redesign removed them.

#### Media

- The site draws all card faces, card backs and the 404 misprint card in HTML, CSS and inline SVG.
- The site does not use the card images of the Deck of Cards API.
- The site uses no photographs. The original 404 page used a stock photo from [Deposit Photos](https://depositphotos.com/). The redesign removed it.

#### Content

All website copy has been written by myself.

## Testing

- The Jest suite has 3 suites and 45 tests. All tests pass.
- Run the tests with `npm test`.
- The redesign changed some of the behaviour that the manual tests record. TESTING.md marks each changed test.
- Please refer to [TESTING.md](TESTING.md) for details.

## Technologies Used

- [HTML](https://en.wikipedia.org/wiki/HTML), [CSS](https://en.wikipedia.org/wiki/CSS), and [JavaScript.](https://en.wikipedia.org/wiki/JavaScript) - for website structure / interactivity.
- [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) and [Archivo](https://fonts.google.com/specimen/Archivo) - for all fonts, self-hosted.
- [Google Chrome Developer Tools](https://developer.chrome.com/docs/devtools/) - for troubleshooting / testing (including for [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) performance reports).
- [Deck of Cards - An API](https://www.deckofcardsapi.com/) - for obtaining the deck of cards.
- [Jest](https://jestjs.io/) - for automated testing of the JavaScript.
- [GitHub](https://github.com/) - for version control.
- [Amazon S3](https://aws.amazon.com/s3/) and [Amazon CloudFront](https://aws.amazon.com/cloudfront/) - for website hosting.
- [GitHub Actions](https://github.com/features/actions) - for automated deployment.
- [Visual Studio Code](https://code.visualstudio.com/) - for local coding.
- [Markdown](https://en.wikipedia.org/wiki/Markdown) - for formatting all documentation.
- [Google Chrome](https://www.google.co.uk/chrome/) - for website preview / testing.
- [Microsoft Edge](https://www.microsoft.com/en-gb/edge/) - for website preview / testing.
- [Firefox](https://www.mozilla.org/en-GB/firefox/new/) - for website preview / testing.
- [Opera](https://www.opera.com/) - for website preview / testing.
- [Safari](https://www.apple.com/uk/safari/) - for website preview / testing and mobile screenshots (using an iPad Pro (12.9-inch) (2nd generation)).
- [W3C HTML Checker](https://validator.w3.org/) - for checking HTML code.
- [W3C CSS Checker](https://jigsaw.w3.org/css-validator/) - for checking CSS code.
- [JSHint](https://jshint.com/) - for checking JavaScript code.
- [Web Accessibility Evaluation Tool (WAVE)](https://wave.webaim.org/) - for checking website accessibility.
- [Responsive Web Design Checker](https://responsivedesignchecker.com/) - for checking website responsiveness.
- [To WebP](https://towebp.io/) - for converting all images to webp format.
- [Favicon Generator](https://favicon.io/favicon-converter/) - for generating the website favicon.
- [GitHub Pages](https://pages.github.com/) - for the original website hosting.
- [Gitpod](https://gitpod.io/) - for online coding during the original build.
- [Figma](https://www.figma.com/) - for flow diagram / flowchart / wireframe design.
- [Website Mockup Generator](https://websitemockupgenerator.com/) - for a preview of the site on different devices.
- [GoFullPage](https://gofullpage.com/) - for exporting full-size web page previews (this does not include Firefox, which does not support it).
- [Microsoft Photos](https://apps.microsoft.com/detail/9wzdncrfjbh4?hl=en-gb&gl=US) - for image editing.
- [Affinity Photo 2](https://affinity.serif.com/en-gb/photo/) - for image editing.
- [Diffchecker](https://www.diffchecker.com/) - for comparing JavaScript code.

The original build used these libraries and resources. The redesign removed them:

- [Bootstrap](https://en.wikipedia.org/wiki/Bootstrap_(front-end_framework)) - for layout / some styling.
- [Google Fonts](https://fonts.google.com/) - for all fonts.
- [FontAwesome](https://fontawesome.com/) - for all icons.
- [CSS Tools: Reset CSS](https://meyerweb.com/eric/tools/css/reset/) - for addressing browser inconsistencies.
- [Deposit Photos](https://depositphotos.com/) - for the [Devastated gambler man...](https://depositphotos.com/photo/devastated-gambler-man-losing-lot-money-playing-poker-casino-gambling-439339268.html) image used on the 404.html page.
- [Sarah Renae Clarke's Colour Catalogue V2](https://sarahrenaeclark.com/color-palettes/) - for website colours.
- [Font Joy](https://fontjoy.com/) - for font pairing inspiration.

## Deployment

### Amazon S3 and CloudFront

The site is deployed to an Amazon S3 bucket in the `eu-west-2` region and served through an Amazon CloudFront distribution at [hi-lo.dominicfrancis.co.uk](https://hi-lo.dominicfrancis.co.uk).

The bucket is `portfolio-dominicfrancis`. It holds more than one site. Each site has its own folder, and this site uses the folder `hi-lo`. CloudFront reads that folder through an origin path. Thus the address of each page stays the same.

Deployment is automated. Every push to the main branch that touches an HTML file, anything under `assets/`, `build.sh`, or the workflow file itself triggers the `Deploy site` GitHub Actions workflow, which runs `./build.sh --deploy --yes`.

- `build.sh` copies the pages in its allowlist into a `deploy/` folder: `index.html`, `game.html`, `faq.html`, `privacy.html`, `404.html`, `robots.txt` and `sitemap.xml`. Nothing outside that allowlist can reach the site folder.
- `build.sh` does not copy the Jest tests in `assets/scripts/tests/`.
- `build.sh` copies an image from `assets/images/` only when a page, the stylesheet or a script names it. The README screenshots stay in the repository only.
- `build.sh` makes a hash from the content of the shipped asset files. It copies the assets into `deploy/assets/<hash>/`, for example `deploy/assets/3f9a1c2b7e/`.
- `build.sh` then changes each asset path in the HTML files to point to that hash folder.
- Assets upload first, with a one-year immutable cache header.
- When an asset changes, the hash changes, so the asset gets a new address. A browser or CloudFront cannot serve an old copy of the CSS or JavaScript after a deploy.
- HTML uploads last, with a `no-cache` header, so a page is never live while referencing an asset that has not finished uploading.
- A CloudFront invalidation is not necessary. The script prints the command to use if a page looks out of date.

GitHub Actions authenticates to AWS using OpenID Connect, so no access keys are stored in the repository. The IAM role it assumes is defined as CloudFormation in `infra/deploy-role.yaml`, and is scoped to this site's folder and that one distribution, trusting only the main branch of this repository. The role cannot read or delete the folder of another site.

To deploy manually from a local machine, with the AWS CLI installed and configured:

```
./build.sh --deploy
```

The script prompts for confirmation before it writes anything to the bucket.

### Security headers

CloudFront adds security headers to each response. The headers come from a response headers policy. The policy is in the CloudFormation stack `hi-lo-card-game-security-headers`, in `us-east-1`. The template is `infra/security-headers.yaml`. A response headers policy has no cost.

The policy sends these headers:

- `Strict-Transport-Security`, for one year. It does not include subdomains, because the parent domain holds other sites.
- `Content-Security-Policy`. Scripts, styles, fonts and images come from this site. The two exceptions are the Deck of Cards API and Google Analytics.
- `X-Content-Type-Options: nosniff`.
- `X-Frame-Options: DENY`. No other site can show the game in a frame.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy`. It turns off the camera, the microphone, location and other device features.

The template has the parameter `CspMode`:

- `report-only` sends `Content-Security-Policy-Report-Only`. The browser reports problems in the console, but blocks nothing.
- `enforce` sends `Content-Security-Policy`. The browser blocks anything that the policy does not allow.

To change the policy:

1. Edit `infra/security-headers.yaml`.
2. Run `cfn-lint infra/security-headers.yaml`.
3. Deploy the stack:

```bash
aws cloudformation deploy --region us-east-1 --stack-name hi-lo-card-game-security-headers --template-file infra/security-headers.yaml --parameter-overrides CspMode=enforce
```

4. Wait for the message "Successfully created/updated stack".

The policy is attached to the default cache behaviour of distribution `E3BVAHCA09RLS3`. The distribution is not in a CloudFormation stack, so the attachment was made one time with `aws cloudfront update-distribution`. A change to the stack does not change the attachment.

To remove the headers in an emergency, remove `ResponseHeadersPolicyId` from the default cache behaviour of the distribution.

### GitHub Pages (original deployment)

The site was originally deployed using GitHub Pages, as follows:

- Open the repository > 'Settings'.
- On the left, under 'Code and automation', click 'Pages'.
- On the right section, under 'Build and deployment' and 'Source', click to select 'Deploy from a branch'.
- Under 'Branch', click to select the main branch.
- Click 'Save'.

![Deploying to GitHub Pages](assets/images/github-pages-deployment.webp)

### Forks

To make changes to a repository, without affecting the original copy, you can fork (duplicate) it:

- Open the repository.
- To the right of the page, click the 'Fork' button.
- You can then open this repository in the IDE of your choice, and make your own changes.

![How to fork a repository](assets/images/github-fork-deployment.webp)

### Local Clones

To deploy the project on your own computer you can clone it:

- Open the repository, and click the '<> Code' button.
- On 'Local', select your preferred cloning method, and copy the link.
- Open a prompt in your chosen IDE.
- Navigate to the destination directory, and then enter `git clone`, paste the copied string, and hit 'Enter'.

![Deploy a clone](assets/images/local-cloning-process.webp)

## Credits and References

The Bootstrap modal entries below relate to the original design. The redesign does not use Bootstrap modals.

- [Duckett, J. (2011) HTML & CSS Design and Build Websites](https://htmlandcssbook.com/) - Indianapolis: John Wiley & Sons, Inc.
- [Duckett, J. (2014) JavaScript and jQuery Interactive Front-End Web Development](https://javascriptbook.com/) - Indianapolis: John Wiley & Sons, Inc.
- [How to create a copyright symbol](https://blog.hubspot.com/website/html-code-copyright) - for the footer copyright symbol.
- [Displaying the current year](https://sysadminsage.com/javascript-get-current-year/) - for displaying the current copyright year in the footer.
- [Generate a random boolean value](https://stackoverflow.com/questions/36756331/js-generate-random-boolean) - for assigning aces high or low.
- [How to set a favicon in GitHub Pages](https://stackoverflow.com/questions/35037482/favicon-with-github-pages) - for setting a GitGub Pages favicon.
- [Modal](https://getbootstrap.com/docs/5.0/components/modal/) - for generating a Bootstrap modal.
- [Bootstrap 5 Modal](https://www.w3schools.com/bootstrap5/bootstrap_modal.php) - for Bootstrap pop-up modal dialogs.
- [Element: insertAdjacentHTML() method](https://developer.mozilla.org/en-US/docs/Web/API/Element/insertAdjacentHTML) - for adding modal dialogs to pages.
- [HTML DOM Element remove()](https://www.w3schools.com/jsref/met_element_remove.asp) - for removing modal dialogs from pages.
- [try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch) - for testing calls to the API.
- [Julia Konovalova's example of Try / Catch.](https://github.com/IuliiaKonovalova/flash_cards/blob/main/assets/js/grammar_quiz.js)
- [localStorage in JavaScript: A complete guide.](https://blog.logrocket.com/localstorage-javascript-complete-guide/)
- [Extracting numbers from localStorage as numbers](https://stackoverflow.com/questions/40005108/extracting-numbers-from-localstorage-as-numbers) - how to convert localStorage values into numbers.

## Acknowledgements

- Extra special thanks to Andrew Parton, for his coding advice and support.
- Thanks to my mentor, Juliia Konovalova, for her coding advice.