import { test, expect } from 'vitest';
import { checkAchievements } from '../../game.js';

test('unlocks First Contact after one docking', () => {
    const unlocked = checkAchievements({ totalDockings: 1 }, { totalDockings: 0, unlocked: {} });
    expect(unlocked.map((achievement) => achievement.id)).toContain('first_dock');
});
