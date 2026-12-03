import { createHash, randomBytes, timingSafeEqual } from "crypto";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { PLANS, STATUSES, OWNERS, type Plan, type Step } from "@/lib/fripz-steps";

// The Fripz plans (/freeze-dried-plan/Steps, owner 2026-12-03): the steps themselves (the partners can add, edit and
// delete them) plus each step's status, owner and note. Anyone with the link can read; every change needs the edit code,
// checked against a SHA-256 hash in the private bucket (the code itself is stored nowhere). Each change is applied to
// the latest saved copy, so two people editing at once don't overwrite each other's work.
const BUCKET = "qa-plans";
const DOC = "fripz-steps/plans-v2.json";
const OLD_STATE = "fripz-steps/state.json";
const KEY = "fripz-steps/key.json";

export interface StepState { status: string; owner: string; note: string; at: string }
export interface Doc { plans: Plan[]; status: Record<string, StepState>; savedAt?: string }

async function readJson<T>(path: string): Promise<T | null> {
  const { data } = await getSupabaseAdmin().storage.from(BUCKET).download(path);
  if (!data) return null;
  try { return JSON.parse(await data.text()) as T; } catch { return null; }
}

/** The saved plans; the first time, the built-in plans with any statuses saved by the first version of the page. Plans
 * added to the code later (a new checklist) are appended to a saved copy that doesn't have them yet. */
async function loadDoc(): Promise<Doc> {
  const saved = await readJson<Doc>(DOC);
  if (saved?.plans) {
    for (const p of PLANS) if (!saved.plans.some((x) => x.id === p.id)) saved.plans.push(p);
    return { plans: saved.plans, status: saved.status ?? {} };
  }
  const old = await readJson<{ updates?: Record<string, StepState> }>(OLD_STATE);
  return { plans: structuredClone(PLANS), status: old?.updates ?? {} };
}

async function saveDoc(doc: Doc) {
  doc.savedAt = new Date().toISOString();
  const { error } = await getSupabaseAdmin().storage.from(BUCKET).upload(DOC, new Blob([JSON.stringify(doc)], { type: "application/json" }), { upsert: true, contentType: "application/json", cacheControl: "0" });
  if (error) throw error;
}

async function keyOk(code: unknown): Promise<boolean> {
  if (typeof code !== "string" || code.length < 6 || code.length > 100) return false;
  const k = await readJson<{ hash?: string }>(KEY);
  if (!k?.hash) return false;
  const a = Buffer.from(createHash("sha256").update(code.trim()).digest("hex"));
  const b = Buffer.from(k.hash);
  return a.length === b.length && timingSafeEqual(a, b);
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const bad = (error: string, status = 400) => Response.json({ error }, { status });

export async function GET() {
  return Response.json(await loadDoc(), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let p: Record<string, unknown>;
  try { p = await request.json(); } catch { return bad("bad_request"); }
  if (!(await keyOk(p.code))) return bad("wrong_code", 403);
  if (p.check) return Response.json({ ok: true });

  const doc = await loadDoc();
  const plan = doc.plans.find((x) => x.id === p.planId);
  const findStep = (id: unknown) => {
    for (const ph of plan?.phases ?? []) { const i = ph.steps.findIndex((s) => s.id === id); if (i >= 0) return { ph, i }; }
    return null;
  };

  if (p.op === "status") {
    const id = str(p.id, 80);
    if (!doc.plans.some((pl) => pl.phases.some((ph) => ph.steps.some((s) => s.id === id)))) return bad("bad_step");
    const status = str(p.status, 30), owner = str(p.owner, 30);
    if (!(STATUSES as string[]).includes(status) || !(OWNERS as readonly string[]).includes(owner)) return bad("bad_value");
    doc.status[id] = { status, owner, note: str(p.note, 500), at: new Date().toISOString() };
  } else if (p.op === "save") {
    // Add a new step (after `afterId`, or at the end of the phase) or edit an existing one.
    if (!plan) return bad("bad_plan");
    const s = (p.step ?? {}) as Record<string, unknown>;
    const title = str(s.title, 200);
    if (!title) return bad("title_required");
    const fields = { title, detail: str(s.detail, 2000), docs: str(s.docs, 500) || undefined, week: str(s.week, 40) || "-" };
    const owner = (OWNERS as readonly string[]).includes(str(s.owner, 30)) ? str(s.owner, 30) : "Not assigned";
    const found = s.id ? findStep(s.id) : null;
    if (found) {
      Object.assign(found.ph.steps[found.i], fields);
    } else {
      const phase = plan.phases.find((ph) => ph.id === p.phaseId) ?? (p.afterId ? findStep(p.afterId)?.ph : undefined);
      if (!phase) return bad("bad_phase");
      const step: Step = { id: `s-${randomBytes(5).toString("hex")}`, owner, ...fields };
      const at = phase.steps.findIndex((x) => x.id === p.afterId);
      phase.steps.splice(at >= 0 ? at + 1 : phase.steps.length, 0, step);
    }
  } else if (p.op === "delete") {
    if (!plan) return bad("bad_plan");
    const found = findStep(p.id);
    if (!found) return bad("bad_step");
    const [gone] = found.ph.steps.splice(found.i, 1);
    delete doc.status[gone.id];
  } else {
    return bad("bad_op");
  }

  try { await saveDoc(doc); } catch (e) { console.error("[fripz-steps]", e); return bad("save_failed", 500); }
  return Response.json({ ok: true, doc });
}
