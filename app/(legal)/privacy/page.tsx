import type { Metadata } from "next";
import { LegalPage } from "../../components/legal-page";
import { privacy } from "../../legal/privacy";
import { site } from "../../site";

export const metadata: Metadata = {
  title: `${privacy.title} | ${site.name}`,
};

export default function Page() {
  return <LegalPage document={privacy} path="/privacy" />;
}
