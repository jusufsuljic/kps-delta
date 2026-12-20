import PathPage, { type Step } from '../components/path/PathPage';

// "Trening za dame" — same layout as Delta trening (Bosnian + English). Three steps: beginner training,
// joining the club in the Ladies team (women-only fixed slots), then Team B with everyone else.
const TEAM_B = { bs: '/Delta_Put_do_Tima_B.pdf', en: '/Delta_Road_to_Team_B.pdf' };
const WHATSAPP = 'https://wa.me/38762669249';

const bs: Step[] = [
  {
    title: 'Trening za početnike',
    text: [
      'Prvi korak je trening za početnike (Level 1), zajedno s ostalim polaznicima. Upoznaješ klub, pravila sigurnosti i osnove rukovanja pištoljem pod nadzorom instruktora.',
      'Ne trebaš imati iskustva niti svoju opremu — sva potrebna oprema će ti biti obezbijeđena.',
    ],
    cta: { label: 'PRIJAVI SE NA TRENING', href: '/obuka?tab=pistol' },
  },
  {
    label: 'Ladies team',
    title: 'Učlanjenje i ženska ekipa',
    text: [
      'Nakon treninga za početnike možeš se učlaniti u klub. U klubu postoji poseban Ladies team.',
      'Treninzi Ladies teama održavaju se u fiksnim terminima koji su rezervisani samo za djevojke. Treniraš u svom društvu i napreduješ svojim tempom.',
    ],
    ticks: ['Treninzi samo za djevojke', 'Fiksni termini', 'Podrška instruktora'],
    cta: { label: 'FORMA ZA UČLANJENJE', href: '/prijava' },
    secondary: { label: 'PITAJ ZA TERMINE', href: WHATSAPP, kind: 'whatsapp' },
  },
  {
    label: 'Za naprednije',
    title: 'Team B',
    text: [
      'Kada stekneš iskustvo i poželiš više, možeš se priključiti Timu B zajedno s ostatkom ekipe: zahtjevniji treninzi i praktično streljaštvo.',
      'Ladies team postoji da bi početak bio što lakši. Kada odlučiš ići dalje, put je isti za sve.',
    ],
    note: 'Kako ući: službeno odradi svih 8 Delta drillova na klupskom treningu i nabavi osnovnu opremu za praktično streljaštvo.',
    cta: { label: 'POGLEDAJ PUT DO TIMA B', href: TEAM_B.bs, kind: 'pdf' },
    other: { label: 'English version', href: TEAM_B.en, lang: 'en' },
  },
];

const en: Step[] = [
  {
    title: 'Beginner training',
    text: [
      'The first step is the beginner training (Level 1), together with the other participants. You get to know the club, the safety rules and the basics of pistol handling under an instructor’s supervision.',
      'You don’t need any experience or your own gear — all the equipment you need will be provided.',
    ],
    cta: { label: 'SIGN UP FOR TRAINING', href: '/obuka?tab=pistol' },
  },
  {
    label: 'Ladies team',
    title: 'Join the club and the ladies team',
    text: [
      'After the beginner training you can join the club. The club has a dedicated Ladies team.',
      'Ladies team training takes place at fixed times reserved for women only. You train among your own group and progress at your own pace.',
    ],
    ticks: ['Training for women only', 'Fixed times', 'Instructor support'],
    cta: { label: 'MEMBERSHIP FORM', href: '/prijava' },
    secondary: { label: 'ASK ABOUT TIMES', href: WHATSAPP, kind: 'whatsapp' },
  },
  {
    label: 'For advanced shooters',
    title: 'Team B',
    text: [
      'Once you gain experience and want more, you can join Team B together with the rest of the team: more demanding training and practical shooting.',
      'The Ladies team is there to make the start as easy as possible. When you decide to go further, the path is the same for everyone.',
    ],
    note: 'How to get in: officially complete all 8 Delta drills at a club training and get basic practical shooting gear.',
    cta: { label: 'SEE THE ROAD TO TEAM B', href: TEAM_B.en, kind: 'pdf' },
    other: { label: 'Bosanska verzija', href: TEAM_B.bs, lang: 'bs' },
  },
];

export default function TreningZaDamePage() {
  return (
    <PathPage
      label={{ bs: 'Put u Delti · Ladies team', en: 'Your path in Delta · Ladies team' }}
      title={{ bs: 'TRENING ZA DAME', en: 'LADIES TRAINING' }}
      lead={{ bs: 'Poseban put za djevojke: početak u svom društvu, a dalje zajedno s ekipom.', en: 'A dedicated path for women: start among your own group, then continue together with the team.' }}
      video={{ src: '/video/trening-za-dame-v3.mp4', poster: '/video/trening-za-dame-v3.jpg' }}
      steps={{ bs, en }}
    />
  );
}
