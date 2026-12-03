import type { Metadata } from "next";
import { FreezeDryCalculator } from "@/components/FreezeDryCalculator";

// Freeze-dried food business plan and go-to-market (owner, 2026-12-03): Nishant and Niteesh Gupta are starting with a
// 10 kg machine and want a Rs 1 crore business by the end of 2027. Shared by link only: not in the menu or the sitemap,
// and noindex. Prices are public listings seen on 3 December 2026 (sources at the end); everything else is a planning
// assumption, labelled as one, to be replaced with their own trial-batch numbers.
export const metadata: Metadata = {
  title: "Freeze-Dried Business Plan — Quintessence Analytics",
  description:
    "From one 10 kg freeze dryer to a ₹1 crore run rate by December 2027: which products, which buyers, where to sell, unit costs, month-by-month plan and the rules that keep quality high.",
  robots: { index: false, follow: false },
};

const A = { pink: "var(--pink)", blue: "var(--blue)", green: "var(--green)" } as const;
type Accent = keyof typeof A;

function Eyebrow({ children, accent }: { children: React.ReactNode; accent: Accent }) {
  return <span className="text-[15px] font-semibold uppercase tracking-wide" style={{ color: A[accent] }}>{children}</span>;
}
function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-3 max-w-3xl font-display text-[30px] font-bold leading-tight text-text-primary [text-wrap:balance]">{children}</h2>;
}
function Lede({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-text-secondary">{children}</p>;
}
function Dot({ accent }: { accent: Accent }) {
  return <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: A[accent] }} aria-hidden />;
}
function List({ items, accent }: { items: string[]; accent: Accent }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((p) => (
        <li key={p} className="flex gap-2.5 text-[14.5px] leading-relaxed text-text-primary"><Dot accent={accent} />{p}</li>
      ))}
    </ul>
  );
}
function Table({ head, rows, firstBold = true }: { head: string[]; rows: (string | React.ReactNode)[][]; firstBold?: boolean }) {
  const wide = head.length > 2
  return (
    <div className="mt-8 min-w-0 overflow-x-auto rounded-2xl border border-border">
      <table className={`w-full ${wide ? "min-w-[640px]" : ""} border-collapse text-left text-[14px]`}>
        <thead>
          <tr className="bg-surface">
            {head.map((h) => <th key={h} className="border-b border-border px-4 py-3 text-[12px] font-semibold uppercase tracking-wide text-text-muted">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border last:border-0 align-top">
              {r.map((c, j) => <td key={j} className={`px-4 py-3 leading-relaxed ${j === 0 && firstBold ? "font-semibold text-text-primary" : "text-text-secondary"}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Content ─────────────────────────────────────────────────────────────────

const INSIGHTS: { title: string; body: string; accent: Accent }[] = [
  { title: "Capacity is the limit, not demand", body: "A 10 kg machine finishes about one batch a day. Choose products by profit per batch, not margin % - a batch of pet treats earns about twice a batch of fruit in the same 24 hours.", accent: "pink" },
  { title: "Bank the seasons", body: "Freeze-dried food keeps 12-24 months in the right pouch. Buy Alphonso and Kesar mango, sitaphal, jamun, litchi and strawberry at peak season when they are cheapest, dry them, and sell all year when nobody else has them.", accent: "blue" },
  { title: "Indian fruit is the moat", body: "Imported-style strawberry and blueberry is a commodity sold in bulk at ₹2,400-3,600/kg. Chikoo, jackfruit, sitaphal, jamun and Alphonso are hard to copy, tell a story, and travel well to NRI buyers abroad.", accent: "green" },
  { title: "B2B pays the bills, D2C builds the brand", body: "Bakeries, ice-cream parlours, cafés, bars, trek operators and gift-box makers buy every month, in bulk, with no ad spend. Use them for cash flow while the consumer brand grows.", accent: "pink" },
  { title: "The 10 kg machine is the lab", body: "One 10 kg machine tops out around ₹1.4 lakh of sales a month. Its job is to find your 3 winning products and 20 repeat buyers; the ₹1 crore comes from a 50 kg machine added in July 2027.", accent: "blue" },
  { title: "Humidity kills more batches than anything else", body: "Freeze-dried food pulls moisture from the air within minutes. A dry packing room, nitrogen-flushed foil pouches and an oxygen absorber decide whether it stays crunchy for a year or goes soft in a week.", accent: "green" },
];

const PRODUCTS: { name: string; tag: string; accent: Accent; verdict: string; points: string[] }[] = [
  {
    name: "Indian fruit snacks", tag: "Hero line · D2C, gifting, kids", accent: "pink", verdict: "Start here",
    points: ["Alphonso mango, chikoo, jackfruit, sitaphal, strawberry (Dec-Mar), pineapple, guava", "20 g pouch at ₹149 MRP; 6-pack and gift tin", "Kids' lunchbox, office snack, travel, Diwali boxes"],
  },
  {
    name: "Fruit powders & inclusions", tag: "B2B · steady cash", accent: "blue", verdict: "Start here",
    points: ["Mango, sitaphal, strawberry, beetroot, jamun powders and crumbs", "250 g and 1 kg packs for bakeries, ice-cream, smoothie bars, cocktail bars", "No ad spend: sell door to door with samples"],
  },
  {
    name: "Ready-to-eat Indian meals", tag: "Trekkers, students, travellers, NRIs", accent: "green", verdict: "Start here",
    points: ["Dal khichdi, poha, upma, rajma-chawal, veg pulao - add hot water, ready in 5 minutes", "60 g single-serve pouch at ₹149-169 (benchmark: Bowlful ₹169)", "Trek operators, hostels, defence canteens, NRI students abroad"],
  },
  {
    name: "Pet treats", tag: "Highest profit per batch", accent: "pink", verdict: "Machine 2 only",
    points: ["Single-ingredient chicken breast, fish, liver bites", "50 g at ₹299 (benchmark: 35 g at ₹197)", "Run on a separate machine so your food line stays 100% vegetarian"],
  },
  {
    name: "Contract drying (job work)", tag: "Fills empty machine time", accent: "blue", verdict: "From month 2",
    points: ["Dry other people's product for a fee: home brands, Ayurveda and herbal makers, cloud kitchens, cake decorators", "No stock risk, no marketing; charge per kg of fresh load", "Fill gaps between your own batches"],
  },
  {
    name: "Tests worth one batch each", tag: "Cheap experiments", accent: "green", verdict: "Test",
    points: ["Paneer and curd cubes for trekkers and the army", "Bridal bouquet preservation (wedding season Nov-Feb) - a premium service on a separate machine", "Smoothie packs (fruit + curd) for gyms and cafés"],
  },
];

const AVOID: { what: string; why: string }[] = [
  { what: "Imported berries as your main line", why: "Blueberry and raspberry fruit is expensive and the dried product is already sold in bulk cheaply - you would be in a price war on day one." },
  { what: "Breast milk powder", why: "FSSAI's 2024 advisory warns against commercial sale of human milk. The legal and medical risk is too high for a new brand." },
  { what: "Syrup sweets and ghee-heavy dishes", why: "Gulab jamun in syrup won't dry properly, and high-fat food goes rancid. Choose low-fat, low-syrup recipes." },
  { what: "Instant coffee", why: "Needs an extraction plant first; the machine alone can't compete with the big brands." },
  { what: "Quick-commerce apps before ₹5 lakh a month", why: "Fees, listing charges and slow payments eat the margin before you have volume. Go there in late 2027." },
  { what: "Health claims", why: "No \"boosts immunity\" or \"cures\" wording - FSSAI labelling rules. Say what it is: real fruit, nothing added." },
];

const UNIT: (string | React.ReactNode)[][] = [
  ["Fruit snack (20 g)", "~1.2 kg → 60 packs", "₹1,800", "₹720", "₹550", "₹105", "₹6,300", "₹3,230"],
  ["Ready meal (60 g)", "~3.0 kg → 50 pouches", "₹900", "₹750", "₹550", "₹120", "₹6,000", "₹3,800"],
  ["Fruit powder (bulk)", "~1.5 kg (from pulp)", "₹1,200", "₹150", "₹550", "₹3,000/kg", "₹4,500", "₹2,600"],
  ["Contract drying", "Customer's product", "—", "—", "₹550", "₹350/kg fresh*", "₹3,500", "₹2,950"],
  ["Pet treat (50 g)", "~2.6 kg → 52 packs", "₹3,300", "₹620", "₹550", "₹210", "₹10,900", "₹6,450"],
];

const COSTS_PACK: (string | React.ReactNode)[][] = [
  ["Fruit (12 kg whole → 10 kg cut → 1.2 kg dried, ÷ 60)", "₹30"],
  ["Foil pouch with zip + nitrogen + oxygen absorber + label", "₹12"],
  ["Electricity (~60 kWh × ₹9 per batch, ÷ 60)", "₹9"],
  ["Labour and packing room (₹30,000 a month ÷ ~1,500 packs)", "₹20"],
  ["Shipping & marketing share (D2C average)", "₹25-35"],
  [<b key="t" className="text-text-primary">Full cost per pack</b>, <b key="v" className="text-text-primary">≈ ₹96-106</b>],
  ["Sells at", "₹149 MRP on your site · ~₹95 net on Amazon · ₹100 to a shop"],
];

const CHANNELS: { channel: string; who: string; keep: string; when: string }[] = [
  { channel: "B2B direct", who: "Bakeries, ice-cream parlours, cafés, cocktail bars, cloud kitchens, gym cafés, hotels", keep: "~100% (bulk packs, no middleman)", when: "From February" },
  { channel: "Trek & travel operators", who: "Himalayan trek companies, adventure clubs, college hostels, defence canteens", keep: "~80% (operator discount)", when: "Before the Apr-Jun and Sep-Oct trek seasons" },
  { channel: "Your own website + Instagram", who: "Parents, office-goers, gym-goers, gift buyers", keep: "~75% after shipping and ads", when: "From February" },
  { channel: "Amazon", who: "Search buyers across India; discovery", keep: "~60-65% after fees", when: "From March, 6 best SKUs" },
  { channel: "Corporate Diwali gifting", who: "HR and admin teams of local companies, gift-hamper makers", keep: "~85% (₹999-2,499 boxes)", when: "Samples in Aug-Sep, orders close early Oct" },
  { channel: "Gourmet & organic stores", who: "Premium grocery and health-food stores in your city", keep: "~60-70%", when: "From June, with proven sellers" },
  { channel: "Quick commerce", who: "Blinkit, Zepto, Instamart in 1-2 cities", keep: "~50-55%", when: "Only after ₹5 lakh a month (late 2027)" },
  { channel: "NRI export", who: "Indians in the UK, US, Gulf, Australia - Indian fruit and meals", keep: "High, needs export registration", when: "2028" },
];

const SETUP: { item: string; cost: string }[] = [
  { item: "10 kg freeze dryer (listings ₹3-7 lakh + 18% GST)", cost: "₹5.0-6.0 lakh" },
  { item: "Deep freezer (−25 °C) to pre-freeze trays and shorten each cycle", cost: "₹40,000" },
  { item: "Nitrogen-flush band sealer, vacuum sealer, weighing scales", cost: "₹50,000" },
  { item: "Slicer / dicer, SS tables, trays, crates, knives", cost: "₹50,000" },
  { item: "Packing room: AC + dehumidifier (keep humidity under 35%)", cost: "₹60,000" },
  { item: "Voltage stabiliser + power backup plan (a cut mid-cycle can spoil a batch)", cost: "₹50,000" },
  { item: "Licences, trademark, shelf-life and nutrition tests (NABL lab)", cost: "₹60,000" },
  { item: "Brand name, logo, pouch design, website", cost: "₹75,000" },
  { item: "First stock of pouches, absorbers, labels, gift tins", cost: "₹75,000" },
  { item: "Working capital + marketing for the first 4 months", cost: "₹3.5 lakh" },
];

const MONTHS: { m: string; rev: string; focus: string; accent: Accent }[] = [
  { m: "Dec 2026", rev: "—", focus: "Form the LLP and sign the partner agreement; GST, Udyam, FSSAI state licence, trademark. Apply for the PMFME 35% subsidy. Order the machine.", accent: "pink" },
  { m: "Jan 2027", rev: "—", focus: "Install. 30-40 trial batches: measure cycle time, yield and power for every product. Shelf-life and nutrition tests. Pouch supplier. Strawberry season - first stock.", accent: "pink" },
  { m: "Feb", rev: "₹0.4 lakh", focus: "Soft launch: 6 SKUs, website, Instagram. Sample 40 local businesses. First job-work customers.", accent: "blue" },
  { m: "Mar", rev: "₹1.0 lakh", focus: "Amazon live. 10 repeat B2B accounts. Pitch trek operators for the April season.", accent: "blue" },
  { m: "Apr", rev: "₹1.4 lakh", focus: "Machine 1 near full. Mango season starts: bank Alphonso and Kesar. Trek meals shipping.", accent: "blue" },
  { m: "May", rev: "₹1.6 lakh", focus: "Gate check (below). Order the 50 kg machine with the PMFME loan. Mango powder for ice-cream parlours.", accent: "green" },
  { m: "Jun", rev: "₹1.8 lakh", focus: "Kids' lunchbox range for school reopening. Gourmet store listings. Hire a third helper.", accent: "green" },
  { m: "Jul", rev: "₹2.5 lakh", focus: "50 kg machine live (veg). 10 kg machine moves to pet treats - separate line.", accent: "green" },
  { m: "Aug", rev: "₹3.8 lakh", focus: "Diwali gift-box samples to 60 companies and 10 hamper makers. Pet treats to pet stores and online.", accent: "pink" },
  { m: "Sep", rev: "₹5.0 lakh", focus: "Gifting orders lock in. Autumn trek season. Bulk powder contracts.", accent: "pink" },
  { m: "Oct", rev: "₹7.5 lakh", focus: "Diwali peak - both machines 24/7, gift boxes shipped.", accent: "blue" },
  { m: "Nov", rev: "₹9.0 lakh", focus: "Wedding season: return gifts, bouquet preservation test. Quick commerce in one city.", accent: "blue" },
  { m: "Dec 2027", rev: "₹9.0 lakh", focus: "₹1.08 Cr annual run rate. Plan 2028: second 50 kg machine, NRI export.", accent: "green" },
];

const GATES: { gate: string; test: string }[] = [
  { gate: "Before buying the 50 kg machine (May)", test: "10 kg machine ≥ 80% booked for 6 weeks · ≥ ₹1.4 lakh sales a month · ≥ 15 repeat B2B buyers · 3 products with repeat orders" },
  { gate: "Before spending on ads", test: "Website repeat rate ≥ 25% within 60 days · cost to win a customer under ₹250" },
  { gate: "Before quick commerce", test: "≥ ₹5 lakh sales a month · 2 SKUs that sell without discounts" },
  { gate: "If a product fails", test: "Under 10 repeat orders in 8 weeks → drop it and give its batches to a winner" },
];

const QUALITY: string[] = [
  "Pack within minutes of the cycle ending, in a room under 35% humidity",
  "Aluminium-foil laminated pouches, nitrogen-flushed, with an oxygen absorber - never clear pouches for long shelf life",
  "Pre-freeze trays in the deep freezer overnight: shorter cycles, more batches a month",
  "Even slices (8-10 mm) and an even tray load - thick pieces stay wet in the centre",
  "Keep vegetarian and non-vegetarian on separate machines and in separate areas, always",
  "A batch record for every run: product, weights in and out, cycle time, power, packer, date",
  "Shelf-life tests at an NABL lab before launch; re-test any new product",
  "A stabiliser and a plan for power cuts; log every cut and check the batch",
];

const LEGAL: { item: string; note: string }[] = [
  { item: "Business entity", note: "An LLP is simple and protects both partners. Write down: capital from each, profit share, roles, who decides what, vesting, and what happens if one of you leaves." },
  { item: "FSSAI", note: "Basic registration covers turnover under ₹12 lakh; you are planning ₹1 Cr, so take the state licence from the start." },
  { item: "GST & Udyam", note: "GST registration (needed for Amazon and B2B invoices) and Udyam MSME registration (needed for PMFME and bank loans)." },
  { item: "PMFME subsidy", note: "35% of eligible machinery cost, up to ₹10 lakh per unit, linked to a bank loan. Apply on pmfme.mofpi.gov.in; confirm with the district resource person that the freeze dryer qualifies before ordering." },
  { item: "Labels", note: "FSSAI and Legal Metrology: product name, ingredients, nutrition, net weight, MRP, best before, batch, FSSAI number, veg/non-veg mark, customer-care contact." },
  { item: "Trademark", note: "File the brand name in class 29/30 (and 31 for pet treats) before you print packaging." },
];

const ROLES: { area: string; a: string; b: string }[] = [
  { area: "Production & quality", a: "Owns", b: "Backup" },
  { area: "Licences, testing, compliance", a: "Owns", b: "—" },
  { area: "Buying fruit & season planning", a: "Owns", b: "Joins" },
  { area: "B2B sales (cafés, bakeries, trek operators)", a: "Joins", b: "Owns" },
  { area: "Brand, website, Instagram, Amazon", a: "—", b: "Owns" },
  { area: "Corporate gifting", a: "Joins", b: "Owns" },
  { area: "Money: accounts, GST, cash flow", a: "Owns", b: "Reviews monthly" },
];

const KPIS: { k: string; target: string }[] = [
  { k: "Batches per machine per month", target: "≥ 25" },
  { k: "Profit per batch (after raw material, pack, power)", target: "≥ ₹3,500" },
  { k: "Repeat B2B buyers", target: "15 by June · 40 by December" },
  { k: "Website repeat rate (60 days)", target: "≥ 25%" },
  { k: "Cost to win a customer", target: "≤ ₹250" },
  { k: "Complaints about softness / moisture", target: "< 1% of orders" },
];

const RISKS: { risk: string; fix: string }[] = [
  { risk: "Freeze-dried food is still niche in India", fix: "Lead with B2B and gifting, where buyers already understand the value; show the crunch and the rehydration in short videos." },
  { risk: "Price-sensitive buyers", fix: "Small packs (₹49-149), value tins for gifting, bulk packs for businesses." },
  { risk: "Fruit prices swing", fix: "Bank fruit in season; keep 3-4 fruits so you can switch." },
  { risk: "Power cuts", fix: "Stabiliser, a backup plan, and cycles timed to the most reliable hours." },
  { risk: "Copycats", fix: "Indian fruit and recipes, a trademarked brand, B2B relationships and speed." },
  { risk: "Cash locked in stock", fix: "Produce to order for B2B; keep D2C stock to 6 weeks; contract drying for steady cash." },
];

const SOURCES: { label: string; url: string }[] = [
  { label: "10 kg freeze dryer listings, Tradeindia", url: "https://www.tradeindia.com/products/freeze-dryer-3386435.html" },
  { label: "Freeze dryer listings incl. 10 kg and 50 kg, IndiaMART", url: "https://m.indiamart.com/impcat/freeze-dryers.html" },
  { label: "Freeze dryer price ranges, Bajaj Finserv (Feb 2026)", url: "https://www.bajajfinserv.in/freeze-dryer" },
  { label: "Aum Fresh freeze-dried strawberry 25 g, Flipkart", url: "https://www.flipkart.com/aum-fresh-freeze-dried-strawberry-ready-eat-snack-strawberries/p/itm2a438ec380c7c" },
  { label: "Bulk freeze-dried strawberry, IndiaMART", url: "https://m.indiamart.com/impcat/dried-strawberries.html" },
  { label: "Bowlful dal khichdi freeze-dried 60 g, BigBasket", url: "https://www.bigbasket.com/pd/40369028/bowlful-dal-khichdi-ready-to-eat-freeze-dried-60-g-pouch/" },
  { label: "Chip Chop freeze-dried chicken treat 35 g, Pawrulz", url: "https://pawrulz.com/chip-chop-freeze-dried-chicken-breast-treat-for-dogs-highly-nutritional-and-digestible-snack-no-artificial-flavor-nutritional-snack-35gm" },
  { label: "The Moon Store freeze-dried mango and strawberry, Indian Retailer", url: "https://www.indianretailer.com/news/retail-india-news-moon-store-unveils-freeze-dried-mango-and-strawberry-fruit-flavors" },
  { label: "Freeze-dried food startups in India's ready-to-eat space, Whalesbook", url: "https://www.whalesbook.com/news/English/consumer-products/Freeze-Dried-Food-Startups-New-Competition-in-Indias-Ready-to-Eat-Space/6a2d71f4d017fdb509963ec5" },
  { label: "PMFME scheme, Ministry of Food Processing Industries (PIB)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2220061" },
  { label: "Freeze dryer energy and cycle times", url: "https://solartechonline.com/blog/how-much-electricity-does-freeze-dryer-use/" },
];

// ── Page ────────────────────────────────────────────────────────────────────

export default function FreezeDriedPlanPage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <Eyebrow accent="pink">Business plan & go-to-market</Eyebrow>
        <h1 className="mt-4 max-w-4xl font-display text-[42px] font-bold leading-[1.1] text-text-primary [text-wrap:balance]">
          From one 10 kg freeze dryer to a <span style={{ color: A.blue }}>₹1 crore</span> business by{" "}
          <span style={{ color: A.green }}>December 2027</span>
        </h1>
        <p className="mt-5 max-w-3xl text-[18px] leading-relaxed text-text-secondary">
          A plan for Nishant and Niteesh Gupta: what to make, who to sell to, where to sell, what each pack costs, and
          what to do month by month - so the first machine teaches you the market and the second one builds the business.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#money" className="rounded-full px-6 py-3 text-[14px] font-semibold text-white transition-transform hover:scale-[1.02]" style={{ background: A.pink }}>The numbers</a>
          <a href="#plan" className="rounded-full border border-border px-6 py-3 text-[14px] font-semibold text-text-primary hover:border-pink">Month-by-month plan</a>
        </div>
        <p className="mt-6 text-[13px] text-text-muted">Prepared 3 December 2026 · Prices are public listings seen that day; every other figure is a planning assumption - replace it with your own trial-batch numbers in January.</p>
      </section>

      {/* At a glance */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "₹1.08 Cr", v: "annual run rate in December 2027 (₹9 lakh a month)", accent: "blue" as Accent },
            { k: "≈ ₹43 lakh", v: "total sales in calendar 2027 - the ramp year", accent: "pink" as Accent },
            { k: "2 machines", v: "10 kg now, 50 kg from July 2027 (35% PMFME subsidy)", accent: "green" as Accent },
            { k: "≈ ₹14 lakh", v: "to start: machine, packing room, licences, brand, 4 months' working capital", accent: "blue" as Accent },
          ].map((x) => (
            <div key={x.k} className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-display text-[30px] font-bold" style={{ color: A[x.accent] }}>{x.k}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-text-secondary">{x.v}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-text-muted">
          &ldquo;₹1 crore by end of 2027&rdquo; here means selling at a rate of ₹1 crore a year by December 2027. Total sales
          inside 2027 will be lower because the first half is the learning and ramp-up period.
        </p>
      </section>

      {/* Insights */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Eyebrow accent="blue">What matters most</Eyebrow>
        <H2>Six insights the <span style={{ color: A.blue }}>whole plan is built on</span></H2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INSIGHTS.map((x, i) => (
            <div key={x.title} className="rounded-2xl border border-border bg-surface-raised p-7">
              <p className="font-display text-[14px] font-bold" style={{ color: A[x.accent] }}>0{i + 1}</p>
              <h3 className="mt-2 font-display text-[19px] font-bold text-text-primary">{x.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-text-secondary">{x.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Eyebrow accent="green">Which products</Eyebrow>
        <H2>Three lines to start, <span style={{ color: A.green }}>two to add</span>, a few cheap tests</H2>
        <Lede>Each line has a different buyer, so a slow month in one is covered by another. Everything on machine 1 stays vegetarian.</Lede>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <div key={p.name} className="flex flex-col rounded-2xl border border-border bg-surface-raised p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-wide" style={{ color: A[p.accent] }}>{p.tag}</span>
                <span className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide" style={{ color: A[p.accent], background: `color-mix(in srgb, ${A[p.accent]} 14%, transparent)` }}>{p.verdict}</span>
              </div>
              <h3 className="mt-2 font-display text-[21px] font-bold text-text-primary">{p.name}</h3>
              <div className="mt-4"><List items={p.points} accent={p.accent} /></div>
            </div>
          ))}
        </div>
        <h3 className="mt-14 font-display text-[22px] font-bold text-text-primary">What not to do</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {AVOID.map((x) => (
            <div key={x.what} className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-[15px] font-semibold" style={{ color: A.pink }}>{x.what}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-text-secondary">{x.why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Unit economics */}
      <section id="money" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
        <Eyebrow accent="pink">Unit cost & profit</Eyebrow>
        <H2>What one batch earns - <span style={{ color: A.pink }}>the number that decides everything</span></H2>
        <Lede>
          One batch = 10 kg of fresh load, about 24 hours. Fruit is ~85% water, cooked meals ~70%, chicken ~74%, so the
          same batch gives very different amounts to sell. Net price is what reaches you after the channel takes its share.
        </Lede>
        <Table
          head={["Product", "Dry output per batch", "Raw material", "Packing", "Power", "Net price", "Sales per batch", "Profit per batch"]}
          rows={UNIT}
        />
        <p className="mt-3 text-[13px] text-text-muted">* No public rate for contract drying exists - ask 3 local freeze-drying units for quotes. Power assumes ~60 kWh a batch at ₹9; get the real figure from the supplier. Profit per batch is before rent, salaries and marketing.</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="font-display text-[22px] font-bold text-text-primary">One 20 g mango pack, costed</h3>
            <Table head={["Cost item", "Per pack"]} rows={COSTS_PACK} />
          </div>
          <div>
            <h3 className="font-display text-[22px] font-bold text-text-primary">What one 10 kg machine can do</h3>
            <div className="mt-8 grid gap-4 rounded-2xl border border-border bg-surface p-6 text-[14.5px] leading-relaxed text-text-secondary">
              <p>A full month on machine 1: <b className="text-text-primary">8 fruit + 8 meal + 4 powder + 5 contract batches</b>.</p>
              <p>Sales ≈ <b style={{ color: A.blue }}>₹1.34 lakh</b> · profit after raw material, packing and power ≈ <b style={{ color: A.green }}>₹81,000</b>.</p>
              <p>Rent, two helpers, marketing and testing ≈ <b style={{ color: A.pink }}>₹90,000</b> a month.</p>
              <p className="text-text-primary">So one 10 kg machine, even fully booked, only about breaks even. It is the lab that proves the products and the buyers. The 50 kg machine - the same work, five times the output - is what makes the money.</p>
            </div>
          </div>
        </div>

        <h3 className="mt-14 font-display text-[22px] font-bold text-text-primary">Try the numbers yourself</h3>
        <div className="mt-6"><FreezeDryCalculator /></div>
      </section>

      {/* Where to sell */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Eyebrow accent="blue">Where to sell</Eyebrow>
        <H2>Eight channels, <span style={{ color: A.blue }}>opened in the right order</span></H2>
        <Lede>Start where the money is quick and the selling is face to face; add the expensive channels only once products are proven.</Lede>
        <Table head={["Channel", "Who buys", "What you keep", "When"]} rows={CHANNELS.map((c) => [c.channel, c.who, c.keep, c.when])} />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            { t: "The B2B sample run", a: "pink" as Accent, items: ["List 100 bakeries, ice-cream parlours, cafés and bars in your city", "Walk in with a 3-pouch sample kit and a price sheet", "Offer mango or strawberry powder for one signature dish or drink", "Follow up in 7 days; ask for a first 1 kg order"] },
            { t: "Instagram that sells", a: "blue" as Accent, items: ["Show the crunch, the snap and the 5-minute rehydration - the product is made for video", "Behind the scenes: mango season, the machine, the packing room", "Kids' lunchbox and trek-day content", "Gift boxes from August"] },
            { t: "Corporate Diwali", a: "green" as Accent, items: ["List 60 companies within 50 km: HR and admin heads", "Send a sample box in August with three price points: ₹999 / ₹1,499 / ₹2,499", "Custom sleeve with the company logo at 100+ boxes", "Lock orders by early October; deliver by the third week"] },
          ].map((b) => (
            <div key={b.t} className="rounded-2xl border border-border bg-surface-raised p-7">
              <h3 className="font-display text-[19px] font-bold" style={{ color: A[b.a] }}>{b.t}</h3>
              <div className="mt-4"><List items={b.items} accent={b.a} /></div>
            </div>
          ))}
        </div>
      </section>

      {/* Setup */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Eyebrow accent="green">Getting started</Eyebrow>
        <H2>What it costs to start: <span style={{ color: A.green }}>about ₹14 lakh</span></H2>
        <Lede>
          The machine is less than half of it. The packing room, testing and working capital decide whether the first
          batches sell. Before ordering, confirm with the supplier whether &ldquo;10 kg&rdquo; means fresh load per batch,
          and get the power rating, cycle time and condenser capacity in writing.
        </Lede>
        <Table head={["Item", "Budget"]} rows={SETUP.map((s) => [s.item, s.cost])} />
        <p className="mt-3 text-[13px] text-text-muted">The 50 kg machine in July: listings around ₹13 lakh + GST, plus about ₹3 lakh to enlarge the room. With the PMFME credit-linked subsidy (35%, up to ₹10 lakh) the net cost falls by roughly ₹5 lakh.</p>
      </section>

      {/* Month by month */}
      <section id="plan" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
        <Eyebrow accent="pink">Month by month</Eyebrow>
        <H2>December 2026 to December 2027</H2>
        <Lede>Sales figures are monthly targets. The seasons set the rhythm: strawberry Dec-Mar, mango Apr-Jun, trekking Apr-Jun and Sep-Oct, school reopening in June, Diwali in October, weddings Nov-Feb.</Lede>
        <div className="mt-10 grid gap-3">
          {MONTHS.map((x) => (
            <div key={x.m} className="grid gap-2 rounded-2xl border border-border bg-surface p-5 sm:grid-cols-[110px_120px_1fr] sm:items-baseline sm:gap-6">
              <p className="font-display text-[16px] font-bold" style={{ color: A[x.accent] }}>{x.m}</p>
              <p className="font-display text-[16px] font-bold text-text-primary">{x.rev}</p>
              <p className="text-[14.5px] leading-relaxed text-text-secondary">{x.focus}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-14 font-display text-[22px] font-bold text-text-primary">Decision gates - spend only when these are met</h3>
        <Table head={["Gate", "Test"]} rows={GATES.map((g) => [g.gate, g.test])} />
      </section>

      {/* Quality */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="min-w-0">
            <Eyebrow accent="blue">Quality</Eyebrow>
            <H2>Eight rules for <span style={{ color: A.blue }}>a crunch that lasts a year</span></H2>
            <div className="mt-8"><List items={QUALITY} accent="blue" /></div>
          </div>
          <div>
            <Eyebrow accent="green">Licences & paperwork</Eyebrow>
            <H2>Set up right <span style={{ color: A.green }}>from day one</span></H2>
            <div className="mt-8 grid gap-4">
              {LEGAL.map((l) => (
                <div key={l.item} className="rounded-2xl border border-border bg-surface p-5">
                  <p className="text-[15px] font-semibold text-text-primary">{l.item}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-text-secondary">{l.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Eyebrow accent="pink">Two partners</Eyebrow>
        <H2>One runs the kitchen, <span style={{ color: A.pink }}>one runs the market</span></H2>
        <Lede>A suggested split - decide together who is Partner A and who is Partner B. Both meet every Monday for 30 minutes on the numbers below.</Lede>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Table head={["Area", "Partner A (operations)", "Partner B (sales & brand)"]} rows={ROLES.map((r) => [r.area, r.a, r.b])} />
          <div className="min-w-0">
            <Table head={["Weekly number", "Target"]} rows={KPIS.map((k) => [k.k, k.target])} />
          </div>
        </div>
      </section>

      {/* Risks */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Eyebrow accent="blue">Risks</Eyebrow>
        <H2>What can go wrong, <span style={{ color: A.blue }}>and the answer to each</span></H2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {RISKS.map((r) => (
            <div key={r.risk} className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-[15px] font-semibold text-text-primary">{r.risk}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-text-secondary">{r.fix}</p>
            </div>
          ))}
        </div>
      </section>

      {/* First 30 days */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-border bg-surface-raised p-8">
          <Eyebrow accent="green">Start this week</Eyebrow>
          <h2 className="mt-3 font-display text-[26px] font-bold text-text-primary">The first ten actions</h2>
          <ol className="mt-6 grid gap-3 md:grid-cols-2">
            {[
              "Agree the partner split, capital and roles in writing",
              "Register the LLP; open the bank account",
              "Get written quotes from 3 machine suppliers (fresh load, kWh, cycle time, service)",
              "Meet the district PMFME resource person before ordering",
              "Apply for GST, Udyam and the FSSAI state licence",
              "Shortlist 3 brand names; check and file the trademark",
              "Find a pouch supplier: foil zip pouches, nitrogen flushing, oxygen absorbers",
              "Book an NABL lab for shelf-life and nutrition tests",
              "Line up strawberry supply for January trials",
              "List the first 100 B2B buyers in your city",
            ].map((t, i) => (
              <li key={t} className="flex gap-3 text-[14.5px] leading-relaxed text-text-primary">
                <span className="font-display font-bold" style={{ color: A.green }}>{i + 1}.</span>{t}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sources */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-display text-[18px] font-bold text-text-primary">Sources (public listings, 3 December 2026)</h2>
        <ul className="mt-4 grid gap-1.5 text-[13px]">
          {SOURCES.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-text-secondary underline decoration-border underline-offset-2 hover:text-text-primary">{s.label}</a></li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl text-[13px] leading-relaxed text-text-muted">Online prices change often and machine listings mix lab and food models - treat them as a starting point. Rules on FSSAI, labelling and PMFME should be confirmed with the authorities or a food-licensing consultant before you spend.</p>
      </section>
    </>
  );
}
