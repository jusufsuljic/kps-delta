import { WebsiteEventApplication } from "@/app/components/WebsiteEventApplication";

export default async function EventApplicationPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await params;
  return <WebsiteEventApplication eventId={eventId} />;
}
