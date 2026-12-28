'use client';

import styled from 'styled-components';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { containerStyles } from '../components/ui/Editorial';
import AutoVideo from '../components/ui/AutoVideo';
import { useLang } from '../lib/i18n';

// Same layout as "O nama": video banner with the title, one reading column.

// Store links: paste the real URLs here when the app is published.
// While a link is empty, its badge is shown greyed out with "Uskoro" / "Coming soon".
const APP_STORE_URL = 'https://apps.apple.com/us/app/delta-range-app/id6820642671';
const PLAY_STORE_URL = '';

const COPY = {
  bs: {
    free: 'BESPLATNO ZA SVE.',
    lead: 'Aplikacija nije samo za članove. Besplatna je za sve ljubitelje praktičnog streljaštva i oružja.',
    intro: 'Ostavili smo prostor da i ti možeš imati slično iskustvo kao mi: iste drillove, isto bodovanje i isti način praćenja napretka. Svaki trening dobija jasan cilj, a rezultat se može izmjeriti.',
    what: 'ŠTA MOŽEŠ U APLIKACIJI.',
    features: [
      { h: 'Delta drillovi', p: 'Svi aktivni drillovi sezone, s uputom, udaljenošću i metom koju možeš preuzeti.' },
      { h: 'Hit Factor kalkulator', p: 'Izabereš drill, upišeš vrijeme i pogotke, a aplikacija izračuna tvoj rezultat.' },
      { h: 'Shooting Arena', p: 'Odmjeri se s prijateljima, jedan na jedan ili dva na dva.' },
      { h: 'Prijave', p: 'Prijavi se na treninge, takmičenja i evente direktno iz aplikacije.' },
    ],
    start: 'KAKO POČETI.',
    steps: ['Otvori aplikaciju na telefonu.', 'Izaberi drill i preuzmi metu.', 'Odradi drill uz tajmer.', 'Upiši vrijeme i pogotke i prati napredak.'],
    hf: 'Hit factor je broj bodova podijeljen s vremenom. Što si brži i precizniji, veći je rezultat.',
    download: 'Preuzmi na',
    getIt: 'Nabavi na',
    soon: 'Uskoro',
  },
  en: {
    free: 'FREE FOR EVERYONE.',
    lead: 'The app is not just for members. It is free for everyone who loves practical shooting and firearms.',
    intro: 'We left room for you to have an experience similar to ours: the same drills, the same scoring and the same way of tracking progress. Every training gets a clear goal, and the result can be measured.',
    what: 'WHAT YOU CAN DO IN THE APP.',
    features: [
      { h: 'Delta drills', p: 'All of the season’s active drills, with instructions, distance and a target you can download.' },
      { h: 'Hit Factor calculator', p: 'Pick a drill, enter your time and hits, and the app calculates your result.' },
      { h: 'Shooting Arena', p: 'Compete with friends, one on one or two on two.' },
      { h: 'Sign-ups', p: 'Sign up for trainings, competitions and events right from the app.' },
    ],
    start: 'HOW TO START.',
    steps: ['Open the app on your phone.', 'Pick a drill and download the target.', 'Shoot the drill with a timer.', 'Enter your time and hits and track your progress.'],
    hf: 'Hit factor is your points divided by your time. The faster and more accurate you are, the higher your result.',
    download: 'Download on the',
    getIt: 'Get it on',
    soon: 'Coming soon',
  },
};

export default function DeltaRangeAppPage() {
  const c = COPY[useLang().lang];
  return (
    <>
      <Banner>
        <AutoVideo eager className="banner-video" poster="/video/delta-range-app-v5.jpg" objectPosition="50% 50%" sources={[{ src: '/video/delta-range-app-v5.mp4' }]} />
        <h1>DELTA RANGE APP</h1>
      </Banner>

      <Content>
        <Section>
          <h2>{c.free}</h2>
          <Lead>{c.lead}</Lead>
          <p>{c.intro}</p>
        </Section>

        <Section>
          <h2>{c.what}</h2>
          {c.features.map((f) => <div key={f.h}><h3>{f.h}</h3><p>{f.p}</p></div>)}
        </Section>

        <Section>
          <h2>{c.start}</h2>
          <Steps>{c.steps.map((st) => <li key={st}>{st}</li>)}</Steps>
          <p>{c.hf}</p>
          <Stores>
            <StoreBadge href={APP_STORE_URL} icon={<FaApple aria-hidden="true" />} small={c.download} name="App Store" soon={c.soon} />
            <StoreBadge href={PLAY_STORE_URL} icon={<FaGooglePlay aria-hidden="true" />} small={c.getIt} name="Google Play" soon={c.soon} />
          </Stores>
        </Section>
      </Content>
    </>
  );
}

function StoreBadge({ href, icon, small, name, soon }: { href: string; icon: React.ReactNode; small: string; name: string; soon: string }) {
  const inner = (
    <>
      <span className="icon">{icon}</span>
      <span className="text"><small>{href ? small : soon}</small><strong>{name}</strong></span>
    </>
  );
  return href
    ? <Badge as="a" href={href} target="_blank" rel="noopener noreferrer">{inner}</Badge>
    : <Badge aria-disabled="true" title={soon} data-soon="">{inner}</Badge>;
}

const Stores = styled.div`
  display: flex; flex-wrap: wrap; gap: 16px; margin-top: 30px;
`;

const Badge = styled.span`
  display: inline-flex; align-items: center; gap: 12px; min-width: 200px; padding: 10px 22px 10px 18px;
  border: 1px solid #ffffff55; border-radius: 10px; background: #000; color: #fff; text-decoration: none;
  transition: border-color .2s, transform .2s;
  .icon { display: flex; font-size: 1.9rem; }
  .text { display: flex; flex-direction: column; line-height: 1.1; }
  small { font-size: 0.72rem; letter-spacing: 0.04em; color: #ffffffb0; }
  strong { font-size: 1.25rem; font-weight: 600; letter-spacing: 0.01em; }
  &[href]:hover, &[href]:focus-visible { border-color: var(--accent); transform: translateY(-2px); }
  &[data-soon] { opacity: 0.55; cursor: default; }
  &[data-soon] small { color: var(--accent); text-transform: uppercase; letter-spacing: 0.12em; }
`;

const Banner = styled.section`
  position: relative; isolation: isolate; display: flex; align-items: flex-end; justify-content: center;
  margin-top: calc(var(--nav-bar-h) * -1); /* video runs under the transparent menu bar */
  /* tall enough to show the whole HUD video (16:9) on desktop */
  height: max(calc(clamp(300px, 46vh, 460px) + var(--nav-bar-h)), min(56.25vw, 92vh)); overflow: hidden; background: #080908;
  .banner-video { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; }
  &::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, #0a0c0999 0%, #0a0c0900 18%, #0a0c0900 70%, #0a0c09 100%); }
  h1 { font-size: clamp(3rem, 8vw, 6.4rem); font-weight: 700; line-height: 0.9; letter-spacing: 0.02em; padding: 0 var(--gutter) 8px; text-align: center; text-shadow: 0 2px 30px #0008; }
`;

const Content = styled.div`
  ${containerStyles}
  padding-block: 56px 96px;
`;

const Section = styled.section`
  max-width: 980px;
  & + & { margin-top: 72px; }
  h2 { font-size: clamp(2rem, 3.6vw, 3rem); font-weight: 700; line-height: 1.05; color: var(--accent); margin-bottom: 22px; }
  h3 { font-size: 1.4rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.02em; margin: 34px 0 8px; }
  p { font-size: 1.1rem; line-height: 1.8; color: #c4c8be; margin-bottom: 18px; max-width: 72ch; }
`;

const Lead = styled.p`
  font-style: italic; color: var(--foreground) !important;
`;

const Steps = styled.ol`
  margin: 0 0 24px; padding-left: 1.4em;
  li { font-size: 1.1rem; line-height: 1.8; color: #c4c8be; padding-left: 6px; }
  li::marker { color: var(--accent); font-weight: 700; }
`;
