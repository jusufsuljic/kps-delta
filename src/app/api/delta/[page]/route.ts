import { deltaUrl } from "@/app/lib/delta-server";

export async function GET(request: Request, context: { params: Promise<{ page: string }> }) {
  const { page } = await context.params;
  const locale = new URL(request.url).searchParams.get("locale");
  if (page === "membership") return Response.redirect(deltaUrl("/membership"));
  if (page === "privacy") return Response.redirect(deltaUrl(locale === "bs" ? "/privacy/bs" : "/privacy"));
  return new Response(null, { status: 404 });
}
