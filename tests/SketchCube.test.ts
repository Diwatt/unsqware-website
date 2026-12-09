import { describe, expect, it } from 'vitest';
import { CubeRotation } from '../src/services/CubeRotation';
import { SeededRandom } from '../src/services/SeededRandom';
import { SketchCube } from '../src/services/SketchCube';

const pose = new CubeRotation({ x: -0.74, y: -1.868, z: -3.48 });

function parse(points: string): number[][] {
    return points.split(' ').map((pair) => pair.split(',').map(Number));
}

describe('SketchCube.getStrokePoints', () => {
    it('draws the 12 edges as five-point tapered strokes', () => {
        const strokes = new SketchCube(new SeededRandom('unsqware'), { x: 0, y: 0 }, 100).getStrokePoints(pose, 10);

        expect(strokes).toHaveLength(12);
        expect(strokes.every((points) => parse(points).length === 5)).toBe(true);
    });

    it('gives each stroke the requested width at its thick end', () => {
        const [first] = new SketchCube(new SeededRandom('unsqware'), { x: 0, y: 0 }, 100).getStrokePoints(pose, 10);
        const points = parse(first);

        expect(Math.hypot(points[0][0] - points[4][0], points[0][1] - points[4][1])).toBeCloseTo(10, 0);
    });

    it('draws the same cube for the same seed and pose', () => {
        const first = new SketchCube(new SeededRandom('unsqware'), { x: 50, y: 50 }, 40).getStrokePoints(pose, 4);
        const second = new SketchCube(new SeededRandom('unsqware'), { x: 50, y: 50 }, 40).getStrokePoints(pose, 4);

        expect(first).toStrictEqual(second);
    });

    it('moves the strokes when the cube turns', () => {
        const cube = new SketchCube(new SeededRandom('unsqware'), { x: 0, y: 0 }, 100);
        const turned = new CubeRotation({ x: pose.x + 0.5, y: pose.y, z: pose.z });

        expect(cube.getStrokePoints(turned, 10)).not.toStrictEqual(cube.getStrokePoints(pose, 10));
    });

    it('stays finite when a stroke collapses to a point', () => {
        const strokes = new SketchCube(new SeededRandom('unsqware'), { x: 5, y: 5 }, 0).getStrokePoints(pose, 10);

        expect(strokes.every((points) => parse(points).flat().every(Number.isFinite))).toBe(true);
    });
});
