import { deltaUrl } from "@/app/lib/delta-server";

type EventRow = { id: string; title: string; description: string | null; location: string | null; date: string | null; startTime: string | null; endTime: string | null; price: string | null; currency: string; registrationOpen: boolean };

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const course = params.get("course");
  if (course !== null && course !== "pistol1" && course !== "lowlight") return Response.json({ error: "Invalid course." }, { status: 400 });
  try {
    const url = deltaUrl("/api/website/v1/events");
    url.searchParams.set("locale", params.get("locale") === "en" ? "en" : "bs");
    url.searchParams.set("offset", params.get("offset") ?? "0");
    if (course) url.searchParams.set("course", course);
    if (params.get("limit") === "100") url.searchParams.set("limit", "100");
    const upstream = await fetch(url, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000) });
    if (!upstream.ok) throw new Error("Events unavailable.");
    const { events, nextOffset } = await upstream.json() as { events: EventRow[]; nextOffset: number | null };
    return Response.json({
      events: events.map(({ id, title, description, location, date, startTime, endTime, price, currency, registrationOpen }) => ({
        id, title, description, location, date, startTime, endTime, price, currency, registrationOpen,
        registrationUrl: `/dogadjaji/${encodeURIComponent(id)}`,
      })),
      nextOffset,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Events unavailable." }, { status: 503 });
  }
}
