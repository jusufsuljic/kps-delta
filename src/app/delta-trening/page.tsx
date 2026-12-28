import PathPage, { type Step } from '../components/path/PathPage';

// "Put u Delti" — how a new person moves through the club, step by step (Bosnian + English).
// Edit the steps below in BOTH languages; facts not yet decided (Sunday times, membership price) are left out on purpose.
const TEAM_B = { bs: '/Delta_Put_do_Tima_B.pdf', en: '/Delta_Road_to_Team_B.pdf' };
const TEAM_A = { bs: '/Delta_Tim_A_Klasifikator.pdf', en: '/Delta_Team_A_Classifier_EN.pdf' };
const WHATSAPP = 'https://wa.me/38762669249';

const bs: Step[] = [
  {
    title: 'Trening za početnike',
    text: [
      'Sve počinje prijavom na trening za početnike (Level 1). Upoznaješ klub, pravila sigurnosti i osnove rukovanja pištoljem pod nadzorom instruktora.',
      'Ne trebaš imati iskustva niti svoju opremu — sva potrebna oprema će ti biti obezbijeđena.',
    ],
    cta: { label: 'PRIJAVI SE NA TRENING', href: '/obuka?tab=pistol' },
  },
  {
    title: 'Učlanjenje u klub',
    text: ['Tek nakon prvog treninga možeš se učlaniti u klub. Učlanjenjem dobijaš opciju godišnjeg članstva i postaješ redovan dio Delte.'],
    cta: { label: 'FORMA ZA UČLANJENJE', href: '/prijava' },
  },
  {
    title: 'Treniraj s ekipom',
    text: ['Treninzi se održavaju nedjeljom, u fiksnim terminima. Biraš ekipu u kojoj želiš trenirati:'],
    options: [
      { title: 'Ekipa muškaraca', text: 'Redovni nedjeljni treninzi u muškoj ekipi.' },
      { title: 'Ekipa djevojaka', text: 'Odvojeni treninzi u ženskoj ekipi.' },
    ],
  },
  {
    label: 'Za naprednije',
    title: 'Team B',
    text: ['Za one koji žele više: zahtjevnije treninge i praktično streljaštvo.'],
    ticks: ['Zahtjevniji treninzi', 'Fokus na praktično streljaštvo', 'Više redovnih aktivnosti u klubu'],
    note: 'Kako ući: službeno odradi svih 8 Delta drillova na klupskom treningu i nabavi osnovnu opremu za praktično streljaštvo.',
    cta: { label: 'POGLEDAJ PUT DO TIMA B', href: TEAM_B.bs, kind: 'pdf' },
    secondary: { label: 'PITAJ ZA TEAM B', href: WHATSAPP, kind: 'whatsapp' },
    other: { label: 'English version', href: TEAM_B.en, lang: 'en' },
  },
  {
    label: 'Za iskusne',
    title: 'Team A',
    text: ['Najprestižniji tim u klubu. Za sve koji misle da mogu proći klasifikator.'],
    ticks: ['Posebne i privatne grupe', 'Privatni eventi', 'Posebna podrška za treninge, obuke i takmičenja', 'Pristup instruktorskom timu'],
    note: 'Kako ući: prođi Tim A klasifikator — 30 metaka, 5 stage-ova, 135 od 150 bodova za prolaz. Sva pravila su u priručniku.',
    cta: { label: 'POGLEDAJ KLASIFIKATOR', href: TEAM_A.bs, kind: 'pdf' },
    other: { label: 'English version', href: TEAM_A.en, lang: 'en' },
  },
];

const en: Step[] = [
  {
    title: 'Beginner training',
    text: [
      'Everything starts with signing up for the beginner training (Level 1). You get to know the club, the safety rules and the basics of pistol handling under an instructor’s supervision.',
      'You don’t need any experience or your own gear — all the equipment you need will be provided.',
    ],
    cta: { label: 'SIGN UP FOR TRAINING', href: '/obuka?tab=pistol' },
  },
  {
    title: 'Join the club',
    text: ['You can join the club only after your first training. Joining gives you the annual membership option and makes you a regular part of Delta.'],
    cta: { label: 'MEMBERSHIP FORM', href: '/prijava' },
  },
  {
    title: 'Train with the team',
    text: ['Training takes place on Sundays at fixed times. You choose the team you want to train with:'],
    options: [
      { title: 'Men’s team', text: 'Regular Sunday training in the men’s team.' },
      { title: 'Women’s team', text: 'Separate training in the women’s team.' },
    ],
  },
  {
    label: 'For advanced shooters',
    title: 'Team B',
    text: ['For those who want more: more demanding training and practical shooting.'],
    ticks: ['More demanding training', 'Focus on practical shooting', 'More regular club activities'],
    note: 'How to get in: officially complete all 8 Delta drills at a club training and get basic practical shooting gear.',
    cta: { label: 'SEE THE ROAD TO TEAM B', href: TEAM_B.en, kind: 'pdf' },
    secondary: { label: 'ASK ABOUT TEAM B', href: WHATSAPP, kind: 'whatsapp' },
    other: { label: 'Bosanska verzija', href: TEAM_B.bs, lang: 'bs' },
  },
  {
    label: 'For experienced shooters',
    title: 'Team A',
    text: ['The most prestigious team in the club. For everyone who thinks they can pass the classifier.'],
    ticks: ['Special and private groups', 'Private events', 'Special support for training, courses and competitions', 'Access to the instructor team'],
    note: 'How to get in: pass the Team A classifier — 30 rounds, 5 stages, 135 of 150 points to pass. All the rules are in the handbook.',
    cta: { label: 'SEE THE CLASSIFIER', href: TEAM_A.en, kind: 'pdf' },
    other: { label: 'Bosanska verzija', href: TEAM_A.bs, lang: 'bs' },
  },
];

export default function DeltaTreningPage() {
  return (
    <PathPage
      label={{ bs: 'Put u Delti', en: 'Your path in Delta' }}
      title={{ bs: 'DELTA TRENING', en: 'DELTA PATH' }}
      lead={{ bs: 'Kako izgleda put kroz klub — od prvog treninga do Team A.', en: 'What the path through the club looks like — from your first training to Team A.' }}
      video={{ src: '/video/delta-trening.mp4', poster: '/video/delta-trening.jpg' }}
      steps={{ bs, en }}
    />
  );
}
