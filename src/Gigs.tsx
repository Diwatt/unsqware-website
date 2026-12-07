import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { agenda } from './config-agenda';
import { agenda2026 } from './data/agenda';
import { playPhotos } from './data/photos';
import { AgendaLoader } from './services/AgendaLoader';
import { CalendarEvent } from './services/CalendarEvent';
import { CalendarEventParser } from './services/CalendarEventParser';
import type { Gig } from './services/Gig';
import { GigEventMarkup } from './services/GigEventMarkup';
import { GigFormatter } from './services/GigFormatter';
import { GoogleAgendaClient } from './services/GoogleAgendaClient';
import { PastAgenda } from './services/PastAgenda';
import { SectionTag } from './shared';

// Dates to display: Google Calendar if credentials are set
// (VITE_CALENDAR_* variables, see .env.example), otherwise demo dates in development only.
// On failure (network, key, quota) we silently end up with an empty list: only the hand-maintained past remains.
// A gig slides from "Upcoming" to "Past" the day after its start.
function useAgendaGigs(): { upcoming: Gig[]; past: Gig[] } {
    // Demo dates are computed at first render (not in an effect): they are
    // deterministic when credentials are missing, and setting state
    // synchronously in an effect would cascade renders.
    const loader = useMemo(
        () =>
            new AgendaLoader(new GoogleAgendaClient(agenda), new CalendarEventParser(agenda.tag), import.meta.env.DEV),
        [],
    );
    const [gigs, setGigs] = useState<Gig[]>(() => loader.initialGigs());

    useEffect(() => {
        let cancelled = false;
        loader
            .fetchGigs()
            .then((fetched) => {
                if (!cancelled) { setGigs(fetched); }
            })
            .catch((err) => console.warn('[agenda] dates unavailable', err));

        return () => {
            cancelled = true;
        };
    }, [loader]);

    const now = new Date();

    return {
        upcoming: gigs.filter((gig) => !gig.isPast(now)),
        past: gigs.filter((gig) => gig.isPast(now)),
    };
}

export function Gigs() {
    const { t, i18n } = useTranslation();
    const lang = i18n.language?.startsWith('en') ? 'en' : 'fr';
    const formatter = new GigFormatter(lang);
    const { upcoming, past } = useAgendaGigs();
    const pastAgenda = useMemo(() => new PastAgenda(agenda2026, past), [past]);
    const pastGigs = pastAgenda.getGigs();
    const eventMarkup = useMemo(() => new GigEventMarkup(lang), [lang]);
    // Same heading as the past block: the year(s) the upcoming gigs fall in.
    const upcomingYears = [...new Set(upcoming.map((g) => g.start.getFullYear()))].join(' – ');

    return (
        <section id="agenda" className="live">
            {/* The ld+json payload is built from the agenda gigs, escaped for script safety. */}
            {upcoming.length > 0 && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: eventMarkup.toJsonLd(upcoming) }}
                />
            )}
            <div className="live__photos">
                {playPhotos.map((p) => (
                    <img
                        key={p.photo}
                        src={p.photo}
                        alt={t(p.alt)}
                        style={{ objectPosition: p.focus }}
                        loading="lazy"
                    />
                ))}
            </div>
            <div className="section container">
                <SectionTag label={t('live.tag')} />
                <div className="live__block">
                    <span className="mono-label live__label">{t('live.title')}</span>
                    {upcoming.length === 0 && <p className="live__empty">{t('live.empty')}</p>}
                    {upcoming.length > 0 && (
                        <>
                            <h2 className="h2 live__subtitle">{upcomingYears}</h2>
                            <ul className="agenda agenda--upcoming">
                                {upcoming.map((g) => {
                                    const time = g.allDay ? undefined : formatter.time(g.start);
                                    // The geocoded venue (location field) only shows if the title doesn't already say it.
                                    const venueLabel =
                                        g.name && g.venue && !CalendarEvent.isSamePlace(g.name, g.venue)
                                            ? g.venue
                                            : undefined;
                                    const meta = [time, venueLabel, g.details].filter(Boolean).join(' · ');
                                    return (
                                        <li key={g.id}>
                                            <time className="agenda__date" dateTime={g.start.toISOString()}>
                                                {formatter.numericDate(g.start)}
                                            </time>
                                            <span>
                                                <span>
                                                    {g.name ?? g.venue}
                                                    {g.city ? ` (${g.city})` : ''}
                                                </span>
                                                {meta ? <span className="agenda__meta">{meta}</span> : null}
                                                {g.ticketsUrl ? (
                                                    <a
                                                        href={g.ticketsUrl}
                                                        className="agenda__tickets"
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        Tickets ↗
                                                    </a>
                                                ) : null}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </>
                    )}
                </div>

                <div className="live__block live__block--past">
                    <span className="mono-label live__label">{t('live.pastLabel')}</span>
                    <h3 className="h2 live__subtitle">{pastAgenda.getYears()}</h3>
                    <ul className="agenda">
                        {pastGigs.map((gig) => (
                            <li key={`${gig.date.toISOString()}-${gig.venue}`}>
                                <time className="agenda__date" dateTime={gig.date.toISOString()}>
                                    {formatter.numericDate(gig.date)}
                                </time>
                                <span>
                                    {gig.venue}
                                    {gig.city ? ` (${gig.city})` : ''}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
