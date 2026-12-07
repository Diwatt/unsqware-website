import { describe, expect, it } from 'vitest';

import { Gig } from '../src/services/Gig';
import { PastAgenda } from '../src/services/PastAgenda';

function gig(id: string, day: Date, venue: string, city: string): Gig {
    return new Gig({
        allDay: true,
        city,
        details: undefined,
        end: day,
        id,
        name: undefined,
        start: day,
        ticketsUrl: undefined,
        venue,
    });
}

const handGigs = [
    { date: '2026-02-06', venue: 'Wattignies', city: 'Nantes' },
    { date: '2026-11-12', venue: 'Brewklyn', city: 'Rennes' },
];

describe('PastAgenda.getGigs', () => {
    it('merges the hand-listed gigs and the over calendar gigs, sorted chronologically', () => {
        const agenda = new PastAgenda(handGigs, [
            gig('g1', new Date(2026, 8, 19), "Guinguette de l'Éperon", 'Ancenis'),
            gig('g2', new Date(2027, 0, 9), 'Le Ferrailleur', 'Nantes'),
        ]);

        expect(agenda.getGigs().map((pastGig) => `${pastGig.date.getFullYear()} — ${pastGig.venue}`)).toStrictEqual([
            '2026 — Wattignies',
            "2026 — Guinguette de l'Éperon",
            '2026 — Brewklyn',
            '2027 — Le Ferrailleur',
        ]);
    });

    it('keeps a calendar gig out when the same day and venue are already hand-listed', () => {
        const agenda = new PastAgenda(handGigs, [gig('g1', new Date(2026, 10, 12), 'BREWKLYN', 'Rennes')]);

        expect(agenda.getGigs().map((pastGig) => pastGig.venue)).toStrictEqual(['Wattignies', 'Brewklyn']);
    });

    it('keeps both entries when the venues differ on the same day', () => {
        const agenda = new PastAgenda(handGigs, [gig('g1', new Date(2026, 10, 12), 'Le Ferrailleur', 'Nantes')]);

        // Same day: the hand entry keeps the lead, the calendar gig follows.
        expect(agenda.getGigs().map((pastGig) => pastGig.venue)).toStrictEqual([
            'Wattignies',
            'Brewklyn',
            'Le Ferrailleur',
        ]);
    });
});

describe('PastAgenda.getYears', () => {
    it('lists the covered years ascending, separated by dashes', () => {
        const agenda = new PastAgenda(handGigs, [gig('g1', new Date(2027, 0, 9), 'Le Ferrailleur', 'Nantes')]);

        expect(agenda.getYears()).toBe('2026 – 2027');
    });

    it('gives a single year when all gigs fall in the same one', () => {
        const agenda = new PastAgenda(handGigs, []);

        expect(agenda.getYears()).toBe('2026');
    });
});
