import { act, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LogoCube } from '../src/components/LogoCube';
import { renderFr, stubMatchMedia } from './helpers';

function getStrokes(): (string | null)[] {
    return [...document.querySelectorAll('polygon')].map((polygon) => polygon.getAttribute('points'));
}

async function scrollTo(y: number): Promise<void> {
    await act(async () => {
        Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
        window.dispatchEvent(new Event('scroll'));
        await new Promise((resolve) => setTimeout(resolve, 50));
    });
}

describe('LogoCube', () => {
    afterEach(() => {
        Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
    });

    it('renders the word over a 12-edge cube, sized from its framing', async () => {
        stubMatchMedia();
        await renderFr(<LogoCube height={84} label="UNSQWARE" strokeWidth={20} />);

        const logo = screen.getByRole('img', { name: 'UNSQWARE' });
        expect(logo.getAttribute('width')).toBe('129');
        expect(logo.querySelectorAll('polygon')).toHaveLength(12);
        expect(logo.querySelectorAll('image')[1]?.getAttribute('href')).toBe('/images/logo-unsqware-mot.png');
    });

    it('turns the cube when the page scrolls', async () => {
        stubMatchMedia();
        vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => setTimeout(callback, 0));
        await renderFr(<LogoCube height={84} label="UNSQWARE" strokeWidth={20} />);
        const before = getStrokes();

        await scrollTo(900);

        expect(getStrokes()).not.toStrictEqual(before);
    });

    it('keeps the logo pose under prefers-reduced-motion', async () => {
        stubMatchMedia(true);
        await renderFr(<LogoCube height={84} label="UNSQWARE" strokeWidth={20} />);
        const before = getStrokes();

        await scrollTo(900);

        expect(getStrokes()).toStrictEqual(before);
    });
});
