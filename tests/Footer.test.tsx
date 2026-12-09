import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer } from '../src/Footer';
import { LINKS } from '../src/shared';
import { renderFr } from './helpers';

describe('Footer', () => {
    it('renders the current-year copyright and the social links', async () => {
        await renderFr(<Footer />);

        expect(screen.getByText(`© ${new Date().getFullYear()} UNSQWARE — Nantes`)).toBeDefined();

        const links = [
            ['Instagram', LINKS.instagram],
            ['Facebook', LINKS.facebook],
            ['YouTube', LINKS.youtube],
        ] as const;
        for (const [name, href] of links) {
            expect(screen.getByRole('link', { name }).getAttribute('href')).toBe(href);
        }
        expect(screen.queryByRole('link', { name: 'SoundCloud' })).toBeNull();
    });

    it("shows the band's full logo in its light version", async () => {
        await renderFr(<Footer />);

        const logo = screen.getByRole('img', { name: 'UNSQWARE — Jazz. Prog.' });
        expect(logo.getAttribute('src')).toBe('/images/logo-unsqware-clair.png');
    });
});
