import { describe, expect, it } from 'vitest';

import { Gig } from '../src/services/Gig';

function gig(start: Date): Gig {
    return new Gig({
        allDay: false,
        city: 'Nantes',
        details: undefined,
        end: start,
        id: 'g1',
        name: undefined,
        start,
        ticketsUrl: undefined,
        venue: 'Le Ferrailleur',
    });
}

// 21:00 on Dec 7th, 2026 (local).
const now = new Date(2026, 11, 7, 21, 0, 0);

describe('Gig.isPast', () => {
    it('is past the day after its start', () => {
        expect(gig(new Date(2026, 11, 6, 20, 30)).isPast(now)).toBe(true);
    });

    it('is not past during the day of its start, however late', () => {
        expect(gig(new Date(2026, 11, 7, 20, 30)).isPast(now)).toBe(false);
    });
});
