'use client';

import Image from 'next/image';
import AutoVideo from '../ui/AutoVideo';
import Link from 'next/link';
import styled, { keyframes } from 'styled-components';
import { FiArrowRight, FiExternalLink } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { containerStyles } from '../ui/Editorial';
import { useLang, type Bi } from '../../lib/i18n';

// Shared layout for the "path through the club" pages (Delta trening, Trening za dame):
// video banner with the title (like O nama / Kontakt), then numbered steps with a connecting line.
export type Step = {
  label?: string;  // small line above the title (e.g. "Za naprednije")
  title: string;
  text: string[];
  options?: { title: string; text: string }[];
  stats?: { value: string; label: string }[];
  ticks?: string[];
  note?: string;   // "Kako ući" box
  cover?: { src: string; alt: string }; // image card shown under the title
  cta?: { label: string; href: string; kind?: 'whatsapp' | 'pdf' };
  secondary?: { label: string; href: string; kind: 'whatsapp' }; // optional outline button next to cta
  other?: { label: string; href: string; lang: 'bs' | 'en' }; // small link to the same handbook in the other language
};

type Props = {
  label: Bi; title: Bi; lead: Bi; steps: Bi<Step[]>;
  /** Looping banner clip (muted). Swap src/poster when a dedicated video arrives. */
  video: { src: string; poster: string; position?: string };
};

export default function PathPage(props: Props) {
  const { video } = props;
  const { lang } = useLang();
  const label = props.label[lang], title = props.title[lang], lead = props.lead[lang], steps = props.steps[lang];
  const stepWord = lang === 'bs' ? 'Korak' : 'Step';
  return (
    <>
    <Banner>
      <AutoVideo eager className="banner-video" poster={video.poster} objectPosition={video.position ?? '50% 50%'} sources={[{ src: video.src }]} />
      <h1>{title}</h1>
    </Banner>
    <Page>
      <Content>
        <span className="label">{label}</span>
        <Lead>{lead}</Lead>

        <Steps>
          {steps.map((step, i) => (
            <StepItem key={step.title}>
              <Num aria-hidden="true">{i + 1}</Num>
              <div>
                <StepLabel>{stepWord} {i + 1}{step.label ? ` · ${step.label}` : ''}</StepLabel>
                <h2>{step.title}</h2>
                {step.cover && <Cover><Image src={step.cover.src} alt={step.cover.alt} width={1240} height={744} sizes="(max-width: 900px) 100vw, 50vw" /></Cover>}
                {step.text.map((t, j) => <p key={j}>{t}</p>)}
                {step.options && (
                  <Options>
                    {step.options.map(o => <div key={o.title}><h3>{o.title}</h3><p>{o.text}</p></div>)}
                  </Options>
                )}
                {step.stats && <Stats>{step.stats.map(st => <div key={st.label}><strong>{st.value}</strong><span>{st.label}</span></div>)}</Stats>}
                {step.ticks && <Ticks>{step.ticks.map(t => <li key={t}>{t}</li>)}</Ticks>}
                {step.note && <Note>{step.note}</Note>}
                <CtaRow>
                  {step.cta?.kind === 'whatsapp' && <CtaA href={step.cta.href} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> {step.cta.label}</CtaA>}
                  {step.cta?.kind === 'pdf' && <CtaA href={step.cta.href} target="_blank" rel="noopener noreferrer">{step.cta.label} <FiExternalLink aria-hidden="true" /></CtaA>}
                  {step.cta && !step.cta.kind && <Cta href={step.cta.href}>{step.cta.label} <FiArrowRight aria-hidden="true" /></Cta>}
                  {step.secondary && <GhostA href={step.secondary.href} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> {step.secondary.label}</GhostA>}
                </CtaRow>
                {step.other && <OtherLang href={step.other.href} hrefLang={step.other.lang} target="_blank" rel="noopener noreferrer">{step.other.label} <FiExternalLink aria-hidden="true" /></OtherLang>}
              </div>
            </StepItem>
          ))}
        </Steps>
      </Content>
    </Page>
    </>
  );
}

const rise = keyframes`from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; }`;

const Banner = styled.section`
  position: relative; isolation: isolate; display: flex; align-items: flex-end; justify-content: center;
  margin-top: calc(var(--nav-bar-h) * -1); /* video runs under the transparent menu bar */
  height: calc(clamp(300px, 46vh, 460px) + var(--nav-bar-h)); overflow: hidden; background: #080908;
  .banner-video { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; }
  &::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, #0a0c09b3 0%, #0a0c0933 40%, #0a0c09 100%); }
  h1 { font-size: clamp(3rem, 8vw, 6.4rem); font-weight: 700; line-height: 0.9; letter-spacing: 0.02em; padding: 0 var(--gutter) 8px; text-align: center; text-shadow: 0 2px 30px #0008; }
`;

const Page = styled.section`
  ${containerStyles}
  padding-block: 48px 96px;
  @media (max-width: 767px) { padding-block: 32px 64px; }
`;

const Content = styled.div`
  min-width: 0; max-width: 900px;
  .label { color: var(--accent); }
`;

const Lead = styled.p`font-size: 1.25rem; line-height: 1.6; color: #c4c8be; margin: 12px 0 48px;`;

const Steps = styled.ol`list-style: none; position: relative;`;

const StepItem = styled.li`
  position: relative; display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 24px; padding-bottom: 48px;
  /* connecting line between step numbers */
  &::before { content: ''; position: absolute; left: 27px; top: 60px; bottom: 6px; width: 2px; background: var(--border-strong); }
  &:last-child { padding-bottom: 0; }
  &:last-child::before { display: none; }
  h2 { font-size: clamp(1.7rem, 2.6vw, 2.2rem); font-weight: 700; line-height: 1.05; text-transform: uppercase; margin: 4px 0 12px; }
  p { font-size: 1.08rem; line-height: 1.7; color: #c4c8be; margin-bottom: 10px; max-width: 60ch; }
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      animation: ${rise} linear both; animation-timeline: view(); animation-range: entry 0% entry 60%;
    }
  }
  @media (max-width: 560px) { grid-template-columns: 44px minmax(0, 1fr); gap: 16px; &::before { left: 21px; top: 50px; } }
`;

const Num = styled.span`
  display: grid; place-items: center; width: 56px; height: 56px; border: 2px solid var(--accent); color: var(--accent);
  font-size: 1.6rem; font-weight: 700; line-height: 1;
  @media (max-width: 560px) { width: 44px; height: 44px; font-size: 1.3rem; }
`;

const StepLabel = styled.span`font-size: 0.8rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);`;

const Options = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 16px 0 6px;
  > div { background: var(--surface); border-left: 3px solid var(--accent); padding: 16px 18px; }
  h3 { font-size: 1.15rem; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; }
  p { font-size: 0.98rem; margin: 0; }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;

const Cta = styled(Link)`
  display: inline-flex; align-items: center; gap: 14px; min-height: 48px; padding: 12px 22px; margin-top: 10px;
  background: var(--accent); color: #101110; font-weight: 700; letter-spacing: 0.06em;
  &:hover { background: var(--accent-hover); }
`;

const CtaA = styled.a`
  display: inline-flex; align-items: center; gap: 14px; min-height: 48px; padding: 12px 22px; margin-top: 10px;
  background: var(--accent); color: #101110; font-weight: 700; letter-spacing: 0.06em;
  &:hover { background: var(--accent-hover); }
`;

const Stats = styled.div`
  display: inline-grid; grid-template-columns: auto auto auto; margin: 14px 0 6px; border: 1px solid var(--border-strong);
  > div { padding: 12px clamp(12px, 2vw, 20px); border-right: 1px solid var(--border-strong); }
  > div:last-child { border-right: 0; }
  strong { display: block; font-size: clamp(1.4rem, 2.6vw, 1.9rem); font-weight: 700; line-height: 1; color: var(--accent); }
  span { font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
`;

const Ticks = styled.ul`
  list-style: none; margin: 8px 0 10px;
  li { position: relative; padding: 6px 0 6px 24px; font-size: 1.02rem; font-weight: 600; }
  li::before { content: ''; position: absolute; left: 0; top: 1em; width: 12px; height: 2px; background: var(--accent); }
`;

const Note = styled.p`
  border-left: 3px solid var(--accent); padding: 4px 0 4px 14px; font-size: 0.98rem !important;
`;

const Cover = styled.div`
  margin: 6px 0 16px; border: 1px solid var(--border-strong); overflow: hidden; background: #050604; max-width: 620px;
  img { display: block; width: 100%; height: auto; }
`;

const CtaRow = styled.div`
  display: flex; flex-wrap: wrap; gap: 12px; align-items: center;
  &:empty { display: none; }
`;

const GhostA = styled.a`
  display: inline-flex; align-items: center; gap: 12px; min-height: 48px; padding: 12px 20px; margin-top: 10px;
  font-weight: 700; letter-spacing: 0.06em; color: var(--foreground); border: 2px solid var(--border-strong);
  &:hover { border-color: var(--accent); color: var(--accent); }
`;

const OtherLang = styled.a`
  display: inline-flex; align-items: center; gap: 8px; margin-top: 14px; font-size: 0.95rem; font-weight: 600; color: var(--muted);
  text-decoration: underline; text-underline-offset: 4px;
  &:hover { color: var(--accent); }
`;
