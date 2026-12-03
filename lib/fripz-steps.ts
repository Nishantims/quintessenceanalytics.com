// Fripz plans (owner, 2026-12-03): the freeze-dried food brand Fripz, run by Nishant and Niteesh Gupta under Quintessence
// Analytics. Four checklists shown at /freeze-dried-plan/Steps - start-up to the first production batch; products, SOP and
// catalogue; finances and profit sharing; marketing and brand. These are the starting contents: once the partners add,
// edit or delete steps on the page, the saved copy (app/api/fripz-steps) is what shows. Fees and timings are typical
// figures to confirm with the authority or a consultant.

export type StepStatus = "Not started" | "In progress" | "Waiting" | "Done" | "Not needed";
export const STATUSES: StepStatus[] = ["Not started", "In progress", "Waiting", "Done", "Not needed"];
export const OWNERS = ["Nishant", "Niteesh", "Both", "Consultant", "Not assigned"] as const;
export type Owner = (typeof OWNERS)[number];

/** `missed`: a step owners often forget, added on review (2026-12-03). */
export interface Step { id: string; title: string; detail: string; docs?: string; owner: string; week: string; missed?: boolean }
export interface Phase { id: string; title: string; when: string; steps: Step[] }
export interface Plan { id: string; title: string; short: string; intro: string; phases: Phase[] }

export const PLANS: Plan[] = [
  {
    id: "start", title: "Start-up steps", short: "Start-up",
    intro: "Every step from today to our first production batch, in order. Fripz runs under Quintessence Analytics, the company we already have, so there is no new company to form - we add the food business to it.",
    phases: [
      {
        id: "p1", title: "1. Agree and set up the brand", when: "Week 1-2",
        steps: [
          { id: "partner-agreement", title: "Sign a partner agreement between Nishant and Niteesh", detail: "Write down how Fripz runs inside Quintessence Analytics: money each puts in, the profit-sharing rule (see Finances), roles, who signs cheques and contracts, who owns the Fripz brand, and what happens if one of you leaves.", docs: "Agreement on stamp paper, signed by both", owner: "Both", week: "Week 1" },
          { id: "company-objects", title: "Confirm the company can run a food business", detail: "Check Quintessence Analytics' legal form and that its objects (MOA for a company, LLP agreement for an LLP) cover food processing and trading. If not, add them - a special resolution and filing with the Registrar.", docs: "MOA / LLP agreement, board or partner resolution", owner: "Nishant", week: "Week 1" },
          { id: "trademark", title: "Check and file the Fripz trademark", detail: "Search \"Fripz\" on the IP India public search (classes 29 and 30 for foods, 31 for pet treats, 35 for retail). If it is free, file in the company's name - about ₹4,500 per class with Udyam MSME registration. Use \"™\" on packs until it is registered.", docs: "Logo file, Udyam certificate, company details", owner: "Nishant", week: "Week 1-2" },
          { id: "domain", title: "Take the domain and social handles", detail: "Register fripz.in / fripz.com (or the closest available) and the Instagram, YouTube and Facebook handles before anyone else does.", owner: "Niteesh", week: "Week 1" },
          { id: "bank", title: "Set up Fripz money tracking", detail: "A separate current account for Fripz, or at least a separate cost centre in the company's books, so the business's real profit - and each partner's capital recovery - is visible from day one.", docs: "Company KYC, board resolution", owner: "Nishant", week: "Week 2" },
        ],
      },
      {
        id: "p2", title: "2. Premises and machine", when: "Week 2-6",
        steps: [
          { id: "premises", title: "Choose and rent the production space", detail: "About 400-800 sq ft in a commercial or industrial area, with 3-phase power, clean water, drainage and room for four zones: receiving, washing and preparation, freezing and drying, a dry packing room. Rent agreement in the company's name - FSSAI and GST need it.", docs: "Rent agreement, owner's NOC, electricity bill", owner: "Both", week: "Week 2-3" },
          { id: "power", title: "Get the right electricity connection", detail: "Confirm the machine's power rating with the supplier, then apply for a 3-phase connection or a load increase, plus a voltage stabiliser. A power cut mid-cycle can spoil a batch.", docs: "Rent agreement, machine spec sheet", owner: "Niteesh", week: "Week 3-5" },
          { id: "machine-quotes", title: "Get 3 written machine quotes", detail: "Ask each supplier in writing: fresh load per batch (is \"10 kg\" fresh weight?), condenser capacity, power in kW and kWh per batch, cycle time, food-grade SS 304 contact parts, warranty, service in your city, delivery time.", owner: "Niteesh", week: "Week 2-3" },
          { id: "pmfme", title: "Apply for the PMFME subsidy (before paying for the machine)", detail: "35% of eligible machinery cost, up to ₹10 lakh, linked to a bank loan. Apply on pmfme.mofpi.gov.in with the district resource person's help and a project report. Ask them to confirm the freeze dryer qualifies and whether purchases made before sanction count.", docs: "Project report, quotes, Udyam, KYC, rent agreement", owner: "Nishant", week: "Week 2-6" },
          { id: "machine-order", title: "Order the freeze dryer and the support equipment", detail: "Freeze dryer, deep freezer (−25 °C) for pre-freezing, nitrogen-flush sealer, scales, slicer, SS tables and trays, dehumidifier and AC for the packing room.", docs: "Purchase order, advance payment, delivery date", owner: "Both", week: "Week 4-6" },
          { id: "insurance", title: "Insure the machine, stock and premises", detail: "Fire and burglary cover for the machine, equipment and stock from the day the machine arrives; ask about product liability cover before selling.", docs: "Machine invoice, rent agreement", owner: "Nishant", week: "Week 6", missed: true },
        ],
      },
      {
        id: "p3", title: "3. Registrations and licences", when: "Week 2-8 (in parallel)",
        steps: [
          { id: "udyam", title: "Udyam (MSME) registration - add food processing", detail: "Register the company on udyamregistration.gov.in, or update the existing registration with the food NIC codes (processing and preserving of fruit and vegetables; prepared meals). Free. Needed for PMFME, the trademark fee concession and bank loans.", docs: "Company PAN, GSTIN, Aadhaar of the authorised person", owner: "Nishant", week: "Week 2" },
          { id: "gst", title: "GST: add the factory and the product codes", detail: "Add the production space as an additional place of business on the GST portal and add the HSN codes for the products. Needed for invoices, Amazon and B2B sales.", docs: "Rent agreement, electricity bill, owner's NOC", owner: "Nishant", week: "Week 3" },
          { id: "water-test", title: "Water test report", detail: "Test the premises' water at an NABL lab against IS 10500 (drinking water). FSSAI asks for it.", docs: "Water sample, lab fee", owner: "Niteesh", week: "Week 3-4" },
          { id: "fssai", title: "FSSAI state manufacturing licence", detail: "Apply on foscos.fssai.gov.in for a State Licence as a manufacturer (your planned turnover is above the ₹12 lakh basic-registration limit). Fee is about ₹3,000 a year for a small unit - check FoSCoS. An officer may inspect. Allow up to 60 days, so apply as soon as the premises and layout are fixed.", docs: "Layout plan, equipment list, water report, rent agreement, ID and address proof, company documents, Form IX nominee, food safety management plan, list of products", owner: "Nishant", week: "Week 3-8" },
          { id: "fostac", title: "Food Safety Supervisor training (FoSTaC)", detail: "A licensed manufacturer needs at least one trained Food Safety Supervisor at the premises. Book the one-day FoSTaC course for one of you.", docs: "Course certificate", owner: "Niteesh", week: "Week 4-6" },
          { id: "legal-metrology", title: "Legal Metrology packer registration", detail: "Anyone who packs and labels food for sale needs to register as a packer of pre-packed commodities with the state Legal Metrology department.", docs: "Company documents, product list, sample label", owner: "Nishant", week: "Week 4-7" },
          { id: "shop-act", title: "Shops & Establishments / trade licence", detail: "Register the premises under the state Shops & Establishments Act and take the municipal trade licence, if your city requires one for food processing.", docs: "Rent agreement, ID proof, photos of the premises", owner: "Niteesh", week: "Week 4-6" },
          { id: "pollution-fire", title: "Check pollution and fire rules", detail: "Ask the State Pollution Control Board whether a small fruit and vegetable processing unit needs consent (many fall in the exempt or green category). Check whether the building needs a fire NOC.", owner: "Niteesh", week: "Week 4-6" },
          { id: "gs1", title: "GS1 barcodes", detail: "Join GS1 India for product barcodes - needed for Amazon, quick commerce and retail. Do it before printing packaging.", docs: "Company documents, product list", owner: "Niteesh", week: "Week 5-6" },
        ],
      },
      {
        id: "p4", title: "4. Kitchen, recipes and packaging", when: "Week 4-10",
        steps: [
          { id: "fit-out", title: "Fit out the premises", detail: "Washable walls and floor, hand-wash station, insect screens, separate dry packing room (humidity under 35%), storage racks, pest-control contract, first-aid kit.", docs: "Pest-control contract, photos", owner: "Both", week: "Week 4-7" },
          { id: "install", title: "Install and test the machine", detail: "Supplier installs and trains you. Run an empty cycle, then test batches. Record cycle time, power used and yield for every product - these replace the estimates in the plan.", docs: "Installation report, warranty card", owner: "Niteesh", week: "Week 6-7" },
          { id: "recipes", title: "Fix the recipes and the taste SOP", detail: "Run the Products plan: trial batches, one locked recipe card per product, the 5-person taste panel (7/9 or more to approve) and a golden sample.", docs: "Recipe cards, taste-panel sheets", owner: "Both", week: "Week 7-9" },
          { id: "lab-tests", title: "Lab tests: nutrition, safety, shelf life", detail: "At an NABL lab: nutrition values for the label, microbiology, moisture or water activity; start a shelf-life study to set the best-before date.", docs: "Product samples, lab reports", owner: "Niteesh", week: "Week 8-10" },
          { id: "suppliers", title: "Line up raw material and packaging suppliers", detail: "Fruit and vegetable sources by season, foil zip pouches and sachet strips, nitrogen, oxygen absorbers, labels, cartons. Agree prices and minimum orders.", owner: "Niteesh", week: "Week 6-9" },
          { id: "label", title: "Design and approve the label and packaging", detail: "Fripz brand design and the FSSAI and Legal Metrology label: product name, ingredients, nutrition, allergens, veg mark, net weight, MRP, best before, batch, FSSAI licence number, manufacturer address, customer care, barcode. Check it, then print.", docs: "Lab nutrition report, FSSAI number, barcode", owner: "Nishant", week: "Week 8-10" },
          { id: "staff", title: "Hire and train two helpers", detail: "Medical fitness certificates, hygiene training (caps, gloves, hand-washing), the batch record and packing routine.", docs: "Medical certificates, training record", owner: "Both", week: "Week 9-10" },
        ],
      },
      {
        id: "p5", title: "5. First production", when: "Week 10-12",
        steps: [
          { id: "go-check", title: "Go / no-go check", detail: "FSSAI licence received and displayed, Legal Metrology registration done, labels printed with the licence number, raw material in, packing room dry, staff trained, insurance in place. Only then start.", owner: "Both", week: "Week 10-11" },
          { id: "first-batch", title: "First production batch", detail: "Run the first sellable batch with a full batch record, end-of-batch checks and taste panel; pack, label and keep retained samples. Fripz is in production.", docs: "Batch record, retained samples", owner: "Both", week: "Week 11-12" },
        ],
      },
    ],
  },
  {
    id: "products", title: "Products, SOP & catalogue", short: "Products",
    intro: "Which products we launch, the written procedures that make every pack the same, and the catalogue we sell from. Use the 20-product picker on the business plan to shortlist.",
    phases: [
      {
        id: "pr1", title: "1. Choose the launch products", when: "Week 4-9",
        steps: [
          { id: "shortlist", title: "Shortlist 10 products from the picker", detail: "On the business plan's pilot picker (freeze-dried-plan#pilot), tick 10 products and set prices; copy the link into the note here so both of you work from the same list.", owner: "Both", week: "Week 4" },
          { id: "trials", title: "Trial batches: 2-3 of each shortlisted product", detail: "Record for every batch: fresh weight in, dry weight out, cycle time, power used, waste, any problems. These real numbers replace the plan's estimates.", docs: "Batch records", owner: "Niteesh", week: "Week 7-9" },
          { id: "cost-sheet", title: "Real cost per pack for each product", detail: "Raw material + packing + power + labour per pack, from the trial numbers; compare with the price band and the buyer's alternative.", owner: "Nishant", week: "Week 8-9" },
          { id: "launch-skus", title: "Pick 6 launch products (2 per line)", detail: "Keep the products with the best taste-panel score, profit per batch and buyer interest - for example 2 fruit, 2 kitchen basics, 2 quick meals. Fewer products done well beat many done badly.", owner: "Both", week: "Week 9" },
          { id: "pack-sizes", title: "Fix pack sizes and prices", detail: "₹10-20 trial sachet, ₹35-69 sachet strip, ₹99-179 family and meal packs, 1 kg bulk for kitchens; MRP, B2B and distributor price for each.", owner: "Both", week: "Week 9" },
        ],
      },
      {
        id: "pr2", title: "2. Write the SOPs", when: "Week 6-10",
        steps: [
          { id: "sop-receiving", title: "SOP: receiving and grading raw material", detail: "What grade A looks like for each item (ripeness, colour, Brix for fruit), what is rejected, how it is weighed, labelled and stored.", owner: "Niteesh", week: "Week 6-7" },
          { id: "sop-prep", title: "SOP: preparation and pre-freezing", detail: "Washing, peeling, cutting size, blanching (leafy greens), tray load in grams, pre-freeze temperature and time.", owner: "Niteesh", week: "Week 7" },
          { id: "sop-cycle", title: "SOP: machine programs", detail: "One saved program per product (shelf temperatures, times, vacuum), with the end-of-batch checks: snap test, weight, colour, moisture.", owner: "Niteesh", week: "Week 7-8" },
          { id: "sop-packing", title: "SOP: packing and sealing", detail: "Pack within minutes in the dry room (under 35% humidity), nitrogen flush, oxygen absorber, seal check, label and batch code.", owner: "Niteesh", week: "Week 8" },
          { id: "sop-cleaning", title: "SOP: cleaning and sanitation", detail: "Daily and weekly cleaning of the machine, trays, tables and floor; what chemicals, who does it, how it is signed off.", owner: "Niteesh", week: "Week 8" },
          { id: "sop-batch", title: "SOP: batch record and traceability", detail: "Every pack's batch code leads back to the raw material lot, the date, the machine program and the packer.", owner: "Nishant", week: "Week 8" },
          { id: "sop-taste", title: "SOP: taste panel and golden sample", detail: "The 11-step taste SOP from the business plan, written as a one-page sheet for the production room.", owner: "Both", week: "Week 9" },
          { id: "sop-recall", title: "SOP: complaints and product recall", detail: "How a complaint is logged and answered, and how a batch is pulled back from customers and shops if needed. FSSAI expects manufacturers to have a recall plan.", owner: "Nishant", week: "Week 9", missed: true },
          { id: "sop-segregation", title: "SOP: allergens and veg / non-veg separation", detail: "Allergen labelling (milk in paneer, nuts if any); pet treats and anything non-vegetarian on a separate machine and area, never mixed.", owner: "Niteesh", week: "Week 9", missed: true },
        ],
      },
      {
        id: "pr3", title: "3. Build the catalogue", when: "Week 8-12",
        steps: [
          { id: "names", title: "Product names and one-line descriptions", detail: "Name by use, not technology: \"Fripz Instant Dhania\", \"Fripz 5-minute Khichdi\". One honest line each: what it is and what one sachet replaces.", owner: "Niteesh", week: "Week 8" },
          { id: "spec-sheets", title: "Specification sheet for every product", detail: "Ingredients, nutrition per 100 g, shelf life, storage, pack sizes, MRP, HSN code, barcode, rehydration instructions. B2B buyers and Amazon ask for it.", owner: "Nishant", week: "Week 10" },
          { id: "photos", title: "Product photography", detail: "White-background shots for listings, and lifestyle shots (in dal, in a lunchbox, on a trek) for Instagram and the website.", owner: "Niteesh", week: "Week 10-11" },
          { id: "price-list", title: "Price list: MRP, B2B and distributor", detail: "One sheet with every product, pack size and price for each type of buyer, plus minimum order quantities.", owner: "Nishant", week: "Week 10" },
          { id: "b2b-catalogue", title: "B2B catalogue (PDF) and sample kit", detail: "A short PDF for cafés, bakeries, trek operators and gift-box makers, and a sample kit of 3-5 products to leave with them.", owner: "Niteesh", week: "Week 11-12" },
          { id: "listings", title: "Website, Amazon and WhatsApp catalogue listings", detail: "Product pages with photos, description, ingredients, nutrition and FSSAI number - required on every online listing.", owner: "Niteesh", week: "Week 11-12" },
        ],
      },
    ],
  },
  {
    id: "finance", title: "Finances & profit sharing", short: "Finances",
    intro: "How money goes in, how it is tracked and how profit is shared. The rule: each partner first gets back what they invested; after that, profit is shared 50-50.",
    phases: [
      {
        id: "f1", title: "1. Structure and agreement", when: "Week 1-3",
        steps: [
          { id: "structure", title: "Decide the legal structure for sharing profit (ask a CA)", detail: "Fripz runs under Quintessence Analytics, but Niteesh is not an owner of it. Profit can only reach him properly through (a) a written profit-sharing agreement with the company, (b) Niteesh becoming a shareholder or partner, or (c) a separate LLP for Fripz with both of you as partners. Each has different tax effects - decide with a CA before any money goes in.", docs: "CA opinion", owner: "Both", week: "Week 1", missed: true },
          { id: "share-agreement", title: "Write the profit-sharing terms into the agreement", detail: "Capital recovery first, then 50-50 (see the calculator below); how much profit is kept back as a reserve; salaries or fees for working partners; how losses are shared; what happens with extra investment later; exit and buy-out price; disputes.", docs: "Signed agreement", owner: "Both", week: "Week 2-3" },
          { id: "capital-register", title: "Record every investment in a capital register", detail: "All money goes in by bank transfer to the Fripz account, never in cash; each entry with date, amount and who. Equipment or anything else brought in is valued and recorded the same way.", docs: "Bank statements, capital register", owner: "Nishant", week: "From week 1" },
          { id: "ca-books", title: "Appoint a CA and set up the books", detail: "Accounting software (e.g. Zoho Books or Tally), Fripz as its own cost centre, products as separate income lines, monthly GST returns, TDS where it applies.", owner: "Nishant", week: "Week 2-3" },
        ],
      },
      {
        id: "f2", title: "2. Budget and funding", when: "Week 1-6",
        steps: [
          { id: "budget", title: "Agree the start-up budget and who funds what", detail: "The plan estimates about ₹14 lakh: machine, packing room, licences, brand, and 4 months of working capital. Agree each line and each partner's contribution in writing.", owner: "Both", week: "Week 1-2" },
          { id: "loan", title: "Bank loan with the PMFME subsidy", detail: "The subsidy is credit-linked: a bank term loan for the machinery, with 35% (up to ₹10 lakh) credited back. Decide how loan repayments are treated before profit is shared.", docs: "Project report, KYC, quotes", owner: "Nishant", week: "Week 2-6" },
          { id: "working-capital", title: "Keep working capital for 4 months", detail: "Raw material, packaging, rent, salaries and marketing until sales cover costs - don't spend it on a second machine early.", owner: "Both", week: "Week 6" },
        ],
      },
      {
        id: "f3", title: "3. Running the numbers", when: "From the first production",
        steps: [
          { id: "batch-costing", title: "Cost every batch", detail: "Raw material, packing, power and labour per batch and per pack - updated monthly; drop or re-price products that don't earn.", owner: "Nishant", week: "Monthly" },
          { id: "monthly-pl", title: "Monthly profit and loss by the 7th", detail: "Sales by product and channel, costs, profit - shared with both partners every month.", owner: "Nishant", week: "Monthly" },
          { id: "share-statement", title: "Monthly profit-share statement", detail: "Profit for the month, reserve kept back, each partner's share, and each partner's capital still to be recovered - signed off by both.", owner: "Nishant", week: "Monthly" },
          { id: "compliance-calendar", title: "Compliance calendar", detail: "GST returns, TDS, FSSAI annual return (Form D1) by 31 May each year, licence renewal dates, insurance renewal.", owner: "Nishant", week: "Ongoing", missed: true },
        ],
      },
    ],
  },
  {
    id: "marketing", title: "Marketing & brand", short: "Marketing",
    intro: "Building Fripz as a brand people know and trust: identity, sales channels, launch, collaborations, partnerships and recognition. See the business plan's \"fresh food\" section for the message.",
    phases: [
      {
        id: "m1", title: "1. Brand identity", when: "Week 1-8",
        steps: [
          { id: "positioning", title: "Brand story and message", detail: "One line: \"Not instead of fresh - for when fresh runs out, goes bad, gets expensive, or there's no time.\" A short founders' story and the farm-to-pack promise: real food, nothing added.", owner: "Both", week: "Week 1-2" },
          { id: "identity", title: "Logo, colours and pack design system", detail: "A Fripz logo, colours per product line, and one pack template that every product follows - so the shelf looks like one brand.", owner: "Niteesh", week: "Week 2-6" },
          { id: "website", title: "Website with a shop", detail: "fripz.in with product pages, the brand story, FSSAI number, a shop with a payment gateway (e.g. Razorpay) and a WhatsApp button.", owner: "Niteesh", week: "Week 6-10" },
          { id: "profiles", title: "Instagram, YouTube and Google Business Profile", detail: "Set up and fill the profiles; Google Business Profile so local buyers find you and can leave reviews.", owner: "Niteesh", week: "Week 3-6" },
        ],
      },
      {
        id: "m2", title: "2. Sales channels ready", when: "Week 8-12",
        steps: [
          { id: "shipping", title: "Courier and shipping partner", detail: "An aggregator for D2C orders, a shipping box that protects pouches, and rates by zone built into the website.", owner: "Niteesh", week: "Week 10-11", missed: true },
          { id: "amazon", title: "Amazon seller account", detail: "Needs GST, the FSSAI licence and the product details; apply for Brand Registry once the trademark is filed.", owner: "Niteesh", week: "Week 11-12" },
          { id: "b2b-terms", title: "B2B order and invoice terms", detail: "A simple order form, invoice template, payment terms (advance for new buyers) and delivery terms for cafés, bakeries and gift-box makers.", owner: "Nishant", week: "Week 11" },
        ],
      },
      {
        id: "m3", title: "3. Launch and awareness", when: "First 3 months after production",
        steps: [
          { id: "content-plan", title: "30-day launch content plan", detail: "Short videos: the crunch, 5-minute rehydration, coriander into dal, mango season, behind the scenes at the machine. One post a day for the first month.", owner: "Niteesh", week: "Launch month" },
          { id: "stalls", title: "Taste stalls at housing societies and offices", detail: "Weekend stalls with blind taste tests and ₹10 trial sachets; collect WhatsApp numbers with consent for offers.", owner: "Both", week: "Every weekend" },
          { id: "sampling", title: "Sample 100 B2B buyers", detail: "Walk in with the sample kit and price sheet; follow up in 7 days; aim for 15 repeat buyers by month 3.", owner: "Both", week: "Month 1-3" },
          { id: "referral", title: "Referral offer", detail: "A discount for every friend a customer brings; a free sample strip in every order to pass on.", owner: "Niteesh", week: "Month 2" },
          { id: "pr", title: "Local press and startup stories", detail: "Pitch the founders' story and the \"save food from the fridge\" angle to local papers, food bloggers and startup media - true facts only, no unproven health claims.", owner: "Nishant", week: "Month 2-3" },
        ],
      },
      {
        id: "m4", title: "4. Collaborations and partnerships", when: "Month 2 onward",
        steps: [
          { id: "creators", title: "Home-cook and mom creators", detail: "10-20 creators with 10,000-50,000 followers using Fripz in everyday recipes; product plus a small fee or commission code.", owner: "Niteesh", week: "Month 2-4" },
          { id: "trek", title: "Trek operators and adventure clubs", detail: "Fripz meals in trek kits before the April-June and September-October seasons; group pricing.", owner: "Nishant", week: "Before each season" },
          { id: "cafes", title: "\"Made with Fripz\" cafés, bakeries and ice-cream shops", detail: "A signature drink, dessert or dish using Fripz powders, with a small table card - free promotion for both.", owner: "Both", week: "Month 2-4" },
          { id: "gifting", title: "Corporate gifting and hamper makers", detail: "Diwali and wedding gift boxes with HR teams and hamper makers; samples in August, orders closed by early October.", owner: "Nishant", week: "Aug-Oct" },
          { id: "gyms-schools", title: "Gyms, colleges and school events", detail: "Healthy-snack stalls and lunchbox demos; student hostel and PG bundles.", owner: "Niteesh", week: "Month 3+" },
        ],
      },
      {
        id: "m5", title: "5. Recognition", when: "Month 1 onward",
        steps: [
          { id: "dpiit", title: "Startup India (DPIIT) recognition", detail: "Check whether Fripz (or a separate Fripz entity) qualifies for DPIIT startup recognition - it can bring tax benefits, easier compliance and access to startup schemes and events.", owner: "Nishant", week: "Month 1", missed: true },
          { id: "exhibitions", title: "Food exhibitions and buyer meets", detail: "Visit or exhibit at India's food trade fairs and local buyer-seller meets to find distributors and gift buyers.", owner: "Both", week: "Month 3+" },
          { id: "reviews", title: "Customer reviews and stories", detail: "Ask every happy buyer for a Google or Amazon review; share real customer stories (with permission) - no invented testimonials.", owner: "Niteesh", week: "Ongoing" },
          { id: "awards", title: "Food and startup awards", detail: "Apply to state MSME, food-processing and startup awards once there are real sales and customer feedback to show.", owner: "Nishant", week: "Month 6+" },
        ],
      },
    ],
  },
];

export const STEP_IDS = PLANS.flatMap((p) => p.phases.flatMap((ph) => ph.steps.map((s) => s.id)));
