"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ButtonLink, PageContainer, PageHeading } from "@/app/components/ui/Editorial";
import { CustomSignUpButton, CustomSignUpInputContainer, SignUpForm, StatusBox } from "@/app/components/ui/FormStyles";
import { websiteEventDate } from "@/app/lib/event-date";
import { useLang } from "@/app/lib/i18n";

type Course = "pistol1" | "lowlight";
type EventChoice = { id: string; title: string; date: string | null; startTime: string | null; endTime: string | null; registrationOpen: boolean };
type EventDetails = {
  event: EventChoice & {
    description: string | null;
    location: string | null;
    price: string | null;
    currency: string;
    slots: { id: string; startTime: string; endTime: string; available: boolean }[];
  };
  registrationAllowed: boolean;
};

export function WebsiteEventApplication({ eventId, course }: { eventId?: string; course?: Course }) {
  const { lang } = useLang();
  const bs = lang === "bs";
  const [choices, setChoices] = useState<EventChoice[] | null>(null);
  const [selectedEvent, setSelectedEvent] = useState(eventId ?? "");
  const [details, setDetails] = useState<EventDetails | null>(null);
  const [slotId, setSlotId] = useState("");
  const [loadingError, setLoadingError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const unavailable = bs ? "Termini trenutno nisu dostupni." : "Sessions are temporarily unavailable.";

  useEffect(() => {
    if (!course) return;
    const controller = new AbortController();
    const params = new URLSearchParams({ course, locale: lang, limit: "100" });
    fetch(`/api/events?${params}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        const { events } = await response.json() as { events: EventChoice[] };
        const open = events.filter((event) => event.registrationOpen);
        if (controller.signal.aborted) return;
        setChoices(open);
        setSelectedEvent((current) => open.some((event) => event.id === current) ? current : open[0]?.id ?? "");
      })
      .catch(() => { if (!controller.signal.aborted) setLoadingError(unavailable); });
    return () => controller.abort();
  }, [course, lang, unavailable, refresh]);

  useEffect(() => {
    if (!selectedEvent || sent) return;
    const controller = new AbortController();
    fetch(`/api/events/${encodeURIComponent(selectedEvent)}?locale=${lang}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(response.status === 404 ? (bs ? "Događaj nije pronađen." : "Event not found.") : unavailable);
        const result = await response.json() as EventDetails;
        if (controller.signal.aborted) return;
        setDetails(result);
        setSlotId((current) => result.event.slots.some((slot) => slot.id === current && slot.available) ? current : "");
      })
      .catch((error: Error) => { if (!controller.signal.aborted) setLoadingError(error.message || unavailable); });
    return () => controller.abort();
  }, [bs, lang, selectedEvent, sent, unavailable, refresh]);

  const event = details?.event.id === selectedEvent ? details.event : null;
  const canRegister = Boolean(event && details?.registrationAllowed && (!event.slots.length || event.slots.some((slot) => slot.available)));
  const heading = course === "pistol1" ? "Pistol Level 1" : course === "lowlight" ? "Low Light" : event?.title ?? (bs ? "Prijava za događaj" : "Event registration");

  async function submit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    if (!canRegister || pending) return;
    const body = Object.fromEntries(new FormData(formEvent.currentTarget));
    setPending(true);
    setSubmitError("");
    try {
      const response = await fetch(`/api/events/${encodeURIComponent(selectedEvent)}`, {
        method: "POST", headers: { "Content-Type": "application/json", "Accept-Language": lang },
        body: JSON.stringify(body),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.success === true) {
        setSent(true);
      } else if (response.status === 409) {
        setSubmitError(bs ? "Odabrani termin više nije dostupan. Provjerite preostale termine." : "That session is no longer available. Check the remaining sessions.");
        setRefresh((value) => value + 1);
      } else if (response.status === 429) {
        setSubmitError(bs ? "Pokušajte ponovo za 15 minuta." : "Try again in 15 minutes.");
      } else {
        setSubmitError(bs ? "Prijava nije sačuvana. Provjerite podatke i pokušajte ponovo." : "Your application could not be saved. Check the details and try again.");
      }
    } catch {
      setSubmitError(unavailable);
    } finally {
      setPending(false);
    }
  }

  return <PageContainer>
    <PageHeading><h1>{heading}</h1>{event ? <p>
      {[websiteEventDate(event.date, lang), [event.startTime, event.endTime].filter(Boolean).join("–"), event.location, event.price && `${event.price} ${event.currency}`].filter(Boolean).join(" · ")}
    </p> : null}</PageHeading>
    {sent ? <>
      <StatusBox role="status" $status="success">{bs ? "Prijava je zaprimljena. Klub će vas kontaktirati." : "Your application was received. The club will contact you."}</StatusBox>
      <ButtonLink href="/dogadjaji">{bs ? "Svi događaji" : "All events"}</ButtonLink>
    </> : loadingError ? <>
      <StatusBox role="alert" $status="error">{loadingError}</StatusBox>
      <CustomSignUpButton type="button" onClick={() => { setLoadingError(""); setRefresh((value) => value + 1); }}>{bs ? "Pokušaj ponovo" : "Retry"}</CustomSignUpButton>
    </> : course && choices?.length === 0 ? <p>{submitError || (bs ? "Nema dostupnih termina za prijavu." : "There are no sessions open for registration.")}</p>
      : !event && !choices?.length ? <p role="status">{bs ? "Učitavanje…" : "Loading…"}</p>
      : <SignUpForm onSubmit={submit}>
        {course && choices && choices.length > 1 ? <CustomSignUpInputContainer>
          <label htmlFor="event-choice">{bs ? "Događaj" : "Event"}</label>
          <select id="event-choice" value={selectedEvent} disabled={pending} onChange={(e) => { setSelectedEvent(e.target.value); setSlotId(""); setSubmitError(""); }}>
            {choices.map((item) => <option key={item.id} value={item.id}>{[item.title, websiteEventDate(item.date, lang), item.startTime].filter(Boolean).join(" · ")}</option>)}
          </select>
        </CustomSignUpInputContainer> : null}
        {!event ? <p role="status">{bs ? "Učitavanje termina…" : "Loading session…"}</p> : <>
          {event.description ? <p>{event.description}</p> : null}
          {canRegister ? <>
            {event.slots.length > 0 ? <CustomSignUpInputContainer>
              <label htmlFor="slotId">{bs ? "Termin" : "Time slot"}</label>
              <select id="slotId" name="slotId" value={slotId} onChange={(e) => setSlotId(e.target.value)} disabled={pending} required>
                <option value="" disabled>{bs ? "Odaberite termin" : "Choose a time slot"}</option>
                {event.slots.map((slot) => <option key={slot.id} value={slot.id} disabled={!slot.available}>{slot.startTime}–{slot.endTime}{slot.available ? "" : bs ? " · Nedostupno" : " · Unavailable"}</option>)}
              </select>
            </CustomSignUpInputContainer> : null}
            <CustomSignUpInputContainer><label htmlFor="firstName">{bs ? "Ime" : "First name"}</label><input name="firstName" id="firstName" autoComplete="given-name" maxLength={48} required /></CustomSignUpInputContainer>
            <CustomSignUpInputContainer><label htmlFor="lastName">{bs ? "Prezime" : "Last name"}</label><input name="lastName" id="lastName" autoComplete="family-name" maxLength={48} required /></CustomSignUpInputContainer>
            <CustomSignUpInputContainer><label htmlFor="email">{bs ? "E-mail" : "Email"}</label><input name="email" id="email" type="email" autoComplete="email" maxLength={254} required /></CustomSignUpInputContainer>
            <CustomSignUpInputContainer><label htmlFor="phoneNumber">{bs ? "Kontakt telefon" : "Contact phone"}</label><input name="phoneNumber" id="phoneNumber" type="tel" autoComplete="tel" maxLength={40} required /></CustomSignUpInputContainer>
            <CustomSignUpInputContainer><label htmlFor="identificationNumber">{bs ? "Broj lične karte" : "ID card number"}</label><input name="identificationNumber" id="identificationNumber" maxLength={80} required /></CustomSignUpInputContainer>
            <CustomSignUpButton type="submit" disabled={pending}>{pending ? (bs ? "Slanje…" : "Submitting…") : (bs ? "Pošalji prijavu" : "Submit application")}</CustomSignUpButton>
          </> : <p>{bs ? "Prijave za ovaj događaj su zatvorene ili popunjene." : "Registration for this event is closed or full."}</p>}
        </>}
        {submitError ? <StatusBox role="alert" $status="error">{submitError}</StatusBox> : null}
      </SignUpForm>}
  </PageContainer>;
}
