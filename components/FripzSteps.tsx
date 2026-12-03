"use client";

import { useEffect, useState } from "react";
import { PHASES, STATUSES, OWNERS, type StepStatus } from "@/lib/fripz-steps";

// The Fripz start-up checklist with live status, owner and note per step (/freeze-dried-plan/Steps). Reading is open to
// anyone with the link; changes need the edit code, asked once and remembered in this browser.

type Update = { status: string; owner: string; note: string; at: string };
const CODE_KEY = "fripz-steps-code";
const COLOR: Record<StepStatus, string> = { "Not started": "var(--text-muted)", "In progress": "var(--blue)", Waiting: "var(--pink)", Done: "var(--green)", "Not needed": "var(--text-muted)" };
const all = PHASES.flatMap((p) => p.steps);

export function FripzSteps() {
  const [updates, setUpdates] = useState<Record<string, Update>>({});
  const [code, setCode] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/fripz-steps", { cache: "no-store" }).then((r) => r.json()).then((d) => setUpdates(d.updates ?? {})).catch(() => setMsg("Could not load the latest status - refresh the page."));
    try { const c = window.localStorage.getItem(CODE_KEY); if (c) setCode(c); } catch { /* private window: ask for the code each time */ }
  }, []);

  const stateOf = (id: string, owner: string): Update => updates[id] ?? { status: "Not started", owner, note: "", at: "" };
  const done = all.filter((s) => ["Done", "Not needed"].includes(stateOf(s.id, s.owner).status)).length;
  const pct = Math.round((done / all.length) * 100);

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/fripz-steps", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: typed, check: true }) });
    if (!r.ok) { setMsg("That edit code is not right."); return; }
    setCode(typed.trim()); setMsg(null);
    try { window.localStorage.setItem(CODE_KEY, typed.trim()); } catch { /* fine */ }
  }

  async function save(id: string, next: Update) {
    if (!code) return;
    const before = updates[id];
    setUpdates((u) => ({ ...u, [id]: next })); setSaving(id);
    const r = await fetch("/api/fripz-steps", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code, id, status: next.status, owner: next.owner, note: next.note }) }).catch(() => null);
    setSaving(null);
    if (!r?.ok) {
      setUpdates((u) => { const c = { ...u }; if (before) c[id] = before; else delete c[id]; return c; });
      if (r?.status === 403) { setCode(null); try { window.localStorage.removeItem(CODE_KEY); } catch { /* fine */ } }
      setMsg(r?.status === 403 ? "The edit code was not accepted - enter it again." : "Could not save - please try again.");
      return;
    }
    const d = await r.json();
    setUpdates((u) => ({ ...u, [id]: d.update }));
  }

  let n = 0;
  return (
    <div className="grid gap-8">
      {/* Progress and edit code */}
      <div className="grid gap-4 rounded-2xl border border-border bg-surface p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-display text-[20px] font-bold text-text-primary">{done} of {all.length} steps done</p>
            <p className="font-display text-[20px] font-bold" style={{ color: "var(--green)" }}>{pct}%</p>
          </div>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[var(--grey)]"><div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: "var(--green)" }} /></div>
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

      {PHASES.map((p) => {
        const pd = p.steps.filter((s) => ["Done", "Not needed"].includes(stateOf(s.id, s.owner).status)).length;
        return (
          <section key={p.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-3">
              <h2 className="font-display text-[22px] font-bold text-text-primary">{p.title}</h2>
              <p className="text-[13px] text-text-muted">{p.when} · {pd}/{p.steps.length} done</p>
            </div>
            <div className="mt-3 grid gap-2">
              {p.steps.map((s) => {
                n += 1;
                const st = stateOf(s.id, s.owner);
                const isOpen = open === s.id;
                return (
                  <div key={s.id} className="rounded-xl border border-border bg-surface-raised p-4">
                    <div className="grid gap-3 lg:grid-cols-[1fr_150px_140px_90px] lg:items-center">
                      <button type="button" onClick={() => setOpen(isOpen ? null : s.id)} className="flex min-w-0 items-start gap-3 text-left">
                        <span className="mt-0.5 w-7 shrink-0 font-display text-[15px] font-bold" style={{ color: COLOR[st.status as StepStatus] ?? "var(--text-muted)" }}>{n}.</span>
                        <span className={`min-w-0 text-[15px] font-semibold ${st.status === "Done" ? "text-text-muted line-through" : "text-text-primary"}`}>{s.title}</span>
                      </button>
                      <select value={st.status} disabled={!code || saving === s.id} onChange={(e) => save(s.id, { ...st, status: e.target.value })}
                        className="rounded-lg border border-border bg-surface px-2 py-1.5 text-[13px] font-semibold disabled:opacity-80" style={{ color: COLOR[st.status as StepStatus] ?? "var(--text-primary)" }}>
                        {STATUSES.map((x) => <option key={x} value={x}>{x}</option>)}
                      </select>
                      <select value={st.owner} disabled={!code || saving === s.id} onChange={(e) => save(s.id, { ...st, owner: e.target.value })}
                        className="rounded-lg border border-border bg-surface px-2 py-1.5 text-[13px] text-text-primary disabled:opacity-80">
                        {OWNERS.map((x) => <option key={x} value={x}>{x}</option>)}
                      </select>
                      <span className="text-[12.5px] text-text-muted">{s.week}</span>
                    </div>
                    {st.note && !isOpen && <p className="mt-2 pl-10 text-[13px] text-text-secondary">Note: {st.note}</p>}
                    {isOpen && (
                      <div className="mt-3 grid gap-3 pl-10 text-[14px] leading-relaxed text-text-secondary">
                        <p>{s.detail}</p>
                        {s.docs && <p><b className="text-text-primary">Documents:</b> {s.docs}</p>}
                        <div className="flex flex-wrap items-center gap-2">
                          <input value={notes[s.id] ?? st.note} disabled={!code} onChange={(e) => setNotes((x) => ({ ...x, [s.id]: e.target.value }))} placeholder={code ? "Add a note (where we are, next action)" : "Enter the edit code to add notes"}
                            className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-[13.5px] text-text-primary disabled:opacity-70" maxLength={500} />
                          {code && <button type="button" disabled={saving === s.id} onClick={() => save(s.id, { ...st, note: (notes[s.id] ?? st.note).trim() })} className="rounded-full px-4 py-2 text-[13px] font-semibold text-white" style={{ background: "var(--blue)" }}>Save note</button>}
                        </div>
                        {st.at && <p className="text-[12px] text-text-muted">Last updated {new Date(st.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
