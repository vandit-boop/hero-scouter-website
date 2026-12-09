import { redirect } from "next/navigation";
import { ROLES, roleById } from "@/lib/roles";

/* The live site's apply URL (/roles/{id}/apply). Applications go through the candidate form with the role filled in. */

export const dynamicParams = false;

export function generateStaticParams() {
  return ROLES.map((r) => ({ id: r.id }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const r = roleById((await params).id);
  redirect(r ? `/candidates?role=${encodeURIComponent(r.id)}#profile` : "/roles");
}
