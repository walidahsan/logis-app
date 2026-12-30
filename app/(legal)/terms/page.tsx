import type { Metadata } from "next";
import { LegalPage } from "../../components/legal-page";
import { terms } from "../../legal/terms";
import { site } from "../../site";

export const metadata: Metadata = {
  title: `${terms.title} | ${site.name}`,
};

export default function Page() {
  return <LegalPage document={terms} path="/terms" />;
}
