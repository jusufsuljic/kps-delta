'use client';

import { useRef, useState } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { FiDownload, FiArrowUpRight, FiExternalLink, FiPlay, FiX } from 'react-icons/fi';
import { PageContainer, PageHeading, buttonStyles } from '../components/ui/Editorial';
import { leaderboardUrl } from '../lib/trainings';
import { drills, DRILL_SLOTS, type Drill } from '../lib/drills';
import { useLang } from '../lib/i18n';

const T = {
  bs: { intro: 'Jasan cilj za svaki trening. Pregledaj vježbe, preuzmi mete u PDF formatu i pogledaj kako se drill izvodi. Rezultate prati u', app: 'Delta Range aplikaciji', target: 'prikaz mete', download: 'PREUZMI PDF', downloadAria: 'Preuzmi', soonVideo: 'VIDEO USKORO', watch: 'POGLEDAJ VIDEO', watchAria: 'Pogledaj video za', soonAria: 'Novi drill uskoro', soon: 'USKORO', soonText: 'Novi drill stiže uskoro.', close: 'Zatvori video', standard: 'Zadatak', start: 'Startna pozicija', distance: 'Udaljenost', appNote: 'Video opis drilla imate u', appName: 'Delta Range aplikaciji', rbLabel: 'Pravilnik · sezona 2026', rbTitle: 'PRAVILNIK DELTA DRILLS', rbText: 'Sigurnosna pravila, komande na strelištu, bodovanje i svih 8 drillova na jednom mjestu. Pročitaj prije prvog nastupa.', rbOpen: 'POGLEDAJ PRAVILNIK', rbOther: 'English version' },
  en: { intro: 'A clear goal for every training. Browse the drills, download the targets as PDF and see how each drill is shot. Track your results in the', app: 'Delta Range app', target: 'target preview', download: 'DOWNLOAD PDF', downloadAria: 'Download', soonVideo: 'VIDEO COMING SOON', watch: 'WATCH VIDEO', watchAria: 'Watch the video for', soonAria: 'New drill coming soon', soon: 'COMING SOON', soonText: 'A new drill is coming soon.', close: 'Close video', standard: 'Shooting standard', start: 'Start position', distance: 'Distance', appNote: 'The drill video is in the', appName: 'Delta Range app', rbLabel: 'Rulebook · season 2026', rbTitle: 'DELTA DRILLS RULEBOOK', rbText: 'Safety rules, range commands, scoring and all 8 drills in one place. Read it before your first run.', rbOpen: 'SEE THE RULEBOOK', rbOther: 'Bosanska verzija' },
};

const isExternal = (url: string) => /^https?:\/\//.test(url);
const RULEBOOK = { bs: '/Delta_Drills_Pravilnik.pdf', en: '/Delta_Drills_Rulebook.pdf' };

export default function DrillsPage() {
  const { lang } = useLang();
  const t = T[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState<Drill | null>(null);
  const placeholders = Math.max(0, DRILL_SLOTS - drills.length);

  const openVideo = (drill: Drill) => { setPlaying(drill); dialog.current?.showModal(); };
  const closeVideo = () => { dialog.current?.close(); };

  return (
    <PageContainer>
      <PageHeading>
        <h1>DELTA DRILLS</h1>
        <p>{t.intro} <a href={leaderboardUrl}>{t.app} <FiArrowUpRight aria-hidden="true" /></a></p>
      </PageHeading>

      <Rulebook aria-labelledby="rulebook-title">
        <div>
          <span className="label">{t.rbLabel}</span>
          <h2 id="rulebook-title">{t.rbTitle}</h2>
          <p>{t.rbText}</p>
        </div>
        <RulebookActions>
          <RulebookButton href={RULEBOOK[lang]} target="_blank" rel="noopener noreferrer">{t.rbOpen} <FiExternalLink aria-hidden="true" /></RulebookButton>
          <OtherLang href={RULEBOOK[lang === 'bs' ? 'en' : 'bs']} hrefLang={lang === 'bs' ? 'en' : 'bs'} target="_blank" rel="noopener noreferrer">{t.rbOther} <FiExternalLink aria-hidden="true" /></OtherLang>
        </RulebookActions>
      </Rulebook>

      <ResourceGrid>
        {drills.map((drill) => (
          <ResourceCard key={drill.id}>
            <ImageWrapper><Image src={drill.image} alt={`Delta ${drill.title} — ${t.target}`} width={1200} height={900} sizes="(max-width: 767px) 100vw, 50vw" /></ImageWrapper>
            <ResourceContent>
              <h2>{drill.title}</h2>
              <dl>
                <div><dt>{t.standard}</dt><dd>{drill.shootingStandard[lang]}</dd></div>
                <div><dt>{t.start}</dt><dd>{drill.startPosition[lang]}</dd></div>
                <div><dt>{t.distance}</dt><dd>{drill.distance[lang]}</dd></div>
              </dl>
              <Actions>
                <DownloadButton href={drill.pdf} download aria-label={`${t.downloadAria} ${drill.title} PDF`}>{t.download} <FiDownload aria-hidden="true" /></DownloadButton>
                {!drill.video ? (
                  <VideoButton as="button" type="button" disabled>{t.soonVideo} <FiPlay aria-hidden="true" /></VideoButton>
                ) : isExternal(drill.video) ? (
                  <VideoButton href={drill.video} target="_blank" rel="noopener noreferrer" aria-label={`${t.watchAria} ${drill.title}`}>{t.watch} <FiArrowUpRight aria-hidden="true" /></VideoButton>
                ) : (
                  <VideoButton as="button" type="button" onClick={() => openVideo(drill)} aria-label={`${t.watchAria} ${drill.title}`}>{t.watch} <FiPlay aria-hidden="true" /></VideoButton>
                )}
              </Actions>
              {!drill.video && <AppNote>{t.appNote} <a href={leaderboardUrl} target="_blank" rel="noopener noreferrer">{t.appName} <FiArrowUpRight aria-hidden="true" /></a></AppNote>}
            </ResourceContent>
          </ResourceCard>
        ))}

        {Array.from({ length: placeholders }, (_, i) => (
          <Placeholder key={`soon-${i}`} aria-label={t.soonAria}>
            <span className="label">Delta drill</span>
            <strong>{t.soon}</strong>
            <p>{t.soonText}</p>
          </Placeholder>
        ))}
      </ResourceGrid>

      <VideoDialog ref={dialog} onClose={() => setPlaying(null)} onClick={(e) => { if (e.target === e.currentTarget) closeVideo(); }} aria-label={playing ? `Video: ${playing.title}` : 'Video'}>
        {playing?.video && (
          <DialogInner>
            <DialogHead>
              <h2>{playing.title}</h2>
              <CloseButton type="button" onClick={closeVideo} aria-label={t.close}><FiX aria-hidden="true" /></CloseButton>
            </DialogHead>
            <video src={playing.video} controls autoPlay playsInline />
          </DialogInner>
        )}
      </VideoDialog>
    </PageContainer>
  );
}

const ResourceGrid = styled.div`
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px;
  @media (max-width: 767px) { grid-template-columns: 1fr; gap: 24px; }
`;
const ResourceCard = styled.article`
  background: var(--surface); display: flex; flex-direction: column; min-width: 0;
`;
const ImageWrapper = styled.div`
  background: #f3f3ef; aspect-ratio: 4/3; overflow: hidden;
  img { display: block; width: 100%; height: auto; }
`;
const ResourceContent = styled.div`
  padding: 28px; display: flex; flex-direction: column; flex: 1;
  h2 { font-size: 2.8rem; line-height: 1; }
  dl { margin-block: 20px 28px; }
  dl > div { display: grid; grid-template-columns: 160px 1fr; gap: 16px; padding-block: 12px; border-top: 1px solid var(--border); }
  dt { color: var(--muted); font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; padding-top: 3px; }
  dd { font-size: 1.1rem; line-height: 1.5; color: #d8dbd2; }
  @media (max-width: 1000px) { dl > div { grid-template-columns: 1fr; gap: 4px; } }
  @media (max-width: 767px) { padding: 22px; }
`;
const Actions = styled.div`
  margin-top: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
  @media (max-width: 420px) { grid-template-columns: 1fr; }
`;
const DownloadButton = styled.a`
  ${buttonStyles}
  justify-content: space-between; gap: 12px;
`;
const VideoButton = styled.a`
  ${buttonStyles}
  justify-content: space-between; gap: 12px; background: transparent; color: var(--accent);
  &:hover:not(:disabled) { color: #101110; }
  &:disabled { opacity: 1; color: var(--muted); border-color: var(--border-strong); }
`;
const Placeholder = styled.div`
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; min-height: 420px;
  border: 1px dashed var(--border-strong); text-align: center; padding: 32px;
  strong { font-size: clamp(2.4rem, 4vw, 3.2rem); font-weight: 700; line-height: 1; color: var(--border-strong); }
  p { color: var(--muted); }
  @media (max-width: 767px) { min-height: 220px; }
`;
const VideoDialog = styled.dialog`
  position: fixed; inset: 0; margin: auto; width: min(960px, 94vw); height: fit-content; max-height: 92vh; padding: 0; border: 1px solid var(--border); background: #080908; color: var(--foreground);
  &::backdrop { background: rgba(0, 0, 0, 0.85); }
`;
const DialogInner = styled.div`
  display: flex; flex-direction: column;
  video { display: block; width: 100%; max-height: calc(92vh - 72px); background: #000; }
`;
const DialogHead = styled.div`
  display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 12px 12px 20px;
  h2 { font-size: 1.6rem; font-weight: 700; text-transform: uppercase; }
`;
const CloseButton = styled.button`
  display: grid; place-items: center; width: 44px; height: 44px; background: transparent; border: 1px solid var(--border-strong); color: var(--foreground); font-size: 22px; cursor: pointer;
  &:hover { border-color: var(--accent); color: var(--accent); }
`;

const AppNote = styled.p`
  margin-top: 12px; font-size: 0.85rem; line-height: 1.5; color: var(--muted);
  a { color: var(--accent); white-space: nowrap; }
  a:hover { text-decoration: underline; text-underline-offset: 3px; }
  svg { vertical-align: -1px; }
`;

const Rulebook = styled.section`
  display: flex; align-items: center; justify-content: space-between; gap: 32px; margin-bottom: 48px; padding: 28px 32px;
  background: var(--surface); border-left: 3px solid var(--accent);
  .label { color: var(--accent); }
  h2 { font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 700; line-height: 1.05; margin: 10px 0 10px; }
  p { color: var(--muted); line-height: 1.6; max-width: 60ch; }
  @media (max-width: 767px) { flex-direction: column; align-items: flex-start; padding: 24px 20px; gap: 20px; }
`;

const RulebookActions = styled.div`
  display: flex; flex-direction: column; align-items: flex-start; gap: 12px; flex: none;
`;

const RulebookButton = styled.a`
  ${buttonStyles}
`;

const OtherLang = styled.a`
  display: inline-flex; align-items: center; gap: 8px; font-size: 0.95rem; font-weight: 600; color: var(--muted);
  text-decoration: underline; text-underline-offset: 4px;
  &:hover { color: var(--accent); }
`;
