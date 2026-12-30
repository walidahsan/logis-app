"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { openConsentPanel, saveConsent, setAnalyticsBlocked, useAnalyticsConsent, useConsentPanel } from "../consent";
import { site } from "../site";

// Accept and reject share one style on purpose: neither may be easier to pick.
const choiceClass =
  "h-12 flex-1 cursor-pointer rounded-xl bg-[#0b1f42] px-2 text-sm font-bold whitespace-nowrap text-white transition-colors sm:text-base hover:bg-[#1a3f7c]";

export function CookieConsent() {
  const consent = useAnalyticsConsent();
  const reopened = useConsentPanel();
  const visible = consent === "unset" || reopened;

  useEffect(() => {
    setAnalyticsBlocked(consent !== "granted");
  }, [consent]);

  return (
    <>
      {visible && <Banner key={String(reopened)} reopened={reopened} current={consent === "granted"} />}
      {consent === "granted" && site.googleAnalyticsId && <GoogleAnalytics id={site.googleAnalyticsId} />}
    </>
  );
}

function Banner({ reopened, current }: { reopened: boolean; current: boolean }) {
  const [choosing, setChoosing] = useState(reopened);
  const [analytics, setAnalytics] = useState(current);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Opened from the footer: take keyboard and screen reader users to it.
  useEffect(() => {
    if (reopened) headingRef.current?.focus();
  }, [reopened]);

  return (
    <section
      aria-labelledby="cookie-title"
      data-surface="light"
      className="cookie-label fixed inset-x-3 bottom-3 z-50 max-h-[calc(100svh-1.5rem)] overflow-y-auto border-[3px] border-ink bg-[#f4f8ff] text-ink shadow-[8px_10px_0_rgb(0_0_0/0.4)] scheme-light sm:right-6 sm:bottom-6 sm:left-auto sm:w-[27rem]"
    >
      <h2
        id="cookie-title"
        ref={headingRef}
        tabIndex={-1}
        className="border-b-[3px] border-ink px-5 py-3 text-xl font-black tracking-tight text-ink outline-none"
      >
        Cookies on this website
      </h2>
      <div className="px-5 py-4">
        <p className="leading-relaxed">
          We store your cookie choice so the site works properly. With your consent, we would also use Google Analytics
          to see how the site is used. You can change your mind at any time in Cookie settings.{" "}
          <Link href="/cookies" className="font-bold underline underline-offset-2">
            Cookie policy
          </Link>
        </p>

        {choosing && (
          <div className="mt-4 divide-y-2 divide-ink/15 border-y-2 border-ink/15">
            <div className="flex items-start justify-between gap-4 py-3">
              <p>
                <span className="block font-bold">Necessary</span>
                Remembers the choice you make here.
              </p>
              <span className="shrink-0 font-bold">Always on</span>
            </div>
            <label className="flex cursor-pointer items-start justify-between gap-4 py-3">
              <span>
                <span className="block font-bold">Analytics</span>
                Google Analytics. Shows us which pages people visit.
              </span>
              <input
                type="checkbox"
                role="switch"
                checked={analytics}
                onChange={(event) => setAnalytics(event.target.checked)}
                className="cookie-switch"
              />
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button type="button" data-surface="dark" onClick={() => saveConsent(true)} className={choiceClass}>
            Accept analytics
          </button>
          <button type="button" data-surface="dark" onClick={() => saveConsent(false)} className={choiceClass}>
            Reject analytics
          </button>
        </div>
        <button
          type="button"
          onClick={() => (choosing ? saveConsent(analytics) : setChoosing(true))}
          className="mt-2.5 h-12 w-full cursor-pointer rounded-xl border-2 border-[#0b1f42] font-bold transition-colors hover:bg-[#dcebff]"
        >
          {choosing ? "Save my choice" : "Choose"}
        </button>
      </div>
    </section>
  );
}

function GoogleAnalytics({ id }: { id: string }) {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}

export function CookieSettingsButton() {
  return (
    <button type="button" onClick={openConsentPanel} className="cursor-pointer hover:text-white">
      Cookie settings
    </button>
  );
}
