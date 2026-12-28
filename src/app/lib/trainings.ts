// Single source of truth for training programs, in Bosnian (trainings) and English (trainingsEn).
// Used by the navbar (announcement bar + Obuka dropdown) and the /obuka page.
// Order here = order of tabs and dropdown items. New program: add an id to TrainingId and an object to BOTH lists.

import type { Lang } from './i18n';

export type TrainingId = 'pistol' | 'lowlight';

export type Training = {
  id: TrainingId;
  label: string;         // full program name
  tabLabel: string;      // short name used in tabs / schedule
  description: string[];
  requirements: string[];
  specs: { label: string; value: string }[];
  price?: string;        // shown next to the signup button (e.g. '80 KM')
  date?: string;         // shown in the announcement bar
  signupHref: string;
  open: boolean;         // false → "COMING SOON", signup disabled
  variants?: { id: string; label: string }[]; // optional choice inside one program (e.g. pistol / pistol + rifle)
};

export const trainings: Training[] = [
  {
    id: 'pistol',
    label: 'Trening za početnike - Level 1',
    tabLabel: 'PISTOL LEVEL 1',
    description: [
      'Trening je namijenjen osobama koje nemaju prethodno iskustvo s vatrenim oružjem ili su do sada imali minimalan kontakt s njim.',
      'Obuka uključuje praktične vježbe rukovanja pištoljem, pravilnog stava, osnovne tehnike gađanja, te sigurne manipulacije oružjem u kontrolisanim uslovima.',
      'Broj učesnika je ograničen na maksimalno 10 po terminu, kako bismo svakom polazniku mogli posvetiti dovoljno pažnje i osigurati kvalitetan i siguran trening.',
    ],
    requirements: [
      'Odjeća prilagođena vremenskim uslovima (trening se održava bez obzira na vremenske prilike)',
      'Sva potrebna oprema će Vam biti obezbijeđena',
    ],
    specs: [
      { label: 'Lokacija', value: 'Sportsko strelište Žuč' },
      { label: 'Trajanje', value: '60 Minuta' },
      { label: 'Polaznika', value: '10' },
    ],
    signupHref: '/prijava/pistol1',
    open: true,
  },
  {
    id: 'lowlight',
    label: 'Low light',
    tabLabel: 'LOW LIGHT',
    variants: [
      { id: 'pistol', label: 'Low light pistol' },
      { id: 'pistol-rifle', label: 'Low light pistol + rifle' },
    ],
    description: [
      'Trening uključuje praktične vježbe korištenja svjetla, kretanja i gađanja u noćnim uslovima.',
      'Broj učesnika je ograničen na maksimalno 10, kako bismo osigurali kvalitetnu i sigurnu obuku za svakog polaznika.',
    ],
    requirements: [
      'Pištolj i odgovarajuća futrola (nije dozvoljena upotreba kožnih ili najlonskih futrola)',
      'Zaštita za oči i uši (poželjna elektronska zaštita sluha)',
      'Najmanje 2 okvira (magazina), futrola za okvire',
      'Minimalno 110 metaka (moguće kupiti i kod nas)',
      'Ručna lampa (baterijska) sa svježim baterijama',
      'Ako koristite pištolj sa montiranom lampom, onda nosite samo to.',
      'Možete koristiti i čeonu lampu',
      'Odjeća prilagođena vremenskim uslovima (trening se održava bez obzira na vremenske prilike)',
    ],
    specs: [
      { label: 'Lokacija', value: 'Sportsko strelište Žuč' },
      { label: 'Trajanje', value: 'Bit će objavljeno naknadno' },
      { label: 'Polaznika', value: 'Maks. 10' },
    ],
    signupHref: '/prijava/lowlight',
    open: false,
  },
];

export const trainingsEn: Training[] = [
  {
    id: 'pistol',
    label: 'Beginner training - Level 1',
    tabLabel: 'PISTOL LEVEL 1',
    description: [
      'This training is for people with no previous experience with firearms, or only minimal contact with them so far.',
      'It covers practical pistol handling, correct stance, basic shooting technique and safe weapon handling in controlled conditions.',
      'Each session is limited to a maximum of 10 participants, so that every participant gets enough attention and the training stays safe and of high quality.',
    ],
    requirements: [
      'Clothing suited to the weather (training takes place in all weather conditions)',
      'All the equipment you need will be provided',
    ],
    specs: [
      { label: 'Location', value: 'Žuč shooting range' },
      { label: 'Duration', value: '60 minutes' },
      { label: 'Participants', value: '10' },
    ],
    signupHref: '/prijava/pistol1',
    open: true,
  },
  {
    id: 'lowlight',
    label: 'Low light',
    tabLabel: 'LOW LIGHT',
    variants: [
      { id: 'pistol', label: 'Low light pistol' },
      { id: 'pistol-rifle', label: 'Low light pistol + rifle' },
    ],
    description: [
      'The training covers practical use of a light, movement and shooting in night conditions.',
      'The number of participants is limited to a maximum of 10, to keep the training safe and of high quality for everyone.',
    ],
    requirements: [
      'Pistol and a suitable holster (leather or nylon holsters are not allowed)',
      'Eye and ear protection (electronic hearing protection preferred)',
      'At least 2 magazines and a magazine pouch',
      'At least 110 rounds (can also be bought from us)',
      'Handheld flashlight with fresh batteries',
      'If your pistol has a mounted light, bring only that.',
      'You can also use a headlamp',
      'Clothing suited to the weather (training takes place in all weather conditions)',
    ],
    specs: [
      { label: 'Location', value: 'Žuč shooting range' },
      { label: 'Time', value: 'To be announced' },
      { label: 'Participants', value: 'Max. 10' },
    ],
    signupHref: '/prijava/lowlight',
    open: false,
  },
];

export const getTrainings = (lang: Lang): Training[] => (lang === 'en' ? trainingsEn : trainings);

export const leaderboardUrl =
  process.env.NODE_ENV === 'production' ? 'https://app.kpsdelta.ba' : 'https://kpsdeltaapp.netlify.app';
