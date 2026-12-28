'use client';

import styled from 'styled-components';
import { containerStyles } from '../components/ui/Editorial';
import AutoVideo from '../components/ui/AutoVideo';
import { useLang } from '../lib/i18n';

// Layout after adaptivdefense.com/pages/about: short video banner with the page title,
// then a single reading column with accent headings. Copy is the club's own (Bosnian) with an English translation.
// VIDEO: placeholder club clip — replace src/poster below with the dedicated "O nama" video.
const VIDEO = { src: '/video/hero-v8.mp4', mobile: '/video/hero-mobile-v10.mp4', mobilePoster: '/video/hero-mobile-v10.jpg', poster: '/video/hero-v8.jpg', position: '50% 50%' };

const COPY = {
  bs: {
    title: 'O NAMA',
    goal: 'ZAJEDNIČKI CILJ.',
    lead: 'Sport, odgovornost i zajednica. Upoznaj Team Delta.',
    intro: [
      'Klub praktičnog streljaštva Delta je osnovan s ciljem promocije sportskog streljaštva i podizanja svijesti o važnosti odgovornog rukovanja oružjem.',
      'Naš klub okuplja strijelce svih uzrasta i nivoa iskustva, od početnika do vrhunskih takmičara. Uz podršku iskusnih instruktora i trenera, članovi imaju priliku da se usmjere na poboljšanje svojih vještina i probaju različite discipline u streljaštvu.',
    ],
    next: 'MJESTO ZA TVOJ SLJEDEĆI KORAK.',
    items: [
      { h: 'Trening i razvoj', p: 'Bilo da ste početnik ili iskusan strijelac, naš tim instruktora pruža detaljne treninge prilagođene svakom nivou. Naučite osnovne tehnike ili usavršite svoje postojeće vještine uz sigurnost i stručnost.' },
      { h: 'Takmičenja i događaji', p: 'Organizujemo redovne klupske i regionalne događaje, kao i međunarodna takmičenja u praktičnom streljaštvu. Ovo je prilika da testirate svoje sposobnosti i upoznate druge strijelce.' },
      { h: 'Oprema i podrška', p: 'Članovima pružamo pristup vrhunskoj opremi i oružju, kao i stručnu podršku u vezi s odabirom i održavanjem opreme. Postajete dio zajednice koja dijeli iskustva, savjete i podršku.' },
    ],
  },
  en: {
    title: 'ABOUT US',
    goal: 'A SHARED GOAL.',
    lead: 'Sport, responsibility and community. Meet Team Delta.',
    intro: [
      'Delta Practical Shooting Club was founded to promote sport shooting and to raise awareness of the importance of responsible firearm handling.',
      'Our club brings together shooters of all ages and levels of experience, from beginners to top competitors. With the support of experienced instructors and coaches, members can focus on improving their skills and try different shooting disciplines.',
    ],
    next: 'A PLACE FOR YOUR NEXT STEP.',
    items: [
      { h: 'Training and development', p: 'Whether you are a beginner or an experienced shooter, our team of instructors offers thorough training adapted to every level. Learn the basic techniques or refine your existing skills, safely and with expert guidance.' },
      { h: 'Competitions and events', p: 'We organise regular club and regional events, as well as international practical shooting competitions. It is a chance to test your abilities and meet other shooters.' },
      { h: 'Gear and support', p: 'We give members access to top-quality gear and firearms, along with expert advice on choosing and maintaining equipment. You become part of a community that shares experience, tips and support.' },
    ],
  },
};

export default function AboutUsPage() {
  const c = COPY[useLang().lang];
  return (
    <>
      <Banner>
        <AutoVideo eager className="banner-video" poster={VIDEO.poster} mobilePoster={VIDEO.mobilePoster} objectPosition={VIDEO.position} sources={[{ src: VIDEO.mobile, media: '(max-width: 767px)' }, { src: VIDEO.src }]} />
        <h1>{c.title}</h1>
      </Banner>

      <Content>
        <Section>
          <h2>{c.goal}</h2>
          <Lead>{c.lead}</Lead>
          {c.intro.map((t) => <p key={t}>{t}</p>)}
        </Section>

        <Section>
          <h2>{c.next}</h2>
          {c.items.map((it) => <div key={it.h}><h3>{it.h}</h3><p>{it.p}</p></div>)}
        </Section>
      </Content>
    </>
  );
}

const Banner = styled.section`
  position: relative; isolation: isolate; display: flex; align-items: flex-end; justify-content: center;
  margin-top: calc(var(--nav-bar-h) * -1); /* video runs under the transparent menu bar */
  height: calc(clamp(300px, 46vh, 460px) + var(--nav-bar-h)); overflow: hidden; background: #080908;
  .banner-video { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; }
  &::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, #0a0c09b3 0%, #0a0c0933 40%, #0a0c09 100%); }
  h1 { font-size: clamp(3.4rem, 9vw, 7rem); font-weight: 700; line-height: 0.9; letter-spacing: 0.02em; padding-bottom: 8px; text-shadow: 0 2px 30px #0008; }
`;

const Content = styled.div`
  ${containerStyles}
  padding-block: 56px 72px;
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
