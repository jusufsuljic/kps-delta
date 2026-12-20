'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaInstagram, FaWhatsapp, FaFacebook, FaYoutube } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import styles from './Footer.module.css';
import { usePathname } from 'next/navigation';
import { useLang } from '../../lib/i18n';

const T = {
  bs: { ready: 'SPREMAN ZA PRVI KORAK?', beginner: 'TRENING ZA POČETNIKE', about: 'Klub praktičnog streljaštva Delta. Edukacija, trening i kultura sigurnog i odgovornog streljaštva.', club: 'KLUB', training: 'Obuka', join: 'Učlani se', aboutUs: 'O nama', gear: 'Oprema', contact: 'KONTAKT', range: 'Sportsko strelište Žuč, Sarajevo', ask: 'Pošalji pitanje', follow: 'PRATI NAS', rights: 'Sva prava zadržana.', privacy: 'Pravila o privatnosti' },
  en: { ready: 'READY FOR THE FIRST STEP?', beginner: 'BEGINNER TRAINING', about: 'Delta Practical Shooting Club. Education, training and a culture of safe and responsible shooting.', club: 'CLUB', training: 'Training', join: 'Join', aboutUs: 'About us', gear: 'Gear', contact: 'CONTACT', range: 'Žuč shooting range, Sarajevo', ask: 'Send a question', follow: 'FOLLOW US', rights: 'All rights reserved.', privacy: 'Privacy policy' },
};

export default function Footer() {
  const t = T[useLang().lang];
  // Hidden on the training page and on training sign-up pages: visitors there are already signing up.
  const path = usePathname() ?? '';
  const showCta = !path.startsWith('/obuka') && !path.startsWith('/prijava/');
  return (
    <footer className={styles.footer}>
      {showCta && <div className={styles.cta}>
        <div className={styles.ctaInner}>
          <p>{t.ready}</p>
          <div className={styles.ctaActions}>
            <Link href="/obuka?tab=pistol" className={styles.ctaPrimary}>{t.beginner} <FiArrowRight aria-hidden="true" /></Link>
            <a href="https://wa.me/38762669249" target="_blank" rel="noopener noreferrer" className={styles.ctaSecondary}><FaWhatsapp aria-hidden="true" /> WHATSAPP</a>
          </div>
        </div>
      </div>}
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Image src="/delta_logo.svg" width={72} height={72} alt="KPS Delta" />
            <p>{t.about}</p>
          </div>
          <div className={styles.column}><h2>{t.club}</h2><Link href="/obuka">{t.training}</Link><Link href="/drills">Delta drills</Link><Link href="/prijava">{t.join}</Link><Link href="/o-nama">{t.aboutUs}</Link><Link href="/oprema">{t.gear}</Link><Link href="/delta-range-app">Delta Range app</Link></div>
          <div className={styles.column}><h2>{t.contact}</h2><a href="mailto:info@kpsdelta.ba">info@kpsdelta.ba</a><a href="tel:+38762669249">+387 62 669 249</a><span>{t.range}</span><Link href="/kontakt">{t.ask}</Link></div>
          <div className={styles.column}><h2>{t.follow}</h2><div className={styles.socials}>
            <a href="https://www.instagram.com/kps.delta?igsh=MTNtZHNyNTM5emN3cQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://wa.me/38762669249" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="https://www.facebook.com/share/1CG9kJuaCs/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://youtube.com/@teamdeltahq?si=wn4dEFY6wSrowfZQ" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></a>
          </div><div className={styles.origin}><Image src="/bosnia.svg" width={36} height={36} alt="" /><span>MADE IN B&amp;H</span></div></div>
        </div>
        <div className={styles.bottom}><span>© {new Date().getFullYear()} KPS DELTA. {t.rights}</span><a href="https://www.freeprivacypolicy.com/live/41743ff7-e72b-4a49-a56d-2b4d9e7bc7f8" target="_blank" rel="noopener noreferrer">{t.privacy}</a></div>
      </div>
    </footer>
  );
}
