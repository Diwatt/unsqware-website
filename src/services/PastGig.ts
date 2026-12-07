// A gig line in the "Past" block: flattened from a hand-written EPK entry or
// from a Google calendar gig that is already over.
export class PastGig {
    public readonly city: string;
    public readonly date: Date;
    public readonly venue: string;

    public constructor(fields: { city: string; date: Date; venue: string }) {
        this.city = fields.city;
        this.date = fields.date;
        this.venue = fields.venue;
    }
}

// Hand-written entry of src/data/agenda.ts (date as YYYY-MM-DD text).
export type HandGig = { date: string; venue: string; city: string };
