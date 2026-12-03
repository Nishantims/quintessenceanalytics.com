"use client";

import { useEffect, useMemo, useState } from "react";

// Pilot product picker for /freeze-dried-plan (owner, 2026-12-03): 20 candidate products - kitchen basics that spoil in
// Indian fridges, fruit, quick meals - in small single-use sachet packs. Tick products, type a price, and see cost,
// profit per pack and per batch, and whether the price beats buying fresh once fridge waste is counted. Picks and
// prices live in the URL (?picks=id:price,...) so a link shares them, and in this browser. Every number is a planning
// estimate to be replaced with trial-batch results.

type Cat = "Kitchen basics" | "Fruits" | "Quick meals" | "Dairy";
interface Item {
  id: string; name: string; cat: Cat; why: string; fridge: string; pack: string;
  dry: number;        // grams of freeze-dried product per pack
  yieldPct: number;   // dry weight as a share of fresh prepared weight
  raw: number;        // our cost per kg of fresh, prepared input (₹)
  packing: number;    // sachets + outer pouch + label per pack (₹)
  price: number; min: number; max: number;
  // What the buyer pays otherwise: fresh retail ₹/kg and the share thrown away at home, or a fixed alternative price.
  retail?: number; waste?: number; alt?: number; altLabel: string;
  use: string;        // what one sachet replaces
  abroad: "High" | "Medium" | "Low";
}

const ITEMS: Item[] = [
  { id: "gg-paste", name: "Ginger-garlic paste", cat: "Kitchen basics", why: "Used in almost every curry; home-made paste turns green or mouldy within a week", fridge: "~7 days (home-made)", pack: "10 × 3 g sachets", dry: 30, yieldPct: 22, raw: 110, packing: 14, price: 69, min: 49, max: 99, retail: 200, waste: 25, altLabel: "fresh paste incl. waste", use: "1 sachet = 1 tbsp paste", abroad: "High" },
  { id: "garlic", name: "Garlic, minced", cat: "Kitchen basics", why: "Peeling is the chore everyone hates; peeled garlic sprouts and smells in the fridge", fridge: "~7 days peeled", pack: "10 × 2 g sachets", dry: 20, yieldPct: 32, raw: 160, packing: 14, price: 45, min: 35, max: 69, retail: 300, waste: 15, altLabel: "peeled garlic incl. waste", use: "1 sachet = 6-7 cloves", abroad: "Medium" },
  { id: "ginger-chai", name: "Ginger for chai", cat: "Kitchen basics", why: "Daily chai in every home; ginger dries out and moulds in the vegetable tray", fridge: "~2 weeks, then shrivels", pack: "15 × 1 g sachets", dry: 15, yieldPct: 15, raw: 100, packing: 16, price: 49, min: 39, max: 69, retail: 160, waste: 25, altLabel: "fresh ginger incl. waste", use: "1 sachet = ginger for 2 cups", abroad: "High" },
  { id: "chilli", name: "Green chilli", cat: "Kitchen basics", why: "Bought by the bag, goes black and soft in days", fridge: "5-7 days", pack: "10 × 1 g sachets", dry: 10, yieldPct: 12, raw: 50, packing: 12, price: 35, min: 25, max: 49, retail: 100, waste: 35, altLabel: "fresh chillies incl. waste", use: "1 sachet = 2-3 chillies", abroad: "Medium" },
  { id: "coriander", name: "Coriander leaves", cat: "Kitchen basics", why: "The most wasted item in Indian fridges - wilts in days and the price spikes in summer and monsoon", fridge: "3-4 days", pack: "8 × 1 g sachets", dry: 8, yieldPct: 8, raw: 60, packing: 12, price: 49, min: 39, max: 69, retail: 200, waste: 40, altLabel: "fresh bunch incl. waste", use: "1 sachet = a handful for garnish", abroad: "High" },
  { id: "mint", name: "Mint leaves", cat: "Kitchen basics", why: "Needed a few leaves at a time for chutney, raita, biryani; the bunch goes black", fridge: "~3 days", pack: "8 × 1 g sachets", dry: 8, yieldPct: 10, raw: 80, packing: 12, price: 49, min: 39, max: 69, retail: 250, waste: 40, altLabel: "fresh bunch incl. waste", use: "1 sachet = a handful of leaves", abroad: "High" },
  { id: "tomato", name: "Tomato purée", cat: "Kitchen basics", why: "Used daily; prices jump from ₹20 to ₹100+ a kg some months", fridge: "~7 days", pack: "6 × 5 g sachets", dry: 30, yieldPct: 6, raw: 20, packing: 12, price: 45, min: 29, max: 59, retail: 50, waste: 15, altLabel: "fresh tomatoes incl. waste", use: "1 sachet = 1 medium tomato", abroad: "Low" },
  { id: "masala-base", name: "Onion-tomato masala base", cat: "Kitchen basics", why: "The 40-minute bhuna step behind every curry, done; low oil so it keeps", fridge: "2-3 days once cooked", pack: "4 × 10 g cubes", dry: 40, yieldPct: 25, raw: 70, packing: 12, price: 59, min: 49, max: 79, alt: 40, altLabel: "~₹30 of ingredients + 40 minutes at home", use: "1 cube = masala for a 2-person curry", abroad: "High" },
  { id: "palak", name: "Palak (spinach) purée", cat: "Kitchen basics", why: "Spinach wilts in 2-3 days; purée cubes make palak paneer in minutes", fridge: "2-3 days", pack: "4 × 5 g sachets", dry: 20, yieldPct: 7, raw: 30, packing: 12, price: 45, min: 35, max: 59, retail: 60, waste: 35, altLabel: "fresh spinach incl. waste", use: "1 sachet = a bunch of spinach", abroad: "Medium" },
  { id: "paneer", name: "Paneer cubes", cat: "Dairy", why: "An opened paneer block goes sour in 2-3 days; cubes rehydrate in warm water", fridge: "2-3 days opened", pack: "4 × 22 g packs", dry: 88, yieldPct: 45, raw: 350, packing: 12, price: 149, min: 119, max: 179, retail: 450, waste: 20, altLabel: "fresh paneer incl. waste", use: "1 pack = 50 g paneer, one serving", abroad: "High" },
  { id: "mango", name: "Alphonso mango", cat: "Fruits", why: "Ripe mangoes spoil in days and the season lasts 8 weeks", fridge: "3-4 days ripe", pack: "4 × 5 g mini packs", dry: 20, yieldPct: 12, raw: 250, packing: 10, price: 149, min: 99, max: 179, retail: 600, waste: 25, altLabel: "fresh Alphonso incl. waste", use: "1 pack = a kid's snack or a lassi", abroad: "High" },
  { id: "strawberry", name: "Strawberry", cat: "Fruits", why: "Bruises and moulds in 2-3 days; in season only Dec-Mar", fridge: "2-3 days", pack: "4 × 5 g mini packs", dry: 20, yieldPct: 9, raw: 180, packing: 10, price: 149, min: 99, max: 179, retail: 400, waste: 30, altLabel: "fresh strawberries incl. waste", use: "1 pack = topping for a bowl", abroad: "Medium" },
  { id: "banana", name: "Banana bites (kids)", cat: "Fruits", why: "Bananas blacken in the fridge; bites are a no-mess lunchbox snack", fridge: "Blackens in 1-2 days", pack: "4 × 5 g mini packs", dry: 20, yieldPct: 25, raw: 35, packing: 10, price: 59, min: 49, max: 99, alt: 40, altLabel: "a kids' snack pack of similar size", use: "1 pack = one lunchbox snack", abroad: "Medium" },
  { id: "pomegranate", name: "Pomegranate arils", cat: "Fruits", why: "Peeling takes 15 minutes; arils go soft in 4-5 days", fridge: "4-5 days peeled", pack: "4 × 5 g mini packs", dry: 20, yieldPct: 18, raw: 260, packing: 10, price: 129, min: 99, max: 169, retail: 450, waste: 25, altLabel: "peeled arils incl. waste and effort", use: "1 pack = salad or raita topping", abroad: "High" },
  { id: "khichdi", name: "Dal khichdi", cat: "Quick meals", why: "Comfort food for students, travellers, the sick and the elderly; cooked khichdi lasts a day", fridge: "1-2 days cooked", pack: "60 g single serve", dry: 60, yieldPct: 30, raw: 90, packing: 15, price: 129, min: 99, max: 169, alt: 169, altLabel: "competitor pouch (Bowlful ₹169)", use: "Add 150 ml hot water, 5 minutes", abroad: "High" },
  { id: "poha", name: "Poha", cat: "Quick meals", why: "India's breakfast; office, hostel and travel", fridge: "Same day", pack: "50 g single serve", dry: 50, yieldPct: 35, raw: 80, packing: 15, price: 99, min: 79, max: 129, alt: 155, altLabel: "competitor ready meal (~₹155)", use: "Add hot water, 3 minutes", abroad: "High" },
  { id: "upma", name: "Upma", cat: "Quick meals", why: "South and West Indian breakfast; easy to standardise", fridge: "Same day", pack: "50 g single serve", dry: 50, yieldPct: 35, raw: 70, packing: 15, price: 99, min: 79, max: 129, alt: 155, altLabel: "competitor ready meal (~₹155)", use: "Add hot water, 3 minutes", abroad: "High" },
  { id: "dal-tadka", name: "Dal tadka cubes", cat: "Quick meals", why: "Dal every day; a cube gives one bowl without cooking a whole pot", fridge: "1-2 days cooked", pack: "2 × 20 g cubes", dry: 40, yieldPct: 25, raw: 80, packing: 12, price: 79, min: 59, max: 99, alt: 120, altLabel: "ready-to-eat dal pouch (~₹120)", use: "1 cube + 120 ml hot water = 1 bowl", abroad: "High" },
  { id: "sambar", name: "Sambar cubes", cat: "Quick meals", why: "Daily in South India; small households cook too much and waste it", fridge: "1-2 days cooked", pack: "2 × 20 g cubes", dry: 40, yieldPct: 22, raw: 75, packing: 12, price: 79, min: 59, max: 99, alt: 120, altLabel: "ready-to-eat pouch (~₹120)", use: "1 cube + 120 ml hot water = 1 bowl", abroad: "High" },
  { id: "rajma", name: "Rajma-chawal", cat: "Quick meals", why: "North India's favourite meal; a full meal in one pouch", fridge: "1-2 days cooked", pack: "70 g single serve", dry: 70, yieldPct: 32, raw: 100, packing: 15, price: 139, min: 119, max: 169, alt: 169, altLabel: "competitor meal pouch (~₹169)", use: "Add 180 ml hot water, 5 minutes", abroad: "High" },
];

const CATS: ("All" | Cat)[] = ["All", "Kitchen basics", "Fruits", "Quick meals", "Dairy"];
const DEFAULT_PICKS = ["coriander", "mint", "gg-paste", "masala-base", "paneer", "mango", "strawberry", "khichdi", "poha", "dal-tadka"];
const STORE = "fd-pilot-picks-v1";
const rs = (n: number) => `${n < 0 ? "−" : ""}₹${Math.abs(Math.round(n)).toLocaleString("en-IN")}`;

function calc(it: Item, price: number, channel: number, power: number) {
  const fresh = it.dry / (it.yieldPct / 100);                 // grams of fresh input per pack
  const labour = it.cat === "Quick meals" ? 5 : 3;
  const cost = (fresh / 1000) * it.raw + (fresh / 1000) * power + it.packing + labour;
  const net = price * (1 - channel / 100);
  const perPack = net - cost;
  const packs = Math.floor((10000 * it.yieldPct) / 100 / it.dry); // packs from one 10 kg batch
  const alt = it.alt ?? (fresh * (it.retail ?? 0)) / 1000 / (1 - (it.waste ?? 0) / 100);
  const ratio = price / alt;
  return { fresh, cost, net, perPack, packs, batch: perPack * packs, alt, ratio };
}

function verdict(ratio: number) {
  if (ratio <= 1) return { label: "Cheaper than fresh", color: "var(--green)" };
  if (ratio <= 1.4) return { label: "Worth it for convenience", color: "var(--blue)" };
  return { label: "Premium - sell to B2B or abroad", color: "var(--pink)" };
}

export function FreezeDryPicker() {
  const [picks, setPicks] = useState<string[]>(DEFAULT_PICKS);
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [cat, setCat] = useState<"All" | Cat>("All");
  const [sort, setSort] = useState<"list" | "profit">("list");
  const [channel, setChannel] = useState(25);
  const [power, setPower] = useState(55);
  const [copied, setCopied] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // A shared link wins; otherwise the picks saved in this browser.
  useEffect(() => {
    let raw: string | null = new URLSearchParams(window.location.search).get("picks");
    if (!raw) { try { raw = window.localStorage.getItem(STORE); } catch { raw = null; } }
    if (raw) {
      const p: string[] = [], pr: Record<string, number> = {};
      for (const part of raw.split(",")) {
        const [id, v] = part.split(":");
        if (!ITEMS.some((i) => i.id === id)) continue;
        p.push(id);
        const n = Number(v);
        if (n > 0 && n < 10000) pr[id] = n;
      }
      setPicks(p); setPrices(pr);
    }
    setLoaded(true);
  }, []);

  const encoded = picks.map((id) => (prices[id] ? `${id}:${prices[id]}` : id)).join(",");
  useEffect(() => {
    if (!loaded) return;
    try { window.localStorage.setItem(STORE, encoded); } catch { /* private window: picks still live in the link */ }
    // Built by hand so the shared link keeps readable commas (ids and prices are [a-z0-9-:] only).
    window.history.replaceState(null, "", `${window.location.pathname}?picks=${encoded}${window.location.hash}`);
  }, [encoded, loaded]);

  const rows = useMemo(() => {
    const r = ITEMS.map((it) => ({ it, price: prices[it.id] ?? it.price, ...calc(it, prices[it.id] ?? it.price, channel, power) }));
    const f = cat === "All" ? r : r.filter((x) => x.it.cat === cat);
    return sort === "profit" ? [...f].sort((a, b) => b.batch - a.batch) : f;
  }, [prices, cat, sort, channel, power]);

  const chosen = ITEMS.filter((i) => picks.includes(i.id)).map((it) => ({ it, ...calc(it, prices[it.id] ?? it.price, channel, power) }));
  const avgBatch = chosen.length ? chosen.reduce((s, x) => s + x.batch, 0) / chosen.length : 0;
  const losers = chosen.filter((x) => x.perPack <= 0);
  const best = [...chosen].sort((a, b) => b.batch - a.batch).slice(0, 3);
  const toggle = (id: string) => setPicks((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  async function copyLink() {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { window.prompt("Copy this link", window.location.href); }
  }

  return (
    <div className="grid gap-6">
      {/* Controls */}
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-border bg-surface p-5">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors ${cat === c ? "border-transparent text-white" : "border-border text-text-secondary hover:text-text-primary"}`} style={cat === c ? { background: "var(--blue)" } : undefined}>
              {c}
            </button>
          ))}
          <button type="button" onClick={() => setSort(sort === "list" ? "profit" : "list")} className="rounded-full border border-border px-4 py-1.5 text-[13px] font-semibold text-text-secondary hover:text-text-primary">
            Sort: {sort === "list" ? "by group" : "most profit per batch"}
          </button>
        </div>
        <div className="flex flex-wrap gap-5 text-[13px] text-text-secondary">
          <label className="grid gap-1">Channel takes (%)<input type="number" min={0} max={60} value={channel} onChange={(e) => setChannel(Math.min(60, Math.max(0, Number(e.target.value) || 0)))} className="w-24 rounded-lg border border-border bg-surface-raised px-2 py-1.5 text-text-primary" /></label>
          <label className="grid gap-1">Power per kg fresh (₹)<input type="number" min={5} max={150} value={power} onChange={(e) => setPower(Math.min(150, Math.max(5, Number(e.target.value) || 5)))} className="w-24 rounded-lg border border-border bg-surface-raised px-2 py-1.5 text-text-primary" /></label>
        </div>
      </div>

      {/* Items */}
      <div className="grid gap-4 md:grid-cols-2">
        {rows.map(({ it, price, cost, perPack, packs, batch, alt, ratio }) => {
          const on = picks.includes(it.id);
          const v = verdict(ratio);
          const out = price < it.min || price > it.max;
          return (
            <div key={it.id} className={`flex flex-col gap-3 rounded-2xl border p-5 transition-colors ${on ? "bg-surface-raised" : "border-border bg-surface opacity-80"}`} style={on ? { borderColor: "var(--blue)" } : undefined}>
              <div className="flex items-start justify-between gap-3">
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" checked={on} onChange={() => toggle(it.id)} className="mt-1 h-4 w-4 accent-[var(--blue)]" />
                  <span>
                    <span className="block font-display text-[17px] font-bold text-text-primary">{it.name}</span>
                    <span className="text-[12px] font-semibold uppercase tracking-wide text-text-muted">{it.cat} · {it.pack}</span>
                  </span>
                </label>
                <span className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ color: v.color, background: `color-mix(in srgb, ${v.color} 14%, transparent)` }}>{v.label}</span>
              </div>
              <p className="text-[13.5px] leading-relaxed text-text-secondary">{it.why}</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[12.5px] text-text-secondary">
                <span>Fridge life fresh: <b className="text-text-primary">{it.fridge}</b></span>
                <span>Abroad appeal: <b className="text-text-primary">{it.abroad}</b></span>
                <span className="col-span-2">{it.use}</span>
              </div>
              <div className="flex flex-wrap items-end gap-4 border-t border-border pt-3">
                <label className="grid gap-1 text-[12px] text-text-muted">
                  Your price (₹) · band {it.min}-{it.max}
                  <input type="number" min={1} max={9999} value={price} onChange={(e) => setPrices((p) => ({ ...p, [it.id]: Math.max(1, Number(e.target.value) || 1) }))} className="w-28 rounded-lg border bg-surface px-2 py-1.5 text-[15px] font-semibold text-text-primary" style={{ borderColor: out ? "var(--pink)" : "var(--border)" }} />
                </label>
                <div className="grid flex-1 grid-cols-3 gap-2 text-[12px]">
                  <div><p className="text-text-muted">Cost / pack</p><p className="font-semibold text-text-primary">{rs(cost)}</p></div>
                  <div><p className="text-text-muted">Profit / pack</p><p className="font-semibold" style={{ color: perPack > 0 ? "var(--green)" : "var(--pink)" }}>{rs(perPack)}</p></div>
                  <div><p className="text-text-muted">Profit / batch</p><p className="font-semibold" style={{ color: batch > 0 ? "var(--green)" : "var(--pink)" }}>{rs(batch)}</p></div>
                </div>
              </div>
              <p className="text-[12px] leading-relaxed text-text-muted">
                {packs} packs per 10 kg batch · buyer&apos;s alternative ≈ {rs(alt)} ({it.altLabel}) · your price is {ratio.toFixed(2)}× that
                {out ? " · outside the suggested band" : ""}
              </p>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="grid gap-5 rounded-2xl border border-border bg-surface-raised p-6 lg:grid-cols-[1fr_auto]">
        <div className="grid gap-2 text-[14px] leading-relaxed text-text-secondary">
          <p className="font-display text-[19px] font-bold text-text-primary">Your pilot list: {chosen.length} of 20 products</p>
          <p>Average profit per batch across your picks: <b style={{ color: avgBatch > 0 ? "var(--green)" : "var(--pink)" }}>{rs(avgBatch)}</b> (before rent, salaries and marketing).</p>
          {best.length > 0 && <p>Best earners per batch: <b className="text-text-primary">{best.map((b) => b.it.name).join(", ")}</b>.</p>}
          {losers.length > 0 && <p style={{ color: "var(--pink)" }}>Losing money at these prices: {losers.map((l) => l.it.name).join(", ")} - raise the price, use a bigger pack, or keep for B2B bulk and export.</p>}
          <p className="text-[13px] text-text-muted">Pilot rule: 2-3 batches of each picked product in Feb-Apr 2027, then keep the ones with repeat orders. Your picks and prices are saved in this browser and in the page link.</p>
        </div>
        <div className="flex items-start">
          <button type="button" onClick={copyLink} className="rounded-full px-5 py-2.5 text-[14px] font-semibold text-white" style={{ background: "var(--pink)" }}>
            {copied ? "Link copied" : "Copy link to share my picks"}
          </button>
        </div>
      </div>
    </div>
  );
}
