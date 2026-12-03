import { createHash, timingSafeEqual } from "crypto";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { STATUSES, OWNERS, STEP_IDS } from "@/lib/fripz-steps";

// Status, owner and note for each Fripz start-up step (/freeze-dried-plan/Steps, owner 2026-12-03). Anyone with the link
// can read; saving needs the edit code, checked against a SHA-256 hash kept in the private bucket (the code itself is
// stored nowhere). State lives in the private storage bucket qa-plans as small JSON files.
const BUCKET = "qa-plans";
const STATE = "fripz-steps/state.json";
const KEY = "fripz-steps/key.json";

export interface StepUpdate { status: string; owner: string; note: string; at: string }
type State = { updates: Record<string, StepUpdate> };

async function readJson<T>(path: string, fallback: T): Promise<T> {
  const { data } = await getSupabaseAdmin().storage.from(BUCKET).download(path);
  if (!data) return fallback;
  try { return JSON.parse(await data.text()) as T; } catch { return fallback; }
}

async function keyOk(code: unknown): Promise<boolean> {
  if (typeof code !== "string" || code.length < 6 || code.length > 100) return false;
  const { hash } = await readJson<{ hash?: string }>(KEY, {});
  if (!hash) return false;
  const a = Buffer.from(createHash("sha256").update(code.trim()).digest("hex"));
  const b = Buffer.from(hash);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET() {
  const state = await readJson<State>(STATE, { updates: {} });
  return Response.json(state, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let p: Record<string, unknown>;
  try { p = await request.json(); } catch { return Response.json({ error: "bad_request" }, { status: 400 }); }
  if (!(await keyOk(p.code))) return Response.json({ error: "wrong_code" }, { status: 403 });
  // A code check only (the page asks for the code once and remembers it in this browser).
  if (p.check) return Response.json({ ok: true });
  const id = String(p.id ?? "");
  if (!STEP_IDS.includes(id)) return Response.json({ error: "bad_step" }, { status: 400 });
  const status = String(p.status ?? ""), owner = String(p.owner ?? ""), note = String(p.note ?? "").trim().slice(0, 500);
  if (!(STATUSES as string[]).includes(status) || !(OWNERS as readonly string[]).includes(owner)) return Response.json({ error: "bad_value" }, { status: 400 });
  const state = await readJson<State>(STATE, { updates: {} });
  state.updates[id] = { status, owner, note, at: new Date().toISOString() };
  const { error } = await getSupabaseAdmin().storage.from(BUCKET).upload(STATE, new Blob([JSON.stringify(state)], { type: "application/json" }), { upsert: true, contentType: "application/json", cacheControl: "0" });
  if (error) { console.error("[fripz-steps]", error); return Response.json({ error: "save_failed" }, { status: 500 }); }
  return Response.json({ ok: true, update: state.updates[id] });
}
