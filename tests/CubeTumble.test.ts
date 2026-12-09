import { describe, expect, it } from 'vitest';
import { CubeRotation } from '../src/services/CubeRotation';
import { CubeTumble } from '../src/services/CubeTumble';
import { SeededRandom } from '../src/services/SeededRandom';

describe('CubeTumble.getRotationAt', () => {
    it('starts on the logo pose at the top of the page', () => {
        const rotation = new CubeTumble(new SeededRandom('unsqware')).getRotationAt(0);

        expect(rotation).toStrictEqual(CubeTumble.BASE);
    });

    it('turns the cube on every axis as the page scrolls', () => {
        const rotation = new CubeTumble(new SeededRandom('unsqware')).getRotationAt(1200);

        expect(rotation.x).not.toBeCloseTo(CubeTumble.BASE.x);
        expect(rotation.y).not.toBeCloseTo(CubeTumble.BASE.y);
        expect(rotation.z).not.toBeCloseTo(CubeTumble.BASE.z);
    });

    it('gives the same tumble for the same seed', () => {
        const first = new CubeTumble(new SeededRandom('unsqware')).getRotationAt(800);
        const second = new CubeTumble(new SeededRandom('unsqware')).getRotationAt(800);

        expect(first).toStrictEqual(second);
    });
});

describe('CubeTumble.approach', () => {
    it('moves the given fraction of the way towards the target', () => {
        const tumble = new CubeTumble(new SeededRandom('unsqware'));
        const current = new CubeRotation({ x: 0, y: 1, z: -2 });
        const target = new CubeRotation({ x: 1, y: 3, z: 2 });

        expect(tumble.approach(current, target, 0.25)).toStrictEqual(new CubeRotation({ x: 0.25, y: 1.5, z: -1 }));
    });
});

describe('CubeTumble.isSettled', () => {
    it('is settled once every axis is within the settling delta', () => {
        const tumble = new CubeTumble(new SeededRandom('unsqware'));
        const target = new CubeRotation({ x: 1, y: 1, z: 1 });

        expect(tumble.isSettled(new CubeRotation({ x: 1.0001, y: 0.9999, z: 1 }), target)).toBe(true);
    });

    it('is not settled while one axis is still away', () => {
        const tumble = new CubeTumble(new SeededRandom('unsqware'));
        const target = new CubeRotation({ x: 1, y: 1, z: 1 });

        expect(tumble.isSettled(new CubeRotation({ x: 1, y: 1, z: 1.1 }), target)).toBe(false);
    });
});
