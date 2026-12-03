import { A, type Accent, Eyebrow, H2, H3, Lede, Note, List, Table, Card } from "./ui";

// "Indians always prefer fresh food" (owner, 2026-12-03: "our biggest challenge would be to spread awareness in India
// ... we need to answer this question clearly"). The answer: don't fight fresh, sell the moments when fresh fails,
// start with the households that feel those moments most, and let trial, gifting and word of mouth carry it further.

const ALREADY: { item: string; shows: string }[] = [
  { item: "Kasuri methi", shows: "Dried leaves are already in almost every Indian kitchen - because fresh methi is seasonal and spoils" },
  { item: "Jarred ginger-garlic paste", shows: "Households already trade a little \"fresh\" for no peeling and grinding" },
  { item: "Frozen peas and frozen snacks", shows: "Out-of-season vegetables bought without guilt" },
  { item: "Instant poha, upma and noodles", shows: "Breakfast in 3 minutes beats cooking from scratch on a weekday" },
  { item: "Tomato purée and ketchup", shows: "Tomatoes in a pack, bought when fresh ones are dear" },
  { item: "Milk powder and coconut powder", shows: "Dried versions trusted for specific uses" },
];

const MOMENTS: { moment: string; who: string; line: string; accent: Accent }[] = [
  { moment: "The fridge clean-out", who: "Every home", line: "Half the coriander bunch goes in the bin every week. One sachet at a time - nothing wasted.", accent: "green" },
  { moment: "The price spike", who: "Every home, June-September", line: "When coriander is ₹40 a bunch and tomatoes ₹100 a kg, the sachet is cheaper.", accent: "pink" },
  { moment: "The weekday rush", who: "Working couples, bachelors, PG and hostel students", line: "Dal, poha or upma in 5 minutes, without cooking a whole pot for one or two people.", accent: "blue" },
  { moment: "Out of season", who: "Families, gift buyers", line: "Alphonso in November, strawberry in July.", accent: "green" },
  { moment: "Away from home", who: "Travellers, trekkers, students moving abroad", line: "Home food in a backpack or a suitcase, no fridge needed.", accent: "pink" },
  { moment: "The lunchbox", who: "Parents of school children", line: "Real fruit instead of a packet of chips - no mess, no brown banana.", accent: "blue" },
];

const OBJECTIONS: (string | React.ReactNode)[][] = [
  ["\"Fresh is always better\"", "Agree. This is for when fresh has run out, gone bad or got expensive - not instead of your sabzi market.", "Never say \"better than fresh\". Say \"fresh, saved for later\""],
  ["\"It must have preservatives\"", "The ingredient list is one word: Coriander. The water is removed by freezing - nothing is added.", "One-line ingredient list on the front of the pack"],
  ["\"It won't taste the same\"", "Taste it. Coriander into hot dal, side by side with fresh, at a stall or a society event.", "Blind taste tests; people decide in 10 seconds"],
  ["\"It's expensive\"", "₹4-6 a sachet, used fully, against a bunch that is half thrown away. Price per use, not per gram.", "The \"waste calculator\" in every post and on the pack"],
  ["\"I don't know how to use it\"", "\"1 sachet = 1 tomato\" printed on it; a 20-second video behind the QR code.", "Recipes, not technology"],
  ["\"My mother won't allow it\"", "Start with the people who decide their own kitchen: young working couples, bachelors, students, new parents. Mothers meet it as a Diwali gift.", "Gifting reaches the households you can't sell to directly"],
  ["\"Packaged food is old food\"", "Show the date it was dried, the farm and the season on every sachet.", "Harvest-to-pack story, real photos of your kitchen"],
];

const WAVES: { when: string; who: string; how: string; accent: Accent }[] = [
  { when: "Wave 1 · Feb-Jun 2027", who: "People who already feel the pain: working couples, bachelors, PG and hostel students, trekkers, fitness buyers, cafés and bakeries", how: "Housing-society and office stalls with taste tests, ₹10 trial sachets, college and gym tie-ups, B2B sample kits, Instagram reels", accent: "blue" },
  { when: "Wave 2 · Jul-Dec 2027", who: "Their families and friends: parents, relatives, colleagues", how: "Diwali gift boxes, refer-a-friend packs, school lunchbox events, mom and home-cook creators, cloud-kitchen \"used by\" badges", accent: "green" },
  { when: "Wave 3 · 2028+", who: "The average urban household", how: "Quick commerce and kirana shelves with ₹10-49 packs, regional-language content, price-spike campaigns every monsoon", accent: "pink" },
];

const TACTICS: string[] = [
  "Call it by its use, not its technology: \"Instant Dhania\", \"Pocket Ginger-Garlic\", \"5-minute Khichdi\" - the words \"freeze-dried\" sound frozen and chemical to most buyers; explain it in one line on the back",
  "Lead with waste and price spikes, the two pains every Indian kitchen knows - not with nutrition claims",
  "₹10 trial sachets: India's sachet habit lowers the risk of trying to almost nothing",
  "Taste tests at housing societies on weekends, office cafeterias and colleges - one live demo converts more than a hundred ads",
  "Home-cook and mom creators with 10,000-50,000 followers using the sachets in everyday recipes",
  "Put it inside other people's orders: sample sachets with bakery, café and cloud-kitchen deliveries",
  "Diwali and wedding gift boxes carry the product into homes that would never buy it themselves",
  "WhatsApp groups of housing societies and parents: a recipe, a photo, a ₹10 offer",
  "Track trial-to-repeat for every product; under 20% repeat in 8 weeks means fix it or drop it",
];

export function AwarenessSection() {
  return (
    <section id="fresh" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
      <Eyebrow accent="pink">The biggest question</Eyebrow>
      <H2>&ldquo;Indians always prefer fresh food.&rdquo; <span style={{ color: A.pink }}>So how do we get into an Indian home?</span></H2>
      <Lede>
        The answer: don&apos;t fight fresh food, and don&apos;t start with the average household. Indian kitchens already buy
        dried, frozen and instant food every day - when it solves a specific problem. Sell those problems to the households
        that feel them most, let them taste it, and let gifting and word of mouth carry it into the rest.
      </Lede>

      <div className="mt-10 rounded-2xl border p-7" style={{ borderColor: "var(--pink)", background: "color-mix(in srgb, var(--pink) 6%, transparent)" }}>
        <p className="font-display text-[22px] font-bold leading-snug text-text-primary [text-wrap:balance]">
          Not instead of fresh. <span style={{ color: A.pink }}>For when fresh runs out, goes bad, gets expensive - or there is no time.</span>
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-text-secondary">
          That one sentence is the positioning. It agrees with the buyer instead of arguing, and it points at moments every
          Indian household has every week.
        </p>
      </div>

      <H3>Indian homes already buy non-fresh food - for the right reason</H3>
      <Table head={["Already in Indian kitchens", "What it proves"]} rows={ALREADY.map((a) => [a.item, a.shows])} />

      <H3>Six moments when fresh fails</H3>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MOMENTS.map((m) => (
          <div key={m.moment} className="rounded-2xl border border-border bg-surface-raised p-6">
            <p className="font-display text-[18px] font-bold" style={{ color: A[m.accent] }}>{m.moment}</p>
            <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-text-muted">{m.who}</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-text-secondary">{m.line}</p>
          </div>
        ))}
      </div>

      <H3>You don&apos;t need the average household to reach ₹1 crore</H3>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card accent="blue" title="About 2,000 homes" body="2,000 households ordering ₹400 a month is about ₹96 lakh a year - and B2B and gifting cover part of the goal anyway." />
        <Card accent="green" title="A tiny share of one city" body="That is a few thousand homes among the millions in any one metro: the working couples, students and young parents who already feel the problem." />
        <Card accent="pink" title="The average home comes later" body="Win the early buyers in 2027; the average household arrives in 2028+ through gifts, quick commerce and ₹10-49 packs." />
      </div>

      <H3>Every objection, and the answer</H3>
      <Table head={["What people say", "The answer", "How to show it"]} rows={OBJECTIONS} />

      <H3>Three waves into Indian homes</H3>
      <div className="mt-6 grid gap-3">
        {WAVES.map((w) => (
          <div key={w.when} className="grid gap-2 rounded-2xl border border-border bg-surface p-5 md:grid-cols-[190px_1fr_1fr] md:gap-6">
            <p className="font-display text-[16px] font-bold" style={{ color: A[w.accent] }}>{w.when}</p>
            <p className="text-[14px] leading-relaxed text-text-primary">{w.who}</p>
            <p className="text-[14px] leading-relaxed text-text-secondary">{w.how}</p>
          </div>
        ))}
      </div>

      <H3>How to spread the word</H3>
      <div className="mt-6 rounded-2xl border border-border bg-surface-raised p-7"><List items={TACTICS} accent="blue" /></div>
      <Note>Keep every claim plain and true: what is in the pack, how it was dried, what one sachet replaces. No &ldquo;healthier than fresh&rdquo; or nutrition percentages unless a lab report backs them.</Note>
    </section>
  );
}
