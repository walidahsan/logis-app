"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "../site";
import { ButtonLink } from "./button";
import { CloseIcon, MenuIcon } from "./icons";
import { Logo } from "./logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#top"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-xl bg-white px-5 py-3 font-bold text-[#0b1528] focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
      className={`fixed inset-x-0 top-0 z-40 border-b ${
        open ? "border-line bg-night" : `transition-colors duration-300 ${scrolled ? "border-line bg-night/95" : "border-transparent"}`
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/#top" className="rounded-lg" onClick={() => setOpen(false)}>
          <Logo eager />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded text-[0.95rem] font-medium text-mist transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/#quote" size="sm">
            Get a free quote
          </ButtonLink>
        </div>

        <button
          type="button"
          className="-mr-2 rounded-xl p-2.5 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line px-5 pt-2 pb-6 sm:px-8 lg:hidden"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="block border-b border-line py-4 text-lg font-medium text-white"
          >
            {link.label}
          </Link>
        ))}
        <ButtonLink href="/#quote" onClick={() => setOpen(false)} className="mt-4 w-full justify-between">
          Get a free quote
        </ButtonLink>
      </nav>
      </header>
    </>
  );
}
