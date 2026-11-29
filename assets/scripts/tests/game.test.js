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
