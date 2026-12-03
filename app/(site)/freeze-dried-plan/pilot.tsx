import { FreezeDryPicker } from "@/components/FreezeDryPicker";
import { A, type Accent, Eyebrow, H2, H3, Lede, Note, List, Table, Card } from "./ui";

// Pilot products, single-use packs, taste SOP and price bands for /freeze-dried-plan (owner, 2026-12-03: "choose
// products like fresh fruits, quick meals, ginger-garlic paste ... 20 total to pilot ... items that get destroyed in
// Indian refrigerators, small packs so only a part is used ... SOP the taste ... a price band that makes people
// substitute"). Planning estimates throughout.

const PACK: { title: string; accent: Accent; items: string[] }[] = [
  {
    title: "The single-use sachet strip", accent: "blue", items: [
      "Perforated strip of sealed sachets (1-10 g each) - tear one off, the rest stay sealed",
      "Foil-laminated sachets, nitrogen-flushed: each one stays fresh for months after the box is opened",
      "One sachet = one use, printed on it: \"= 1 tbsp paste\", \"= 1 tomato\", \"= a handful of coriander\"",
      "Outer resealable pouch or carton with a window and an oxygen absorber",
      "Best-before printed on every sachet, not just the box",
    ],
  },
  {
    title: "Sizes that sell in India", accent: "green", items: [
      "₹10-20 single trial sachet - India's sachet habit (shampoo, coffee) works for food too",
      "₹35-69 strip of 6-15 sachets for the kitchen shelf",
      "₹99-179 family or meal packs",
      "1 kg bulk bags for cloud kitchens, hotels and caterers - no sachet cost, best margin",
      "Gift and export tins with an assortment",
    ],
  },
];

const SOP: { step: string; what: string; check: string }[] = [
  { step: "1 · Recipe card", what: "One fixed recipe per product: exact grams of every ingredient, salt %, oil % (keep oil under 5% so it doesn't go rancid), cooking time and temperature, spice blend from one supplier lot", check: "Card signed by both partners; no change without step 10" },
  { step: "2 · Raw material grade", what: "Grade A only. Fruit by ripeness (mango 18-22° Brix on a ₹2-3k refractometer), colour and firmness; herbs: leaves only, no stems or yellow leaves; tomatoes red-ripe", check: "Reject list and photo chart at the receiving table" },
  { step: "3 · Preparation", what: "Fixed cut size (8-10 mm), fixed tray load in grams, blanch leafy greens 30-60 seconds to hold the colour, pre-freeze trays overnight at −25 °C", check: "Weighed trays, timer, blanch log" },
  { step: "4 · Cycle program", what: "One saved machine program per product (shelf temperatures, times, vacuum); never improvise mid-batch", check: "Program number written on the batch record" },
  { step: "5 · End-of-batch checks", what: "Snap test (crisp, not chewy), weight in vs out against the expected yield, colour against the golden sample, moisture or water activity (target below 0.3)", check: "Batch record; any fail goes to rework or waste" },
  { step: "6 · Taste panel", what: "5 tasters try the product dry and rehydrated, scoring taste, aroma, colour and texture on a 9-point scale", check: "Release only if the average is 7+ and no score is below 5" },
  { step: "7 · Golden sample", what: "Keep a sealed sample of the first approved batch of every product as the standard; every new batch is compared side by side", check: "Golden samples replaced every 3 months" },
  { step: "8 · Rehydration standard", what: "Test and print the exact water and time: 150 ml hot water, 5 minutes for meals; 1 sachet + 1 tsp water for paste", check: "Printed on the pack, re-tested each recipe change" },
  { step: "9 · Shelf-life tasting", what: "Retain 3 packs from each batch; taste at 1, 3, 6 and 12 months", check: "Taste log; a fall below 7 shortens the best-before" },
  { step: "10 · Change control", what: "A new supplier, recipe or cycle is tested side by side against the golden sample before it goes into production", check: "Panel score recorded; both partners approve" },
  { step: "11 · Customer feedback", what: "A QR code on the pack for a one-tap rating; every complaint traced to its batch number", check: "Weekly review on Monday" },
];

const PRICE_RULES: { title: string; body: string; accent: Accent }[] = [
  { title: "Kitchen basics: price per use", body: "Show the price per sachet. A sachet should cost no more than about 1.4× the fresh item once the usual fridge waste is counted - then the convenience sells it.", accent: "blue" },
  { title: "Meals: below the competitor", body: "Price at 70-85% of the ₹155-169 meal pouches already on shelves: ₹99-139 gets people to switch.", accent: "green" },
  { title: "Fruit: hold the premium", body: "₹129-149 for 20 g is the market band; win on Indian fruit and season, not on discount.", accent: "pink" },
  { title: "Trial first", body: "₹10-20 single sachets, sample strips in B2B kits and first-order discounts on the website get the first taste - the product sells itself once tried.", accent: "blue" },
  { title: "Anchor numbers", body: "₹49, ₹99 and ₹149 are the price points shoppers expect; avoid ₹100+ for a first purchase of a basic.", accent: "green" },
  { title: "Bulk is where basics pay", body: "Ginger-garlic, tomato and palak lose money in small sachets at Indian prices but pay in 1 kg bags for kitchens - and abroad, where fresh herbs cost several times more.", accent: "pink" },
];

export function PilotSection() {
  return (
    <section id="pilot" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
      <Eyebrow accent="blue">Choose your pilot products</Eyebrow>
      <H2>20 products people use daily and <span style={{ color: A.blue }}>throw away from the fridge</span></H2>
      <Lede>
        Tick the products you want to pilot and type your price. Each card shows what a pack costs to make, the profit per
        pack and per batch, how long the fresh version lasts in an Indian fridge, and whether your price beats buying fresh
        once the usual waste is counted. Your picks are saved in this browser - copy the link to share them with each other
        or with us.
      </Lede>
      <div className="mt-10"><FreezeDryPicker /></div>
      <Note>
        All figures are planning estimates: raw-material costs are wholesale averages, fresh prices are typical city retail,
        and fridge waste is a rough share. Replace them with your own numbers after the January trials. The calculator
        assumes ₹55 of power per kg of fresh load; change it above once the supplier gives you the real figure.
      </Note>

      <H3>What the picker shows</H3>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card accent="green" title="Meals and fruit win in India" body="Quick meals undercut the pouches on the shelf at ₹79-139 and still earn about ₹1,000-2,500 a batch. Fruit earns ₹2,000-4,400 a batch; mango and strawberry come within 1.2× of fresh, while pomegranate and banana bites earn the most per batch." />
        <Card accent="blue" title="Herbs and paneer sell on convenience" body="Paneer comes out near the fresh price once fridge waste is counted. Coriander and mint cost about 1.5× fresh - an easy sell in summer and monsoon price spikes, for busy homes, and abroad where fresh herbs are dear." />
        <Card accent="pink" title="Watery basics need bulk or export" body="Tomato and palak are 93-94% water, so a sachet needs a lot of fresh produce and power. Sell them in 1 kg bags to kitchens, or abroad." />
      </div>

      <H3>The pack: use one, store the rest</H3>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {PACK.map((p) => (
          <div key={p.title} className="rounded-2xl border border-border bg-surface-raised p-7">
            <h4 className="font-display text-[19px] font-bold" style={{ color: A[p.accent] }}>{p.title}</h4>
            <div className="mt-4"><List items={p.items} accent={p.accent} /></div>
          </div>
        ))}
      </div>
      <Note>Start with a contract sachet packer; buy a multi-track sachet machine only when volumes justify it.</Note>

      <H3>Taste SOP: the same taste in every pack</H3>
      <Lede>Consistency is what brings people back. Every batch follows the same eleven steps, recorded on one sheet.</Lede>
      <Table head={["Step", "What to do", "Check"]} rows={SOP.map((s) => [s.step, s.what, s.check])} />

      <H3>Price bands that make people switch</H3>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PRICE_RULES.map((r) => <Card key={r.title} accent={r.accent} title={r.title} body={r.body} />)}
      </div>
    </section>
  );
}
