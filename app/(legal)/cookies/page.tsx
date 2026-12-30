import type { Metadata } from "next";
import { LegalPage } from "../../components/legal-page";
import { cookies } from "../../legal/cookies";
import { site } from "../../site";

export const metadata: Metadata = {
  title: `${cookies.title} | ${site.name}`,
};

export default function Page() {
  return <LegalPage document={cookies} path="/cookies" />;
}
