import { test, expect } from 'vitest';
import { checkAchievements, loadAchievements } from '../../game.js';

test('persists a newly unlocked achievement', () => {
    localStorage.clear();
    const data = loadAchievements();
    const stats = { totalDockings: 1, fuelRemaining: 80, timeElapsed: 20000, relVx: 0.3, relVy: 0.2, score: 1600 };

    expect(checkAchievements(stats, data).length).toBeGreaterThan(0);
    expect(Object.keys(loadAchievements().unlocked).length).toBeGreaterThan(0);
});
