"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { site } from "../site";
import { SubmitButton } from "./button";
import { Logo } from "./logo";

const cellClass = "block border-ink/80 px-5 pt-3 pb-2 focus-within:bg-[#dcebff]";
const labelClass = "block text-sm font-bold text-ink/75";
const inputClass =
  "font-display w-full bg-transparent py-1 text-xl font-bold text-ink outline-none placeholder:font-medium placeholder:text-ink/60";

export function QuoteForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!site.email) {
      setNotice(`Online requests aren't switched on yet, so nothing was sent. Please call ${site.phone}.`);
      return;
    }

    const data = new FormData(event.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email")}`,
      `Moving from: ${data.get("from")}`,
      `Moving to: ${data.get("to")}`,
      `Moving date: ${data.get("date") || "Not decided"}`,
      "",
      `${data.get("items")}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      "Quote request",
    )}&body=${encodeURIComponent(body)}`;
    setNotice("Your email app should now be open. Press send there to reach us.");
  }

  return (
    <form onSubmit={handleSubmit} className="border-[3px] border-ink bg-[#f4f8ff] text-ink scheme-light">
      <div className="flex items-center justify-between gap-4 border-b-[3px] border-ink px-5 py-4">
        <Logo tone="original" className="h-9 sm:h-12" />
        <svg viewBox="0 0 88 34" className="h-9 w-24 shrink-0 max-sm:hidden" aria-hidden="true">
          <path
            d="M2 0v34M7 0v34M15 0v34M20 0v34M31 0v34M37 0v34M42 0v34M53 0v34M58 0v34M68 0v34M73 0v34M84 0v34"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="grid sm:grid-cols-2">
        <label className={`${cellClass} border-b-2 sm:border-r-2`}>
          <span className={labelClass}>Moving from (postcode)</span>
          <input name="from" required autoComplete="off" className={inputClass} />
        </label>
        <label className={`${cellClass} border-b-2`}>
          <span className={labelClass}>Moving to (postcode)</span>
          <input name="to" required autoComplete="off" className={inputClass} />
        </label>
        <label className={`${cellClass} border-b-2 sm:border-r-2`}>
          <span className={labelClass}>Full name</span>
          <input name="name" required autoComplete="name" className={inputClass} />
        </label>
        <label className={`${cellClass} border-b-2`}>
          <span className={labelClass}>Phone number</span>
          <input name="phone" type="tel" required autoComplete="tel" className={inputClass} />
        </label>
        <label className={`${cellClass} border-b-2 sm:border-r-2`}>
          <span className={labelClass}>Email</span>
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </label>
        <label className={`${cellClass} border-b-2`}>
          <span className={labelClass}>Moving date (optional)</span>
          <input name="date" type="date" className={inputClass} />
        </label>
        <label className={`${cellClass} border-b-[3px] sm:col-span-2`}>
          <span className={labelClass}>What are we moving? (optional)</span>
          <textarea
            name="items"
            rows={2}
            placeholder="Property size, large items, stairs"
            className={`${inputClass} resize-y`}
          />
        </label>
      </div>

      <div className="p-4">
        <SubmitButton tone="navy" className="w-full justify-between">
          Get my free quote
        </SubmitButton>
        <p className="mt-3 text-sm leading-relaxed">
          We use these details to prepare your quote and reply to you. See our{" "}
          <Link href="/privacy" className="font-bold underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
      </div>
      <p role="status" className="border-t-[3px] border-ink px-5 py-3 font-semibold empty:hidden">
        {notice}
      </p>
    </form>
  );
}
