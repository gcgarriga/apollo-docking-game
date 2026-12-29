import { test, expect } from 'vitest';
import { checkAchievements } from '../../game.js';

test('does not unlock close call with no fuel remaining', () => {
    const data = { totalDockings: 0, unlocked: {} };
    const unlocked = checkAchievements({ fuelRemaining: 0 }, data);
    expect(unlocked.map((achievement) => achievement.id)).not.toContain('close_call');
});
