import { expect, test } from 'vitest';
import { createLM, GRAVITY, RCS_THRUST, TARGET_FPS } from '../../game.js';

test('ArrowDown applies downward RCS thrust', () => {
    const lm = createLM({ y: 300 });
    lm.update({ ArrowDown: true });

    expect(lm.vy).toBeCloseTo((GRAVITY + RCS_THRUST) / TARGET_FPS, 5);
});
