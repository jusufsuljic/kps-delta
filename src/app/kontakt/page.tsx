'use client';

import { useState } from 'react';
import styled from 'styled-components';
import { containerStyles, buttonStyles } from '../components/ui/Editorial';
import AutoVideo from '../components/ui/AutoVideo';
import { CustomSignUpInputContainer as CustomInputContainer, Spinner, StatusBox as SubmissionStatusBox } from '../components/ui/FormStyles';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLang } from '../lib/i18n';

// Layout after adaptivdefense.com/pages/contact: video banner with the page title, then the content.
// Same banner video as the home page (portrait version on phones).
const VIDEO = { src: '/video/hero-v8.mp4', mobile: '/video/hero-mobile-v10.mp4', mobilePoster: '/video/hero-mobile-v10.jpg', poster: '/video/hero-v8.jpg', position: '50% 50%' };

const T = {
    bs: { ok: 'Vaše pitanje je uspješno poslano! Odgovorit ćemo u najkraćem roku.', err: 'Došlo je do greške.', net: 'Greška u komunikaciji sa serverom. Pokušajte ponovo.', title: 'KONTAKT', reach: 'JAVITE NAM SE.', intro: 'Informacije o članstvu, obukama i klubu. Javite nam se.', phone: 'TELEFON', send: 'Pošalji poruku', location: 'LOKACIJA', place: 'Sportsko Strelište Žuč, 71000 Sarajevo', formTitle: 'POŠALJITE NAM PORUKU', formIntro: 'Imate pitanje? Popunite formu ispod.', name: 'Ime i Prezime', email: 'Email Adresa', tel: 'Broj Telefona', question: 'Vaše Pitanje', submit: 'POŠALJI PITANJE' },
    en: { ok: 'Your question has been sent! We will reply as soon as possible.', err: 'Something went wrong.', net: 'Could not reach the server. Please try again.', title: 'CONTACT', reach: 'GET IN TOUCH.', intro: 'Information about membership, training and the club. Get in touch.', phone: 'PHONE', send: 'Send a message', location: 'LOCATION', place: 'Žuč shooting range, 71000 Sarajevo', formTitle: 'SEND US A MESSAGE', formIntro: 'Have a question? Fill in the form below.', name: 'Full name', email: 'Email address', tel: 'Phone number', question: 'Your question', submit: 'SEND QUESTION' },
};

export default function ContactPage() {
    const { lang } = useLang();
    const t = T[lang];
    const isBosnian = lang === 'bs';
    const [isLoading, setIsLoading] = useState(false);
    const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [submissionMessage, setSubmissionMessage] = useState('');
    const [question, setQuestion] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setSubmissionStatus('idle');
        const formData = new FormData(e.currentTarget);
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({
                    name: formData.get('name'), email: formData.get('email'),
                    phone: formData.get('phone'), message: formData.get('question'),
                }),
            });
            const result = await response.json();
            if (response.ok) {
                setSubmissionStatus('success');
                setSubmissionMessage(t.ok);
                (e.target as HTMLFormElement).reset();
                setQuestion('');
            } else {
                setSubmissionStatus('error');
                setSubmissionMessage(result.code === 'rate_limited' ? (isBosnian ? 'Pokušajte ponovo za 15 minuta.' : 'Try again in 15 minutes.') : t.err);
            }
        } catch (error) {
            console.log(error);
            setSubmissionStatus('error');
            setSubmissionMessage(t.net);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
        <Banner>
            <AutoVideo eager className="banner-video" poster={VIDEO.poster} mobilePoster={VIDEO.mobilePoster} objectPosition={VIDEO.position} sources={[{ src: VIDEO.mobile, media: '(max-width: 767px)' }, { src: VIDEO.src }]} />
            <h1>{t.title}</h1>
        </Banner>
        <PageContainer>
            <Intro><h2>{t.reach}</h2><p>{t.intro}</p></Intro>
            <ColumnsWrapper>
                <InfoSection>
                    <InfoItem href="tel:+38762669249">
                        <FaPhone aria-hidden="true" />
                        <span><small>{t.phone}</small>+387 62 669 249</span>
                        <FiArrowUpRight aria-hidden="true" />
                    </InfoItem>
                    <InfoItem href="https://wa.me/38762669249" target="_blank" rel="noopener noreferrer">
                        <FaWhatsapp aria-hidden="true" />
                        <span><small>WHATSAPP</small>{t.send}</span>
                        <FiArrowUpRight aria-hidden="true" />
                    </InfoItem>
                    <InfoItem href="mailto:info@kpsdelta.ba">
                        <FaEnvelope aria-hidden="true" />
                        <span><small>EMAIL</small>info@kpsdelta.ba</span>
                        <FiArrowUpRight aria-hidden="true" />
                    </InfoItem>
                    <InfoItem target="_blank" rel="noopener noreferrer" href="https://share.google/6kzBou3tgw0zyTQ4x">
                        <FaMapMarkerAlt aria-hidden="true" />
                        <span><small>{t.location}</small>{t.place}</span>
                        <FiArrowUpRight aria-hidden="true" />
                    </InfoItem>
                </InfoSection>

                <FormColumn>
                    <h2>{t.formTitle}</h2>
                    <p>{t.formIntro}</p>

                    <FormSection onSubmit={handleSubmit}>
                        <CustomInputContainer>
                            <label htmlFor="name">{t.name}</label>
                            <input id="name" name="name" type="text" required />
                        </CustomInputContainer>

                        <CustomInputContainer>
                            <label htmlFor="email">{t.email}</label>
                            <input id="email" name="email" type="email" required />
                        </CustomInputContainer>

                        <CustomInputContainer>
                            <label htmlFor="phone">{t.tel}</label>
                            <input id="phone" name="phone" type="tel" required />
                        </CustomInputContainer>

                        <CustomInputContainer data-full-width>
                            <label htmlFor="question">{t.question}</label>
                            <CustomTextarea
                                id="question"
                                name="question"
                                required
                                maxLength={500}
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                            />
                            <CharCounter>{question.length} / 500</CharCounter>
                        </CustomInputContainer>

                        <SubmitButton type="submit" disabled={isLoading}>
                            {isLoading ? <Spinner /> : t.submit}
                        </SubmitButton>

                        {submissionStatus !== 'idle' && (
                            <SubmissionStatusBox role="status" $status={submissionStatus}>
                                {submissionMessage}
                            </SubmissionStatusBox>
                        )}
                    </FormSection>
                </FormColumn>
            </ColumnsWrapper>
        </PageContainer>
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

const Intro = styled.header`
  max-width: 980px; margin-bottom: 40px;
  h2 { font-size: clamp(2rem, 3.6vw, 3rem); font-weight: 700; line-height: 1.05; color: var(--accent); margin-bottom: 14px; }
  p { font-size: 1.15rem; line-height: 1.7; color: #c4c8be; }
`;

const PageContainer = styled.div`
  ${containerStyles}
  padding-block: 56px 96px;
  @media (max-width: 767px) { padding-block: 32px 56px; }
`;

const ColumnsWrapper = styled.div`
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); gap: 56px; align-items: start;
  @media (max-width: 900px) { grid-template-columns: 1fr; gap: 32px; }
`;

const InfoSection = styled.div`
  padding: 8px 32px; background: var(--surface); min-width: 0;
  @media (max-width: 600px) { padding: 24px 18px; }
`;

const InfoItem = styled.a`
  display: flex; align-items: center; gap: 16px;
  padding: 20px 0; border-top: 1px solid var(--border);
  &:first-child { border-top: 0; }
  > svg:first-child { flex-shrink: 0; color: var(--accent); font-size: 1.3rem; }
  > svg:last-child { margin-left: auto; flex-shrink: 0; color: var(--muted); }
  span { display: flex; flex-direction: column; gap: 2px; font-size: 1.2rem; overflow-wrap: anywhere; min-width: 0; }
  small { font-size: 0.85rem; letter-spacing: 0.12em; color: var(--muted); }
  &:hover { color: var(--accent); }
  &:hover > svg:last-child { color: var(--accent); }
`;

const FormColumn = styled.div`
  min-width: 0; display: flex; flex-direction: column;
  h2 { font-size: clamp(2rem, 3.4vw, 2.6rem); line-height: 1; margin-bottom: 10px; }
  > p { font-size: 1.05rem; color: var(--muted); margin-bottom: 28px; }
`;

const FormSection = styled.form`
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px;
  > :nth-child(3), > [data-full-width], > button, > [role='status'] { grid-column: 1 / -1; }
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

const CustomTextarea = styled.textarea`
  min-height: 150px; resize: vertical; font-family: inherit;
`;

const CharCounter = styled.div`
  text-align: right; margin-top: 6px;
  font-size: 0.95rem; color: var(--muted);
`;

const SubmitButton = styled.button`${buttonStyles} min-height: 56px; font-size: 1.05rem;`;
