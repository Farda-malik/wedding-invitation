import Invitation from "@/components/Invitation";
import { getInvite, inviteCodes, inviteMetadata } from "@/data/invites";

// Build one page per invite code. Any other code → the "not found" page.
export const dynamicParams = false;
export function generateStaticParams() {
  return inviteCodes().map((code) => ({ code }));
}

export function generateMetadata({ params }) {
  return inviteMetadata(params.code);
}

export default function Page({ params }) {
  // only this invite's events are passed to the browser
  return <Invitation invite={getInvite(params.code)} />;
}
