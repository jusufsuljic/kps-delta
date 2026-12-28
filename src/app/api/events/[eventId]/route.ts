import { deltaUrl, forwardWebsiteForm } from "@/app/lib/delta-server";

type Context = { params: Promise<{ eventId: string }> };
const eventIdIsValid = (id: string) => /^[\w-]{1,128}$/.test(id);

export async function GET(request: Request, { params }: Context) {
  const { eventId } = await params;
  if (!eventIdIsValid(eventId)) return Response.json({ code: "not_found" }, { status: 404 });
  try {
    const url = deltaUrl(`/api/website/v1/events/${eventId}`);
    url.searchParams.set("locale", new URL(request.url).searchParams.get("locale") === "en" ? "en" : "bs");
    const upstream = await fetch(url, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000) });
    return Response.json(await upstream.json(), { status: upstream.status, headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ code: "service_unavailable" }, { status: 503 });
  }
}

export async function POST(request: Request, { params }: Context) {
  const { eventId } = await params;
  if (!eventIdIsValid(eventId)) return Response.json({ code: "not_found" }, { status: 404 });
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ code: "invalid_application" }, { status: 400 });
  }
  if (Number(request.headers.get("content-length")) > 4096) {
    return Response.json({ code: "invalid_application" }, { status: 413 });
  }
  return forwardWebsiteForm(request, `events/${eventId}`);
}
