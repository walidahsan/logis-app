/**
 * All business details live here and appear across the site.
 * Anything left as null is hidden until it is filled in.
 */
type Site = {
  name: string;
  legalName: string;
  description: string;
  phone: string;
  email: string | null;
  address: string;
  hours: string | null;
  /** Shown in the footer and legal pages once confirmed. */
  companyNumber: string | null;
  registeredOffice: string | null;
  vatNumber: string | null;
  icoNumber: string | null;
  /** Google Analytics 4 ID ("G-..."). It only ever loads after a visitor accepts. */
  googleAnalyticsId: string | null;
  socials: { label: string; href: string }[];
};

export const site: Site = {
  name: "Grand House Removals",
  legalName: "Grand House Removals Ltd",
  description:
    "From local house moves to full office relocations across the UK. Careful, punctual removals with no hidden fees.",
  phone: "+44 7957 991668",
  email: null, // quote requests are sent to this address
  address: "Flat 2 Berkeley House, Walmley Road, Sutton Coldfield, B76 1NR",
  hours: null,
  companyNumber: "17482531",
  registeredOffice: "Flat 2 Berkeley House, Walmley Road, Sutton Coldfield, B76 1NR",
  vatNumber: null,
  icoNumber: null,
  googleAnalyticsId: null,
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/people/Grand-House-Removals/61595516065291/" },
    { label: "Instagram", href: "https://www.instagram.com/grandhouseremovals/" },
    { label: "X", href: "https://x.com/G_h_removals" },
  ],
};

export const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About us" },
  { href: "/#faqs", label: "FAQs" },
  { href: "/#contact", label: "Contact" },
];

export const legalLinks = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/terms", label: "Terms and conditions" },
];

export const telHref = `tel:${site.phone.replace(/[^+\d]/g, "")}`;
