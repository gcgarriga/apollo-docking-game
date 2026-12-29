import { test, expect } from 'vitest';
import { checkAchievements, loadAchievements } from '../../game.js';

test('persists a newly unlocked achievement', () => {
    localStorage.clear();
    const data = loadAchievements();
    const stats = { totalDockings: 1, fuelRemaining: 80, timeElapsed: 20000, relVx: 0.3, relVy: 0.2, score: 1600 };

    const unlocked = checkAchievements(stats, data).map((achievement) => achievement.id);
    expect(unlocked).toContain('first_dock');
    expect(Object.keys(loadAchievements().unlocked).sort()).toEqual(unlocked.sort());
});
