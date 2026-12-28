'use client';

import { useState } from 'react';
import styled from 'styled-components';
import { FiCheck, FiCopy } from 'react-icons/fi';
import { formatAccount } from '@/app/lib/membership';
import { useLang } from '@/app/lib/i18n';

const T = {
  bs: { recipient: 'Primalac', account: 'Broj računa', amount: 'Iznos', purpose: 'Svrha uplate', sent: 'Prijava je poslana', thanks: 'HVALA', lead: 'Još jedan korak: uplati godišnju članarinu na račun kluba. Nakon što evidentiramo uplatu, poslat ćemo ti sve ostale informacije koje su ti potrebne.', box: 'Uplata članarine', hint: 'Kao uplatilac navedi svoje ime i prezime, kako bismo uplatu povezali s tvojom prijavom.' },
  en: { recipient: 'Recipient', account: 'Account number', amount: 'Amount', purpose: 'Payment purpose', sent: 'Registration sent', thanks: 'THANK YOU', lead: 'One more step: pay the annual membership fee to the club account. Once we record the payment, we will send you all the other information you need.', box: 'Membership payment', hint: 'Use your full name as the payer, so we can match the payment to your registration.' },
};

export type MembershipPayment = {
  recipient: string | null; accountNumber: string | null; amount: string | null;
  currency: string; purpose: string; configured: boolean;
};
type Props = { name?: string; payment: MembershipPayment | null };

export default function PaymentInfo({ name, payment }: Props) {
  const { lang } = useLang();
  const t = T[lang];
  const rows = payment?.configured && payment.recipient && payment.accountNumber && payment.amount ? [
    { label: t.recipient, value: payment.recipient, copy: payment.recipient },
    { label: t.account, value: formatAccount(payment.accountNumber), copy: payment.accountNumber },
    { label: t.amount, value: `${payment.amount} ${payment.currency}`, copy: payment.amount },
    { label: t.purpose, value: payment.purpose, copy: payment.purpose },
  ] : [];
  return (
    <Wrap role="status" aria-live="polite">
      <span className="label">{t.sent}</span>
      <h2>{t.thanks}{name ? `, ${name.toUpperCase()}` : ''}!</h2>
      <Lead>{rows.length ? t.lead : lang === "bs" ? "Pristupnica je zaprimljena. Kontaktirajte klub za upute za uplatu." : "Your application was received. Contact the club for payment instructions."}</Lead>

      {rows.length > 0 ? <Box>
        <h3>{t.box}</h3>
        <dl>
          {rows.map(r => (
            <Row key={r.label}>
              <dt>{r.label}</dt>
              <dd>
                <span>{r.value}</span>
                <CopyButton text={r.copy} label={r.label} />
              </dd>
            </Row>
          ))}
        </dl>
        <Hint>{t.hint}</Hint>
      </Box> : null}
    </Wrap>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const { lang } = useLang();
  const c = lang === 'bs' ? { aria: 'Kopiraj', done: 'KOPIRANO', copy: 'KOPIRAJ' } : { aria: 'Copy', done: 'COPIED', copy: 'COPY' };
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* clipboard blocked */ }
  };
  return (
    <Copy type="button" onClick={copy} aria-label={`${c.aria}: ${label}`}>
      {done ? <><FiCheck aria-hidden="true" /> {c.done}</> : <><FiCopy aria-hidden="true" /> {c.copy}</>}
    </Copy>
  );
}

const Wrap = styled.section`
  width: min(100%, 960px); margin-inline: auto; padding: 40px; background: var(--surface); border-left: 4px solid var(--accent);
  h2 { font-size: clamp(2.2rem, 4.4vw, 3.4rem); font-weight: 700; line-height: 1; margin: 10px 0 16px; }
  @media (max-width: 767px) { padding: 26px 20px; }
`;
const Lead = styled.p`font-size: 1.12rem; line-height: 1.65; color: #c4c8be; max-width: 62ch; margin-bottom: 28px;`;
const Box = styled.div`
  background: #0b0c09; border: 1px solid var(--border-strong); padding: 24px;
  h3 { font-size: 1.3rem; font-weight: 700; text-transform: uppercase; color: var(--accent); margin-bottom: 12px; }
  @media (max-width: 767px) { padding: 18px 16px; }
`;
const Row = styled.div`
  display: grid; grid-template-columns: 160px minmax(0, 1fr); gap: 16px; align-items: center; padding: 14px 0; border-top: 1px solid var(--border);
  dt { font-size: 0.8rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
  dd { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; }
  dd > span { font-size: 1.15rem; font-weight: 700; overflow-wrap: anywhere; }
  @media (max-width: 600px) { grid-template-columns: 1fr; gap: 6px; }
`;
const Copy = styled.button`
  flex: none; display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 14px; cursor: pointer;
  font: inherit; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.08em;
  background: transparent; color: var(--foreground); border: 1px solid var(--border-strong);
  &:hover { border-color: var(--accent); color: var(--accent); }
`;
const Hint = styled.p`margin-top: 14px; color: #c4c8be; font-size: 0.98rem; line-height: 1.6;`;
