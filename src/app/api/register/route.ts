import { forwardWebsiteForm } from "@/app/lib/delta-server";

export function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;")) {
    return Response.json({ code: "invalid_registration" }, { status: 400 });
  }
  if (Number(request.headers.get("content-length")) > 3 * 1024 * 1024 + 64 * 1024) {
    return Response.json({ code: "invalid_photo" }, { status: 413 });
  }
  return forwardWebsiteForm(request, "registration");
}
