import { test, expect, vi } from 'vitest';
import { drawLMAtPosition } from '../../game.js';

test('drawLMAtPosition includes the right base vertex', () => {
    const ctx = {
        save: vi.fn(),
        restore: vi.fn(),
        translate: vi.fn(),
        beginPath: vi.fn(),
        moveTo: vi.fn(),
        lineTo: vi.fn(),
        closePath: vi.fn(),
        fill: vi.fn(),
        stroke: vi.fn(),
        fillStyle: '',
        strokeStyle: '',
        lineWidth: 1
    };

    drawLMAtPosition(ctx, 0, 0);

    expect(ctx.lineTo).toHaveBeenCalledWith(15, 15);
});
