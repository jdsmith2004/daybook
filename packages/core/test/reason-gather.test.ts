import { describe, expect, it } from 'vitest';
import { GATHER_MAX, GATHER_ROOM, GATHER_ROOM_SMALL, gatherPick, gatherTimes } from '../src/reason-gather';

const long =
  'I want to be able to look my wife in the eye at the end of the day and know that there is nothing I am keeping from her, not one thing, and to sleep well';

describe('the reasons that gather into the flame', () => {
  it('none written: nothing to play', () => {
    expect(gatherPick([])).toEqual([]);
    expect(gatherPick(['', '  '])).toEqual([]);
  });
  it('keeps the person’s order and words, whole, at most three', () => {
    expect(gatherPick(['a', ' b  c ', 'a', 'd', 'e'])).toEqual(['a', 'b c', 'd']);
    expect(gatherPick([long])).toEqual([long]);
  });
  it('the first always comes in; after it, long ones give way to short ones', () => {
    expect(gatherPick([long, 'My kids', long + ' again'])).toEqual([long, 'My kids']);
    expect(gatherPick(['My kids', long, 'Sleep', 'Clear mornings'])).toEqual(['My kids', 'Sleep', 'Clear mornings']);
  });
  it('never more on the sky than can be read', () => {
    const many = Array.from({ length: 10 }, (_, i) => `${i} `.padEnd(69, 'x'));
    const p = gatherPick(many);
    expect(p.length).toBeLessThanOrEqual(GATHER_MAX);
    expect(p.join('').length).toBeLessThanOrEqual(GATHER_ROOM);
    expect(gatherPick([long, 'My kids'], GATHER_ROOM_SMALL)).toEqual([long]);
  });
  it('one at a time, then the pull, in about four seconds even at the longest', () => {
    for (const list of [['Sleep'], ['My kids', 'Clear mornings and steady energy', 'Being fully present with the people I love'], [long, 'My kids']]) {
      const { at, pull } = gatherTimes(gatherPick(list));
      const all = [...at, pull];
      for (let i = 1; i < all.length; i++) expect(all[i] - all[i - 1]).toBeGreaterThanOrEqual(850);
      expect(pull).toBeLessThanOrEqual(4300);
    }
  });
});
