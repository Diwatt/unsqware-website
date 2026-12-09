import { useEffect, useId, useMemo, useState } from 'react';
import type { CubeRotation } from '../services/CubeRotation';
import { CubeTumble } from '../services/CubeTumble';
import { LogoArtwork } from '../services/LogoArtwork';
import { SeededRandom } from '../services/SeededRandom';
import { SketchCube } from '../services/SketchCube';

type LogoCubeProps = {
    // Displayed height in CSS pixels; the width follows the framing.
    height: number;
    label: string;
    // Width of the cube strokes in artwork units: thicker when the logo is small.
    strokeWidth: number;
};

// Cube orientation following the scroll with an eased catch-up; it stays on the logo pose
// under prefers-reduced-motion and during the server pre-render.
function useCubeRotation(tumble: CubeTumble): CubeRotation {
    const [rotation, setRotation] = useState(() => tumble.getRotationAt(0));

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
        let current = tumble.getRotationAt(window.scrollY);
        let frame = 0;
        setRotation(current);
        const step = () => {
            const target = tumble.getRotationAt(window.scrollY);
            current = tumble.approach(current, target, LogoArtwork.EASE);
            setRotation(current);
            frame = tumble.isSettled(current, target) ? 0 : requestAnimationFrame(step);
        };
        const onScroll = () => {
            if (!frame) {
                frame = requestAnimationFrame(step);
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
        };
    }, [tumble]);

    return rotation;
}

// The band's logo: the "unsqware" lettering over a sketched 3D cube that tumbles as the page scrolls.
export function LogoCube({ height, label, strokeWidth }: LogoCubeProps) {
    const tumble = useMemo(() => new CubeTumble(new SeededRandom(LogoArtwork.SEED)), []);
    const cube = useMemo(
        () => new SketchCube(new SeededRandom(LogoArtwork.SEED), LogoArtwork.CUBE_CENTER, LogoArtwork.CUBE_HALF_SIDE),
        [],
    );
    const rotation = useCubeRotation(tumble);
    const haloId = useId();
    const box = LogoArtwork.VIEW_BOX;
    const word = LogoArtwork.WORD;

    return (
        <svg
            role="img"
            aria-label={label}
            viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
            width={Math.round((height * box.width) / box.height)}
            height={height}
        >
            <defs>
                {/* A dark outline around the letters: the cube strokes stop short of them, as on the logo. */}
                <filter id={haloId} x="-5%" y="-10%" width="110%" height="120%">
                    <feMorphology in="SourceAlpha" operator="dilate" radius="18" result="grown" />
                    <feFlood className="logo-cube__halo" />
                    <feComposite in2="grown" operator="in" />
                </filter>
            </defs>
            <g className="logo-cube__strokes">
                {cube.getStrokePoints(rotation, strokeWidth).map((points, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: the 12 edges are fixed and never reordered
                    <polygon key={index} points={points} />
                ))}
            </g>
            <image
                href={word.src}
                x={word.x}
                y={word.y}
                width={word.width}
                height={word.height}
                filter={`url(#${haloId})`}
            />
            <image href={word.src} x={word.x} y={word.y} width={word.width} height={word.height} />
        </svg>
    );
}
