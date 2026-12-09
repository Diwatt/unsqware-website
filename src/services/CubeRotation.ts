/** Orientation of the logo cube, in radians around each axis. */
export class CubeRotation {
    public readonly x: number;
    public readonly y: number;
    public readonly z: number;

    public constructor(fields: { x: number; y: number; z: number }) {
        this.x = fields.x;
        this.y = fields.y;
        this.z = fields.z;
    }
}
