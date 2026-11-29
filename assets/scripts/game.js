// Variable declarations
// Playing card codes from https://www.deckofcardsapi.com/, adding numeric values for use in the game
let cardsObject = {
  cardAC: 1,
  card2C: 2,
  card3C: 3,
  card4C: 4,
  card5C: 5,
  card6C: 6,
  card7C: 7,
  card8C: 8,
  card9C: 9,
  card0C: 10,
  cardJC: 11,
  cardQC: 12,
  cardKC: 13,
  cardAD: 1,
  card2D: 2,
  card3D: 3,
  card4D: 4,
  card5D: 5,
  card6D: 6,
  card7D: 7,
  card8D: 8,
  card9D: 9,
  card0D: 10,
  cardJD: 11,
  cardQD: 12,
  cardKD: 13,
  cardAH: 1,
  card2H: 2,
  card3H: 3,
  card4H: 4,
  card5H: 5,
  card6H: 6,
  card7H: 7,
  card8H: 8,
  card9H: 9,
  card0H: 10,
  cardJH: 11,
  cardQH: 12,
  cardKH: 13,
  cardAS: 1,
  card2S: 2,
  card3S: 3,
  card4S: 4,
  card5S: 5,
  card6S: 6,
  card7S: 7,
  card8S: 8,
  card9S: 9,
  card0S: 10,
  cardJS: 11,
  cardQS: 12,
  cardKS: 13,
};

// Game constants
const ROUNDS_PER_GAME = 10;
const API = "https://www.deckofcardsapi.com/api/deck";
const FLIP_MS = 520;

// Names used in prompts and in the accessible label of each card
const RANK_NAMES = {
  A: "Ace", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six", 7: "Seven",
  8: "Eight", 9: "Nine", 0: "Ten", J: "Jack", Q: "Queen", K: "King",
};
const SUIT_NAMES = { H: "Hearts", D: "Diamonds", S: "Spades", C: "Clubs" };

// A card code from the API: a rank (A, 2-9, 0 for ten, J, Q, K) then a suit
const CARD_CODE = /^[A2-90JQK][HDSC]$/;
const CARDS_PER_ROUND = 5;

// Pip positions (x%, y%) inside the pip field of each number card.
// Each value names a class in styles.css (px-50, py-33), so the page needs no inline styles.
// 17, 33, 67 and 83 stand for sixths and thirds of the field.
const PIP_LAYOUTS = {
  2: [[50, 0], [50, 100]],
  3: [[50, 0], [50, 50], [50, 100]],
  4: [[0, 0], [100, 0], [0, 100], [100, 100]],
  5: [[0, 0], [100, 0], [50, 50], [0, 100], [100, 100]],
  6: [[0, 0], [100, 0], [0, 50], [100, 50], [0, 100], [100, 100]],
  7: [[0, 0], [100, 0], [50, 25], [0, 50], [100, 50], [0, 100], [100, 100]],
  8: [[0, 0], [100, 0], [50, 25], [0, 50], [100, 50], [50, 75], [0, 100], [100, 100]],
  9: [[0, 0], [100, 0], [0, 33], [100, 33], [50, 50], [0, 67], [100, 67], [0, 100], [100, 100]],
  0: [[0, 0], [100, 0], [50, 17], [0, 33], [100, 33], [0, 67], [100, 67], [50, 83], [0, 100], [100, 100]],
};

// Game state
let deckUrl = ""; // Current API deck_id
let dealtCards = null;
let currentCardIndex = 0;
let playerPoints = 100;
let highScore = 0;
let playerWager = 0;
let acesValue = "";
let roundCount = 0;
let hiLoChoice = "";
let correctGuesses = 0;
let gameEnded = false;
let busy = false;

// Page elements, found once by initTable()
let ui = {};

/**
 * Decide whether Aces are high or low
 * and send value to amendCardsObject
 */
function decideAces() {
  const acesResult = Math.random() < 0.5 ? "HIGH" : "LOW";
  acesValue = acesResult;
  amendCardsObject(acesResult);
}

/**
 * Give the numeric value an Ace takes for a round
 */
function aceValueFor(result) {
  return result === "HIGH" ? 14 : 1;
}

/**
 * Update all Aces in the card array
 * to match the current round's Ace value
 */
function amendCardsObject(result) {
  const value = aceValueFor(result);
  cardsObject.cardAC = value;
  cardsObject.cardAD = value;
  cardsObject.cardAH = value;
  cardsObject.cardAS = value;
}

/**
 * Decide whether a wager is allowed.
 * It must be a number from 1 to the player's points
 */
function isValidWager(wagerAmount, points) {
  return !isNaN(wagerAmount) && wagerAmount >= 1 && wagerAmount <= points;
}

/**
 * Number of correct guesses needed to win a round
 */
const GUESSES_TO_WIN = 4;

/**
 * Compare the two cards against the player's choice.
 * Returns "correct", "wrong" or "draw"
 */
function judgeGuess(prevValue, currValue, choice) {
  if (currValue === prevValue) {
    return "draw";
  }
  if (currValue > prevValue) {
    return choice === "Higher" ? "correct" : "wrong";
  }
  return choice === "Lower" ? "correct" : "wrong";
}

/**
 * Decide whether the round is won.
 * The round is won on the fourth correct guess only
 */
function roundIsWon(correct) {
  return correct === GUESSES_TO_WIN;
}

/**
 * Name the next action for the current game state.
 * Returns "gameOver", "drawCards", "finalRound",
 * "noPoints", or "none" when nothing is due
 */
function nextGameState(ended, remaining, points) {
  if (ended) {
    return "gameOver";
  }
  if (remaining > 7 && remaining <= 47 && points > 0) {
    return "drawCards";
  }
  if (remaining === 7 && points > 0) {
    return "finalRound";
  }
  if (points <= 0) {
    return "noPoints";
  }
  return "none";
}

/**
 * Work out the high score after a finished game.
 * Reports the score to show and whether it beat the stored one
 */
function resolveHighScore(storedScore, points) {
  const previous = storedScore ? +storedScore : 0;
  const improved = points > previous;
  return {
    highScore: improved ? points : previous,
    improved: improved
  };
}

/**
 * Read and write the stored high score.
 * Storage can be blocked, so both calls fail quietly
 */
function readHighScore() {
  try {
    return localStorage.getItem("high-score");
  } catch (error) {
    return null;
  }
}

function writeHighScore(points) {
  try {
    localStorage.setItem("high-score", points);
  } catch (error) {
    // The score still shows for this visit
  }
}

/**
 * Check that a card code from the API is one this page can draw.
 * The code goes into page markup, so nothing else gets through
 */
function isValidCardCode(code) {
  return typeof code === "string" && CARD_CODE.test(code);
}

/**
 * Check a draw reply from the API: five cards, each with a valid code
 */
function isValidHand(reply) {
  return Boolean(reply) && Array.isArray(reply.cards) &&
    reply.cards.length === CARDS_PER_ROUND &&
    reply.cards.every(card => card && isValidCardCode(card.code));
}

/**
 * Name a card from its API code, for example "QS" is "Queen of Spades"
 */
function cardName(code) {
  return `${RANK_NAMES[code[0]]} of ${SUIT_NAMES[code[1]]}`;
}

/**
 * Build the markup of one printed card face from its API code
 */
function faceMarkup(code) {
  const rank = code[0];
  const suit = code[1];
  const label = rank === "0" ? "10" : rank;
  const suitUse = `<svg class="suit" aria-hidden="true"><use href="#suit-${suit}"/></svg>`;
  const index = `<span class="idx"><b>${label}</b>${suitUse}</span>`;
  let body;
  if (rank === "J" || rank === "Q" || rank === "K") {
    body = `<span class="court"><b>${label}</b>${suitUse}</span>`;
  } else if (rank === "A") {
    body = `<span class="ace">${suitUse}</span>`;
  } else {
    const pips = PIP_LAYOUTS[rank].map(([x, y]) =>
      `<span class="pip px-${x} py-${y}${y > 50 ? " pip-flip" : ""}">${suitUse}</span>`
    ).join("");
    body = `<span class="pips">${pips}</span>`;
  }
  const compact = `<span class="compact"><b>${label}</b>${suitUse}</span>`;
  return `${index}${body}${index.replace('class="idx"', 'class="idx idx-flip"')}${compact}`;
}

/**
 * Show one control panel and hide the others
 */
function showPanel(name) {
  ["loading", "wager", "call", "result"].forEach(panel => {
    ui.panels[panel].hidden = panel !== name;
  });
  document.body.dataset.state = name;
}

/**
 * Print a new value into a stat, with a short ink settle when it changes
 */
function inkSettle(element, value) {
  if (element.textContent === String(value)) {
    return;
  }
  element.textContent = value;
  element.classList.remove("ink-settle");
  void element.offsetWidth; // Restart the animation
  element.classList.add("ink-settle");
}

/**
 * Refresh the slug line of game statistics
 */
function displayStats() {
  inkSettle(ui.points, playerPoints);
  inkSettle(ui.wager, playerWager);
  ui.round.textContent = roundCount;
  ui.card.textContent = dealtCards ? currentCardIndex + 1 : 0;
  ui.best.textContent = highScore;
  ui.aces.textContent = acesValue;
  ui.acesChip.hidden = !acesValue;
}

/**
 * Set the caption, label and highlight of every card slot
 */
function markSlots() {
  ui.slots.forEach((slot, index) => {
    const isUp = index <= currentCardIndex;
    const state = document.body.dataset.state;
    const isNext = index === currentCardIndex + 1 && (state === "call" || state === "wager");
    let caption = "Face down";
    if (index === 0) {
      caption = "Your card";
    } else if (isUp) {
      caption = "Turned";
    }
    if (isNext) {
      caption = "Next";
    }
    slot.querySelector(".cap-text").textContent = caption;
    slot.classList.toggle("is-live", index === currentCardIndex);
    slot.classList.toggle("is-next", isNext && state === "call");
    slot.classList.toggle("is-down", !isUp && !isNext);
    slot.setAttribute("aria-label", isUp && dealtCards
      ? `Card ${index + 1}: ${cardName(dealtCards.cards[index].code)}`
      : `Card ${index + 1}: face down`);
  });
}

/**
 * Turn every card face down without animation, ready for a new round
 */
function initialView() {
  ui.slots.forEach(slot => {
    const card = slot.querySelector(".card");
    card.classList.add("no-anim");
    card.classList.remove("is-up");
  });
  void ui.slots[0].offsetWidth; // Apply the face-down state before animation returns
  ui.slots.forEach(slot => slot.querySelector(".card").classList.remove("no-anim"));
}

/**
 * Turn a card face up on its die line
 */
function flipCard(cardIndex) {
  const slot = ui.slots[cardIndex];
  slot.querySelector(".front").innerHTML = faceMarkup(dealtCards.cards[cardIndex].code);
  slot.querySelector(".front").classList.toggle("ink-red", /[HD]$/.test(dealtCards.cards[cardIndex].code));
  slot.querySelector(".card").classList.add("is-up");
}

/**
 * Show a short message in place of the game controls
 */
function showResult(title, text, primaryLabel, onPrimary, secondaryLabel, onSecondary) {
  ui.resultTitle.textContent = title;
  ui.resultText.textContent = text;
  ui.resultPrimary.textContent = primaryLabel;
  ui.resultPrimary.onclick = onPrimary;
  ui.resultSecondary.hidden = !secondaryLabel;
  ui.resultSecondary.textContent = secondaryLabel || "";
  ui.resultSecondary.onclick = onSecondary || null;
  showPanel("result");
  markSlots();
  ui.resultPrimary.focus({ preventScroll: true });
}

/**
 * Report a failed request to the Deck of Cards API
 */
function connectionError(retry) {
  ui.prompt.textContent = "The dealer can't reach the deck";
  showResult(
    "No cards came back",
    "Check your connection, then try again.",
    "Try again",
    retry
  );
}

/**
 * Shuffle a new deck and start a new game
 * (via API call to https://www.deckofcardsapi.com)
 */
async function shuffleCards() {
  showPanel("loading");
  ui.prompt.textContent = "Shuffling the deck";
  try {
    const shuffleReply = await fetch(`${API}/new/shuffle/`);
    if (!shuffleReply.ok) {
      throw new Error(shuffleReply.statusText);
    }
    const cardDeck = await shuffleReply.json();
    // The deck id goes into the next request URL, so accept letters and digits only
    if (!cardDeck || !/^[a-z0-9]+$/i.test(cardDeck.deck_id)) {
      throw new Error("The shuffle reply did not hold a valid deck id");
    }
    deckUrl = cardDeck.deck_id;
    playerPoints = 100;
    playerWager = 0;
    roundCount = 0;
    gameEnded = false;
    dealtCards = null;
    acesValue = "";
    displayStats();
    drawCards();
  } catch (error) {
    console.error("Fetch error:", error);
    connectionError(shuffleCards);
  }
}

/**
 * Draw five cards for the next round and turn the player's card
 * (via API call to https://www.deckofcardsapi.com)
 */
async function drawCards(lastRound) {
  showPanel("loading");
  ui.prompt.textContent = "Dealing the next round";
  try {
    const drawReply = await fetch(`${API}/${deckUrl}/draw/?count=5`);
    if (!drawReply.ok) {
      throw new Error(drawReply.statusText);
    }
    const reply = await drawReply.json();
    if (!isValidHand(reply)) {
      throw new Error("The draw reply did not hold five valid cards");
    }
    dealtCards = reply;
    initialView();
    currentCardIndex = 0;
    correctGuesses = 0;
    playerWager = 0;
    roundCount++;
    decideAces();
    displayStats();
    flipCard(0);
    getWager(lastRound);
  } catch (error) {
    console.error("Fetch error:", error);
    connectionError(() => drawCards(lastRound));
  }
}

/**
 * Ask for the wager on the player's card
 */
function getWager(lastRound) {
  const opener = lastRound ? "Last round of the deck." : `Round ${roundCount}.`;
  ui.prompt.innerHTML = `${opener} Place your wager on the <em>${cardName(dealtCards.cards[0].code)}</em>.`;
  ui.wagerInput.max = playerPoints;
  ui.wagerMax.textContent = playerPoints;
  ui.wagerInput.value = "";
  ui.wagerError.textContent = "";
  ui.wagerInput.removeAttribute("aria-invalid");
  showPanel("wager");
  markSlots();
  ui.wagerInput.focus({ preventScroll: true });
}

/**
 * Handle Wager Submissions
 */
function handleWagerSubmit(event) {
  event.preventDefault();
  const wagerAmount = +ui.wagerInput.value;
  if (ui.wagerInput.value === "" || !isValidWager(wagerAmount, playerPoints) || !Number.isInteger(wagerAmount)) {
    ui.wagerError.textContent = `Enter a whole number from 1 to ${playerPoints}.`;
    ui.wagerInput.setAttribute("aria-invalid", "true");
    ui.wagerInput.focus({ preventScroll: true });
    return;
  }
  playerWager = wagerAmount;
  displayStats();
  playerChoice();
}

/**
 * Fill the wager box from a quick wager button
 */
function quickWager(event) {
  const choice = event.currentTarget.dataset.wager;
  let amount = +choice;
  if (choice === "half") {
    amount = Math.max(1, Math.floor(playerPoints / 2));
  } else if (choice === "all") {
    amount = playerPoints;
  }
  ui.wagerInput.value = Math.min(amount, playerPoints);
  ui.wagerError.textContent = "";
  ui.wagerInput.removeAttribute("aria-invalid");
  ui.wagerSubmit.focus({ preventScroll: true });
}

/**
 * Ask whether the next card is higher or lower
 */
function playerChoice() {
  const current = dealtCards.cards[currentCardIndex].code;
  ui.prompt.innerHTML = `Is card ${currentCardIndex + 2} higher or lower than the <em>${cardName(current)}</em>?`;
  showPanel("call");
  markSlots();
  displayStats();
  ui.higherBtn.focus({ preventScroll: true });
}

/**
 * Turn the next card for the player's call, then judge it
 */
function makeCall(choice) {
  if (busy || document.body.dataset.state !== "call") {
    return;
  }
  busy = true;
  hiLoChoice = choice;
  flipCard(currentCardIndex + 1);
  const wait = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : FLIP_MS;
  setTimeout(() => {
    busy = false;
    calculateOutcome();
  }, wait);
}

/**
 * Calculate whether the player's call was correct
 */
function calculateOutcome() {
  const prevCard = cardsObject["card" + dealtCards.cards[currentCardIndex].code];
  const currCard = cardsObject["card" + dealtCards.cards[currentCardIndex + 1].code];
  const turned = cardName(dealtCards.cards[currentCardIndex + 1].code);
  currentCardIndex++;
  const verdict = judgeGuess(prevCard, currCard, hiLoChoice);
  if (verdict === "correct") {
    correctGuesses += 1;
    if (roundIsWon(correctGuesses)) {
      playerPoints += playerWager;
      continueGame("win", turned);
    } else {
      playerChoice();
    }
  } else if (verdict === "draw") {
    continueGame("draw", turned);
  } else {
    playerPoints -= playerWager;
    continueGame("lose", turned);
  }
}

/**
 * Report the end of a round and offer the next one
 */
function continueGame(status, turned) {
  displayStats();
  if (roundCount === ROUNDS_PER_GAME) {
    gameEnded = true;
    decideGameState();
    return;
  }
  if (playerPoints <= 0) {
    noPoints();
    return;
  }
  const lastNext = dealtCards.remaining === 7;
  const nextLabel = lastNext ? "Deal the last round" : `Deal round ${roundCount + 1}`;
  const messages = {
    win: ["You played your cards right", `Four right in a row. You win ${playerWager} points.`],
    lose: ["You've been dealt a bad hand", `The ${turned} went the other way. You lose ${playerWager} points.`],
    draw: ["It's a stand-off", `The ${turned} is a match. Your ${playerWager} points stay with you.`],
  };
  ui.prompt.textContent = `Round ${roundCount} of ${ROUNDS_PER_GAME} is over`;
  showResult(messages[status][0], messages[status][1], nextLabel, decideGameState, "Cash out", displayScore);
}

/**
 * Determine game state to decide next action
 */
function decideGameState() {
  const next = nextGameState(gameEnded, dealtCards.remaining, playerPoints);
  if (next === "gameOver") {
    gameOver();
  } else if (next === "drawCards") {
    drawCards(false);
  } else if (next === "finalRound") {
    finalRound();
  } else if (next === "noPoints") {
    noPoints();
  }
}

/**
 * Deal the last round of the deck
 */
function finalRound() {
  drawCards(true);
}

/**
 * Show the final score after ten rounds and keep the best score
 */
function gameOver() {
  const scoreResult = resolveHighScore(readHighScore(), playerPoints);
  highScore = scoreResult.highScore;
  if (scoreResult.improved) {
    writeHighScore(playerPoints);
  }
  gameEnded = true;
  displayStats();
  ui.prompt.textContent = "That's the whole deck";
  showResult(
    scoreResult.improved ? "A new best score" : "Game over",
    `You finished ten rounds with ${playerPoints} points. Your best is ${highScore}.`,
    "Play again",
    shuffleCards
  );
}

/**
 * Show the score when the player cashes out early
 */
function displayScore() {
  gameEnded = true;
  ui.prompt.textContent = "You left the table";
  showResult(
    "Thanks for playing",
    `You cashed out with ${playerPoints} points. Only a full ten rounds can set a best score.`,
    "New game",
    shuffleCards
  );
}

/**
 * End the game if the player has no points
 */
function noPoints() {
  gameEnded = true;
  ui.prompt.textContent = "Out of points";
  showResult(
    "It's a Busted Flush!",
    "You can't play without points. A new game starts you on 100.",
    "Start over",
    shuffleCards
  );
}

/**
 * Leave the table and go to the specified URL
 */
function leaveGame(url) {
  window.location.href = url || "index.html";
}

/**
 * Ask before a link takes the player away from a game in progress
 */
function confirmLeave(event) {
  if (gameEnded || roundCount === 0 || typeof ui.leaveDialog.showModal !== "function") {
    return;
  }
  event.preventDefault();
  const url = event.currentTarget.href;
  ui.leaveDialog.returnValue = "";
  ui.leaveDialog.onclose = () => {
    if (ui.leaveDialog.returnValue === "leave") {
      leaveGame(url);
    }
  };
  ui.leaveDialog.showModal();
}

/**
 * Call higher or lower from the keyboard
 */
function handleKeys(event) {
  if (event.target.closest("input, textarea, dialog") || event.altKey || event.ctrlKey || event.metaKey) {
    return;
  }
  const key = event.key.toLowerCase();
  if (key === "h" || key === "arrowup") {
    event.preventDefault();
    makeCall("Higher");
  } else if (key === "l" || key === "arrowdown") {
    event.preventDefault();
    makeCall("Lower");
  }
}

/**
 * Find the page elements, attach the controls and start a game
 */
function initTable() {
  const byId = id => document.getElementById(id);
  ui = {
    slots: Array.from(document.querySelectorAll(".cards .slot")),
    prompt: byId("prompt"),
    points: byId("points-info"),
    wager: byId("wager"),
    round: byId("round-info"),
    card: byId("card-info"),
    best: byId("best-info"),
    aces: byId("aces-info"),
    acesChip: byId("aces-chip"),
    panels: {
      loading: byId("panel-loading"),
      wager: byId("panel-wager"),
      call: byId("panel-call"),
      result: byId("panel-result"),
    },
    wagerInput: byId("wager-amount"),
    wagerMax: byId("wager-max"),
    wagerError: byId("wager-error"),
    wagerSubmit: byId("wager-submit"),
    higherBtn: byId("higher-button"),
    lowerBtn: byId("lower-button"),
    resultTitle: byId("result-title"),
    resultText: byId("result-text"),
    resultPrimary: byId("result-primary"),
    resultSecondary: byId("result-secondary"),
    leaveDialog: byId("leave-dialog"),
  };
  highScore = resolveHighScore(readHighScore(), 0).highScore;
  ui.panels.wager.addEventListener("submit", handleWagerSubmit);
  document.querySelectorAll("[data-wager]").forEach(btn => btn.addEventListener("click", quickWager));
  ui.higherBtn.addEventListener("click", () => makeCall("Higher"));
  ui.lowerBtn.addEventListener("click", () => makeCall("Lower"));
  document.querySelectorAll(".leave-link").forEach(link => link.addEventListener("click", confirmLeave));
  document.addEventListener("keydown", handleKeys);
  displayStats();
  shuffleCards();
}

if (typeof document !== "undefined" && document.getElementById("table")) {
  initTable();
}

// Exported for Jest. Guarded so the browser never dereferences `module`.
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
