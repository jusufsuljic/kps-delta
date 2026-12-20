'use client'

import Link from "next/link";
import { useState } from "react";
import styled from "styled-components";
import PaymentInfo, { type MembershipPayment } from "../components/membership/PaymentInfo";
import { useLang } from "../lib/i18n";

const T = {
  bs: { needPhoto: "Molimo Vas da priložite fotografiju.", needPackage: "Molimo Vas da odaberete paket.", ok: "Uspješno ste poslali registraciju! Kontaktirat ćemo Vas uskoro.", serverErr: "Greška prilikom slanja:", unknown: "Nepoznata greška na serveru.", netErr: "Došlo je do greške pri slanju forme. Provjerite internet konekciju.",
    kicker: "Učlanjenje u KPS Delta", benefits: "ŠTA DOBIJAŠ UČLANJENJEM",
    items: [["Treninzi nedjeljom", "Redovni treninzi u fiksnim terminima."], ["Odvojene ekipe", "Treninzi za muškarce i žene održavaju se odvojeno."], ["Delta Range aplikacija", "Pristup klupskoj aplikaciji: treninzi, booking treninga, praćenje napretka na treninzima i evidencija podataka."], ["Potvrda i članska karta", "Ako planiraš nabavku sportskog oružja, a ispunjavaš uslove, klub ti može izdati potvrdu i člansku kartu."]],
    form: "FORMA ZA REGISTRACIJU", first: "Ime", last: "Prezime", phone: "Kontakt telefon", email: "Email", id: "Broj lične karte", photo: "Fotografija", pickPhoto: "Odaberi fotografiju", address: "Adresa stanovanja", hasWeapon: "Posjedujem oružje", yes: "Da", no: "Ne", licence: "Broj oružnog lista", submit: "PRIJAVI SE" },
  en: { needPhoto: "Please attach a photo.", needPackage: "Please choose a package.", ok: "Your registration has been sent! We will contact you soon.", serverErr: "Error while sending:", unknown: "Unknown server error.", netErr: "The form could not be sent. Please check your internet connection.",
    kicker: "Joining KPS Delta", benefits: "WHAT YOU GET AS A MEMBER",
    items: [["Sunday training", "Regular training at fixed times."], ["Separate teams", "Men’s and women’s training takes place separately."], ["Delta Range app", "Access to the club app: training, training booking, tracking your progress and keeping your records."], ["Confirmation and membership card", "If you plan to buy a sporting firearm and meet the conditions, the club can issue you a confirmation and a membership card."]],
    form: "REGISTRATION FORM", first: "First name", last: "Last name", phone: "Contact phone", email: "Email", id: "ID card number", photo: "Photo", pickPhoto: "Choose a photo", address: "Home address", hasWeapon: "I own a firearm", yes: "Yes", no: "No", licence: "Firearm licence number", submit: "SIGN UP" },
};
import { SignUpPageContainer, SignUpForm, CustomSignUpInputContainer, CustomSignUpButton, Spinner, StatusBox as SubmissionStatusBox } from "../components/ui/FormStyles";

export default function SignUp() {
  const { lang } = useLang();
  const t = T[lang];
  const bs = lang === "bs";
  const [hasWeapon, setHasWeapon] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [registration, setRegistration] = useState<{ name: string; payment: MembershipPayment | null } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSubmissionStatus("idle");
    if (!photoFile || photoFile.size > 3 * 1024 * 1024) {
      setSubmissionStatus("error");
      setSubmissionMessage(photoFile ? bs ? "Fotografija može imati najviše 3 MB." : "The photo must be 3 MB or smaller." : t.needPhoto);
      return;
    }
    const formElement = e.currentTarget as HTMLFormElement;
    const formData = new FormData(formElement);
    formData.set("photo", photoFile);
    formData.set("membershipPackage", "starter");
    setIsLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setSubmissionStatus('success');
        setSubmissionMessage(t.ok);
        setRegistration({ name: String(formData.get("firstName") ?? "").trim(), payment: result.payment ?? null });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        formElement.reset();
        setHasWeapon(false);
        setPhotoFile(null);
      } else {
        setSubmissionStatus('error');
        setSubmissionMessage(result.code === "account_exists"
          ? bs ? "Račun već postoji. Koristite poveznicu za postojeći račun." : "This account already exists. Use the link for existing accounts."
          : result.code === "password_mismatch"
            ? bs ? "Lozinke se ne podudaraju." : "Passwords do not match."
            : result.code === "rate_limited"
              ? bs ? "Pokušajte ponovo za 15 minuta." : "Try again in 15 minutes."
              : `${t.serverErr} ${bs ? "Provjerite podatke i pokušajte ponovo." : result.error || t.unknown}`);
      }
    } catch {
      setSubmissionStatus('error');
      setSubmissionMessage(t.netErr);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SignUpPageContainer>
      {registration ? <PaymentInfo name={registration.name} payment={registration.payment} /> : <>
      <Membership aria-labelledby="membership-title">
        <span className="label">{t.kicker}</span>
        <h2 id="membership-title">{t.benefits}</h2>
        <ul>
          {t.items.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}
        </ul>
      </Membership>
      <SignUpForm
        onSubmit={handleSubmit}
        name="registracija"
        encType="multipart/form-data"
      >
        <h1>{t.form}</h1>

        <p><Link href="/api/delta/membership" prefetch={false}>{bs ? "Već imate Delta račun? Podnesite zahtjev s postojećim računom." : "Already have a Delta account? Apply with your existing account."}</Link></p>
        <CustomSignUpInputContainer>
          <label htmlFor="ime">{t.first}</label>
          <input id="ime" name="firstName" required></input>
        </CustomSignUpInputContainer>
        <CustomSignUpInputContainer>
          <label htmlFor="prezime">{t.last}</label>
          <input id="prezime" name="lastName" required></input>
        </CustomSignUpInputContainer>
        <CustomSignUpInputContainer>
          <label htmlFor="kontaktTelefon">{t.phone}</label>
          <input id="kontaktTelefon" name="phoneNumber" required></input>
        </CustomSignUpInputContainer>
        <CustomSignUpInputContainer>
          <label htmlFor="email">{t.email}</label>
          <input id="email" type="email" name="email" required></input>
        </CustomSignUpInputContainer>
        <CustomSignUpInputContainer>
          <label htmlFor="brojLicneKarte">{t.id}</label>
          <input id="brojLicneKarte" name="identificationNumber" required></input>
        </CustomSignUpInputContainer>
        <CustomSignUpInputContainer>
          <label htmlFor="photo">{t.photo}</label>
          <HiddenFileInput
            type="file"
            id="photo"
            accept="image/jpeg,image/png,image/webp"
            name="photo"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                setPhotoFile(e.target.files[0]);
              }
            }}
          />
          <CustomUploadLabel htmlFor="photo">
            {photoFile ? photoFile.name : t.pickPhoto}
          </CustomUploadLabel>
        </CustomSignUpInputContainer>
        <CustomSignUpInputContainer>
          <label htmlFor="adresaStanovanja">{t.address}</label>
          <input id="adresaStanovanja" name="address" required></input>
        </CustomSignUpInputContainer>
        <CustomSignUpInputContainer>
          <label>{t.hasWeapon}</label>
          <CustomRadioGroup role="radiogroup" aria-label={t.hasWeapon}>
            <input
              type="radio"
              id="yes1"
              name="hasWeapon"
              value="true"
              checked={hasWeapon}
              onChange={() => setHasWeapon(true)}
            />
            <label htmlFor="yes1">{t.yes}</label>
            <input
              type="radio"
              id="no1"
              name="hasWeapon"
              value="false"
              checked={!hasWeapon}
              onChange={() => setHasWeapon(false)}
            />
            <label htmlFor="no1">{t.no}</label>
          </CustomRadioGroup>
        </CustomSignUpInputContainer>
        {hasWeapon && (
          <CustomSignUpInputContainer>
            <label htmlFor="brojOruzanogLista">{t.licence}</label>
            <input id="brojOruzanogLista" name="weaponPermitNumber" required></input>
          </CustomSignUpInputContainer>
        )}
        <CustomSignUpInputContainer>
          <label htmlFor="password">{bs ? "Lozinka za Delta račun" : "Delta account password"}</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
        </CustomSignUpInputContainer>
        <CustomSignUpInputContainer>
          <label htmlFor="confirmPassword">{bs ? "Potvrdite lozinku" : "Confirm password"}</label>
          <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required />
        </CustomSignUpInputContainer>
        <p><a href={`/api/delta/privacy?locale=${lang}`}>{bs ? "Politika privatnosti" : "Privacy policy"}</a></p>

        <CustomSignUpButton type="submit" disabled={isLoading}>
          {isLoading ? <Spinner /> : t.submit}
        </CustomSignUpButton>

        {submissionStatus !== 'idle' && (
          <SubmissionStatusBox role="status" $status={submissionStatus}>
            {submissionMessage}
          </SubmissionStatusBox>
        )}
      </SignUpForm>
      </>}
    </SignUpPageContainer>
  );
}



const CustomRadioGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;

  input[type='radio'] {
    position: absolute; width: 1px; height: 1px; opacity: 0;
  }
  input[type='radio']:focus-visible + label { outline: 2px solid var(--accent); outline-offset: 4px; }

  label {
    min-height: 50px;
    min-width: 72px;
    display: grid;
    place-items: center;
    padding: 0.5rem 1.25rem;
    font-size: 1.1rem;
    background: #0e100d;
    border: 1px solid var(--border-strong);
    border-radius: 0;
    cursor: pointer;
    transition: all 0.2s ease;
    font-weight: 500;
  }

  input[type='radio']:checked + label {
    background-color: #ceff51;
    border-color: #ceff51;
    color: black;
  }
`;

const PackageSelectionContainer = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  margin: 2rem 0;
  flex-wrap: wrap;

  @media screen and (max-width: 767px) {
    flex-direction: column;
  }
`;

const PackageBox = styled.div<{ selected: boolean; premium?: boolean }>`
  flex: 1;
  min-width: 240px;
  padding: 1.5rem;
  border-radius: 12px;
  border: 2px solid #ceff51;
  background-color: ${({ selected }) => (selected ? '#ceff51' : 'transparent')};
  color: ${({ selected }) => (selected ? '#000' : '#ceff51')};
  box-shadow: ${({ premium }) => premium ? '0 0 10px rgba(206, 255, 81, 0.4)' : 'none'};
  cursor: pointer;
  transition: all 0.25s ease;
  text-align: left;

  &:hover {
    background-color: #ceff51;
    color: #000;
  }

  h2 {
    margin-top: 0;
    margin-bottom: 0.5rem;
  }

  ul {
    margin: 1rem 0;
    padding-left: 1.2rem;
    list-style-type: disc;
    font-size: 0.95rem;
  }
`;

const Price = styled.div`
  font-size: 1.25rem;
  font-weight: bold;
  margin-top: 1rem;
`;

const HiddenFileInput = styled.input`
  position: absolute; width: 1px; height: 1px; opacity: 0;
  &:focus-visible + label { outline: 2px solid var(--accent); outline-offset: 4px; }
`;

const CustomUploadLabel = styled.label`
  display: inline-block;
  background-color: transparent;
  color: #ceff51;
  border: 1px dashed #ceff51;
  padding: 0.75rem 1rem;
  border-radius: 0;
  cursor: pointer;
  margin-top: 0;
  min-height: 50px;
  font-size: 1.05rem;
  overflow-wrap: anywhere;
  text-align: center;
  transition: all 0.25s ease;

  &:hover {
    background-color: #ceff51;
    color: black;
  }
`;
const Membership = styled.section`
  width: min(100%, 960px); margin: 0 auto 24px; padding: 32px 40px; background: var(--surface); border-left: 4px solid var(--accent);
  h2 { font-size: clamp(1.8rem, 3.4vw, 2.6rem); font-weight: 700; line-height: 1; margin: 10px 0 20px; }
  ul { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
  li { display: flex; flex-direction: column; gap: 6px; }
  strong { font-size: 1.15rem; font-weight: 700; text-transform: uppercase; }
  span { color: #c4c8be; line-height: 1.55; }
  @media (max-width: 767px) { padding: 24px 20px; ul { grid-template-columns: 1fr; gap: 16px; } }
`;
