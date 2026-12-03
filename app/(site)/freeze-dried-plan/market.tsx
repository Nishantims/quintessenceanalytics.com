import { A, type Accent, Eyebrow, H2, H3, Lede, Note, List, Table, Card } from "./ui";

// Market, competition, consumers, scale and regulation sections of /freeze-dried-plan (owner, 2026-12-03: "include
// competition review, consumer preferences for India and abroad - mostly the Middle East - drivers, challenges,
// restraints, regulations, and where we can end up by 2028 and 2030"). Prices are listings seen on 3 December 2026;
// AED and USD are converted at about ₹24 and ₹88. Scale figures are our own scenarios, not forecasts from a source.

// ── Market ──────────────────────────────────────────────────────────────────

const SNAPSHOT: { k: string; v: string; accent: Accent }[] = [
  { k: "≈ $109 M → $315 M", v: "India's freeze-dried food market, 2025 → 2033 - a third-party estimate quoted in the press (≈ 14% a year)", accent: "blue" },
  { k: "₹64,000 Cr", v: "quick-commerce sales in India in 2025, reported heading for ₹1 lakh Cr by 2030 - the main discovery shelf for new snacks in metros", accent: "pink" },
  { k: "3.4 M + 2.6 M", v: "Indians living in the UAE and Saudi Arabia (MEA) - the largest Indian communities abroad after the US", accent: "green" },
  { k: "4.7 bn views", v: "for #freezedriedcandy on TikTok; global candy makers launched freeze-dried lines in 2024-25", accent: "blue" },
];

const DROC: { title: string; accent: Accent; items: string[] }[] = [
  {
    title: "Drivers", accent: "green", items: [
      "Clean-label snacking: buyers in India and the Gulf read labels and avoid added sugar - freeze-dried fruit is one ingredient, nothing added",
      "Quick commerce and Amazon put a new brand in front of metro buyers within weeks",
      "Over 35 million overseas Indians who want the taste of home: Alphonso, chikoo, khichdi, poha",
      "Travel, trekking, hostels and long work hours: meals that need only hot water",
      "Social-media novelty: the crunch, the colour and freeze-dried candy videos sell the product for you",
      "Government support: PMFME pays 35% of machinery cost (up to ₹10 lakh) for micro food units",
      "Seasonal gluts: fruit is cheapest exactly when you want to stock up",
    ],
  },
  {
    title: "Challenges", accent: "pink", items: [
      "Price: ₹149 for 20 g looks expensive next to a ₹20 chips packet; the value has to be explained",
      "Awareness: most Indian buyers have never eaten freeze-dried food",
      "Slow, capital-heavy production: one batch a day per machine, and power is a real cost",
      "Moisture: foil pouches, nitrogen and absorbers are not optional, and they cost money",
      "Funded competitors are already on quick commerce and Amazon (see below)",
      "Cheap bulk freeze-dried fruit (₹2,400-3,600/kg) sets a low price floor for B2B",
    ],
  },
  {
    title: "Restraints", accent: "blue", items: [
      "Power cuts and voltage swings can spoil a batch mid-cycle",
      "Seasonal raw material: each fruit is cheap for only 6-10 weeks a year",
      "Export registration takes months: product registration through a UAE or Saudi importer, Arabic labels, halal for anything of animal origin",
      "Quick-commerce and modern-trade fees and 30-60 day payment cycles lock up cash",
      "Big retail and export buyers ask for food-safety certification (HACCP, ISO 22000 or FSSC 22000)",
    ],
  },
  {
    title: "Opportunities", accent: "green", items: [
      "Indian fruits few brands freeze-dry yet: sitaphal, jamun, Alphonso powders, jackfruit, litchi",
      "Dates and date-mango mixes for the Gulf, where dates are the heritage sweet",
      "Pet treats: few freeze-dried options in India, high profit per batch",
      "Corporate and wedding gifting: high value per order, booked weeks ahead",
      "Private label: make for other D2C brands and retail chains once you have certification",
      "Contract drying for herbal, nutraceutical and cloud-kitchen businesses",
    ],
  },
];

export function MarketSections() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <Eyebrow accent="blue">The market</Eyebrow>
      <H2>Small today, growing fast, <span style={{ color: A.blue }}>and still early</span></H2>
      <Lede>
        Freeze-dried food in India is a niche: a handful of brands, mostly online, mostly fruit and ready meals. That is
        the opportunity - and the warning. You will spend as much effort explaining the product as making it.
      </Lede>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SNAPSHOT.map((x) => (
          <div key={x.k} className="rounded-2xl border border-border bg-surface p-6">
            <p className="font-display text-[24px] font-bold" style={{ color: A[x.accent] }}>{x.k}</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-text-secondary">{x.v}</p>
          </div>
        ))}
      </div>
      <Note>Market-size figures are third-party estimates quoted in news reports; treat them as direction, not fact. Diaspora numbers are from India&apos;s Ministry of External Affairs.</Note>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {DROC.map((d) => (
          <div key={d.title} className="rounded-2xl border border-border bg-surface-raised p-7">
            <h3 className="font-display text-[20px] font-bold" style={{ color: A[d.accent] }}>{d.title}</h3>
            <div className="mt-4"><List items={d.items} accent={d.accent} /></div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Competition ─────────────────────────────────────────────────────────────

const COMP_FRUIT: (string | React.ReactNode)[][] = [
  ["The Moon Store", "Fruit: chikoo, pineapple, mango cubes, strawberry, blueberry bites", "₹149 (chikoo) to ₹599 (blueberry bites)", "Established D2C range; launched freeze-dried mango and strawberry with press coverage", "Indian fruits at ₹149 are already on the shelf - compete on season, region and B2B, not just on fruit"],
  ["Nothing But", "Mango, strawberry, banana, pineapple, mixed fruit", "Not published in sources", "Seed round from founders of Noise, DailyObjects, Innovist and Arata; expanding on quick commerce and marketplaces", "A funded rival is buying the quick-commerce shelf - don't fight there in 2027"],
  ["NaturDry", "Single fruits and combos", "₹149-229 single · ₹549-760 combos", "Own website and marketplaces", "₹149-229 is the accepted single-pack price band"],
  ["Freeter", "Single fruits, eight-fruit medley", "₹199 single · ₹999 medley", "Own website", "Variety packs and medleys sell at ₹999 - good for gifting"],
  ["FzyEzy", "Fruit and vegetable combos, powders", "₹599 (5) · ₹899 (8)", "Own website, some export listings", "Combos are the norm online"],
  ["Aum Fresh", "Strawberry, ready to eat", "₹252 for 25 g (≈ ₹10,000/kg)", "Flipkart, 1mg", "Premium per-gram pricing holds online"],
  ["Bulk suppliers (IndiaMART)", "Strawberry slices and cubes", "₹2,400-3,600 per kg", "B2B, pan-India delivery", "Your B2B price ceiling for common fruit - add value with Indian fruits"],
];

const COMP_MEALS: (string | React.ReactNode)[][] = [
  ["Bowlful", "Dal khichdi and other ready meals, 60 g", "₹169 MRP", "BigBasket and online", "The price anchor for a single-serve meal"],
  ["DryM Foods (Delhi)", "80+ products incl. toddler meals and snacks", "Varies", "Reported to have grown from a 10 kg pilot to about a tonne a day; ships globally to travellers, students and the diaspora", "Proof that this exact path - small machine to plant - works in India"],
  ["Spiceup Foods (Kolkata)", "30+ home-style freeze-dried meals", "Varies", "Pan-India delivery, bootstrapped", "Home-style regional meals are a real niche"],
  ["Maahudi, Mohsharad (Gujarat)", "Gujarati and Jain meals: dal fry, sabudana khichdi, dal dhokli", "₹155-250 a pack", "Wholesale and online", "Jain and regional recipes are a defensible corner"],
  ["The Cumin Club (US)", "5-minute Indian meals for the US", "$5.59-7 a meal", "Raised about $2.4-3.1 M; sold online and at Walmart", "Indian meals abroad sell at 3-4× Indian prices"],
];

const COMP_PET: (string | React.ReactNode)[][] = [
  ["Chip Chop", "Freeze-dried chicken breast, 35 g", "₹197 (MRP ₹246)", "Pan-India via pet stores and online", "≈ ₹5,600/kg - pet treats carry the best price per gram"],
  ["Heads Up For Tails", "Freeze-dried chicken & fish, chicken & cheese, 70 g", "Price not shown", "India's best-known pet brand has a freeze-dried line", "The category is real but thin - room for a focused brand"],
  ["Petlers", "Freeze-dried chicken treats", "Price not shown", "A buyer review notes such treats are rarely available in India", "Under-served demand"],
];

const COMP_ABROAD: (string | React.ReactNode)[][] = [
  ["UAE · La Lushe (Carrefour)", "Freeze-dried mango, 60 g", "AED 21.79 (≈ ₹520; ≈ ₹8,700/kg)", "Supermarket shelf", "Mango sells in UAE supermarkets at about Indian online prices - room for a premium Alphonso"],
  ["UAE · Madame Lyra's (Talabat)", "Freeze-dried mango chunks, 16 g", "AED 14.25 (≈ ₹340; ≈ ₹21,000/kg)", "Quick-delivery app", "Small premium packs earn 2× Indian prices per gram"],
  ["UAE · SNAACS", "Strawberry canister 28 g, raspberry 85 g", "AED 22.99 / 47.99", "Online", "Canisters and gift formats sell"],
  ["UAE · Yalla Yum (Dubai maker)", "Mango, strawberry, fig, black mulberry, custom mixes, 15 g", "Not shown", "Local maker, delivers across the UAE", "A local competitor - but no Indian fruits in its range"],
  ["US · Crispy Green", "Freeze-dried mango, 0.63 oz singles", "$9.99 for 4 (≈ ₹12,000/kg)", "Mainstream US grocery", "Freeze-dried fruit is mainstream in the US"],
  ["US · Good & Gather (Target)", "Freeze-dried mango slices, 3 oz", "$6.99 (≈ ₹7,200/kg)", "Store brand", "Store brands push prices down - sell the Indian story, not the commodity"],
];

export function CompetitionSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <Eyebrow accent="pink">Competition</Eyebrow>
      <H2>Who is already selling, <span style={{ color: A.pink }}>at what price, and how far they have got</span></H2>
      <Lede>
        Nobody owns this market yet. The brands below are mostly online, mostly fruit, and few publish sales. Where a
        brand has raised money or scaled production, it is noted; where we found no evidence of success, we say so.
      </Lede>
      <H3>India · fruit snacks</H3>
      <Table head={["Brand", "Products", "Price seen", "Traction (public evidence)", "What it means for us"]} rows={COMP_FRUIT} />
      <H3>India · ready meals</H3>
      <Table head={["Brand", "Products", "Price seen", "Traction (public evidence)", "What it means for us"]} rows={COMP_MEALS} />
      <H3>India · pet treats</H3>
      <Table head={["Brand", "Products", "Price seen", "Traction (public evidence)", "What it means for us"]} rows={COMP_PET} />
      <H3>Abroad · UAE and US shelves</H3>
      <Table head={["Brand", "Products", "Price seen", "Where", "What it means for us"]} rows={COMP_ABROAD} />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <Card accent="green" title="The gap in India" body="Everyone sells the same five fruits online. Almost nobody sells Indian-fruit powders to bakeries and ice-cream makers, regional and Jain meals to trekkers, or corporate gift boxes. Start where they aren't." />
        <Card accent="blue" title="The gap abroad" body="UAE shelves carry mango, strawberry and fig from global brands - but not Alphonso, chikoo, sitaphal or Indian meals, for 3.4 million Indians in the UAE alone." />
        <Card accent="pink" title="How to win" body="Indian fruit and recipes, a clear seasonal story, B2B relationships the online brands don't have, and gifting. Avoid a quick-commerce price war with funded brands in 2027." />
      </div>
      <Note>Prices are listings seen on 3 December 2026 and change often. Traction comes from press reports and public listings only; none of these brands publish audited sales.</Note>
    </section>
  );
}

// ── Consumers ───────────────────────────────────────────────────────────────

const CONSUMERS: (string | React.ReactNode)[][] = [
  ["India · metros", "Parents, office-goers, gym-goers, trekkers, gift buyers", "No added sugar, real crunch, Indian flavours, veg and Jain options, small packs to try", "₹49-199 packs · ₹999-2,499 gift boxes", "FSSAI number, green veg dot, one-line ingredient list, honest claims", "Mango, chikoo, strawberry, meals, gift tins"],
  ["India · tier-2 cities", "Families, students, gift buyers", "Value, familiar fruit, festive gifting", "₹49-99 packs", "Known retailer, clear MRP", "Small fruit packs, Diwali boxes"],
  ["UAE", "Indian and South Asian expats, Emiratis, Western expats, schools and offices", "Taste of home, sugar-free kids' snacks, premium gifting for Ramadan, Eid and Diwali, dates", "AED 14-22 for 15-60 g", "Arabic + English label, halal certificate for anything of animal origin, Dubai Municipality product registration", "Alphonso, date-mango mix, Indian meals, gift boxes"],
  ["Saudi Arabia", "2.6 M Indians, young health-conscious Saudis, families", "Halal, dates, family packs, clean label", "Similar to UAE", "SFDA registration, Arabic label identical to the English", "Dates and fruit, family packs (via a UAE or Saudi distributor)"],
  ["UK", "1.8 M people of Indian origin, students", "Indian meals, Alphonso, convenience", "Premium", "UK importer and English label with a UK address", "Meals, mango"],
  ["US", "About 5.4 M people of Indian origin, students, professionals", "5-minute Indian meals (The Cumin Club proves it), freeze-dried fruit is mainstream", "$5.59-7 a meal · $2.3-3.9 per oz of fruit", "FDA food-facility registration, an importer running FSVP, US nutrition panel", "Meals, mango"],
];

const PRIORITY: (string | React.ReactNode)[][] = [
  ["1 · UAE", "2028 Q1", "Largest Indian community in the Gulf, 3-4 hours by air, re-export hub for Qatar, Oman, Kuwait and Bahrain", "A UAE importer-distributor registers products; start with Indian supermarkets, gifting and online"],
  ["2 · UK", "2028 H2", "Big diaspora, English labels, strong online grocery", "Amazon UK or a UK importer of Indian food"],
  ["3 · Saudi Arabia", "2029", "Second-largest Indian community, big young market, but stricter registration", "Through the UAE distributor once SFDA registration is done"],
  ["4 · US", "2029", "Largest diaspora and mainstream freeze-dried demand, but long shipping and FSVP", "Amazon US or an Indian-food importer; FDA registration is free"],
  ["Later", "2030+", "Singapore, Australia, Canada", "Australia has strict biosecurity - check before shipping fruit"],
];

export function ConsumersSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <Eyebrow accent="green">Who buys, and what they want</Eyebrow>
      <H2>Consumer preferences in India, <span style={{ color: A.green }}>the Gulf and beyond</span></H2>
      <Lede>
        Two very different buyers: Indians at home who need convincing that a ₹149 pouch is worth it, and Indians abroad
        who already pay AED 14-22 for a small pack and miss Indian fruit. Win at home first, then follow the diaspora.
      </Lede>
      <Table head={["Market", "Who buys", "What they want", "Price they pay", "What earns trust", "Lead products"]} rows={CONSUMERS} />
      <H3>Export markets in order</H3>
      <Table head={["Country", "When", "Why", "How to enter"]} rows={PRIORITY} />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card accent="green" title="Gulf: lead with dates and Alphonso" body="Dates are the heritage sweet; Alphonso is the fruit every Indian family abroad misses. A date-mango gift tin fits both." />
        <Card accent="blue" title="Gulf: halal and Arabic first" body="Keep the export range vegetarian at first - plant-only products generally need no halal certificate, and labels go bilingual." />
        <Card accent="pink" title="Ramadan and Diwali peaks" body="Ramadan (late January-February 2028) and Diwali (October-November) are the two gifting seasons abroad. Book distributors 3 months ahead." />
        <Card accent="green" title="Students abroad" body="Indian students in the UK, US and Gulf want 5-minute home food - sell meal bundles before each academic term." />
      </div>
    </section>
  );
}

// ── Scale ───────────────────────────────────────────────────────────────────

const SCENARIOS: (string | React.ReactNode)[][] = [
  ["Conservative", "₹0.8 Cr", "₹1.5 Cr", "₹3-4 Cr", "India only; B2B, contract drying and gifting; two 50 kg machines; 8 people"],
  [<span key="b" style={{ color: A.blue }}>Base plan</span>, "₹1.08 Cr", "₹2.5-3 Cr", "₹8-12 Cr", "D2C + B2B + gifting + UAE and UK exports (25-30% of sales); 150-300 kg of fresh load a day; HACCP/ISO certified; 15-20 people"],
  [<span key="u" style={{ color: A.green }}>Upside</span>, "₹1.3 Cr", "₹4-5 Cr", "₹20-25 Cr", "A hero product on quick commerce, private label for a retail chain, GCC distribution; about a tonne a day (the scale DryM is reported to have reached); outside investment"],
];

const SCALE_PATH: { when: string; what: string; accent: Accent }[] = [
  { when: "2027", what: "10 kg + 50 kg machines · ₹1 Cr run rate · 3 winning products · 40 B2B buyers · brand known in your city", accent: "pink" },
  { when: "2028", what: "Second 50 kg machine (or one 100 kg) · HACCP / ISO 22000 · IEC + APEDA registration · UAE distributor and Dubai Municipality registration · UK on Amazon · first private-label contract · production manager hired", accent: "blue" },
  { when: "2029", what: "Own facility on industrial land (state industrial-policy subsidies) · first industrial dryer (100-300 kg a batch) · Saudi and US entry · term loan; optional angel round from consumer-brand founders", accent: "green" },
  { when: "2030", what: "150-300 kg of fresh load a day · ₹8-12 Cr · exports 25-30% · FSSC 22000 for big retail and export buyers · 3 product lines with national distribution", accent: "pink" },
];

export function ScaleSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <Eyebrow accent="green">Scalability</Eyebrow>
      <H2>Where this can be by <span style={{ color: A.blue }}>2028</span> and <span style={{ color: A.green }}>2030</span></H2>
      <Lede>
        Revenue follows capacity. At ₹550-700 of sales per kg of fresh load, ₹1 Cr needs about 18,000 kg a year (one 50 kg
        machine plus the 10 kg one); ₹10 Cr needs about 500-600 kg a day - an industrial dryer and a proper plant. Export
        raises sales per kg, because the same pouch sells for about twice as much in the Gulf.
      </Lede>
      <Table head={["Scenario", "Dec 2027 run rate", "2028 sales", "2030 sales", "What it takes"]} rows={SCENARIOS} />
      <Note>These are our planning scenarios, not forecasts from a source. Each step up should be taken only when the previous one is profitable and the decision gates are met.</Note>
      <div className="mt-10 grid gap-3">
        {SCALE_PATH.map((s) => (
          <div key={s.when} className="grid gap-2 rounded-2xl border border-border bg-surface p-5 sm:grid-cols-[100px_1fr] sm:gap-6">
            <p className="font-display text-[18px] font-bold" style={{ color: A[s.accent] }}>{s.when}</p>
            <p className="text-[14.5px] leading-relaxed text-text-secondary">{s.what}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <Card accent="blue" title="What makes it scale" body="One or two hero products with repeat buyers, a B2B base that orders every month, export prices, and certification that opens private label and retail chains." />
        <Card accent="pink" title="What stops it" body="Too many SKUs, stock that doesn't move, buying big machines before the small ones are full, and selling through channels whose fees eat the margin." />
        <Card accent="green" title="How to fund it" body="Profits and PMFME to ₹1 Cr; a bank term loan with state subsidy for the plant; outside money only if the upside path opens - and then from investors who know consumer brands." />
      </div>
    </section>
  );
}

// ── Regulation ──────────────────────────────────────────────────────────────

const REGS: (string | React.ReactNode)[][] = [
  ["India", "FSSAI state licence", "Needed above ₹12 lakh turnover - take it from day one. Exporting generally needs a central licence: confirm when you start exporting."],
  ["India", "Labelling and display", "FSSAI labelling regulations: name, ingredients, nutrition, allergens, veg/non-veg mark, FSSAI number, best before, batch. Legal Metrology: MRP, net quantity, maker's address, customer care."],
  ["India", "Claims", "\"No added sugar\", \"natural\", \"high protein\" must meet FSSAI's claims rules. No disease or immunity claims."],
  ["India", "Human milk", "FSSAI's advisory of 24 May 2024: processing or selling human milk is not permitted. Stay out."],
  ["India", "Pet treats", "Not licensed by FSSAI; Legal Metrology labelling applies and pet-food standards exist - check current rules before launch, and keep pet production separate."],
  ["India", "Business basics", "GST, Udyam (MSME), trademark, PMFME application through the district resource person."],
  ["Export", "IEC and APEDA", "Importer-Exporter Code from DGFT; APEDA registration (RCMC) for processed fruit and vegetable exports; a health certificate for each consignment."],
  ["UAE", "Product registration", "A UAE importer with a food licence registers each product through Dubai Municipality's food import system (federal ZAD portal); labels approved before shipping."],
  ["UAE", "Labels and halal", "Arabic + English label. Halal certificate from a UAE-approved certifier for meat, poultry and anything labelled halal - one more reason to start with vegetarian exports."],
  ["Saudi Arabia", "SFDA", "Importer and the foreign factory register with SFDA; products need SFDA registration numbers; Arabic label identical to the other language; halal certificate for animal-origin ingredients."],
  ["US", "FDA", "Free food-facility registration (renewed October-December of even years), prior notice for every shipment, and a US importer who runs the Foreign Supplier Verification Program; US nutrition panel."],
  ["Scale", "Certification", "HACCP first, then ISO 22000 or FSSC 22000 - asked for by retail chains, private-label clients and export buyers."],
];

export function RegulationSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <Eyebrow accent="blue">Regulations</Eyebrow>
      <H2>Every licence and rule, <span style={{ color: A.blue }}>in India and for export</span></H2>
      <Lede>Get India right in 2027; prepare export paperwork in late 2027 so the first UAE shipment can go in early 2028.</Lede>
      <Table head={["Where", "What", "What it means"]} rows={REGS} />
      <Note>Regulations change. Confirm each item with the authority or a food-licensing consultant before you spend - especially pet food, export licences and Gulf registration, which a distributor usually handles.</Note>
    </section>
  );
}

export const MARKET_SOURCES: { label: string; url: string }[] = [
  { label: "The Moon Store freeze-dried fruits", url: "https://www.themoonstore.in/collections/freeze-dried-fruits" },
  { label: "NaturDry freeze-dried fruit", url: "https://www.naturdryfoods.com/" },
  { label: "Freeter freeze-dried fruits", url: "https://freeterfoods.com/" },
  { label: "FzyEzy freeze-dried fruits and vegetables", url: "https://fzyezy.com/" },
  { label: "Nothing But seed funding, D2C Insider", url: "https://pulse.d2cinsider.com/nothing-but-raises-seed-funding-to-scale-healthy-snacking-across-quick-commerce-and-d2c-channels/" },
  { label: "DryM Foods profile, Global Spa", url: "https://globalspaonline.com/lifestyle/this-brand-is-reimagining-indian-food-for-a-life-on-the-move/" },
  { label: "Spiceup Foods", url: "https://spiceupfood.in/pages/career" },
  { label: "Maahudi Foods listings, IndiaMART", url: "https://m.indiamart.com/maahudifoods" },
  { label: "The Cumin Club review, The Takeout", url: "https://thetakeout.com/best-easy-weeknight-indian-food-cumin-club-instant-meal-1849794239" },
  { label: "The Cumin Club funding, CB Insights", url: "https://www.cbinsights.com/company/the-cumin-club" },
  { label: "HUFT freeze-dried dog treats", url: "https://headsupfortails.com/products/freeze-dried-chicken-fish-dog-treat" },
  { label: "La Lushe freeze-dried mango 60 g, Carrefour UAE", url: "https://www.carrefouruae.com/mafuae/en/fruit-sweet/la-lushe-freeze-dried-mango-60g/p/2252403" },
  { label: "Madame Lyra's freeze-dried mango 16 g, Talabat", url: "https://www.talabat.com/uae/talabat-mart/product/madame-lyras-freeze-dried-mango-chunks-16g/s/928079" },
  { label: "SNAACS freeze-dried fruit, UAE", url: "https://snaacs.ae/" },
  { label: "Yalla Yum freeze-dried fruit, Dubai", url: "https://www.yallayum.ae/shop" },
  { label: "Crispy Green mango, ShopRite", url: "https://www.shoprite.com/product/00185255000606" },
  { label: "Good & Gather freeze-dried mango, Target", url: "https://www.target.com/p/freeze-dried-mango-slices-1-5oz-good-gather-8482/-/A-54527734" },
  { label: "Population of overseas Indians, Ministry of External Affairs", url: "https://mea.gov.in/population-of-overseas-indians.htm" },
  { label: "Freeze-dried candy and TikTok, FoodNavigator", url: "https://www.foodnavigator.com/Article/2025/03/21/freeze-dried-candy-trend-grows-as-confectioners-embrace-texture-innovation-in-2025/" },
  { label: "FSSAI warning on sale of human milk, Business Today", url: "https://www.businesstoday.in/india/story/fssai-issues-warning-against-sale-of-human-milk-and-its-products-in-india-430942-2024-05-26" },
  { label: "UAE labelling requirements, US Commercial Service", url: "https://www.trade.gov/knowledge-product/united-arab-emirates-labelingmarking-requirements" },
  { label: "SFDA food clearance requirements", url: "https://sfda.gov.sa/sites/default/files/2025-04/ConditionsRequirementsFoodClearanceE.pdf" },
  { label: "Importing food into the US, FDA", url: "https://www.fda.gov/food/food-imports-exports/importing-food-products-united-states" },
];
