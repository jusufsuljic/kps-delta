// Single source of truth for the /drills page.
//
// HOW TO ADD A DRILL
// 1. Put the target image (1200×900 .jpg) and the PDF in /public/drills/.
// 2. Optional video: put an .mp4 in /public/video/drills/ (e.g. /video/drills/doritos.mp4),
//    or paste a YouTube/Instagram link. Leave `video` out and the button shows "VIDEO USKORO".
// 3. Add an object to the `drills` array below. Order here = order on the page.
// Empty "USKORO" cards fill the grid up to DRILL_SLOTS, so the page already shows room for the full set.

import type { Bi } from './i18n';

export type Drill = {
  id: string;
  title: string;
  shootingStandard: Bi;   // { bs, en } — English matches the PDF
  startPosition: Bi;
  distance: Bi;
  image: string;  // path in /public
  pdf: string;    // path in /public
  video?: string; // /video/drills/<file>.mp4 (plays on the page) or an external https:// link (opens in a new tab)
};

/** How many drill cards the page reserves in total (real drills + "USKORO" placeholders). */
export const DRILL_SLOTS = 8;

export const drills: Drill[] = [
  {
    id: 'doritos',
    title: 'Doritos',
    shootingStandard: { bs: 'Na signal izvuci pištolj i gađaj svaki trokut s 1 metkom.', en: 'On signal draw and engage each triangle with 1 RND.' },
    startPosition: { bs: 'Napunjen pištolj u futroli. Ruke ne dodiruju oružje.', en: 'Loaded pistol in holster. Hands not touching weapon.' },
    distance: { bs: 'PIŠTOLJ - 5 METARA, PUŠKA - 10 METARA', en: 'PISTOL - 5 METERS, RIFLE - 10 METERS' },
    image: '/drills/doritos.jpg',
    pdf: '/drills/Delta_Doritos.pdf',
  },
  {
    id: '3-reload-3',
    title: '3 Reload 3',
    shootingStandard: { bs: 'Na signal izvuci pištolj i gađaj bilo koji krug s 3 metka. Zamijeni okvir i odmah gađaj drugi krug s 3 metka.', en: 'On signal draw and engage either circle with 3 RDS. Reload and immediately engage the other circle with 3 RDS.' },
    startPosition: { bs: 'Napunjen pištolj u futroli. Ruke ne dodiruju oružje.', en: 'Loaded pistol in holster. Hands not touching weapon.' },
    distance: { bs: 'PIŠTOLJ - 5 METARA, PUŠKA - 10 METARA', en: 'PISTOL - 5 METERS, RIFLE - 10 METERS' },
    image: '/drills/3-reload-3.jpg',
    pdf: '/drills/Delta_3_Reload_3.pdf',
  },
  {
    id: '3-3-3',
    title: '3-3-3',
    shootingStandard: { bs: 'Na signal izvuci pištolj i gađaj svaki pravougaonik i krug s 3 metka.', en: 'On signal draw and engage each rectangle and circle with 3 RDS.' },
    startPosition: { bs: 'Napunjen pištolj u futroli. Ruke ne dodiruju oružje.', en: 'Loaded pistol in holster. Hands not touching weapon.' },
    distance: { bs: 'PIŠTOLJ - 7 METARA, PUŠKA - 10 METARA', en: 'PISTOL - 7 METERS, RIFLE - 10 METERS' },
    image: '/drills/3-3-3.jpg',
    pdf: '/drills/Delta_3-3-3.pdf',
  },
  {
    id: 'ten-and-five',
    title: 'Ten & Five',
    shootingStandard: { bs: 'Na signal izvuci pištolj i gađaj krug s 5 metaka.', en: 'On signal draw and engage circle with 5 RDS.' },
    startPosition: { bs: 'Napunjen pištolj u futroli. Ruke ne dodiruju oružje.', en: 'Loaded pistol in holster. Hands not touching weapon.' },
    distance: { bs: 'PIŠTOLJ - 10 METARA, PUŠKA - 15 METARA', en: 'PISTOL - 10 METERS, RIFLE - 15 METERS' },
    image: '/drills/ten-and-five.jpg',
    pdf: '/drills/Delta_Ten_and_Five.pdf',
  },
  {
    id: 'c4',
    title: 'C4',
    shootingStandard: { bs: 'Na signal izvuci oružje i gađaj jedan krug s 1 metkom. Jedan pokušaj po krugu, 4 kruga. Zbir svih pokušaja je ukupno vrijeme.', en: 'On signal, draw and engage one circle with 1 round. One attempt per circle, 4 circles. The sum of all attempts is the total time.' },
    startPosition: { bs: 'Napunjen pištolj u futroli. Ruke ne dodiruju oružje.', en: 'Loaded pistol in holster. Hands not touching weapon.' },
    distance: { bs: 'PIŠTOLJ - 5 METARA, PUŠKA - 10 METARA', en: 'PISTOL - 5 METERS, RIFLE - 10 METERS' },
    image: '/drills/c4.jpg',
    pdf: '/drills/Delta_C4_v2.pdf',
  },
  {
    id: '5-dots',
    title: '5 Dots',
    shootingStandard: { bs: 'Na signal izvuci pištolj i gađaj svaki krug s 1 metkom.', en: 'On signal, draw and engage each circle with 1 round.' },
    startPosition: { bs: 'Napunjen pištolj u futroli. Ruke ne dodiruju oružje.', en: 'Loaded pistol in holster. Hands not touching weapon.' },
    distance: { bs: 'PIŠTOLJ - 5 METARA, PUŠKA - 7 METARA', en: 'PISTOL - 5 METERS, RIFLE - 7 METERS' },
    image: '/drills/5-dots.jpg',
    pdf: '/drills/Delta_5_Dots_v2.pdf',
  },
  {
    id: 'no-pressure',
    title: 'No Pressure',
    shootingStandard: { bs: 'Na signal izvuci pištolj i gađaj bočne krugove s po 2 metka — jedan samo dominantnom rukom, a drugi samo nedominantnom rukom. Srednji krug gađaj slobodno s 2 metka.', en: 'On signal draw and engage the side circles with 2 RNDS — one with dominant hand only and one with non-dominant hand only. Engage the center circle freestyle with 2 RNDS.' },
    startPosition: { bs: 'Napunjen pištolj u futroli. Ruke ne dodiruju oružje.', en: 'Loaded pistol in holster. Hands not touching weapon.' },
    distance: { bs: 'PIŠTOLJ - 5 METARA, PUŠKA - 10 METARA', en: 'PISTOL - 5 METERS, RIFLE - 10 METERS' },
    image: '/drills/no-pressure.jpg',
    pdf: '/drills/Delta_No_Pressure.pdf',
  },
  {
    id: 'shape-control',
    title: 'Shape Control',
    shootingStandard: { bs: 'Na signal gađaj svaki oblik onoliko puta koliko piše u njemu.', en: 'On signal, engage each shape with the number of rounds indicated inside it.' },
    startPosition: { bs: 'Napunjen pištolj u futroli. Ruke ne dodiruju oružje.', en: 'Loaded pistol in holster. Hands not touching weapon.' },
    distance: { bs: 'PIŠTOLJ - 5 METARA, PUŠKA - 10 METARA', en: 'PISTOL - 5 METERS, RIFLE - 10 METERS' },
    image: '/drills/shape-control.jpg',
    pdf: '/drills/Delta_Shape_Control.pdf',
  },
];
