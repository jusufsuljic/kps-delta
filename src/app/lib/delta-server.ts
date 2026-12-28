import { isIP } from "node:net";

export function deltaUrl(path: string) {
  const url = new URL(process.env.DELTA_APP_URL ?? "https://app.kpsdelta.ba");
  const local = url.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname);
  if ((!local && url.protocol !== "https:") || url.username || url.password) throw new Error("DELTA_APP_URL must be a trusted app origin.");
  return new URL(path, url.origin);
}

export async function forwardWebsiteForm(request: Request, path: "registration" | "contact" | `events/${string}`) {
  const secret = process.env.WEBSITE_REGISTRATION_SECRET?.trim();
  if (!secret) return Response.json({ code: "integration_not_configured" }, { status: 503 });
  if (request.headers.get("sec-fetch-site") === "cross-site") return Response.json({ code: "unauthorized" }, { status: 403 });
  const headers = new Headers({ Authorization: `Bearer ${secret}`, "Accept-Language": request.headers.get("accept-language") === "en" ? "en" : "bs" });
  const ip = request.headers.get("x-nf-client-connection-ip") ?? request.headers.get("x-vercel-forwarded-for") ?? "";
  if (isIP(ip)) headers.set("x-website-client-ip", ip);
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);

  try {
    // A streaming upload is limited by the application before multipart parsing.
    const options: RequestInit & { duplex: "half" } = {
      method: "POST", headers, body: request.body, duplex: "half",
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(20_000),
    };
    const upstream = await fetch(deltaUrl(`/api/website/v1/${path}`), options);
    const data = await upstream.json();
    return Response.json(data, { status: upstream.status, headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ code: "service_unavailable" }, { status: 503 });
  }
}
