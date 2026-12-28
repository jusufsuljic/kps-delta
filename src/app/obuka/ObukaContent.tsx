'use client';

import { useRef } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { useRouter, useSearchParams } from 'next/navigation';
import { FiArrowRight } from 'react-icons/fi';
import { buttonStyles, containerStyles } from '../components/ui/Editorial';
import AutoVideo from '../components/ui/AutoVideo';
import { getTrainings, type TrainingId } from '../lib/trainings';
import { useLang } from '../lib/i18n';

// Program page: video banner on top, then tabs and program details in one column.
// Video banner at the top of each program (same as Delta trening / Trening za dame).
const videos: Record<TrainingId, { sources: { src: string; media?: string }[]; poster: string; position: string }> = {
  pistol: { sources: [{ src: '/video/obuka-v2.mp4' }], poster: '/video/obuka-v2.jpg', position: '50% 40%' },
  lowlight: { sources: [{ src: '/video/lowlight-v3.mp4' }], poster: '/video/lowlight-v3.jpg', position: '50% 50%' },
};

const T = {
  bs: { h1: 'Obuka — KPS Delta', tabs: 'Program obuke', open: 'PRIJAVE OTVORENE', soon: 'COMING SOON', variant: 'Varijante', price: 'Kotizacija', need: 'Šta je potrebno?', signup: 'PRIJAVI SE' },
  en: { h1: 'Training — KPS Delta', tabs: 'Training program', open: 'REGISTRATION OPEN', soon: 'COMING SOON', variant: 'Variants', price: 'Fee', need: 'What do you need?', signup: 'SIGN UP' },
};

export default function ObukaContent() {
  const { lang } = useLang();
  const t = T[lang];
  const trainings = getTrainings(lang);
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get('tab');
  const activeTab = (trainings.some(t => t.id === requestedTab) ? requestedTab : 'pistol') as TrainingId;
  const training = trainings.find(t => t.id === activeTab)!;
  const price = training.price;
  const specs = training.specs.filter(s => s.value !== training.price);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const signupHref = training.signupHref;
  const selectTab = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', id);
    router.replace(`/obuka?${params.toString()}`, { scroll: false });
  };

  return (
    <>
      <h1 className="sr-only">{t.h1}</h1>
      <TopBanner>
        <AutoVideo key={activeTab} eager className="banner-video" poster={videos[activeTab].poster} objectPosition={videos[activeTab].position} sources={videos[activeTab].sources} />
        <p aria-hidden="true">{training.tabLabel}</p>
      </TopBanner>
      <Event>
        <Details>
          <Tabs role="tablist" aria-label={t.tabs}>
            {trainings.map(({ id, tabLabel }, index) => <TabButton key={id} ref={el => { tabRefs.current[index] = el; }} id={`tab-${id}`} $active={activeTab === id} role="tab" aria-selected={activeTab === id} aria-controls={`panel-${id}`} tabIndex={activeTab === id ? 0 : -1} onClick={() => selectTab(id)} onKeyDown={event => {
              let next = index;
              if (event.key === 'ArrowRight') next = (index + 1) % trainings.length;
              else if (event.key === 'ArrowLeft') next = (index - 1 + trainings.length) % trainings.length;
              else if (event.key === 'Home') next = 0;
              else if (event.key === 'End') next = trainings.length - 1;
              else return;
              event.preventDefault(); selectTab(trainings[next].id); tabRefs.current[next]?.focus();
            }}>{tabLabel}</TabButton>)}
          </Tabs>

          <Panel key={activeTab} id={`panel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`} tabIndex={0}>
            <h2>{training.label}</h2>

            {training.variants && (
              <Variants>
                <span className="label">{t.variant}</span>
                <div>
                  {training.variants.map(v => (
                    <VariantLabel key={v.id}>{v.label}</VariantLabel>
                  ))}
                </div>
              </Variants>
            )}

            {specs.length > 0 && <Specs>
              {specs.map(spec => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
            </Specs>}

            {price && <Price><span className="label">{t.price}</span>{price}</Price>}

            <Body>
              {training.description.map((para, i) => <p key={i}>{para}</p>)}
              {training.requirements.length > 0 && <>
                <h3>{t.need}</h3>
                <ul>{training.requirements.map((item, i) => <li key={i}>{item}</li>)}</ul>
              </>}
            </Body>

            <SignupButton onClick={() => router.push(signupHref)}>
              {lang === "bs" ? "POGLEDAJ TERMINE" : "VIEW SESSIONS"} <FiArrowRight aria-hidden="true" />
            </SignupButton>
          </Panel>
        </Details>
      </Event>

    </>
  );
}

const rise = keyframes`from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; }`;
const fadeUp = css`animation: ${rise} 600ms cubic-bezier(.2,.7,.2,1) both;`;

const TopBanner = styled.section`
  position: relative; isolation: isolate; display: flex; align-items: flex-end; justify-content: center;
  margin-top: calc(var(--nav-bar-h) * -1); /* video runs under the transparent menu bar */
  height: calc(clamp(300px, 46vh, 460px) + var(--nav-bar-h)); overflow: hidden; background: #080908;
  .banner-video { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; }
  &::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, #0a0c09b3 0%, #0a0c0933 40%, #0a0c09 100%); }
  p { font-size: clamp(3rem, 8vw, 6.4rem); font-weight: 700; line-height: 0.9; letter-spacing: 0.02em; padding: 0 var(--gutter) 8px; text-align: center; text-shadow: 0 2px 30px #0008; }
`;

const Event = styled.section`
  ${containerStyles}
  padding-block: 48px 96px;
  @media (max-width: 900px) { padding-block: 28px 56px; }
`;

const Details = styled.div`min-width: 0; max-width: 860px; margin-inline: auto;`;

const Tabs = styled.div`
  display: flex; flex-wrap: wrap; column-gap: 28px; row-gap: 0; border-bottom: 1px solid var(--border); margin-bottom: 40px;
`;

const TabButton = styled.button<{ $active: boolean }>`
  padding: 12px 0; min-height: 48px; margin-bottom: -1px; background: transparent; border: 0; cursor: pointer; white-space: nowrap;
  border-bottom: 3px solid ${({ $active }) => $active ? 'var(--accent)' : 'transparent'};
  color: ${({ $active }) => $active ? 'var(--foreground)' : 'var(--muted)'};
  font-size: 1rem; font-weight: 600; letter-spacing: 0.06em;
  &:hover { color: var(--foreground); }
`;

const Panel = styled.div`
  ${fadeUp}
  &:focus-visible { outline-offset: 8px; }
  h2 { font-size: clamp(2.4rem, 4.4vw, 4rem); line-height: 1; font-weight: 700; text-transform: uppercase; margin: 18px 0 32px; }
`;

const Tag = styled.span<{ $open: boolean }>`
  display: inline-block; padding: 6px 12px; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.1em;
  background: ${({ $open }) => $open ? 'var(--accent)' : 'transparent'};
  color: ${({ $open }) => $open ? '#101110' : 'var(--muted)'};
  border: 1px solid ${({ $open }) => $open ? 'var(--accent)' : 'var(--border-strong)'};
`;

const Specs = styled.dl`
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 32px; margin-bottom: 32px;
  dt { font-size: 0.8rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-bottom: 4px; }
  dd { font-size: 1.15rem; font-weight: 600; color: var(--foreground); line-height: 1.3; }
`;

const Price = styled.p`
  display: flex; flex-direction: column; gap: 4px; margin-bottom: 32px;
  font-size: 2rem; font-weight: 700; color: var(--accent); line-height: 1;
`;

const Body = styled.div`
  font-size: 1.08rem; line-height: 1.7; color: #c4c8be; margin-bottom: 36px;
  > p { margin-bottom: 16px; max-width: 62ch; }
  h3 { font-size: 1.35rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.02em; color: var(--foreground); margin: 36px 0 12px; }
  ul { list-style: none; }
  li { position: relative; padding: 9px 0 9px 24px; border-bottom: 1px solid var(--border); }
  li::before { content: ''; position: absolute; left: 0; top: 1.25em; width: 10px; height: 2px; background: var(--accent); }
`;

const SignupButton = styled.button`${buttonStyles} width: 100%; justify-content: space-between; min-height: 56px; font-size: 1.05rem;`;

const Variants = styled.div`
  margin: -12px 0 32px;
  .label { display: block; margin-bottom: 10px; }
  > div { display: flex; flex-wrap: wrap; gap: 10px; }
`;

const VariantLabel = styled.span`
  display: inline-flex; align-items: center; min-height: 48px; padding: 10px 18px;
  font-size: 1rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
  border: 2px solid var(--border-strong);
`;
