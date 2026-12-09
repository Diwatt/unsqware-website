// ════════════════════════════════════════════════════════════════════
//  BAND CONTENT — editable without technical knowledge
// ════════════════════════════════════════════════════════════════════
//  Only edit the text inside double quotes " ".
//  ⚠ Do not remove commas, curly braces { } or square brackets [ ].
//  After editing, restart the site to see the changes.

// ── The musicians ──────────────────────────────────────────────────
//  Listed under the group photo (src/data/photos.ts → bandPhoto), in
//  the order they stand on it, from left to right.
//    name   : the musician's name
//    roleFr : what they play (French version of the site)
//    roleEn : the English version of the role
export const members = [
    { name: 'Fabien Maurin', roleFr: 'Guitare', roleEn: 'Guitar' },
    { name: 'Victor Pavel', roleFr: 'Piano · claviers', roleEn: 'Piano · keys' },
    { name: 'Charles Demay', roleFr: 'Batterie', roleEn: 'Drums' },
    { name: 'Florian Roy', roleFr: 'Basse · contrebasse · compos', roleEn: 'Bass · double bass · writing' },
];

// ── The influences ─────────────────────────────────────────────────
//  Displayed separated by "/", each name links to a page to discover the artist.
//    name : the artist's name, as displayed
//    url  : official website, else Bandcamp or Wikipedia
export const influences = [
    { name: 'Aaron Parks', url: 'https://en.wikipedia.org/wiki/Aaron_Parks' },
    { name: 'The Cinematic Orchestra', url: 'https://cinematicorchestra.com' },
    { name: 'Avishai Cohen', url: 'https://avishaicohen.com' },
    { name: 'Julien Lourau', url: 'https://fr.wikipedia.org/wiki/Julien_Lourau' },
    { name: 'Gogo Penguin', url: 'https://gogopenguin.co.uk' },
    { name: 'Snarky Puppy', url: 'https://snarkypuppy.com' },
    { name: 'Nate Smith', url: 'https://www.natesmithdrums.com' },
    { name: 'Ryo Miyachi', url: 'https://ryomiyachi.com' },
    { name: 'Foehn Trio', url: 'https://foehntrio.bandcamp.com' },
];
