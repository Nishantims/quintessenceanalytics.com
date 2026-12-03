import type { Metadata } from "next";
import Link from "next/link";
import { FripzSteps } from "@/components/FripzSteps";

// Fripz start-up steps (owner, 2026-12-03): "a secondary page with our brand name Fripz operating under QA.com - all steps
// to start the business, licences, a status column and who is responsible - only till our first production, simple and
// chronological." Link only: not in the menu or the sitemap, and noindex.
export const metadata: Metadata = {
  title: "Fripz Plans — Quintessence Analytics",
  description: "Fripz freeze-dried foods under Quintessence Analytics: start-up steps to the first production batch, products and SOPs, finances and profit sharing, marketing - with status, owner and notes for every step.",
  robots: { index: false, follow: false },
};

export default function FripzStepsPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-10">
        <span className="text-[15px] font-semibold uppercase tracking-wide" style={{ color: "var(--pink)" }}>Fripz · a Quintessence Analytics brand</span>
        <h1 className="mt-4 font-display text-[40px] font-bold leading-[1.1] text-text-primary [text-wrap:balance]">
          Fripz: <span style={{ color: "var(--green)" }}>every step</span>, one place
        </h1>
        <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-text-secondary">
          Four plans in order: the start-up steps to our first production batch, the products and how we make them, the money
          and how profit is shared, and how we market the brand. Click a step for the details; set its status and owner as we go,
          and use the + on any step to add, edit or delete steps. Steps marked &ldquo;Often missed&rdquo; are ones new food businesses forget.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-text-secondary">
          <span><b style={{ color: "var(--text-muted)" }}>●</b> Not started</span>
          <span><b style={{ color: "var(--blue)" }}>●</b> In progress</span>
          <span><b style={{ color: "var(--pink)" }}>●</b> Waiting (on an authority or supplier)</span>
          <span><b style={{ color: "var(--green)" }}>●</b> Done</span>
        </div>
        <p className="mt-6 text-[13px] text-text-muted">
          About 12 weeks if the licences come through on time. Fees and timings are typical figures - confirm them with the
          authority or a food-licensing consultant. <Link href="/freeze-dried-plan" className="underline">Back to the business plan</Link>
        </p>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <FripzSteps />
      </section>
    </>
  );
}
