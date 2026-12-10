import { notFound } from "next/navigation";
import Invitation from "@/components/Invitation";
import { getInvite, inviteCodes, inviteMetadata } from "@/data/invites";

// Build one page per invite code. Any other code → the "not found" page.
export const dynamicParams = false;
export function generateStaticParams() {
  return inviteCodes().map((code) => ({ code }));
}

// `params` is a Promise in Next.js 15+ (and a plain object in 14) — awaiting works for both.
export async function generateMetadata({ params }) {
  const { code } = await params;
  if (!getInvite(code)) return {};
  return inviteMetadata(code);
}

export default async function Page({ params }) {
  const { code } = await params;
  const invite = getInvite(code);
  if (!invite) notFound();
  // only this invite's events are passed to the browser
  return <Invitation invite={invite} />;
}