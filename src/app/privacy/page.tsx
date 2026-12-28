import type { Metadata } from "next";
import { PageContainer, PageHeading } from "@/app/components/ui/Editorial";
import { deltaUrl } from "@/app/lib/delta-server";

export const metadata: Metadata = { title: "Privacy Policy | KPS Delta" };

function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https:\/\/[^)]+\))/u).filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    const link = /^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/u.exec(part);
    return link ? <a key={index} href={link[2]}>{link[1]}</a> : part;
  });
}

export default async function PrivacyPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const bs = (await searchParams).lang !== "en";
  const title = bs ? "Politika privatnosti" : "Privacy policy";
  let policy = "";
  try {
    const url = deltaUrl("/api/website/v1/privacy");
    url.searchParams.set("locale", bs ? "bs" : "en");
    const response = await fetch(url, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000) });
    if (response.ok) {
      const body = await response.json();
      if (typeof body.policy === "string") policy = body.policy;
    }
  } catch {
    // Keep the user on the public website when the policy service is unavailable.
  }
  return <PageContainer>
    <PageHeading><h1>{title}</h1><p><a href={bs ? "/privacy?lang=en" : "/privacy?lang=bs"}>{bs ? "English" : "Bosanski"}</a></p></PageHeading>
    {policy ? <article style={{ maxWidth: "72ch", display: "grid", gap: "1rem", lineHeight: 1.7 }}>
      {policy.trim().split(/\n\s*\n/u).map((block, index) => {
        if (block.startsWith("# ")) return null;
        if (block.startsWith("## ")) return <h2 key={index}>{inline(block.slice(3))}</h2>;
        if (block.startsWith("- ")) return <ul key={index}>{block.split("\n").map((line, row) => <li key={row}>{inline(line.slice(2))}</li>)}</ul>;
        return <p key={index}>{inline(block)}</p>;
      })}
    </article> : <p role="status">{bs ? "Politika privatnosti trenutno nije dostupna." : "The privacy policy is temporarily unavailable."}</p>}
  </PageContainer>;
}
