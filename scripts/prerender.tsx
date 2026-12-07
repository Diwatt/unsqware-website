// Site pre-rendering: generates the static HTML (FR + EN) from the React app itself.
// Chained by `pnpm build`:
//   1. `vite build --ssr scripts/prerender.tsx --outDir .prerender` compiles this file
//   2. `node .prerender/prerender.js` runs it in Node (node: imports externalized by Vite)
// Outputs:
//   - dist/index.html    → FR page (https://unsqware.com/)
//   - dist/en/index.html → EN page (https://unsqware.com/en/)
//   - dist/sitemap.xml   → both URLs + hreflang + lastmod = build date
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { renderToString } from 'react-dom/server';
import { App } from '../src/App';
import { i18n } from '../src/i18n';

type Lang = 'fr' | 'en';

const DOMAIN = 'https://unsqware.com';
const PLACEHOLDER = '<!--APP_HTML-->';

// <head> strings of the (FR) template and their EN versions for the /en/ page.
const FR_HEAD = {
    title: 'UNSQWARE - Jazz Prog',
    metaDescription:
        'UNSQWARE, quartet jazz prog de Nantes : jazz moderne, rock et musique progressive. Totem Live Session, premier EP début 2027, dates de concerts et contact.',
    ogDescription:
        'À la croisée du jazz moderne, du rock et de la musique progressive : le quartet nantais UNSQWARE. Totem Live Session, concerts et premier EP début 2027.',
    ogImageAlt: "Les quatre musiciens d'UNSQWARE sur un quai de Nantes, devant une grue",
};
// The tab title stays the same in both languages: "Jazz Prog" is the band's own tagline.
const EN_HEAD = {
    title: 'UNSQWARE - Jazz Prog',
    metaDescription:
        'UNSQWARE, prog jazz quartet from Nantes, France: modern jazz, rock and progressive music. Totem Live Session, debut EP in early 2027, upcoming shows and contact.',
    ogDescription:
        'At the crossroads of modern jazz, rock and progressive music: the Nantes quartet UNSQWARE. Totem Live Session, live shows and a debut EP in early 2027.',
    ogImageAlt: 'The four members of UNSQWARE on a Nantes quay, in front of a crane',
};

// Replaces `needle` and fails the build if it cannot be found:
// avoids deploying a half-translated EN page after a template edit.
function replaceStrict(html: string, needle: string, replacement: string, label: string): string {
    if (!html.includes(needle)) {
        throw new Error(`prerender: not found in template (${label})`);
    }
    return html.replaceAll(needle, replacement);
}

// Renders are sequential at the call site: a single i18n singleton, rendering
// them in parallel would interleave changeLanguage calls and mix languages.
async function renderStatic(lang: Lang): Promise<string> {
    await i18n.changeLanguage(lang);
    // renderToString (not renderToStaticMarkup): its text-node markers let the browser hydrate the HTML.
    return renderToString(<App />);
}

async function main(): Promise<void> {
    // `pnpm build` runs from the project root.
    const dist = path.join(process.cwd(), 'dist');
    const today = new Date().toISOString().slice(0, 10);

    const template = await readFile(path.join(dist, 'index.html'), 'utf8');
    if (!template.includes(PLACEHOLDER)) {
        throw new Error('prerender: <!--APP_HTML--> placeholder missing from dist/index.html');
    }

    const frHtml = await renderStatic('fr');
    const enHtml = await renderStatic('en');

    // ── FR page (root): the template is already in FR ──
    await writeFile(path.join(dist, 'index.html'), template.replace(PLACEHOLDER, frHtml));

    // ── EN page (/en/): same tags, content and metadata in English ──
    let enPage = template.replace(PLACEHOLDER, enHtml);
    enPage = replaceStrict(enPage, '<html lang="fr">', '<html lang="en">', 'lang');
    enPage = replaceStrict(
        enPage,
        '<link rel="canonical" href="https://unsqware.com/" />',
        `<link rel="canonical" href="${DOMAIN}/en/" />`,
        'canonical',
    );
    enPage = replaceStrict(
        enPage,
        '<meta property="og:url" content="https://unsqware.com/" />',
        `<meta property="og:url" content="${DOMAIN}/en/" />`,
        'og:url',
    );
    enPage = replaceStrict(
        enPage,
        '<meta property="og:locale:alternate" content="en_US" />',
        '<meta property="og:locale:alternate" content="fr_FR" />',
        'og:locale:alternate',
    );
    enPage = replaceStrict(
        enPage,
        '<meta property="og:locale" content="fr_FR" />',
        '<meta property="og:locale" content="en_US" />',
        'og:locale',
    );
    enPage = replaceStrict(enPage, FR_HEAD.title, EN_HEAD.title, 'titre');
    enPage = replaceStrict(enPage, FR_HEAD.metaDescription, EN_HEAD.metaDescription, 'meta description');
    enPage = replaceStrict(enPage, FR_HEAD.ogDescription, EN_HEAD.ogDescription, 'og:description');
    enPage = replaceStrict(enPage, FR_HEAD.ogImageAlt, EN_HEAD.ogImageAlt, 'og:image:alt');

    await mkdir(path.join(dist, 'en'), { recursive: true });
    await writeFile(path.join(dist, 'en/index.html'), enPage);

    // ── Sitemap: both URLs, hreflang included, lastmod = build date ──
    const alternates = `    <xhtml:link rel="alternate" hreflang="fr" href="${DOMAIN}/"/>
    <xhtml:link rel="alternate" hreflang="en" href="${DOMAIN}/en/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${DOMAIN}/"/>
`;
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${DOMAIN}/</loc>
    <lastmod>${today}</lastmod>
${alternates}  </url>
  <url>
    <loc>${DOMAIN}/en/</loc>
    <lastmod>${today}</lastmod>
${alternates}  </url>
</urlset>
`;
    await writeFile(path.join(dist, 'sitemap.xml'), sitemap);

    console.log(`prerender ✓  dist/index.html (FR) · dist/en/index.html (EN) · sitemap.xml (${today})`);
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
