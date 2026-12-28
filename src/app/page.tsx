'use client';

import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import obukaImg from '@/../public/obukaimg.jpg';
import registerImg from '@/../public/registerimg.png';
import drillsImg from '@/../public/drills_sharp.png';
import teamImg from '@/../public/onamaimg.jpg';
import ladiesImg from '@/../public/trening-za-dame.jpg';
import drillsTileImg from '@/../public/drills/3-3-3.jpg';
import gearImg from '@/../public/oprema/classic-back-cut.png';
import AutoVideo from './components/ui/AutoVideo';
import styles from './page.module.css';
import { useLang, type Bi } from './lib/i18n';

type Tile = {
  title: Bi;
  description: Bi;
  href: string;
  image: StaticImageData;
  position: string;
  /** Optional looping clip shown over the photo (photo stays as the poster / fallback). */
  video?: { src: string; poster: string; position: string };
  /** Footage that is already dark (app render): lighter legibility overlay. */
  darkFootage?: boolean;
};

const tiles: Tile[] = [
  {
    title: { bs: 'UČLANI SE', en: 'JOIN' }, description: { bs: 'Tvoj prvi korak u KPS Delta.', en: 'Your first step into KPS Delta.' }, href: '/prijava', image: registerImg, position: '50% 40%',
    video: { src: '/video/uclani-se.mp4', poster: '/video/uclani-se.jpg', position: '50% 45%' },
    darkFootage: true,
  },
  {
    title: { bs: 'OBUKA', en: 'TRAINING' }, description: { bs: 'Pronađi obuku za svoj nivo iskustva.', en: 'Find training for your level of experience.' }, href: '/obuka', image: obukaImg, position: '50% 45%',
    video: { src: '/video/obuka-v2.mp4', poster: '/video/obuka-v2.jpg', position: '50% 50%' },
  },
  {
    title: { bs: 'DELTA RANGE APP', en: 'DELTA RANGE APP' }, description: { bs: 'Treninzi, drillovi i rezultati u našoj aplikaciji.', en: 'Training, drills and results in our app.' }, href: '/delta-range-app', image: teamImg, position: '50% 50%',
    video: { src: '/video/delta-range-app-v5.mp4', poster: '/video/delta-range-app-v5.jpg', position: '50% 50%' },
  },
  {
    title: { bs: 'DELTA TRENING', en: 'DELTA PATH' }, description: { bs: 'Put kroz klub, korak po korak.', en: 'Your path through the club, step by step.' }, href: '/delta-trening', image: drillsImg, position: '50% 50%',
    video: { src: '/video/delta-trening.mp4', poster: '/video/delta-trening.jpg', position: '50% 50%' },
  },
  { title: { bs: 'TRENING ZA DAME', en: 'LADIES TRAINING' }, description: { bs: 'Ladies team: treninzi samo za djevojke.', en: 'Ladies team: training for women only.' }, href: '/trening-za-dame', image: ladiesImg, position: '50% 55%',
    video: { src: '/video/trening-za-dame-v3.mp4', poster: '/video/trening-za-dame-v3.jpg', position: '50% 50%' } },
  { title: { bs: 'DELTA DRILLS', en: 'DELTA DRILLS' }, description: { bs: 'Svih 8 drillova sezone. Preuzmi mete u PDF-u.', en: 'All 8 drills of the season. Download the targets as PDF.' }, href: '/drills', image: drillsTileImg, position: '50% 50%' },
];

const T = {
  bs: { place: 'Sportsko strelište Žuč · Sarajevo', beginner: 'TRENING ZA POČETNIKE', all: 'SVE ŠTO TE ZANIMA', explore: 'Istraži Deltu', gearText: 'Sun shirts i hoodie s Delta znakom. Naruči svoju veličinu.', gearBtn: 'POGLEDAJ OPREMU', gearAlt: 'Delta classic hoodie s velikim Delta znakom na leđima' },
  en: { place: 'Žuč shooting range · Sarajevo', beginner: 'BEGINNER TRAINING', all: 'EVERYTHING YOU NEED TO KNOW', explore: 'Explore Delta', gearText: 'Sun shirts and a hoodie with the Delta mark. Order your size.', gearBtn: 'SEE THE GEAR', gearAlt: 'Delta classic hoodie with a large Delta mark on the back' },
};

export default function Home() {
  const { lang } = useLang();
  const t = T[lang];
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <AutoVideo
          eager
          className={styles.heroVideo}
          poster="/video/hero-v8.jpg"
          mobilePoster="/video/hero-mobile-v10.jpg"
          objectPosition="50% 45%"
          sources={[
            { src: '/video/hero-mobile-v10.mp4', media: '(max-width: 767px)' },
            { src: '/video/hero-v8.mp4' },
          ]}
        />
        <div className={styles.heroInner}>
          <span className={`label ${styles.heroLabel}`}>{t.place}</span>
          <h1 id="hero-title" className={styles.heroTitle}>
            <span className={styles.heroLine}>TEAM DELTA</span>
          </h1>
          <div className={styles.heroActions}>
            <Link href="/obuka?tab=pistol" className={styles.heroButton}>{t.beginner} <FiArrowRight aria-hidden="true" /></Link>
            <Link href="/delta-trening" className={styles.textLink}>{t.all} <FiArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <nav className={styles.tiles} aria-label={t.explore}>
        {tiles.map((tile) => (
          <Link href={tile.href} className={`${styles.tile} ${tile.darkFootage ? styles.tileDark : ''}`} key={tile.href}>
            <Image src={tile.image} alt="" fill sizes="(max-width: 767px) 100vw, 50vw" style={{ objectPosition: tile.position }} />
            {tile.video && (
              <AutoVideo
                className={styles.tileVideo}
                poster={tile.video.poster}
                objectPosition={tile.video.position}
                sources={[{ src: tile.video.src }]}
              />
            )}
            <span className={styles.tileCopy}>
              <span className={styles.tileTitle}>{tile.title[lang]}</span>
              <span className={styles.tileText}>{tile.description[lang]}</span>
            </span>
          </Link>
        ))}
      </nav>

      <section className={styles.gear} aria-labelledby="gear-title">
        <div className={styles.gearCopy}>
          <span className="label">Delta gear</span>
          <h2 id="gear-title">DELTA BRAND</h2>
          <p>{t.gearText}</p>
          <Link href="/oprema" className={styles.heroButton}>{t.gearBtn} <FiArrowRight aria-hidden="true" /></Link>
        </div>
        <div className={styles.gearImage}><Image src={gearImg} alt={t.gearAlt} sizes="(max-width: 767px) 90vw, 45vw" /></div>
      </section>
    </>
  );
}
