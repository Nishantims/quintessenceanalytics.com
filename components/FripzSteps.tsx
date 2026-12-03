"use client";

import { useEffect, useState } from "react";
import { PLANS, STATUSES, OWNERS, type Plan, type Step, type StepStatus } from "@/lib/fripz-steps";
import { FripzProfitShare } from "./FripzProfitShare";

// The Fripz plans (/freeze-dried-plan/Steps): four checklists in tabs - start-up, products, finances, marketing - with a
// status, owner and note per step, and a "+" on every step to add a step below, edit it or delete it. Reading is open to
// anyone with the link; changes need the edit code, asked once and remembered in this browser.

type StepState = { status: string; owner: string; note: string; at: string };
type Doc = { plans: Plan[]; status: Record<string, StepState> };
type Draft = { planId: string; phaseId: string; afterId?: string; step: Partial<Step> & { id?: string } };
const CODE_KEY = "fripz-steps-code";
const COLOR: Record<StepStatus, string> = { "Not started": "var(--text-muted)", "In progress": "var(--blue)", Waiting: "var(--pink)", Done: "var(--green)", "Not needed": "var(--text-muted)" };
const isDone = (s: string) => s === "Done" || s === "Not needed";
const INPUT = "w-full rounded-lg border border-border bg-surface px-3 py-2 text-[14px] text-text-primary";

function StepForm({ draft, onCancel, onSave, saving }: { draft: Draft; onCancel: () => void; onSave: (d: Draft) => void; saving: boolean }) {
  const [s, setS] = useState(draft.step);
  const set = (k: keyof Step, v: string) => setS((x) => ({ ...x, [k]: v }));
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave({ ...draft, step: s }); }} className="grid gap-3 rounded-xl border p-4" style={{ borderColor: "var(--blue)" }}>
      <p className="text-[13px] font-semibold" style={{ color: "var(--blue)" }}>{draft.step.id ? "Edit step" : "New step"}</p>
      <input required value={s.title ?? ""} onChange={(e) => set("title", e.target.value)} placeholder="Step title" className={INPUT} maxLength={200} />
      <textarea value={s.detail ?? ""} onChange={(e) => set("detail", e.target.value)} placeholder="What to do (details)" rows={3} className={INPUT} maxLength={2000} />
      <input value={s.docs ?? ""} onChange={(e) => set("docs", e.target.value)} placeholder="Documents needed (optional)" className={INPUT} maxLength={500} />
      <div className="flex flex-wrap gap-3">
        <input value={s.week ?? ""} onChange={(e) => set("week", e.target.value)} placeholder="When (e.g. Week 3)" className={`${INPUT} max-w-[200px]`} maxLength={40} />
        {!draft.step.id && (
          <select value={s.owner ?? "Not assigned"} onChange={(e) => set("owner", e.target.value)} className={`${INPUT} max-w-[200px]`}>
            {OWNERS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        )}
      </div>
      <div className="flex gap-2">
        <button type="submit" disabled={saving} className="rounded-full px-5 py-2 text-[13px] font-semibold text-white disabled:opacity-60" style={{ background: "var(--blue)" }}>{saving ? "Saving…" : "Save step"}</button>
        <button type="button" onClick={onCancel} className="rounded-full border border-border px-5 py-2 text-[13px] text-text-secondary">Cancel</button>
      </div>
    </form>
  );
}

export function FripzSteps() {
  const [doc, setDoc] = useState<Doc>({ plans: PLANS, status: {} });
  const [tab, setTab] = useState(PLANS[0].id);
  const [code, setCode] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [menu, setMenu] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/fripz-steps", { cache: "no-store" }).then((r) => r.json()).then((d: Doc) => { if (d.plans) setDoc(d); }).catch(() => setMsg("Could not load the latest version - refresh the page."));
    // Saved edit code and the tab in the link, read after the first render (the server can't see either).
    Promise.resolve().then(() => {
      try { const c = window.localStorage.getItem(CODE_KEY); if (c) setCode(c); } catch { /* private window */ }
      const h = window.location.hash.slice(1);
      if (PLANS.some((p) => p.id === h)) setTab(h);
    });
  }, []);

  function choose(id: string) { setTab(id); setMenu(null); setDraft(null); window.history.replaceState(null, "", `#${id}`); }

  async function post(body: Record<string, unknown>, key: string): Promise<boolean> {
    if (!code) { setMsg("Enter the edit code first."); return false; }
    setBusy(key); setMsg(null);
    const r = await fetch("/api/fripz-steps", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code, ...body }) }).catch(() => null);
    setBusy(null);
    if (!r?.ok) {
      if (r?.status === 403) { setCode(null); try { window.localStorage.removeItem(CODE_KEY); } catch { /* fine */ } }
      setMsg(r?.status === 403 ? "The edit code was not accepted - enter it again." : "Could not save - please try again.");
      return false;
    }
    const d = await r.json();
    if (d.doc) setDoc(d.doc);
    return true;
  }

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/fripz-steps", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: typed, check: true }) });
    if (!r.ok) { setMsg("That edit code is not right."); return; }
    setCode(typed.trim()); setMsg(null);
    try { window.localStorage.setItem(CODE_KEY, typed.trim()); } catch { /* fine */ }
  }

  const stateOf = (s: Step): StepState => doc.status[s.id] ?? { status: "Not started", owner: s.owner, note: "", at: "" };
  function setStatus(s: Step, next: StepState) {
    setDoc((d) => ({ ...d, status: { ...d.status, [s.id]: next } }));
    post({ op: "status", id: s.id, status: next.status, owner: next.owner, note: next.note }, s.id);
  }
  async function saveDraft(d: Draft) {
    if (await post({ op: "save", planId: d.planId, phaseId: d.phaseId, afterId: d.afterId, step: d.step }, "draft")) setDraft(null);
  }
  async function remove(planId: string, id: string) {
    if (await post({ op: "delete", planId, id }, id)) { setConfirmDel(null); setOpen(null); }
  }

  const plan = doc.plans.find((p) => p.id === tab) ?? doc.plans[0];
  const steps = plan.phases.flatMap((p) => p.steps);
  const done = steps.filter((s) => isDone(stateOf(s).status)).length;
  const pct = steps.length ? Math.round((done / steps.length) * 100) : 0;
  // Steps are numbered straight through the plan: phase offsets computed up front.
  const offset = plan.phases.map((_, i) => plan.phases.slice(0, i).reduce((a, p) => a + p.steps.length, 0));

  return (
    <div className="grid gap-8">
      {/* Plan tabs */}
      <div className="flex flex-wrap gap-2">
        {doc.plans.map((p) => {
          const ps = p.phases.flatMap((ph) => ph.steps);
          const pd = ps.filter((s) => isDone(stateOf(s).status)).length;
          return (
            <button key={p.id} type="button" onClick={() => choose(p.id)} className={`rounded-full border px-5 py-2 text-[14px] font-semibold transition-colors ${tab === p.id ? "border-transparent text-white" : "border-border text-text-secondary hover:text-text-primary"}`} style={tab === p.id ? { background: "var(--blue)" } : undefined}>
              {p.title} <span className="ml-1 text-[12px] opacity-75">{pd}/{ps.length}</span>
            </button>
          );
        })}
      </div>

      {/* Progress and edit code */}
      <div className="grid gap-4 rounded-2xl border border-border bg-surface p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-[14px] leading-relaxed text-text-secondary">{plan.intro}</p>
          <div className="mt-4 flex items-baseline justify-between gap-3">
            <p className="font-display text-[18px] font-bold text-text-primary">{done} of {steps.length} steps done</p>
            <p className="font-display text-[18px] font-bold" style={{ color: "var(--green)" }}>{pct}%</p>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--grey)]"><div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: "var(--green)" }} /></div>
        </div>
        {code ? (
          <p className="text-[13px] text-text-secondary">Editing on · <button type="button" className="underline" onClick={() => { setCode(null); try { window.localStorage.removeItem(CODE_KEY); } catch { /* fine */ } }}>lock</button></p>
        ) : (
          <form onSubmit={unlock} className="flex flex-wrap items-center gap-2">
            <input type="password" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Edit code" className="w-40 rounded-lg border border-border bg-surface-raised px-3 py-2 text-[14px] text-text-primary" />
            <button type="submit" className="rounded-full px-5 py-2 text-[14px] font-semibold text-white" style={{ background: "var(--blue)" }}>Edit</button>
          </form>
        )}
      </div>
      {msg && <p className="rounded-xl border px-4 py-3 text-[14px]" style={{ borderColor: "var(--pink)", color: "var(--pink)" }}>{msg}</p>}

      {plan.id === "finance" && (
        <section className="grid gap-5">
          <h2 className="font-display text-[22px] font-bold text-text-primary">How profit is shared</h2>
          <ol className="grid gap-2 text-[14.5px] leading-relaxed text-text-secondary">
            {[
              "Each partner's investment is the money they put in, by bank transfer, recorded in the capital register.",
              "Until both have got their investment back, each month's profit is split in proportion to the investment each still has to recover. If Niteesh puts in ₹20 lakh and Nishant ₹10 lakh, Niteesh gets two-thirds and Nishant one-third - so both are paid back at the same time.",
              "Once both are fully paid back, profit is shared 50-50 from then on.",
              "A reserve (suggested 20%) is kept in the business before sharing, for working capital and the next machine.",
              "Profit is after every cost - including any agreed salary for a partner who works full time, loan instalments and tax set aside.",
              "A loss month pays nothing; the loss is made up from later profit first. Extra investment later is added to that partner's amount still to recover.",
            ].map((t, i) => <li key={i} className="flex gap-3"><span className="font-display font-bold" style={{ color: "var(--blue)" }}>{i + 1}.</span>{t}</li>)}
          </ol>
          <FripzProfitShare />
          <p className="rounded-xl border px-4 py-3 text-[13.5px] leading-relaxed" style={{ borderColor: "var(--pink)", color: "var(--text-secondary)" }}>
            <b style={{ color: "var(--pink)" }}>Before any money goes in:</b> Fripz runs under Quintessence Analytics, which Niteesh does not own. Ask a CA how his
            share is paid legally and tax-efficiently - a written profit-sharing agreement, a shareholding, or a separate Fripz LLP. It is the first step below.
          </p>
        </section>
      )}

      {plan.phases.map((ph, phi) => {
        const pd = ph.steps.filter((s) => isDone(stateOf(s).status)).length;
        return (
          <section key={ph.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-3">
              <h2 className="font-display text-[22px] font-bold text-text-primary">{ph.title}</h2>
              <p className="text-[13px] text-text-muted">{ph.when} · {pd}/{ph.steps.length} done</p>
            </div>
            <div className="mt-3 grid gap-2">
              {ph.steps.map((s, si) => {
                const n = offset[phi] + si + 1;
                const st = stateOf(s);
                const isOpen = open === s.id;
                const editing = draft?.step.id === s.id;
                return (
                  <div key={s.id} className="grid gap-2">
                    {editing ? (
                      <StepForm draft={draft!} saving={busy === "draft"} onCancel={() => setDraft(null)} onSave={saveDraft} />
                    ) : (
                      <div className="rounded-xl border border-border bg-surface-raised p-4">
                        <div className="grid gap-3 lg:grid-cols-[1fr_150px_140px_90px_36px] lg:items-center">
                          <button type="button" onClick={() => setOpen(isOpen ? null : s.id)} className="flex min-w-0 items-start gap-3 text-left">
                            <span className="mt-0.5 w-7 shrink-0 font-display text-[15px] font-bold" style={{ color: COLOR[st.status as StepStatus] ?? "var(--text-muted)" }}>{n}.</span>
                            <span className={`min-w-0 text-[15px] font-semibold ${st.status === "Done" ? "text-text-muted line-through" : "text-text-primary"}`}>
                              {s.title}
                              {s.missed && <span className="ml-2 rounded-full px-2 py-0.5 align-middle text-[10.5px] font-semibold no-underline" style={{ color: "var(--pink)", background: "color-mix(in srgb, var(--pink) 14%, transparent)" }}>Often missed</span>}
                            </span>
                          </button>
                          <select value={st.status} disabled={!code || busy === s.id} onChange={(e) => setStatus(s, { ...st, status: e.target.value })}
                            className="rounded-lg border border-border bg-surface px-2 py-1.5 text-[13px] font-semibold disabled:opacity-80" style={{ color: COLOR[st.status as StepStatus] ?? "var(--text-primary)" }}>
                            {STATUSES.map((x) => <option key={x} value={x}>{x}</option>)}
                          </select>
                          <select value={st.owner} disabled={!code || busy === s.id} onChange={(e) => setStatus(s, { ...st, owner: e.target.value })}
                            className="rounded-lg border border-border bg-surface px-2 py-1.5 text-[13px] text-text-primary disabled:opacity-80">
                            {OWNERS.map((x) => <option key={x} value={x}>{x}</option>)}
                          </select>
                          <span className="text-[12.5px] text-text-muted">{s.week}</span>
                          <div className="relative justify-self-start lg:justify-self-end">
                            <button type="button" aria-label="Add, edit or delete" onClick={() => setMenu(menu === s.id ? null : s.id)} className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-[18px] font-bold text-text-primary hover:border-[var(--blue)]">+</button>
                            {menu === s.id && (
                              <div className="absolute right-0 z-20 mt-1 w-48 overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
                                {!code && <p className="px-3 py-2 text-[12.5px] text-text-muted">Enter the edit code first.</p>}
                                {code && <>
                                  <button type="button" onClick={() => { setDraft({ planId: plan.id, phaseId: ph.id, afterId: s.id, step: { owner: "Not assigned" } }); setMenu(null); }} className="block w-full px-3 py-2 text-left text-[13.5px] text-text-primary hover:bg-surface-raised">Add a step below</button>
                                  <button type="button" onClick={() => { setDraft({ planId: plan.id, phaseId: ph.id, step: { ...s } }); setMenu(null); }} className="block w-full px-3 py-2 text-left text-[13.5px] text-text-primary hover:bg-surface-raised">Edit this step</button>
                                  <button type="button" onClick={() => { setConfirmDel(s.id); setMenu(null); }} className="block w-full px-3 py-2 text-left text-[13.5px] hover:bg-surface-raised" style={{ color: "var(--pink)" }}>Delete this step</button>
                                </>}
                              </div>
                            )}
                          </div>
                        </div>
                        {confirmDel === s.id && (
                          <div className="mt-3 flex flex-wrap items-center gap-3 pl-10 text-[13.5px]">
                            <span style={{ color: "var(--pink)" }}>Delete &ldquo;{s.title}&rdquo;? This can&apos;t be undone.</span>
                            <button type="button" disabled={busy === s.id} onClick={() => remove(plan.id, s.id)} className="rounded-full px-4 py-1.5 font-semibold text-white" style={{ background: "var(--pink)" }}>Delete</button>
                            <button type="button" onClick={() => setConfirmDel(null)} className="rounded-full border border-border px-4 py-1.5 text-text-secondary">Keep</button>
                          </div>
                        )}
                        {st.note && !isOpen && <p className="mt-2 pl-10 text-[13px] text-text-secondary">Note: {st.note}</p>}
                        {isOpen && (
                          <div className="mt-3 grid gap-3 pl-10 text-[14px] leading-relaxed text-text-secondary">
                            {s.detail && <p className="whitespace-pre-wrap">{s.detail}</p>}
                            {s.docs && <p><b className="text-text-primary">Documents:</b> {s.docs}</p>}
                            <div className="flex flex-wrap items-center gap-2">
                              <input value={notes[s.id] ?? st.note} disabled={!code} onChange={(e) => setNotes((x) => ({ ...x, [s.id]: e.target.value }))} placeholder={code ? "Add a note (where we are, next action)" : "Enter the edit code to add notes"}
                                className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-[13.5px] text-text-primary disabled:opacity-70" maxLength={500} />
                              {code && <button type="button" disabled={busy === s.id} onClick={() => setStatus(s, { ...st, note: (notes[s.id] ?? st.note).trim() })} className="rounded-full px-4 py-2 text-[13px] font-semibold text-white" style={{ background: "var(--blue)" }}>Save note</button>}
                            </div>
                            {st.at && <p className="text-[12px] text-text-muted">Last updated {new Date(st.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>}
                          </div>
                        )}
                      </div>
                    )}
                    {draft && !draft.step.id && draft.afterId === s.id && (
                      <StepForm draft={draft} saving={busy === "draft"} onCancel={() => setDraft(null)} onSave={saveDraft} />
                    )}
                  </div>
                );
              })}
              {draft && !draft.step.id && !draft.afterId && draft.phaseId === ph.id && draft.planId === plan.id && (
                <StepForm draft={draft} saving={busy === "draft"} onCancel={() => setDraft(null)} onSave={saveDraft} />
              )}
              {code && !(draft && !draft.step.id && !draft.afterId && draft.phaseId === ph.id) && (
                <button type="button" onClick={() => setDraft({ planId: plan.id, phaseId: ph.id, step: { owner: "Not assigned" } })} className="justify-self-start rounded-full border border-dashed border-border px-4 py-1.5 text-[13px] text-text-secondary hover:text-text-primary">+ Add a step</button>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
