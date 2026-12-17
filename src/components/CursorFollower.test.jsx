import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, fireEvent, act } from '@testing-library/react';
import CursorFollower from './CursorFollower';

describe('CursorFollower', () => {
    let listeners;
    let state;

    const installMatchMedia = (overrides = {}) => {
        state = { '(pointer: fine)': true, '(prefers-reduced-motion: reduce)': false, ...overrides };
        listeners = {};
        window.matchMedia = vi.fn().mockImplementation((query) => ({
            get matches() {
                return Boolean(state[query]);
            },
            media: query,
            addEventListener: vi.fn((event, cb) => {
                (listeners[query] = listeners[query] || []).push(cb);
            }),
            removeEventListener: vi.fn((event, cb) => {
                listeners[query] = (listeners[query] || []).filter((l) => l !== cb);
            }),
        }));
    };

    const fireMediaChange = (query, matches) => {
        state[query] = matches;
        (listeners[query] || []).forEach((cb) => cb({ matches }));
    };

    beforeEach(() => {
        installMatchMedia();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    test('renders null when not a fine pointer device (e.g. mobile/touch)', () => {
        window.matchMedia = vi.fn().mockImplementation((query) => ({
            matches: false,
            media: query,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        }));

        const { container } = render(<CursorFollower />);
        expect(container.firstChild).toBeNull();
    });

    test('renders cursor elements for fine pointer devices', () => {
        const { container } = render(<CursorFollower />);
        expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    });

    test('handles mousemove without resetting transforms to offset positions and ignores click animations', () => {
        const { container } = render(
            <div>
                <CursorFollower />
                <button data-testid="interactive-btn">Click me</button>
            </div>
        );

        const outerContainer = container.querySelector('[aria-hidden="true"]');
        expect(outerContainer).toBeInTheDocument();

        // Initially hidden before mouse moves
        const children = outerContainer.children;
        const spotlight = children[0];
        const ring = children[1];
        const dot = children[2];

        expect(spotlight.style.opacity).toBe('0');
        expect(ring.style.opacity).toBe('0');
        expect(dot.style.opacity).toBe('0');

        // Move mouse
        act(() => {
            fireEvent.mouseMove(window, { clientX: 250, clientY: 300 });
        });

        // Now visible
        expect(dot.style.opacity).toBe('1');
        expect(dot.style.transform).toBe('translate3d(250px, 300px, 0)');

        // On mousedown (click down) - should not glitch or reset transform
        act(() => {
            fireEvent.mouseDown(window);
        });

        expect(dot.style.transform).toBe('translate3d(250px, 300px, 0)');
        expect(ring.style.transform).not.toBe('translate3d(-100px, -100px, 0)');

        // On mouseup (release click)
        act(() => {
            fireEvent.mouseUp(window);
        });

        expect(dot.style.transform).toBe('translate3d(250px, 300px, 0)');
    });

    test('highlights when hovering over interactive elements without glitching transforms', () => {
        const { container, getByTestId } = render(
            <div>
                <CursorFollower />
                <button data-testid="btn">Test Button</button>
            </div>
        );

        const outerContainer = container.querySelector('[aria-hidden="true"]');
        const ring = outerContainer.children[1];
        const button = getByTestId('btn');

        act(() => {
            fireEvent.mouseOver(button);
        });

        expect(ring.style.borderColor).toBe('rgba(129, 140, 248, 0.95)');

        act(() => {
            fireEvent.mouseOver(document.body);
        });

        expect(ring.style.borderColor).toBe('rgba(99, 102, 241, 0.45)');
    });

    test('cleans up event listeners and animation frame on unmount', () => {
        const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame');
        const { unmount } = render(<CursorFollower />);
        act(() => {
            fireEvent.mouseMove(window, { clientX: 10, clientY: 10 });
        });
        unmount();
        expect(cancelSpy).toHaveBeenCalled();
        expect(window.matchMedia('(pointer: fine)').matches).toBe(true);
    });

    test('renders null when prefers-reduced-motion is set', () => {
        installMatchMedia({ '(prefers-reduced-motion: reduce)': true });
        const { container } = render(<CursorFollower />);
        expect(container.firstChild).toBeNull();
    });

    test('mounts and unmounts when the pointer media query changes', () => {
        installMatchMedia({ '(pointer: fine)': false });
        const { container } = render(<CursorFollower />);
        expect(container.firstChild).toBeNull();

        act(() => fireMediaChange('(pointer: fine)', true));
        expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();

        act(() => fireMediaChange('(pointer: fine)', false));
        expect(container.firstChild).toBeNull();
    });

    test('does not throw when mouseover fires on a non-Element target', () => {
        render(<CursorFollower />);
        expect(() => {
            act(() => {
                fireEvent.mouseOver(document);
            });
        }).not.toThrow();
    });

    test('idle animation loop stops requesting frames once positions settle', () => {
        const callbacks = [];
        const rafSpy = vi
            .spyOn(window, 'requestAnimationFrame')
            .mockImplementation((cb) => callbacks.push(cb));
        render(<CursorFollower />);
        expect(rafSpy).not.toHaveBeenCalled(); // no idle loop on mount

        act(() => {
            fireEvent.mouseMove(window, { clientX: 100, clientY: 100 });
        });
        expect(rafSpy).toHaveBeenCalledTimes(1);

        let guard = 0;
        while (callbacks.length && guard++ < 500) {
            const cb = callbacks.shift();
            act(() => cb(performance.now()));
        }
        expect(callbacks.length).toBe(0);
        expect(guard).toBeLessThan(500);
    });
});
