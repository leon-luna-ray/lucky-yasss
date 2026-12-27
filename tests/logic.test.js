import { describe, expect, it } from 'vitest';
import { emojis } from '../src/utils/emojis';
import { createRound, flipCard, isWon, shuffleArray } from '../src/utils/logic';

describe('shuffleArray', () => {
  it('keeps every item and leaves the original alone', () => {
    const original = [...emojis];
    expect(new Set(shuffleArray(emojis))).toEqual(new Set(original));
    expect(shuffleArray(emojis)).toHaveLength(18);
    expect(emojis).toEqual(original);
  });
});

describe('createRound', () => {
  it('always has exactly one winning card', () => {
    for (let i = 0; i < 500; i++) {
      const round = createRound(emojis);
      const winners = round.cards.filter((_, index) => isWon(flipCard(round, index)));
      expect(winners).toHaveLength(1);
    }
  });
});

describe('flipCard', () => {
  const round = { cards: ['a', 'b', 'c'], winner: 1, flipped: [] };

  it('counts each card once', () => {
    const once = flipCard(round, 0);
    expect(once.flipped).toEqual([0]);
    expect(flipCard(once, 0)).toBe(once);
  });

  it('ignores cards after a win', () => {
    const won = flipCard(round, 1);
    expect(isWon(won)).toBe(true);
    expect(flipCard(won, 2)).toBe(won);
  });
});
