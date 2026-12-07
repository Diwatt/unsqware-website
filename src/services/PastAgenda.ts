import { CalendarEvent } from './CalendarEvent';
import type { Gig } from './Gig';
import { type HandGig, PastGig } from './PastGig';

// Builds the "Past" block from its two sources: the hand-written EPK list and
// the calendar gigs already over. Both flatten into past gigs; a hand entry
// wins over a calendar gig for the same day and venue.
export class PastAgenda {
    public constructor(
        private readonly handGigs: HandGig[],
        private readonly calendarGigs: Gig[],
    ) {}

    public getGigs(): PastGig[] {
        const merged = [...this.fromHandGigs(), ...this.fromCalendarGigs()];

        return this.sorted(this.unique(merged));
    }

    public getYears(): string {
        return [...new Set(this.getGigs().map((gig) => gig.date.getFullYear()))].sort((a, b) => a - b).join(' – ');
    }

    // Listed first: it wins over the calendar gig for the same day and venue.
    private fromHandGigs(): PastGig[] {
        return this.handGigs.map(
            (gig) =>
                new PastGig({
                    city: gig.city,
                    date: this.parseIsoDay(gig.date),
                    venue: gig.venue,
                }),
        );
    }

    private fromCalendarGigs(): PastGig[] {
        return this.calendarGigs.map(
            (gig) =>
                new PastGig({
                    city: gig.city,
                    date: this.localDay(gig.start),
                    venue: gig.name ?? gig.venue,
                }),
        );
    }

    // A calendar gig already hand-listed (same day, same venue) is dropped.
    private unique(gigs: PastGig[]): PastGig[] {
        return gigs.filter((gig, index) => !gigs.slice(0, index).some((earlier) => this.isDuplicate(earlier, gig)));
    }

    private sorted(gigs: PastGig[]): PastGig[] {
        return gigs.sort((a, b) => a.date.getTime() - b.date.getTime());
    }

    private isDuplicate(a: PastGig, b: PastGig): boolean {
        return a.date.getTime() === b.date.getTime() && CalendarEvent.isSamePlace(a.venue, b.venue);
    }

    // Local midnight of the day, so all-day gigs compare day to day.
    private localDay(date: Date): Date {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }

    private parseIsoDay(isoDay: string): Date {
        const [year, month, day] = isoDay.split('-').map(Number);

        return new Date(year, (month ?? 1) - 1, day ?? 1);
    }
}
