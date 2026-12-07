import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PlayIcon, SectionTag } from '../src/shared';
import { renderFr } from './helpers';

describe('SectionTag', () => {
    it('renders its label in the front face', async () => {
        await renderFr(<SectionTag label="04 — Sur scène" />);

        expect(screen.getByText('04 — Sur scène')).toBeDefined();
        // Two 3D slices + the face, all warped by the same random clip-path
        expect(document.querySelectorAll('.tag__depth').length).toBe(2);
        const face = document.querySelector('.tag__face') as HTMLElement | null;
        expect(face).toBeDefined();
        expect(face?.style.clipPath).toMatch(/^polygon\(/);
    });

    it('gives a tag the same warp on every render, so the pre-rendered HTML can be hydrated', async () => {
        const first = await renderFr(<SectionTag label="03 — Sur scène" />);
        const shape = (first.container.querySelector('.tag__face') as HTMLElement).style.clipPath;
        first.unmount();

        const second = await renderFr(<SectionTag label="03 — Sur scène" />);
        expect((second.container.querySelector('.tag__face') as HTMLElement).style.clipPath).toBe(shape);
    });

    it('inverts the colors when inverted is set', async () => {
        await renderFr(<SectionTag label="06 — Contact" inverted />);

        const tag = screen.getByText('06 — Contact').closest('p');
        expect(tag?.getAttribute('class')).toBe('tag tag--inverted');
    });
});

describe('PlayIcon', () => {
    it('is decorative and hidden from screen readers', async () => {
        await renderFr(<PlayIcon />);

        const icon = document.querySelector('.icon--play') as HTMLElement | null;
        expect(icon?.getAttribute('aria-hidden')).toBe('true');
    });
});
