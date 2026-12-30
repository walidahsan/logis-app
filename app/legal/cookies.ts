import { site } from "../site";
import type { LegalDocument } from "./types";

export const cookies: LegalDocument = {
  title: "Cookie policy",
  updated: "29 December 2026",
  intro: [
    "Cookies are small files that a website saves on your device. Browser storage does a similar job. This page lists what Grand House Removals Ltd uses on this website and how to change your choice.",
  ],
  sections: [
    {
      title: "What we use",
      blocks: [
        { subheading: "Necessary" },
        "This is always on. It does not need your consent because it only remembers the choice you made.",
        {
          table: {
            head: ["Name", "Type", "What it does", "How long it lasts"],
            rows: [
              [
                "ghr-consent",
                "Browser storage, set by us",
                "Remembers your cookie choice, so we do not ask on every visit",
                "We ask again after 6 months",
              ],
            ],
          },
        },
        { subheading: "Analytics" },
        "This is optional and off unless you accept it.",
        site.googleAnalyticsId
          ? "We use Google Analytics to see which pages people visit, so we can improve the website. It loads only if you accept, and sets these cookies:"
          : "Analytics is not switched on at the moment, so no analytics cookies are set, even if you accept. If we switch it on, we will use Google Analytics, and only for visitors who have accepted. It would set these cookies:",
        {
          table: {
            head: ["Name", "Set by", "What it does", "How long it lasts"],
            rows: [
              ["_ga", "Google Analytics", "Tells one visitor from another", "Up to 2 years"],
              ["_ga_ followed by an ID", "Google Analytics", "Keeps track of a visit", "Up to 2 years"],
            ],
          },
        },
        "Google provides this service and receives the information it collects, including your approximate location and device type. It may process it outside the UK. Read [how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).",
        "We do not use advertising cookies.",
      ],
    },
    {
      title: "Changing your choice",
      blocks: [
        'You can accept or reject optional cookies when you first visit. To change your mind later, use the "Cookie settings" button at the bottom of any page. If you withdraw consent, we stop analytics and delete its cookies from this website.',
        "You can also block or delete cookies in your browser settings.",
      ],
    },
    {
      title: "Links to other websites",
      blocks: [
        "We link to our pages on Facebook, Instagram and X. They set nothing on this website, but they use their own cookies once you visit them.",
      ],
    },
    {
      title: "Contact",
      blocks: [
        "Questions about cookies? Call +44 7957 991668. Our [privacy policy](/privacy) explains how we handle personal information.",
      ],
    },
  ],
};
