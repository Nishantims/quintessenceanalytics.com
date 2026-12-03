"use client";

import { useMemo, useState } from "react";

// Fripz profit sharing (owner, 2026-12-03): "50-50, in force once both parties have recovered their investment fully - if
// Niteesh invests 20 lakh he gets a bigger share until everything is sorted." Until then each month's distributable
// profit is split in proportion to the capital each partner still has to recover, so both are repaid at the same time;
// after that it is 50-50. The calculator shows the months to full recovery and who receives what.

const lakh = (n: number) => `₹${(n / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 2 })} L`;

function Num({ label, value, onChange, step = 1, suffix }: { label: string; value: number; onChange: (v: number) => void; step?: number; suffix: string }) {
  return (
    <label className="grid gap-1 text-[13px] text-text-secondary">
      {label}
      <span className="flex items-center gap-2">
        <input type="number" min={0} step={step} value={value} onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} className="w-28 rounded-lg border border-border bg-surface px-3 py-2 text-[15px] font-semibold text-text-primary" />
        <span className="text-text-muted">{suffix}</span>
      </span>
    </label>
  );
}

export function FripzProfitShare() {
  const [nishant, setNishant] = useState(10);
  const [niteesh, setNiteesh] = useState(20);
  const [profit, setProfit] = useState(2);
  const [reserve, setReserve] = useState(20);

  const sim = useMemo(() => {
    let a = nishant * 1e5, b = niteesh * 1e5;
    const totA = a, totB = b;
    const rows: { m: number; dist: number; toA: number; toB: number; leftA: number; leftB: number }[] = [];
    let paidA = 0, paidB = 0, month = 0, recovered = a + b === 0 ? 0 : -1;
    const dist = profit * 1e5 * (1 - reserve / 100);
    while (month < 120 && (recovered < 0 || rows.length < recovered + 2)) {
      month++;
      let toA = 0, toB = 0, left = dist;
      if (a + b > 0 && left > 0) {
        const share = Math.min(left, a + b);
        toA = Math.min(a, (share * a) / (a + b)); toB = Math.min(b, share - toA);
        a -= toA; b -= toB; left -= toA + toB;
      }
      toA += left / 2; toB += left / 2; // after recovery (or any surplus that month): 50-50
      paidA += toA; paidB += toB;
      rows.push({ m: month, dist, toA, toB, leftA: a, leftB: b });
      if (recovered < 0 && a + b < 1) recovered = month;
      if (dist <= 0) break;
    }
    return { rows, recovered, totA, totB, paidA, paidB, dist };
  }, [nishant, niteesh, profit, reserve]);

  const first = sim.rows[0];
  const total = nishant + niteesh;
  return (
    <div className="grid gap-6 rounded-2xl border border-border bg-surface-raised p-6">
      <div className="flex flex-wrap gap-5">
        <Num label="Nishant invests" value={nishant} onChange={setNishant} suffix="lakh" />
        <Num label="Niteesh invests" value={niteesh} onChange={setNiteesh} suffix="lakh" />
        <Num label="Profit per month (after all costs)" value={profit} onChange={setProfit} step={0.25} suffix="lakh" />
        <Num label="Kept back as reserve" value={reserve} onChange={(v) => setReserve(Math.min(90, v))} suffix="%" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-text-muted">Share while recovering</p>
          <p className="mt-1 font-display text-[20px] font-bold text-text-primary">
            {total > 0 ? `Nishant ${Math.round((nishant / total) * 100)}% · Niteesh ${Math.round((niteesh / total) * 100)}%` : "50% · 50%"}
          </p>
          <p className="mt-1 text-[12.5px] text-text-muted">In proportion to the investment still to be recovered</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-text-muted">Both fully recovered in</p>
          <p className="mt-1 font-display text-[20px] font-bold" style={{ color: "var(--green)" }}>
            {sim.recovered > 0 ? `${sim.recovered} months` : sim.recovered === 0 ? "No investment entered" : sim.dist > 0 ? "More than 10 years" : "Never (no profit)"}
          </p>
          <p className="mt-1 text-[12.5px] text-text-muted">At {lakh(sim.dist)} shared per month after the reserve</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-text-muted">After that</p>
          <p className="mt-1 font-display text-[20px] font-bold" style={{ color: "var(--blue)" }}>50% · 50%</p>
          <p className="mt-1 text-[12.5px] text-text-muted">{first ? `Each gets ${lakh(sim.dist / 2)} a month at this profit` : ""}</p>
        </div>
      </div>
      <div className="min-w-0 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
          <thead><tr className="bg-surface text-[11px] uppercase tracking-wide text-text-muted">
            <th className="px-3 py-2">Month</th><th className="px-3 py-2">Shared</th><th className="px-3 py-2">To Nishant</th><th className="px-3 py-2">To Niteesh</th><th className="px-3 py-2">Nishant still to recover</th><th className="px-3 py-2">Niteesh still to recover</th>
          </tr></thead>
          <tbody>
            {sim.rows.filter((r, i) => i < 3 || r.m === sim.recovered || r.m === sim.recovered + 1 || i === sim.rows.length - 1).map((r) => (
              <tr key={r.m} className="border-t border-border" style={r.m === sim.recovered ? { background: "color-mix(in srgb, var(--green) 10%, transparent)" } : undefined}>
                <td className="px-3 py-2 font-semibold text-text-primary">{r.m}{r.m === sim.recovered ? " · recovered" : r.m > sim.recovered && sim.recovered > 0 ? " · 50-50" : ""}</td>
                <td className="px-3 py-2 text-text-secondary">{lakh(r.dist)}</td>
                <td className="px-3 py-2 text-text-secondary">{lakh(r.toA)}</td>
                <td className="px-3 py-2 text-text-secondary">{lakh(r.toB)}</td>
                <td className="px-3 py-2 text-text-secondary">{lakh(r.leftA)}</td>
                <td className="px-3 py-2 text-text-secondary">{lakh(r.leftB)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[12.5px] leading-relaxed text-text-muted">
        Profit here means profit after every cost - raw material, rent, salaries, loan instalments and tax set aside. The reserve stays in the business
        for working capital and the second machine. Months with a loss pay nothing; the loss is made up from later profit before anything is shared.
      </p>
    </div>
  );
}
