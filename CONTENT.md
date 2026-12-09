# UNSQWARE — Contenu du site

> Site **one-page scroll** : navigation par ancres + scrollspy, bilingue FR / EN.
> Depuis novembre 2026, le site est **la version web de l'EPK 2027** : mêmes couleurs, mêmes photos, même contenu, même ton.
> Dernière mise à jour : 2026-12-09.

## Structure de la page

Les étiquettes de section n'ont pas de numéro : elles reprennent les libellés du menu.
Quand les retours du groupe sur le site et l'EPK divergent, les retours sur le site priment : pas de Parcours, pas de
« Studio & live », un seul contact (l'email).

| Section (ancre) | Contenu (page de l'EPK) |
|---|---|
| **Accueil** (`#accueil`) | photo du mur rayé (couverture EPK) · « Jazz prog — Nantes » · accroche · badge « Premier EP — début 2027 » · CTA « Programmer UNSQWARE » + « Voir la Totem Live Session » · liens réseaux |
| **Le groupe** (`#groupe`) | « Un carré qui se déforme » · bio (3 premiers paragraphes, sans la phrase d'accroche déjà dans l'en-tête) · photo de groupe légendée (de gauche à droite : Fabien, Victor, Charles, Florian) · encadré des influences — EPK p. 2-3 |
| **Sorties** (`#sorties`) | lecteur **Totem Live Session** + texte + 2 titres · encadré « Premier EP » · encadré **Evoli** + Spotify / Deezer / Apple Music / Qobuz / Tidal / Amazon Music (noms cliquables) — EPK p. 5 |
| **Agenda** (`#agenda`) | 3 photos de jeu (basse en studio, guitare sur scène, trio en concert) · **À venir** (agenda Google ; sans date, une phrase d'attente) · **Passé — 2026** (titre « 2026 ») — EPK p. 6 |
| **Réseaux** (`#reseaux`) | Instagram, YouTube, Facebook |
| **Nous contacter** (`#contact`) | photo devant la fresque bleue · « Programmer UNSQWARE » · email (copiable) · booking accompagné par Kultur Booking (lien vers sa page) · formats de set · presse · téléchargement de l'EPK — EPK p. 7 |

Le titre de l'onglet est **« UNSQWARE - Jazz Prog »** (FR et EN). Le favicon est le logo complet « unsqware JAZZ. PROG. », noir sur fond blanc.
Dans la barre du haut, le logo est animé : le mot « unsqware » (sans « JAZZ. PROG. », `public/images/logo-unsqware-mot.png`) devant un cube 3D dessiné au trait, comme sur le logo, qui tourne de façon pseudo-aléatoire quand on fait défiler la page (immobile si le visiteur a demandé moins d'animations ; réglages dans `src/services/CubeTumble.ts`). Le pied de page garde le logo d'origine, fixe, en version claire avec le bandeau « JAZZ. PROG. » ocre (`public/images/logo-unsqware-clair.png`).

## Où modifier quoi (sans compétences techniques)

| Contenu | Fichier |
|---|---|
| Tous les textes du site (FR / EN) | `src/locales/fr.json`, `src/locales/en.json` |
| Musiciens (ordre de la photo) et influences | `src/data/groupe.ts` |
| Dates passées 2026 (y ajouter un concert une fois joué) | `src/data/agenda.ts` |
| Choix des photos | `src/data/photos.ts` (fichiers dans `public/images/`) |
| Dates de concerts à venir | agenda Google (titre commençant par `[GIG]`) |
| Couleurs | `src/styles/_base.scss` (bloc `:root`) |

## Identité

- **Nom** : UNSQWARE
- **Genre** : jazz prog (EN : prog jazz) — jazz moderne, rock et musique progressive, instrumental
- **Ville** : Nantes, France
- **Formé** : à Nantes en **2022**
- **Signature visuelle** : un carré qui se déforme (Totem Live Session, logo « unsqware JAZZ. PROG. »)
- **Couleurs (EPK 2027)** : fond gris-bleu nuit `#15191c`, texte `#e8e8e6`, ocre `#d69a4c` (accent), bleu canard `#5b8fa3` (accent secondaire)
- **Polices** : Big Shoulders Display (titres), Instrument Sans (texte), JetBrains Mono (étiquettes)

## Accroche

> À la croisée du jazz moderne, du rock et de la musique progressive, UNSQWARE façonne un univers instrumental singulier mêlant textures électriques, grooves organiques et envolées improvisées.

## Bio

La bio longue fait 8 paragraphes (source : Google Doc du groupe, novembre 2026). Seuls les 3 premiers sont sur le site, dans « Le groupe ». La section « Studio & live », qui portait la suite, a été retirée le 2026-11-25. La version anglaise a été écrite à partir de la bio courte EN. Sources dans `site-update/content/` (`bio-longue-fr.md`, `bios-courtes.md`).

Points clés : formé à Nantes en 2022 · session Batiskaf en 2024 (titre **Evoli**) · Totem Live Session en 2025 à La Maison du Son · en 2026, accompagnement par deux structures nantaises, Prun'Radio, Prog Night #1 à La Carrière, une quinzaine de concerts · premier EP de six titres enregistré avec Franck Martin à Rennes (Ezurlie Magic Studio, producteur de Namas), sortie début 2027.

## Les musiciens

| Nom | Instrument |
|---|---|
| Florian Roy | Basse, contrebasse, compositions |
| Charles Demay | Batterie |
| Fabien Maurin | Guitare (formé au CIM, Paris) |
| Victor Pavel | Piano, claviers |

## Influences

Aaron Parks, The Cinematic Orchestra, Avishai Cohen, Julien Lourau, Gogo Penguin, Snarky Puppy, Nate Smith, Ryo Miyachi, Foehn Trio — chaque nom est un lien (site officiel, sinon Bandcamp ou Wikipédia), modifiable dans `src/data/groupe.ts`.

## Parcours (EPK uniquement, retiré du site)

| Année | Événement |
|---|---|
| 2022 | Création du groupe à Nantes |
| 2023 | Conservatoire de Nantes · Le Caboulot · Festival d'été ACCOORD · Le Poum Poum T'chak · Festival Bar-Bars |
| 2024 | Session studio au Batiskaf (Nantes) · Festival OFF du Printemps de Bourges · Short-list Talents Jazz des Rendez-vous de l'Erdre |
| 2025 | Totem Live Session, La Maison du Son (Port-Saint-Père) |
| 2026 | Une quinzaine de dates dans la métropole nantaise et les environs · Enregistrement de l'EP avec Franck Martin |
| Début 2027 | Premier EP |

Les 11 dates passées de 2026 sont dans `src/data/agenda.ts` ; la date à venir (Chez Maurice, 05/12/26) vient de l'agenda Google.

## Sorties

- **Totem Live Session** (2025, La Maison du Son, Port-Saint-Père) : Abandon me (05:51), Find the Meaning (11:26) — YouTube `I4tQ71Z90Hw`
- **Evoli** (studio Batiskaf, 2024) : disponible sur toutes les plateformes
- **Premier EP** : six titres, enregistré avec Franck Martin à Rennes, sortie début 2027 (titres non listés)

## Liens / plateformes

| Plateforme | URL |
|---|---|
| Site | https://unsqware.com/ (raccourci : unsqwa.re) |
| YouTube | https://www.youtube.com/@unsqware |
| Instagram | https://www.instagram.com/unsqware |
| Facebook | https://www.facebook.com/unsqwaremusique |
| SoundCloud (plus affiché sur le site) | https://soundcloud.com/unsqware-musique |
| Spotify | https://open.spotify.com/artist/1gAWrCVQilgg6uzjN1CmMw |
| Deezer | https://www.deezer.com/fr/artist/291754311 |
| Apple Music | https://music.apple.com/fr/artist/unsqware/1782342159 |
| Qobuz | https://www.qobuz.com/fr-fr/interpreter/unsqware/24775224 |
| Tidal | https://tidal.com/artist/52158403 |
| Amazon Music | https://music.amazon.com/albums/B0DP7RY9G6 (album Evoli, page artiste à récupérer) |
| Bandcamp | pas de page (à voir avec iMusician) |
| Linktree | https://linktr.ee/unsqware |

## Contact

- **Email** : unsqwaremusique@gmail.com
- **Formats** : set de 45 min à 1 h, ou 2 × 45 min — fiche technique et plan de scène sur demande (le tremplin n'est plus mentionné)
- **Dossier de presse** : `public/UNSQWARE-EPK-2027.pdf` (téléchargeable depuis la section Contact)
- Les téléphones de Florian et Charles, le site et les réseaux figurent dans le contact de l'EPK, mais le site ne garde que l'email (retour du groupe)

## Photos

Nouveau shooting de novembre 2026 (mur rayé, graff, grue) et shooting MDS (le bandeau MDS de l'Agenda a été remplacé le 2026-11-26 par 3 photos de jeu : `public/images/jeu-*.webp`). La grille de photos studio / live est partie avec la section « Studio & live ». Les photos du shooting ZAW ont été retirées. Les originaux (JPEG et WebP) sont dans `site-update/assets/photos/`.

---

## SEO

Domaine canonique : **https://unsqware.com/** (depuis le 2026-11-25) — unsqwa.re, unsqware.fr, les variantes www et unsqware.vercel.app redirigent vers lui. Le QR code de l'EPK pointe vers unsqware.com. Penser à déclarer unsqware.com dans Google Search Console et Bing Webmaster Tools.

Le HTML statique (FR + EN) est **généré à chaque build depuis l'app React elle-même** : `pnpm build` enchaîne `tsc` → build client → build SSR + génération (`scripts/prerender.tsx`). React reprend ensuite ce HTML dans le navigateur (`hydrateRoot`).

| Sortie | Contenu |
|---|---|
| `dist/index.html` | page FR (https://unsqware.com/) |
| `dist/en/index.html` | page EN (https://unsqware.com/en/) : contenu + métadonnées traduites |
| `dist/sitemap.xml` | les deux URL + hreflang + `lastmod` = date du build |

Points de repère :
- **Balises head** (titre, OG, Twitter, JSON-LD) : dans `index.html` ; les textes EN du head sont dans `scripts/prerender.tsx` (constante `EN_HEAD`).
- **Concerts** : chaque date de l'agenda Google part aussi en données structurées « MusicEvent » pour Google.
- **IndexNow** : Bing et les autres moteurs sont prévenus automatiquement après chaque déploiement en production (`.github/workflows/indexnow.yml`).
- **En dev** (`pnpm dev`), la page est vide avant le montage React — normal, le pré-rendu n'existe qu'au build.
