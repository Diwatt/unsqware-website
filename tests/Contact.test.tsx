import { fireEvent, screen } from '@testing-library/react';
import copy from 'copy-to-clipboard';
import { describe, expect, it, vi } from 'vitest';
import { Contact } from '../src/Contact';
import { EMAIL, LINKS } from '../src/shared';
import { renderFr } from './helpers';

// The real library needs a working clipboard/execCommand; the component
// contract under test is the call and the feedback gating.
vi.mock('copy-to-clipboard', () => ({ default: vi.fn(() => true) }));

describe('Contact', () => {
    it('renders the booking call, the clickable email address and the press link', async () => {
        await renderFr(<Contact />);

        expect(screen.getByRole('heading', { name: 'Programmer UNSQWARE' })).toBeDefined();
        expect(screen.queryByText(/répond lui-même/)).toBeNull();
        const email = screen.getByRole('link', { name: EMAIL });
        expect(email.getAttribute('href')).toBe(`mailto:${EMAIL}`);
        expect(screen.getByRole('link', { name: /Presse & médias/ }).getAttribute('href')).toBe(
            `mailto:${EMAIL}?subject=${encodeURIComponent('Presse UNSQWARE')}`,
        );
        expect(screen.queryByText(/Proposer une date/)).toBeNull();
    });

    it('mentions the Kultur Booking support with a link to its page', async () => {
        await renderFr(<Contact />);

        const partner = screen.getByRole('link', { name: 'Accompagné par Kultur Booking ↗' });
        expect(partner.getAttribute('href')).toBe(LINKS.kulturBooking);
    });

    it('frames the press link around passes and invitations, not interview requests', async () => {
        await renderFr(<Contact />);

        expect(screen.getByText('Accréditation & invitation presse →')).toBeDefined();
        expect(screen.queryByText(/Demander une interview/)).toBeNull();
    });

    it('offers the EPK 2027 for download', async () => {
        await renderFr(<Contact />);

        const kit = screen.getByRole('link', { name: /Télécharger l'EPK/ });
        expect(kit.getAttribute('href')).toBe('/UNSQWARE-EPK-2027.pdf');
        expect(kit.hasAttribute('download')).toBe(true);
    });

    it('keeps the email and the booking partner as the only contact rows, next to the set formats', async () => {
        await renderFr(<Contact />);

        expect(document.querySelectorAll('.contact__rows li')).toHaveLength(2);
        expect(screen.queryByRole('link', { name: 'unsqwa.re' })).toBeNull();
        expect(screen.queryByRole('link', { name: 'unsqwaremusique' })).toBeNull();
        expect(screen.getByText(/Set de 45 min à 1 h, ou 2 × 45 min/)).toBeDefined();
        expect(screen.queryByText(/tremplin/)).toBeNull();
    });

    it('opens with the group photo in front of the blue mural', async () => {
        await renderFr(<Contact />);

        const photo = screen.getByRole('img', { name: "Les quatre musiciens d'UNSQWARE devant une fresque bleue" });
        expect(photo.getAttribute('src')).toBe('/images/groupe-graff-37.webp');
        // Full width on screen: the full-resolution file is offered to large screens.
        expect(photo.getAttribute('srcset')).toBe(
            '/images/groupe-graff-37-1200.webp 1200w, /images/groupe-graff-37.webp 2000w',
        );
    });

    it('copies the address on click and confirms for two seconds', async () => {
        vi.mocked(copy).mockResolvedValue(true);
        await renderFr(<Contact />);
        fireEvent.click(screen.getByRole('button', { name: "Copier l'adresse" }));

        expect(await screen.findByText('Adresse copiée ✓')).toBeDefined();
        expect(copy).toHaveBeenCalledWith(EMAIL);
    });

    it('does not show the copied feedback when the copy fails', async () => {
        vi.mocked(copy).mockResolvedValue(false);
        await renderFr(<Contact />);
        fireEvent.click(screen.getByRole('button', { name: "Copier l'adresse" }));

        await screen.findByText("Copier l'adresse");
        expect(screen.queryByText('Adresse copiée ✓')).toBeNull();
    });

    it('is tagged like the navigation link', async () => {
        await renderFr(<Contact />);

        expect(document.querySelector('.tag__face')?.textContent).toBe('Nous contacter');
    });
});
