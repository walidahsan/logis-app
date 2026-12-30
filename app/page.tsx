import { ButtonLink, OutlineLink } from "./components/button";
import { Faqs } from "./components/faqs";
import { FooterLegal } from "./components/footer-legal";
import { Header } from "./components/header";
import { Logo } from "./components/logo";
import { MoveStory } from "./components/move-story";
import { PhoneIcon } from "./components/icons";
import { QuoteForm } from "./components/quote-form";
import { Services } from "./components/services";
import { Tape } from "./components/tape";
import { Van } from "./components/van";
import { site, telHref } from "./site";

const contactDetails = [
  { label: "Phone", value: site.phone, href: telHref },
  { label: "Email", value: site.email, href: site.email && `mailto:${site.email}` },
  { label: "Address", value: site.address, href: null },
  { label: "Opening hours", value: site.hours, href: null },
].filter(({ value }) => value);

const reasons = [
  { title: "Reliable and on time", text: "We plan every move carefully, for timely collections and smooth deliveries." },
  { title: "Careful with furniture", text: "Your belongings are handled carefully through loading, transport and unloading." },
  { title: "Clear, competitive pricing", text: "A straightforward quote based on your move, with the price clear before you book." },
];

const headingClass = "text-4xl leading-[1.02] font-black tracking-tight sm:text-6xl";

function HandlingMarks() {
  return (
    <svg viewBox="0 0 250 74" className="h-16 w-auto" fill="none" stroke="currentColor" strokeWidth="5" aria-hidden="true">
      <path d="M3 3h68v68H3ZM91 3h68v68H91ZM179 3h68v68h-68Z" />
      <path d="M24 54V22M14 32l10-11 10 11M50 54V22M40 32l10-11 10 11M14 60h46" />
      <path d="M109 14h32v14q0 14-16 16-16-2-16-16ZM125 44v15M113 60h24M123 15l-5 10 9 5-5 9" />
      <path d="M213 15v40q0 6-6 6t-6-6M193 38q0-19 20-19t20 19Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" tabIndex={-1} className="outline-none">
        <MoveStory
          intro={
            <div className="max-w-2xl">
              <h1 className="text-[clamp(2.5rem,5.7vw,5.4rem)] leading-[0.96] font-black tracking-[-0.035em]">
                <span className="rise">
                  <span>Stress-free</span>
                </span>
                <span className="rise">
                  <span style={{ animationDelay: "0.1s" }}>moves, handled</span>
                </span>
                <span className="rise">
                  <span style={{ animationDelay: "0.2s" }}>by professionals.</span>
                </span>
              </h1>
              <div className="arrive">
                <p className="mt-4 max-w-md leading-relaxed text-white sm:text-xl">{site.description}</p>
                <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                  <ButtonLink href="#quote">Get a free quote</ButtonLink>
                  <OutlineLink href={telHref} label={`Call ${site.phone}`}>
                    <PhoneIcon />
                    <span className="max-sm:hidden">{site.phone}</span>
                  </OutlineLink>
                </div>
              </div>
            </div>
          }
        />

        <Tape />

        <section id="services" className="mx-auto max-w-7xl px-5 pt-10 pb-28 sm:px-8">
          <div className="mb-12 grid gap-5 lg:grid-cols-2 lg:items-end">
            <h2 className={headingClass}>Moving services for every type of move</h2>
            <p className="max-w-md text-lg leading-relaxed lg:justify-self-end">
              From one sofa to a complete house, for homeowners, tenants, students and businesses.
            </p>
          </div>
          <Services />
        </section>

        <section id="about" className="bg-[#0a2145]">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-24 lg:py-32">
            <div>
              <h2 className={headingClass}>Moving should feel organised, not stressful</h2>
              <p className="mt-7 max-w-xl text-xl leading-relaxed text-white">
                That is the simple idea {site.name} was built around. We move homes and businesses across the UK, and
                plan each job around your property, your schedule and what you own.
              </p>
            </div>
            <dl className="lg:pt-2">
              {reasons.map((reason) => (
                <div key={reason.title} className="border-t border-[#33538a] py-6">
                  <dt className="font-display text-2xl font-black tracking-tight text-gold">{reason.title}</dt>
                  <dd className="mt-2 max-w-md text-lg leading-relaxed">{reason.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="quote" data-surface="light" className="relative overflow-hidden bg-kraft text-ink">
          <div className="absolute inset-y-0 left-1/2 w-28 -translate-x-1/2 bg-[#dcab70] max-lg:hidden" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-3 bg-[#a9713b]" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-32 lg:py-32">
            <div>
              <h2 className={`${headingClass} text-ink`}>Fill in the label. Get a free quote.</h2>
              <p className="mt-6 max-w-md text-xl leading-relaxed font-medium">
                There is no obligation. Tell us about stairs, tight parking or a piano, and we can plan for it.
              </p>
              <div className="mt-10">
                <HandlingMarks />
              </div>
            </div>
            <div className="shadow-[10px_12px_0_rgb(29_16_6/0.22)] lg:rotate-[1.2deg]">
              <QuoteForm />
            </div>
          </div>
        </section>

        <section id="faqs" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.35fr] lg:gap-24 lg:py-32">
          <h2 className={headingClass}>Common questions</h2>
          <Faqs />
        </section>
      </main>

      <footer id="contact" className="overflow-hidden border-t border-line bg-[#040813]">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 pt-24 pb-20 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-32">
          <div>
            <Logo className="h-14 sm:h-16" />
            <h2 className={`${headingClass} mt-12`}>Contact us</h2>
            <div className="mt-8">
              <ButtonLink href="#quote">Get a free quote</ButtonLink>
            </div>
          </div>
          <dl>
            {contactDetails.map(({ label, value, href }) => (
              <div key={label} className="grid gap-1 border-t border-[#2a3f64] py-5 sm:grid-cols-[10rem_1fr]">
                <dt className="text-haze sm:pt-1">{label}</dt>
                <dd className="font-display text-xl font-bold break-words text-white sm:text-2xl">
                  {href ? (
                    <a href={href} className="hover:text-gold">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
            <div className="grid gap-1 border-t border-[#2a3f64] py-5 sm:grid-cols-[10rem_1fr]">
              <dt className="text-haze sm:pt-1">Follow us</dt>
              <dd className="font-display flex flex-wrap gap-x-7 gap-y-2 text-xl font-bold text-white">
                {site.socials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    {social.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" className="block h-44 w-full sm:h-60" aria-hidden="true">
          <path d="M-600 222h2640v60H-600Z" fill="#0b1830" />
          <path d="M-600 246h2640" stroke="#46608c" strokeWidth="4" strokeDasharray="44 34" />
          <g className="footer-van">
            <g transform="translate(0 232)">
              <Van idPrefix="footer" />
            </g>
          </g>
        </svg>
        <FooterLegal />
      </footer>
    </>
  );
}
