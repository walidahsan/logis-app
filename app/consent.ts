import { useSyncExternalStore } from "react";
import { site } from "./site";

/**
 * Cookie choices. Nothing optional may run until the visitor has agreed to it,
 * and saying no has to be as easy as saying yes.
 */
type Consent = { analytics: boolean; savedAt: number };

const KEY = "ghr-consent";
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182;
const CHANGED = "ghr-consent-changed";

let panelOpen = false;
let sessionChoice: string | null = null; // used when the browser blocks storage

function read() {
  try {
    return localStorage.getItem(KEY) ?? sessionChoice;
  } catch {
    return sessionChoice;
  }
}

function parse(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Consent;
    const fresh = Date.now() - value.savedAt < SIX_MONTHS;
    return typeof value.analytics === "boolean" && fresh ? value : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const announce = () => window.dispatchEvent(new Event(CHANGED));

/** "unknown" on the server, so the banner never flashes for returning visitors. */
export function useAnalyticsConsent(): "unknown" | "unset" | "granted" | "denied" {
  return useSyncExternalStore(
    subscribe,
    () => {
      const consent = parse(read());
      return consent ? (consent.analytics ? "granted" : "denied") : "unset";
    },
    () => "unknown",
  );
}

export function useConsentPanel() {
  return useSyncExternalStore(
    subscribe,
    () => panelOpen,
    () => false,
  );
}

export function openConsentPanel() {
  panelOpen = true;
  announce();
}

export function saveConsent(analytics: boolean) {
  sessionChoice = JSON.stringify({ analytics, savedAt: Date.now() } satisfies Consent);
  try {
    localStorage.setItem(KEY, sessionChoice);
  } catch {
    // The choice still holds until the page is closed.
  }
  if (!analytics) {
    setAnalyticsBlocked(true);
    removeAnalyticsCookies();
  }
  panelOpen = false;
  announce();
}

function removeAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

/** Google's own off switch, for a visitor who changes their mind after it has loaded. */
export function setAnalyticsBlocked(blocked: boolean) {
  if (site.googleAnalyticsId) {
    (window as unknown as Record<string, boolean>)[`ga-disable-${site.googleAnalyticsId}`] = blocked;
  }
}
