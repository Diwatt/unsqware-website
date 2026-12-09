import type { CubeRotation } from './CubeRotation';
import type { SeededRandom } from './SeededRandom';

type Point = { x: number; y: number };

type Stroke = { from: number; to: number; reach: number };

/**
 * Wireframe cube drawn like the band's logo: each edge is a brush stroke that starts sharp and thick on one
 * corner and tapers to a point, often before reaching the next corner. Which corner and how far are seeded,
 * so the drawing is the same on the server pre-render and in the browser.
 */
export class SketchCube {
    // The 8 corners of a cube centred on the origin, and the 12 edges as pairs of corner indexes.
    private static readonly CORNERS = [
        [-1, -1, -1],
        [1, -1, -1],
        [1, 1, -1],
        [-1, 1, -1],
        [-1, -1, 1],
        [1, -1, 1],
        [1, 1, 1],
        [-1, 1, 1],
    ];
    private static readonly EDGES = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 4],
        [0, 4],
        [1, 5],
        [2, 6],
        [3, 7],
    ];
    // Shortest stroke, as a share of its edge; the rest of the range is seeded.
    private static readonly MIN_REACH = 0.55;
    // Camera distance in half-sides: a mild perspective, close to the flat drawing of the logo.
    private static readonly PERSPECTIVE = 7;

    private readonly center: Point;
    private readonly halfSide: number;
    private readonly strokes: Stroke[];

    public constructor(random: SeededRandom, center: Point, halfSide: number) {
        this.center = center;
        this.halfSide = halfSide;
        this.strokes = SketchCube.EDGES.map(([a, b]) => {
            const isReversed = random.next() < 0.5;
            const reach = SketchCube.MIN_REACH + random.next() * (1 - SketchCube.MIN_REACH);
            return isReversed ? { from: b, to: a, reach } : { from: a, to: b, reach };
        });
    }

    // One SVG `points` attribute per edge, for strokes of the given width at their thick end.
    public getStrokePoints(rotation: CubeRotation, width: number): string[] {
        const corners = SketchCube.CORNERS.map((corner) => this.project(corner, rotation));

        return this.strokes.map((stroke) =>
            this.getTaperedStroke(corners[stroke.from], corners[stroke.to], stroke.reach, width),
        );
    }

    // A long wedge: full width at the corner, still wide at 40 % of its length, then a sharp tip.
    private getTaperedStroke(start: Point, end: Point, reach: number, width: number): string {
        const tip = { x: start.x + (end.x - start.x) * reach, y: start.y + (end.y - start.y) * reach };
        const length = Math.hypot(tip.x - start.x, tip.y - start.y) || 1;
        const normal = { x: -(tip.y - start.y) / length, y: (tip.x - start.x) / length };
        const half = width / 2;
        const shoulder = { x: start.x + (tip.x - start.x) * 0.4, y: start.y + (tip.y - start.y) * 0.4 };
        const points = [
            { x: start.x + normal.x * half, y: start.y + normal.y * half },
            { x: shoulder.x + normal.x * half * 0.8, y: shoulder.y + normal.y * half * 0.8 },
            tip,
            { x: shoulder.x - normal.x * half * 0.8, y: shoulder.y - normal.y * half * 0.8 },
            { x: start.x - normal.x * half, y: start.y - normal.y * half },
        ];

        return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    }

    private project(corner: number[], rotation: CubeRotation): Point {
        const [x0, y0, z0] = corner;
        // Rotation around X, then Y, then Z.
        const y1 = y0 * Math.cos(rotation.x) - z0 * Math.sin(rotation.x);
        const z1 = y0 * Math.sin(rotation.x) + z0 * Math.cos(rotation.x);
        const x2 = x0 * Math.cos(rotation.y) + z1 * Math.sin(rotation.y);
        const z2 = -x0 * Math.sin(rotation.y) + z1 * Math.cos(rotation.y);
        const x3 = x2 * Math.cos(rotation.z) - y1 * Math.sin(rotation.z);
        const y3 = x2 * Math.sin(rotation.z) + y1 * Math.cos(rotation.z);
        const depth = SketchCube.PERSPECTIVE / (SketchCube.PERSPECTIVE - z2);

        return {
            x: this.center.x + x3 * this.halfSide * depth,
            y: this.center.y + y3 * this.halfSide * depth,
        };
    }
}
