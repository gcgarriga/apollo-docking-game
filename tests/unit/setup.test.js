/**
 * Tests for the browser API mocks in tests/setup.js
 */

import { describe, it, expect, vi } from 'vitest';

const wait = () => new Promise((resolve) => setTimeout(resolve, 10));

describe('requestAnimationFrame mock', () => {
    it('runs the callback', async () => {
        const callback = vi.fn();
        requestAnimationFrame(callback);
        await wait();
        expect(callback).toHaveBeenCalledTimes(1);
    });

    it('does not run a cancelled callback', async () => {
        const callback = vi.fn();
        cancelAnimationFrame(requestAnimationFrame(callback));
        await wait();
        expect(callback).not.toHaveBeenCalled();
    });

    describe('when a test ends', () => {
        let frames = 0;
        const loop = () => {
            frames++;
            requestAnimationFrame(loop);
        };

        it('has a loop that is still running', async () => {
            requestAnimationFrame(loop);
            await wait();
            expect(frames).toBeGreaterThan(1);
        });

        it('stops that loop', async () => {
            const framesBefore = frames;
            await wait();
            expect(frames).toBe(framesBefore);
        });
    });
});
