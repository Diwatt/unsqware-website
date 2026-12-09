/** Layout of the band's logo, in the units of the original artwork (a 1868 px square). */
export class LogoArtwork {
    public static readonly CUBE_CENTER = { x: 894, y: 924 };
    public static readonly CUBE_HALF_SIDE = 560;
    // Share of the scroll gap the cube catches up on each frame: a short, soft ease.
    public static readonly EASE = 0.12;
    public static readonly SEED = 'unsqware';
    public static readonly WORD = { x: 25, y: 797, width: 1829, height: 468, src: '/images/logo-unsqware-mot.png' };
    // Centred on the word, tall enough for the whole height of the menu bar: more of the cube shows around it.
    public static readonly VIEW_BOX = { x: -120, y: 344, width: 2108, height: 1375 };
}
