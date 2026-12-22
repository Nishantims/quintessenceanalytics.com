import type { Metadata } from "next";
import { SidePhoto } from "@/components/SidePhoto";
import { ContactForm } from "@/components/ContactForm";
import { PARTNER_FAQ, PARTNER_FAQ_FLAT } from "./faq";

// Partners (owner, 2026-12-04): a commission-only sales partnership. Partners help with business development and
// identify clients; Quintessence Analytics and Market-Reports.com do all research, technical work and delivery. No
// commission rate on the page (owner 2026-12-22: everything else is answered here - two ways to work + FAQ). Not the same as /partnership (the private 50:50 plan,
// link only). Enquiries go to /api/contact with interest "Sales partnership", so they land in qa_leads and the inbox.
export const metadata: Metadata = {
  alternates: { canonical: "/partners" },
  title: "Sales Partner Programme — Quintessence Analytics",
  description:
    "Become a sales partner of Quintessence Analytics and Market-Reports.com: sell AI solutions and market research in your country on commission. No fees, no targets, your clients stay yours, commission paid within 7 days.",
};

const ACCENT = { pink: "var(--pink)", blue: "var(--blue)", green: "var(--green)" } as const;

const YOU = [
  { title: "Identify companies", body: "Spot companies in your country or industry that need market intelligence or AI solutions." },
  { title: "Open the door", body: "Introduce us to the decision makers: strategy, planning, research, operations or technology leaders." },
  { title: "Keep the relationship", body: "Stay in touch with the clients you introduce, so repeat orders come back through you." },
];

const US = [
  { title: "All research", body: "Reports, new reports, market sizing, custom studies and report previews made for each prospect." },
  { title: "All technical work", body: "Scoping, AI agents and automation, evaluation, data systems, delivery and support." },
  { title: "All the selling paperwork", body: "Proposals, quotations, contracts, invoicing and after-sales, in your client conversations whenever you want us there." },
];

const OFFER: { name: string; accent: keyof typeof ACCENT; items: string[] }[] = [
  {
    name: "Market-Reports.com",
    accent: "blue",
    items: [
      "4,600+ market research reports across 19 industries, with 10-year forecasts",
      "Executive Strategic & Intelligence Reports for leadership teams",
      "Drug & Disease Intelligence Reports for pharma companies",
      "New reports and custom research on request",
    ],
  },
  {
    name: "Quintessence Analytics",
    accent: "pink",
    items: [
      "AI agent development and workflow automation",
      "AI agent quality, evaluation and governance",
      "Data, knowledge and decision systems",
      "Fixed-scope pilots before any larger build",
    ],
  },
];

const FACTS = ["No fees, no targets", "Your clients stay yours", "Paid within 7 days", "Free demos and previews", "Earn on repeat orders"];

const STEPS = [
  { title: "Get in touch", body: "Tell us where you are and the companies you know. We reply within one business day." },
  { title: "Sign the agreement", body: "One short written agreement for both brands. No fees, no targets." },
  { title: "Show your clients", body: "Free discovery calls, demos, scope estimates and Report Previews." },
  { title: "Register the sale", body: "Email us the client's details when it is ready to go ahead. The client is yours from that day." },
  { title: "Get paid", body: "Commission within 7 days of the client's payment, on repeat orders too." },
];

// The two ways to work (owner, 2026-12-21 terms update; agreement clauses 2 and 12). The partner price is never stated.
const OPTIONS: { tag: string; title: string; accent: keyof typeof ACCENT; points: string[] }[] = [
  {
    tag: "Option 1",
    title: "Refer the client to us",
    accent: "blue",
    points: [
      "You introduce the client and send us its details when it is ready to go ahead.",
      "We send the proposal or invoice, collect payment, deliver the work and support the client.",
      "You earn commission on every payment, paid within 7 days after it reaches our account.",
    ],
  },
  {
    tag: "Option 2",
    title: "Keep the client yourself",
    accent: "pink",
    points: [
      "We agree the project details, delivery and pricing with you in a written project quote.",
      "You invoice your client and collect the payment, then pay us the quoted amount before the project begins.",
      "We deliver the work to you and you deliver it to your client. For a report, we deliver directly to your client.",
    ],
  },
];

// Same answers as the on-page FAQ (Next guide: JSON-LD as a script tag in the page).
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PARTNER_FAQ_FLAT.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function PartnersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="text-[15px] font-semibold uppercase tracking-wide text-blue-ink">Partners</span>
            <h1 className="mt-4 max-w-xl font-display text-[40px] font-bold leading-[1.1] text-text-primary">
              You <span style={{ color: "var(--pink)" }}>introduce the clients</span>. We do{" "}
              <span style={{ color: "var(--green)" }}>everything else</span>.
            </h1>
            <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-text-secondary">
              A commission-based sales partnership for Quintessence Analytics and Market-Reports.com. We are looking
              for partners who help with business development and identify clients. All research, technical work
              and delivery stays with our team.
            </p>
            <ul className="mt-6 flex max-w-xl flex-wrap gap-x-5 gap-y-2">
              {FACTS.map((f) => (
                <li key={f} className="flex items-center gap-2 text-[14px] font-semibold text-text-primary">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--green)" }} aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#get-in-touch"
              className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold text-white transition-transform hover:scale-[1.03]"
              style={{ background: "var(--pink)" }}
            >
              Become a partner
            </a>
          </div>
          <SidePhoto src="/images/side/partnership.webp" alt="A business meeting table" priority />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-surface p-10">
            <span className="text-[15px] font-semibold uppercase tracking-wide" style={{ color: "var(--pink)" }}>What partners do</span>
            <ul className="mt-6 space-y-6">
              {YOU.map((x) => (
                <li key={x.title}>
                  <h3 className="font-display text-[18px] font-bold text-text-primary">{x.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-text-secondary">{x.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-10">
            <span className="text-[15px] font-semibold uppercase tracking-wide" style={{ color: "var(--green)" }}>What we provide</span>
            <ul className="mt-6 space-y-6">
              {US.map((x) => (
                <li key={x.title}>
                  <h3 className="font-display text-[18px] font-bold text-text-primary">{x.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-text-secondary">{x.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-text-secondary">
          <strong className="text-text-primary">We do not need technical, research or any other support from partners.</strong>{" "}
          The partnership is about business development only: finding the companies and making the introductions.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <span className="text-[15px] font-semibold uppercase tracking-wide" style={{ color: "var(--blue)" }}>What you can introduce</span>
        <h2 className="mt-3 max-w-2xl font-display text-[30px] font-bold leading-tight text-text-primary">
          Two brands, one <span style={{ color: "var(--pink)" }}>team</span> behind every order
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {OFFER.map((o) => (
            <div key={o.name} className="rounded-2xl border border-border bg-surface p-7">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: ACCENT[o.accent] }} aria-hidden />
              <h3 className="mt-4 font-display text-[20px] font-bold text-text-primary">{o.name}</h3>
              <ul className="mt-4 space-y-2.5">
                {o.items.map((i) => (
                  <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-text-secondary">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ACCENT[o.accent] }} aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <span className="text-[15px] font-semibold uppercase tracking-wide" style={{ color: "var(--pink)" }}>Two ways to work</span>
        <h2 className="mt-3 max-w-2xl font-display text-[30px] font-bold leading-tight text-text-primary">
          Refer the client, or <span style={{ color: "var(--blue)" }}>keep it</span> yourself
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-text-secondary">Choose for each client. Demos, scope estimates and Report Previews are free either way.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {OPTIONS.map((o) => (
            <div key={o.tag} className="rounded-2xl border border-border bg-surface p-7">
              <span className="text-[13px] font-semibold uppercase tracking-wide" style={{ color: ACCENT[o.accent] }}>{o.tag}</span>
              <h3 className="mt-2 font-display text-[20px] font-bold text-text-primary">{o.title}</h3>
              <ul className="mt-4 space-y-3">
                {o.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[14px] leading-relaxed text-text-secondary">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ACCENT[o.accent] }} aria-hidden />
                    <span className="min-w-0">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <span className="text-[15px] font-semibold uppercase tracking-wide" style={{ color: "var(--green)" }}>How it works</span>
        <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s, k) => (
            <li key={s.title} className="rounded-2xl border border-border bg-surface p-6">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[12px] font-bold text-paper">{k + 1}</span>
              <h3 className="mt-4 font-display text-[16px] font-bold text-text-primary">{s.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-text-secondary">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[13px] text-text-muted">
          Partners can be individuals or companies, in any country. The commission rate is set in your written agreement.
        </p>
      </section>

      <section id="questions" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
        <span className="text-[15px] font-semibold uppercase tracking-wide" style={{ color: "var(--blue)" }}>Partner questions</span>
        <h2 className="mt-3 max-w-2xl font-display text-[30px] font-bold leading-tight text-text-primary">
          Everything partners <span style={{ color: "var(--pink)" }}>ask us</span>
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-text-secondary">These are the terms of our Sales Partnership Agreement. If your question is not here, ask us.</p>
        <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-2">
          {PARTNER_FAQ.map((g) => (
            <div key={g.title} className="min-w-0">
              <h3 className="text-[13px] font-semibold uppercase tracking-wide text-text-muted">{g.title}</h3>
              <div className="mt-3 divide-y divide-border border-y border-border">
                {g.items.map((f) => (
                  <details key={f.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-text-primary">
                      {f.q}
                      <span className="text-[20px] leading-none transition-transform group-open:rotate-45" style={{ color: "var(--pink)" }} aria-hidden>+</span>
                    </summary>
                    <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="get-in-touch" className="mx-auto max-w-5xl scroll-mt-24 px-6 pb-28">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="text-[15px] font-semibold uppercase tracking-wide text-blue-ink">Get in touch</span>
            <h2 className="mt-4 font-display text-[30px] font-bold leading-tight text-text-primary">
              Know companies that need <span style={{ color: "var(--blue)" }}>intelligence</span> or{" "}
              <span style={{ color: "var(--pink)" }}>AI</span>?
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-text-secondary">
              Tell us where you are and the clients you work with. We reply within one business day with our partner
              programme guide, the agreement and next steps.
            </p>
            <div className="mt-8 border-t border-border pt-6">
              <p className="text-[12px] font-semibold uppercase tracking-wide text-text-muted">Email</p>
              <a href="mailto:contact@quintessenceanalytics.com?subject=Sales%20partnership" className="mt-1 block text-[15px] font-semibold text-text-primary hover:text-pink">
                contact@quintessenceanalytics.com
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-8 sm:p-10">
            <ContactForm
              preset={{
                interest: "Sales partnership",
                companyLabel: "Company and country",
                messageLabel: "Who are the clients you can introduce?",
                placeholder: "Your country, the industries you know, and the kind of companies you can open doors to.",
                button: "Become a partner",
                thanks: "Thank you - we will reply within one business day with our partner programme guide, the agreement and next steps.",
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
