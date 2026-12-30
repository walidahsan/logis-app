import Link from "next/link";
import type { ReactNode } from "react";
import type { Block, LegalDocument } from "../legal/types";
import { legalLinks } from "../site";
import { FooterLegal } from "./footer-legal";
import { Header } from "./header";

const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function Inline({ text }: { text: string }): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    return link[2].startsWith("/") ? (
      <Link key={i} href={link[2]}>
        {link[1]}
      </Link>
    ) : (
      <a key={i} href={link[2]}>
        {link[1]}
      </a>
    );
  });
}

function LegalBlock({ block }: { block: Block }) {
  if (typeof block === "string") {
    return (
      <p>
        <Inline text={block} />
      </p>
    );
  }
  if ("subheading" in block) return <h3>{block.subheading}</h3>;
  if ("list" in block) {
    return (
      <ul>
        {block.list.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="legal-table" tabIndex={0} role="region" aria-label="Table">
      <table>
        <thead>
          <tr>
            {block.table.head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>
                  <Inline text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalPage({ document, path }: { document: LegalDocument; path: string }) {
  return (
    <>
      <Header />
      <main id="top" tabIndex={-1} className="bg-[#0a2145] outline-none">
        <div className="mx-auto max-w-7xl px-5 pt-36 pb-24 sm:px-8 lg:pt-44 lg:pb-32">
          <h1 className="text-5xl leading-none font-black tracking-tight sm:text-7xl">{document.title}</h1>
          <p className="mt-5 text-lg">Last updated {document.updated}</p>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <ul className="space-y-1.5 border-l-2 border-[#33538a] pl-5">
                {document.sections.map((section) => (
                  <li key={section.title}>
                    <a href={`#${slug(section.title)}`} className="hover:text-white">
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="mt-8 space-y-1.5 pl-5 font-bold text-white">
                {legalLinks
                  .filter((link) => link.href !== path)
                  .map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="hover:text-gold">
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>

            <article
              data-surface="light"
              className="legal-text min-w-0 border-[3px] border-ink bg-[#f4f8ff] px-5 py-8 text-[#25304a] shadow-[10px_12px_0_rgb(0_0_0/0.3)] sm:px-12 sm:py-12"
            >
              {document.intro.map((block) => (
                <LegalBlock key={block} block={block} />
              ))}
              {document.sections.map((section) => (
                <section key={section.title} aria-labelledby={slug(section.title)}>
                  <h2 id={slug(section.title)}>{section.title}</h2>
                  {section.blocks.map((block, i) => (
                    <LegalBlock key={i} block={block} />
                  ))}
                </section>
              ))}
            </article>
          </div>
        </div>
      </main>
      <footer className="border-t border-line">
        <FooterLegal />
      </footer>
    </>
  );
}
