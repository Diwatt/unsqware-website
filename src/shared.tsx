// Shared constants, helpers and small components: mixing non-component
// and component exports is intentional here, so the react-refresh rule is ignored.
/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import { SeededRandom } from './services/SeededRandom';
import { WarpedShape } from './services/WarpedShape';

export const EMAIL = 'unsqwaremusique@gmail.com';
export const BOOKING_EMAIL = 'emma@kulturstudio.fr';

export const LINKS = {
    instagram: 'https://www.instagram.com/unsqware',
    youtube: 'https://www.youtube.com/@unsqware',
    facebook: 'https://www.facebook.com/unsqwaremusique',
    spotify: 'https://open.spotify.com/artist/1gAWrCVQilgg6uzjN1CmMw',
    deezer: 'https://www.deezer.com/fr/artist/291754311',
    appleMusic: 'https://music.apple.com/fr/artist/unsqware/1782342159',
    qobuz: 'https://www.qobuz.com/fr-fr/interpreter/unsqware/24775224',
    tidal: 'https://tidal.com/artist/52158403',
    // Amazon blocks automated reads: this is the Evoli album, not the artist page.
    amazonMusic: 'https://music.amazon.com/albums/B0DP7RY9G6',
    kulturBooking: 'https://kulturstudio.fr/kultur-booking/',
};

export function mailto(subject?: string): string {
    return `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
}

type SectionTagProps = { label: string; inverted?: boolean };

export function SectionTag({ label, inverted }: SectionTagProps) {
    // One warp per label, seeded by its text: each tag keeps its own shape, identical in the
    // pre-rendered HTML and in the browser, so React can take the static page over as is.
    const [clipPath] = useState(() => {
        const random = new SeededRandom(label);
        return new WarpedShape(() => random.next()).getClipPath();
    });

    return (
        <p className={inverted ? 'tag tag--inverted' : 'tag'}>
            <span className="tag__depth tag__depth--far" style={{ clipPath }} aria-hidden="true" />
            <span className="tag__depth tag__depth--near" style={{ clipPath }} aria-hidden="true" />
            <span className="tag__face" style={{ clipPath }}>
                {label}
            </span>
        </p>
    );
}

export function PlayIcon({ size = 14 }: { size?: number }) {
    return <span className="icon icon--play" style={{ width: size, height: size }} aria-hidden="true" />;
}

export function ArrowUpRight() {
    return <span className="icon icon--arrow-up-right" aria-hidden="true" />;
}
