import { test, expect } from 'vitest';
import { ACHIEVEMENTS } from '../../game.js';

test('unlocks First Contact after one docking', () => {
    expect(ACHIEVEMENTS.first_dock.check({ totalDockings: 1 })).toBe(true);
});
