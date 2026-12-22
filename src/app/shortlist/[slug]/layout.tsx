import { notFound } from "next/navigation";
import { Dock } from "@/components/shortlist/dock";
import { MeetDialog } from "@/components/shortlist/meet-dialog";
import { MiniFooter } from "@/components/shortlist/parts";
import { campaignBySlug, dockProfiles } from "@/lib/shortlists";
import { SITE } from "@/lib/site";
import "@/styles/shortlist.css";

/*
 * Shared by the list and every profile of one campaign. A layout stays mounted while the founder moves between them,
 * so the dock at the bottom and a half-filled form are not reset by opening a profile.
 */
export default async function ShortlistLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const c = campaignBySlug((await params).slug);
  if (!c) notFound();
  return (
    <div className="sl-page">
      {c.sample && (
        <p className="sl-sample" role="note">
          Preview · not approved for sharing yet
        </p>
      )}
      {children}
      <MiniFooter mail={SITE.mail} />
      <Dock slug={c.slug} roleShortPlural={c.roleShortPlural} cityShort={c.cityShort} profiles={dockProfiles(c)} />
      <MeetDialog slug={c.slug} roleShortPlural={c.roleShortPlural} city={c.city} calendarUrl={SITE.calendarUrl} mail={SITE.mail} />
    </div>
  );
}
