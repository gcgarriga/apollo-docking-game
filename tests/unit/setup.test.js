/**
 * Tests for the browser API mocks in tests/setup.js
 */

import { describe, it, expect, vi } from 'vitest';

const wait = () => new Promise((resolve) => setTimeout(resolve, 10));

describe('requestAnimationFrame mock', () => {
    it('cancels only the given frame', async () => {
        const cancelled = vi.fn();
        const id = requestAnimationFrame(cancelled);
        const other = vi.fn();
        const otherRan = new Promise((resolve) => requestAnimationFrame(() => {
            other();
            resolve();
        }));
        cancelAnimationFrame(id);
        cancelAnimationFrame(id);
        cancelAnimationFrame(-1);
        await otherRan;
        await wait();
        expect(cancelled).not.toHaveBeenCalled();
        expect(other).toHaveBeenCalledTimes(1);
    });

    // These two run in order: the first leaves a loop behind for the second.
    describe('when a test ends', () => {
        let frames = 0;

        it('has a loop that is still running', async () => {
            await new Promise((resolve) => {
                const loop = () => {
                    frames++;
                    if (frames === 2) resolve();
                    requestAnimationFrame(loop);
                };
                requestAnimationFrame(loop);
            });
            expect(frames).toBeGreaterThanOrEqual(2);
        });

        it('stops that loop', async () => {
            const framesBefore = frames;
            expect(framesBefore).toBeGreaterThanOrEqual(2);
            await wait();
            expect(frames).toBe(framesBefore);
        });
    });
});
