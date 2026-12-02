import { describe, expect, it } from 'vitest';
import { clearLeech, gradeCard, isLeech, LEECH_LAPSES, newCard, Rating } from './srs';

describe('frequent mistakes', () => {
  const leech = { ...newCard(0), lapses: LEECH_LAPSES, state: 2, leechStreak: 2 };

  it('a card taken off the list is no frequent mistake until it is missed that often again', () => {
    expect(isLeech(leech)).toBe(true);
    const cleared = clearLeech(leech, 5);
    expect(isLeech(cleared)).toBe(false);
    expect(cleared.leechStreak).toBe(0);
    expect(isLeech({ ...cleared, lapses: LEECH_LAPSES * 2 })).toBe(true);
  });

  it('reviews keep what the list needs; a miss ends the run of right answers', () => {
    const cleared = { ...clearLeech(leech, 5), leechStreak: 2 };
    expect(gradeCard(cleared, Rating.Good, 10).leechBase).toBe(LEECH_LAPSES);
    expect(gradeCard(cleared, Rating.Good, 10).leechStreak).toBe(2);
    expect(gradeCard(cleared, Rating.Again, 10).leechStreak).toBeUndefined();
  });
});
