import { test, expect } from 'vitest';
import { resolveCampaignDay } from '../../game.js';

test('a rough failure uses one supply, and the repair uses another', () => {
    const { campaign, logEntry } = resolveCampaignDay(
        {
            day: 1,
            integrity: 50,
            fuelBudget: 50,
            supplies: 2,
            streak: 0,
            missionLog: []
        },
        { success: false, type: 'aborted', fuelRemaining: 0 }
    );

    expect(logEntry.suppliesDelta).toBe(-1);
    expect(logEntry.repairDelta).toBeGreaterThan(0);
    expect(campaign.supplies).toBe(0);
});
