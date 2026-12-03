"use client";

import { useState } from "react";

// The freeze-dried business plan's capacity calculator (/freeze-dried-plan): machines x batches x revenue per kg of fresh
// load -> monthly revenue, annual run rate and profit against the Rs 1 crore goal. Defaults are the plan's assumptions.
const inr = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)} lakh` : `₹${Math.round(n).toLocaleString("en-IN")}`;

function Field({ label, hint, value, min, max, step, onChange }: { label: string; hint: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className="grid gap-1.5">
      <span className="flex items-baseline justify-between gap-3 text-[14px] font-semibold text-text-primary">
        {label}
        <span className="font-display text-[18px]" style={{ color: "var(--blue)" }}>{value.toLocaleString("en-IN")}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[var(--blue)]" />
      <span className="text-[12.5px] text-text-muted">{hint}</span>
    </label>
  );
}

export function FreezeDryCalculator() {
  const [small, setSmall] = useState(1);
  const [large, setLarge] = useState(0);
  const [batches, setBatches] = useState(25);
  const [perKg, setPerKg] = useState(550);
  const [margin, setMargin] = useState(55);
  const [fixed, setFixed] = useState(90000);

  const kgPerMonth = (small * 10 + large * 50) * batches;
  const revenue = kgPerMonth * perKg;
  const contribution = (revenue * margin) / 100;
  const profit = contribution - fixed;
  const runRate = revenue * 12;
  const goal = Math.min(100, (runRate / 1e7) * 100);

  return (
    <div className="grid gap-8 rounded-2xl border border-border bg-surface-raised p-7 lg:grid-cols-[1fr_0.9fr]">
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="10 kg machines" hint="The machine you are buying now" value={small} min={0} max={6} step={1} onChange={setSmall} />
          <Field label="50 kg machines" hint="The step-up machine (plan: from July 2027)" value={large} min={0} max={3} step={1} onChange={setLarge} />
        </div>
        <Field label="Batches per machine per month" hint="~24 h cycle; 25 allows for cleaning, defrost and power cuts" value={batches} min={10} max={30} step={1} onChange={setBatches} />
        <Field label="Revenue per kg of fresh load (₹)" hint="Fruit ≈ 630 · meals ≈ 600 · powder ≈ 450 · job work ≈ 350 · pet treats ≈ 1,090" value={perKg} min={300} max={1200} step={10} onChange={setPerKg} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Contribution margin %" hint="After raw material, packing and power" value={margin} min={30} max={70} step={1} onChange={setMargin} />
          <Field label="Fixed costs per month (₹)" hint="Rent, 2 helpers, marketing, testing" value={fixed} min={40000} max={400000} step={5000} onChange={setFixed} />
        </div>
      </div>
      <div className="grid content-start gap-4">
        {[
          { k: "Fresh load processed", v: `${kgPerMonth.toLocaleString("en-IN")} kg / month`, c: "var(--text-primary)" },
          { k: "Revenue", v: `${inr(revenue)} / month`, c: "var(--blue)" },
          { k: "Annual run rate", v: inr(runRate), c: "var(--pink)" },
          { k: "Operating profit", v: `${profit < 0 ? "−" : ""}${inr(Math.abs(profit))} / month`, c: profit < 0 ? "var(--pink)" : "var(--green)" },
        ].map((x) => (
          <div key={x.k} className="rounded-xl border border-border bg-surface p-4">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-text-muted">{x.k}</p>
            <p className="mt-1 font-display text-[24px] font-bold" style={{ color: x.c }}>{x.v}</p>
          </div>
        ))}
        <div>
          <div className="flex justify-between text-[13px] text-text-secondary"><span>Progress to a ₹1 Cr run rate</span><span>{goal.toFixed(0)}%</span></div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--grey)]">
            <div className="h-full rounded-full" style={{ width: `${goal}%`, background: goal >= 100 ? "var(--green)" : "var(--blue)" }} />
          </div>
          <p className="mt-3 text-[12.5px] leading-relaxed text-text-muted">
            Try it: one 10 kg machine tops out near ₹1.4 lakh a month, however good the sales. Add one 50 kg machine and
            the run rate reaches about ₹1 Cr; lift revenue per kg with pet treats and gifting and it passes it.
          </p>
        </div>
      </div>
    </div>
  );
}
