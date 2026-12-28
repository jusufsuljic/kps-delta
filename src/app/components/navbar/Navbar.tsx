'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowUpRight, FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import styles from './Navbar.module.css';
import { getTrainings } from '../../lib/trainings';
import { FlagBA, FlagGB, useLang, type Lang } from '../../lib/i18n';

const T = {
  bs: { home: 'KPS Delta — početna', closeMenu: 'Zatvori meni', openMenu: 'Otvori meni', nav: 'Glavna navigacija', start: 'POČETNA', training: 'OBUKA', events: 'DOGAĐAJI', delta: 'DELTA TRENING', about: 'O NAMA', contact: 'KONTAKT', join: 'UČLANI SE', lang: 'Jezik' },
  en: { home: 'KPS Delta — home', closeMenu: 'Close menu', openMenu: 'Open menu', nav: 'Main navigation', start: 'HOME', training: 'TRAINING', events: 'EVENTS', delta: 'DELTA PATH', about: 'ABOUT', contact: 'CONTACT', join: 'JOIN', lang: 'Language' },
};

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const trainingButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => { setMenuOpen(false); setTrainingOpen(false); setLangOpen(false); };
  const chooseLang = (l: Lang) => { setLang(l); setLangOpen(false); langButton.current?.focus(); };
  const { lang, setLang } = useLang();
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langButton = useRef<HTMLButtonElement>(null);
  // The bar has no background at the top of every page (like adaptivdefense.com) — on pages with a video
  // banner it sits over the video — until it is hovered, focused, the page is scrolled or the mobile menu is open.
  const overlay = !scrolled && !menuOpen;
  const t = T[lang];
  const trainings = getTrainings(lang);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) { setMenuOpen(false); setTrainingOpen(false); setLangOpen(false); }
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);

  return (
    <header className={`${styles.header} ${overlay ? styles.overlay : ''}`} ref={header} onKeyDown={(event) => {
      if (event.key === 'Escape') {
        if (langOpen) { setLangOpen(false); langButton.current?.focus(); }
        else if (trainingOpen) { setTrainingOpen(false); trainingButton.current?.focus(); }
        else { setMenuOpen(false); menuButton.current?.focus(); }
      }
    }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenu(); }}>
      <div className={styles.main}>
        <Link href="/" className={styles.brand} aria-label={t.home} onClick={closeMenu}>
          <Image src="/delta_mark.png" width={72} height={62} alt="" priority />
        </Link>
        <button ref={menuButton} type="button" className={styles.menuButton} onClick={() => { setMenuOpen(!menuOpen); setTrainingOpen(false); setLangOpen(false); }} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? t.closeMenu : t.openMenu}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav id="main-navigation" className={`${styles.nav} ${menuOpen ? styles.open : ''}`} aria-label={t.nav}>
          <Link href="/" onClick={closeMenu} aria-current={pathname === '/' ? 'page' : undefined}>{t.start}</Link>
          <div className={styles.dropdown}>
            <button ref={trainingButton} type="button" onClick={() => { setTrainingOpen(!trainingOpen); setLangOpen(false); }} aria-expanded={trainingOpen} aria-controls="training-menu" className={pathname === '/obuka' ? styles.active : ''}>{t.training} <FiChevronDown aria-hidden="true" /></button>
            {trainingOpen && <div id="training-menu" className={styles.dropdownMenu}>
              {trainings.map(tr => <Link key={tr.id} href={`/obuka?tab=${tr.id}`} onClick={closeMenu}>{tr.tabLabel} <FiArrowUpRight aria-hidden="true" /></Link>)}
            </div>}
          </div>
          <Link href="/dogadjaji" onClick={closeMenu} aria-current={pathname === "/dogadjaji" ? "page" : undefined}>{t.events}</Link>
          <Link href="/delta-trening" onClick={closeMenu} aria-current={pathname === '/delta-trening' ? 'page' : undefined}>{t.delta}</Link>
          <Link href="/o-nama" onClick={closeMenu} aria-current={pathname === '/o-nama' ? 'page' : undefined}>{t.about}</Link>
          <Link href="/kontakt" onClick={closeMenu} aria-current={pathname === '/kontakt' ? 'page' : undefined}>{t.contact}</Link>
          <Link href="/delta-range-app" onClick={closeMenu} aria-current={pathname === '/delta-range-app' ? 'page' : undefined}>DELTA RANGE APP</Link>
          <div className={`${styles.dropdown} ${styles.langDropdown}`}>
            <button ref={langButton} type="button" onClick={() => { setLangOpen(!langOpen); setTrainingOpen(false); }} aria-expanded={langOpen} aria-controls="lang-menu" aria-label={`${t.lang}: ${lang === 'bs' ? 'Bosanski' : 'English'}`} data-lang-toggle>
              <span className={styles.langCurrent}>{lang === 'bs' ? <FlagBA /> : <FlagGB />}{lang.toUpperCase()}</span> <FiChevronDown aria-hidden="true" />
            </button>
            <div id="lang-menu" className={`${styles.dropdownMenu} ${styles.langMenu}`} hidden={!langOpen}>
              {(['bs', 'en'] as const).map((l) => (
                <button key={l} type="button" lang={l} data-lang-option={l} aria-pressed={lang === l} onClick={() => chooseLang(l)}>
                  {l === 'bs' ? <FlagBA /> : <FlagGB />} {l === 'bs' ? 'Bosanski' : 'English'}
                </button>
              ))}
            </div>
          </div>
          <Link href="/prijava" onClick={closeMenu} className={styles.join} aria-current={pathname === '/prijava' ? 'page' : undefined}>{t.join}</Link>
        </nav>
      </div>
    </header>
  );
}
