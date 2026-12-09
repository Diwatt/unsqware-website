import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Music } from '../src/Music';
import { LINKS } from '../src/shared';
import { renderFr } from './helpers';

describe('Music', () => {
    it('is the releases section, tagged without a number', async () => {
        await renderFr(<Music />);

        expect(document.querySelector('section')?.id).toBe('sorties');
        expect(document.querySelector('.tag__face')?.textContent).toBe('Sorties');
    });

    it('embeds the Totem Live Session with its EPK text', async () => {
        await renderFr(<Music />);

        expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Totem Live Session');
        expect(screen.getByText(/Dans cette live session publiée en 2025/)).toBeDefined();
        const poster = screen.getByRole('button', { name: 'Lire la vidéo : Totem Live Session' });
        expect(poster.querySelector('img')?.getAttribute('src')).toBe('/images/studio-mds-salle-2.webp');
    });

    it('lists the two session tracks with their duration', async () => {
        await renderFr(<Music />);

        expect(screen.getByText('Abandon me')).toBeDefined();
        expect(screen.getByText('Find the Meaning')).toBeDefined();
        expect(screen.getByText('05:51')).toBeDefined();
        expect(screen.getByText('11:26')).toBeDefined();
    });

    it('announces the debut EP recorded with Franck Martin', async () => {
        await renderFr(<Music />);

        expect(screen.getByRole('heading', { name: 'Premier EP' })).toBeDefined();
        expect(screen.getByText('À paraître · début 2027')).toBeDefined();
        expect(screen.getByText(/Ezurlie Magic Studio/)).toBeDefined();
    });

    it('presents Evoli and where to listen, without YouTube nor SoundCloud', async () => {
        await renderFr(<Music />);

        expect(screen.getByRole('heading', { name: 'Evoli' })).toBeDefined();
        const platforms = [...document.querySelectorAll('.platforms a')].map((a) => a.getAttribute('href'));
        expect(platforms).toStrictEqual([
            LINKS.spotify,
            LINKS.deezer,
            LINKS.appleMusic,
            LINKS.qobuz,
            LINKS.tidal,
            LINKS.amazonMusic,
        ]);
        expect(screen.getByText('Écouter Evoli sur')).toBeDefined();
        expect(screen.queryByText('Page artiste')).toBeNull();
        // YouTube already appears across the page: it is no longer a listening platform here.
        expect(document.querySelector(`.platforms a[href="${LINKS.youtube}"]`)).toBeNull();
        expect(screen.queryByText(/SoundCloud/)).toBeNull();
    });
});
