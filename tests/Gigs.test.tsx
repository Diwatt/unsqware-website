import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

// Fake credentials: the Google request is stubbed in every test, the real
// key only lives in .env.local (never in the repository).
vi.mock('../src/config-agenda', () => ({
    agenda: { calendarId: 'test@group.calendar.google.com', apiKey: 'TEST_KEY', tag: '[GIG]' },
}));

import { Gigs } from '../src/Gigs';
import { renderFr, stubFetch } from './helpers';

const agendaItems = [
    {
        id: 'evt-brewklyn',
        summary: '[GIG] Le Brewklyn',
        location: 'BREWKLYN, 8 Rue Nicolas Joseph Cugnot, 35000 Rennes, France',
        start: { dateTime: '2026-11-12T18:00:00+01:00' },
    },
    {
        id: 'evt-repete',
        summary: 'Répète',
        start: { date: '2026-11-18' },
    },
    {
        id: 'evt-chez-maurice',
        summary: '[GIG] Chez Maurice',
        location: 'Chez Maurice, 14 Cr Sully, 44000 Nantes, France',
        description: 'avec le collectif https://example.com/billets',
        start: { date: '2026-12-05' },
    },
];

// The fixtures fall in late 2026: the clock is frozen before them in the
// upcoming-gig tests, and after them in the past-block ones.
afterEach(() => {
    vi.useRealTimers();
});

describe('Gigs', () => {
    it('renders only the [GIG] events from the agenda, sorted by date', async () => {
        vi.setSystemTime('2026-11-01T12:00:00');
        stubFetch({ items: agendaItems });
        await renderFr(<Gigs />);

        expect(await screen.findByText('Le Brewklyn (Rennes)')).toBeDefined();
        expect(screen.getByText('Chez Maurice (Nantes)')).toBeDefined();
        const dates = [...document.querySelectorAll('.agenda--upcoming .agenda__date')].map((d) => d.textContent);
        expect(dates).toStrictEqual(['12/11/26', '05/12/26']);
        // The untagged event is not rendered
        expect(screen.queryByText('Répète')).toBeNull();
    });

    it('renders the time, details and tickets link from the description', async () => {
        vi.setSystemTime('2026-11-01T12:00:00');
        stubFetch({ items: agendaItems });
        await renderFr(<Gigs />);

        // Brewklyn has a time, Chez Maurice is all-day with a description
        expect(await screen.findByText('18:00')).toBeDefined();
        expect(screen.getByText('avec le collectif')).toBeDefined();
        const tickets = await screen.findByRole('link', { name: 'Tickets ↗' });
        expect(tickets.getAttribute('href')).toBe('https://example.com/billets');
    });

    it('publishes the gigs as MusicEvent structured data', async () => {
        vi.setSystemTime('2026-11-01T12:00:00');
        stubFetch({ items: agendaItems });
        await renderFr(<Gigs />);
        await screen.findByText('Le Brewklyn (Rennes)');

        const script = document.querySelector('script[type="application/ld+json"]');
        const events = JSON.parse(script?.textContent ?? '[]');
        expect(events.map((e: { name: string }) => e.name)).toStrictEqual([
            'UNSQWARE — Le Brewklyn',
            'UNSQWARE — Chez Maurice',
        ]);
    });

    it('slides an over calendar gig into the past block, merged with the EPK list', async () => {
        vi.setSystemTime('2026-12-20T12:00:00');
        stubFetch({ items: agendaItems });
        await renderFr(<Gigs />);
        await screen.findByText('Brewklyn (Rennes)');

        const pastBlock = document.querySelector('.live__block--past');
        const lines = [...(pastBlock?.querySelectorAll('li span') ?? [])].map((span) =>
            span.textContent?.replace(/\s+/g, ' ').trim(),
        );
        // Chez Maurice comes from the calendar, Brewklyn stays listed once:
        // the hand entry wins over the same calendar gig.
        expect(lines).toContain('Chez Maurice (Nantes)');
        expect(lines.filter((line) => line?.includes('Brewklyn'))).toHaveLength(1);
        expect(lines.some((line) => line?.includes('Wattignies'))).toBe(true);
        expect(screen.getByText('Les prochaines dates arrivent bientôt.')).toBeDefined();
        expect(document.querySelector('script[type="application/ld+json"]')).toBeNull();
    });

    it('publishes no structured data when there is no upcoming gig', async () => {
        stubFetch({ items: [] });
        await renderFr(<Gigs />);

        expect(document.querySelector('script[type="application/ld+json"]')).toBeNull();
    });

    it('opens with three playing photos instead of the MDS banner', async () => {
        stubFetch({ items: [] });
        await renderFr(<Gigs />);

        const photos = [...document.querySelectorAll('.live__photos img')];
        expect(photos.map((img) => img.getAttribute('src'))).toStrictEqual([
            '/images/jeu-basse-studio.webp',
            '/images/jeu-guitare-scene.webp',
            '/images/jeu-trio-scene.webp',
        ]);
        expect(screen.getByRole('img', { name: /casque sur les oreilles/ })).toBeDefined();
        expect(document.querySelector('img[src*="violet"]')).toBeNull();
    });

    it('keeps the upcoming heading with a placeholder when no gig is announced', async () => {
        stubFetch({ items: [] });
        await renderFr(<Gigs />);

        expect(document.querySelector('.live__block .live__label')?.textContent).toBe('À venir');
        expect(screen.getByText('Les prochaines dates arrivent bientôt.')).toBeDefined();
        expect(document.querySelector('.agenda--upcoming')).toBeNull();
    });

    it('shapes the upcoming block like the past one: label, year heading, compact list', async () => {
        vi.setSystemTime('2026-11-01T12:00:00');
        stubFetch({ items: agendaItems });
        await renderFr(<Gigs />);
        await screen.findByText('Le Brewklyn (Rennes)');

        const labels = [...document.querySelectorAll('.live__label')].map((label) => label.textContent);
        expect(labels).toStrictEqual(['À venir', 'Passé']);
        expect(screen.getAllByRole('heading', { name: '2026' })).toHaveLength(2);
        expect(document.querySelectorAll('.agenda--upcoming li')).toHaveLength(2);
    });

    it('spans the year heading when upcoming gigs cross into the next year', async () => {
        vi.setSystemTime('2026-11-01T12:00:00');
        stubFetch({
            items: [...agendaItems, { id: 'evt-2027', summary: '[GIG] Le Ferrailleur', start: { date: '2027-01-15' } }],
        });
        await renderFr(<Gigs />);

        expect(await screen.findByRole('heading', { name: '2026 – 2027' })).toBeDefined();
    });

    it('hides the placeholder once gigs are announced', async () => {
        vi.setSystemTime('2026-11-01T12:00:00');
        stubFetch({ items: agendaItems });
        await renderFr(<Gigs />);

        expect(await screen.findByText('Le Brewklyn (Rennes)')).toBeDefined();
        expect(screen.queryByText('Les prochaines dates arrivent bientôt.')).toBeNull();
    });

    it('is the agenda section, without the timeline nor the call for dates', async () => {
        stubFetch({ items: [] });
        await renderFr(<Gigs />);

        expect(document.querySelector('section')?.id).toBe('agenda');
        expect(document.querySelector('.tag__face')?.textContent).toBe('Agenda');
        expect(screen.queryByRole('heading', { name: 'Parcours' })).toBeNull();
        expect(screen.queryByText(/Proposer une date/)).toBeNull();
    });

    it('lists the past 2026 shows with their EPK date format', async () => {
        stubFetch({ items: [] });
        await renderFr(<Gigs />);

        expect(screen.getByRole('heading', { name: '2026' })).toBeDefined();
        expect(document.querySelector('.live__block--past .live__label')?.textContent).toBe('Passé');
        expect(document.querySelectorAll('.agenda li')).toHaveLength(11);
        expect(screen.queryByText(/Chez Maurice/)).toBeNull();
        expect(screen.getByText('06/02/26')).toBeDefined();
        expect(screen.getByText('Prog Night, La Carrière (Nantes)')).toBeDefined();
    });

    it('keeps the past shows and the empty upcoming block when the agenda is unreachable', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Google Calendar HTTP 403')));
        await renderFr(<Gigs />);

        expect(await screen.findByRole('heading', { name: '2026' })).toBeDefined();
        expect(screen.getByText('Les prochaines dates arrivent bientôt.')).toBeDefined();
        expect(document.querySelector('.agenda--upcoming')).toBeNull();
        expect(screen.queryByText(/annoncées d'abord sur/)).toBeNull();
    });
});
