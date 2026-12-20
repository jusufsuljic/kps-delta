"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import { ButtonLink, PageContainer, PageHeading } from "@/app/components/ui/Editorial";
import { useLang } from "@/app/lib/i18n";

type EventRow = {
  id: string; date: string | null; title: string; description: string | null; location: string | null;
  startTime: string | null; endTime: string | null; price: string | null; currency: string;
  registrationOpen: boolean; registrationUrl: string;
};

const List = styled.ul`
  display: grid; gap: 1.4rem; list-style: none;
  li { display: grid; gap: .9rem; padding: clamp(1rem, 3vw, 2rem); background: var(--surface); border: 1px solid var(--border); }
  h2 { font-size: clamp(1.4rem, 3vw, 2rem); }
  p { white-space: pre-wrap; }
  a { justify-self: start; }
`;

export function WebsiteEvents({ course }: { course?: "pistol1" | "lowlight" }) {
  const { lang } = useLang();
  const bs = lang === "bs";
  const [events, setEvents] = useState<EventRow[]>([]);
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(true);
  const [retry, setRetry] = useState(0);
  const [next, setNext] = useState<number | null>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ locale: lang, offset: String(offset) });
    if (course) params.set("course", course);
    fetch(`/api/events?${params}`, { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Events unavailable.");
        const data = await response.json() as { events: EventRow[]; nextOffset: number | null };
        if (controller.signal.aborted) return;
        setEvents(data.events);
        setNext(data.nextOffset);
        setError(false);
      })
      .catch(() => { if (!controller.signal.aborted) setError(true); })
      .finally(() => { if (!controller.signal.aborted) setPending(false); });
    return () => controller.abort();
  }, [course, lang, offset, retry]);
  function showPage(value: number) {
    setPending(true);
    setOffset(value);
  }

  return <PageContainer>
    <PageHeading>
      <h1>{course === "pistol1" ? "Pistol Level 1" : course === "lowlight" ? "Low Light" : bs ? "Događaji" : "Events"}</h1>
      <p>{bs ? "Termini i prijave za događaje kluba." : "Club events and registration."}</p>
    </PageHeading>
    {pending ? <p role="status">{bs ? "Učitavanje…" : "Loading…"}</p> : error ? <p role="alert">
      {bs ? "Događaji trenutno nisu dostupni." : "Events are temporarily unavailable."}{" "}
      <button type="button" onClick={() => { setPending(true); setRetry(retry + 1); }}>{bs ? "Pokušaj ponovo" : "Retry"}</button>
    </p> : !events.length ? <p>{bs ? "Nema najavljenih termina." : "No upcoming events."}</p> : <List>
      {events.map((event) => {
        const date = event.date ? new Intl.DateTimeFormat(bs ? "bs-BA" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(event.date)) : "";
        return <li key={event.id}>
          <h2>{event.title}</h2>
          <p>{[date, event.startTime && [event.startTime, event.endTime].filter(Boolean).join("–"), event.location, event.price && `${event.price} ${event.currency}`].filter(Boolean).join(" · ")}</p>
          {event.description ? <p>{event.description}</p> : null}
          {!event.registrationOpen ? <p>{bs ? "Prijave zatvorene ili popunjene" : "Registration closed or full"}</p> : null}
          <ButtonLink href={event.registrationUrl}>{event.registrationOpen ? bs ? "Prijava i detalji" : "Registration and details" : bs ? "Detalji" : "Details"}</ButtonLink>
        </li>;
      })}
    </List>}
    {!pending && !error && (offset > 0 || next !== null) ? <p style={{ display: "flex", gap: 16, marginTop: 20 }}>
      {offset > 0 ? <button type="button" onClick={() => showPage(Math.max(offset - 25, 0))}>{bs ? "Prethodna" : "Previous"}</button> : null}
      {next !== null ? <button type="button" onClick={() => showPage(next)}>{bs ? "Sljedeća" : "Next"}</button> : null}
    </p> : null}
  </PageContainer>;
}
