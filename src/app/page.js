import PersonalLinkNotice from "@/components/PersonalLinkNotice";
import { neutralMetadata } from "@/data/invites";

// The bare address shows no events or dates — guests use their personal link.
export const metadata = neutralMetadata;

export default function Page() {
  return <PersonalLinkNotice />;
}
