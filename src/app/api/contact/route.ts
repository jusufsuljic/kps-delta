import { forwardWebsiteForm } from "@/app/lib/delta-server";

export function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ code: "invalid_contact" }, { status: 400 });
  }
  if (Number(request.headers.get("content-length")) > 8 * 1024) {
    return Response.json({ code: "invalid_contact" }, { status: 413 });
  }
  return forwardWebsiteForm(request, "contact");
}
