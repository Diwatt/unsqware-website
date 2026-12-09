import { CubeRotation } from './CubeRotation';
import type { SeededRandom } from './SeededRandom';

/**
 * Turns the scroll position into a cube orientation that tumbles in a seemingly random way: a slow steady
 * spin plus a few sine waves with seeded phases, so it stays smooth and lands back on the logo pose at the top.
 */
export class CubeTumble {
    // Pose of the cube on the band's logo, at the top of the page.
    public static readonly BASE = new CubeRotation({ x: -0.74, y: -1.868, z: -3.48 });
    public static readonly SETTLED_DELTA = 0.0005;
    // Steady spin per scrolled pixel, then [amplitude, frequency] of each wobble, per axis.
    private static readonly SPIN = { x: 0.0011, y: 0.0016, z: 0.0004 };
    private static readonly WOBBLES = {
        x: [
            [0.7, 0.0019],
            [0.3, 0.0047],
        ],
        y: [
            [0.6, 0.0013],
            [0.25, 0.0039],
        ],
        z: [
            [0.4, 0.0023],
            [0.15, 0.0061],
        ],
    };

    private readonly phases: { x: number[]; y: number[]; z: number[] };

    public constructor(random: SeededRandom) {
        this.phases = {
            x: CubeTumble.WOBBLES.x.map(() => random.next() * Math.PI * 2),
            y: CubeTumble.WOBBLES.y.map(() => random.next() * Math.PI * 2),
            z: CubeTumble.WOBBLES.z.map(() => random.next() * Math.PI * 2),
        };
    }

    // Moves `current` a fraction of the way towards `target`, for an eased follow of the scroll.
    public approach(current: CubeRotation, target: CubeRotation, factor: number): CubeRotation {
        return new CubeRotation({
            x: current.x + (target.x - current.x) * factor,
            y: current.y + (target.y - current.y) * factor,
            z: current.z + (target.z - current.z) * factor,
        });
    }

    public getRotationAt(scrollY: number): CubeRotation {
        return new CubeRotation({
            x: CubeTumble.BASE.x + this.getOffset(scrollY, CubeTumble.SPIN.x, CubeTumble.WOBBLES.x, this.phases.x),
            y: CubeTumble.BASE.y + this.getOffset(scrollY, CubeTumble.SPIN.y, CubeTumble.WOBBLES.y, this.phases.y),
            z: CubeTumble.BASE.z + this.getOffset(scrollY, CubeTumble.SPIN.z, CubeTumble.WOBBLES.z, this.phases.z),
        });
    }

    public isSettled(current: CubeRotation, target: CubeRotation): boolean {
        return (
            Math.abs(target.x - current.x) < CubeTumble.SETTLED_DELTA &&
            Math.abs(target.y - current.y) < CubeTumble.SETTLED_DELTA &&
            Math.abs(target.z - current.z) < CubeTumble.SETTLED_DELTA
        );
    }

    // Each wobble is shifted by its value at 0, so that every offset is exactly 0 at the top of the page.
    private getOffset(scrollY: number, spin: number, wobbles: number[][], phases: number[]): number {
        return wobbles.reduce(
            (sum, [amplitude, frequency], index) =>
                sum + amplitude * (Math.sin(scrollY * frequency + phases[index]) - Math.sin(phases[index])),
            scrollY * spin,
        );
    }
}
