import Link from "next/link";
import { legalLinks, site } from "../site";
import { CookieSettingsButton } from "./cookie-consent";

/** UK companies have to show who they are on their website, so this is on every page. */
export function FooterLegal() {
  const details = [
    site.companyNumber && `Registered in England and Wales, company number ${site.companyNumber}.`,
    site.registeredOffice && `Registered office: ${site.registeredOffice}.`,
    site.vatNumber && `VAT number ${site.vatNumber}.`,
    site.icoNumber && `ICO registration ${site.icoNumber}.`,
  ].filter(Boolean);

  return (
    <div className="bg-[#0b1830]">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 pt-4 pb-8 text-sm text-mist sm:px-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <p>© 2026 {site.legalName}</p>
          {details.length > 0 && <p className="mt-1.5 text-haze">{details.join(" ")}</p>}
        </div>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
          <CookieSettingsButton />
        </nav>
      </div>
    </div>
  );
}
