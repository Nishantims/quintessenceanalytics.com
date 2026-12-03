// Fripz start-up checklist (owner, 2026-12-03): every step from today to the first production batch, in order, for the
// freeze-dried food brand Fripz run by Nishant and Niteesh Gupta under Quintessence Analytics (the existing company).
// Shown at /freeze-dried-plan/Steps; status, owner and notes are saved by app/api/fripz-steps. Fees and timings are
// typical figures to confirm with the authority or a consultant - they change.

export type StepStatus = "Not started" | "In progress" | "Waiting" | "Done" | "Not needed";
export const STATUSES: StepStatus[] = ["Not started", "In progress", "Waiting", "Done", "Not needed"];
export const OWNERS = ["Nishant", "Niteesh", "Both", "Consultant", "Not assigned"] as const;
export type Owner = (typeof OWNERS)[number];

export interface Step { id: string; title: string; detail: string; docs?: string; owner: Owner; week: string }
export interface Phase { id: string; title: string; when: string; steps: Step[] }

export const PHASES: Phase[] = [
  {
    id: "p1", title: "1. Agree and set up the brand", when: "Week 1-2",
    steps: [
      { id: "partner-agreement", title: "Sign a partner agreement between Nishant and Niteesh", detail: "Write down how Fripz runs inside Quintessence Analytics: money each puts in, profit share, roles, who signs cheques and contracts, who owns the Fripz brand, and what happens if one of you leaves.", docs: "Agreement on stamp paper, signed by both", owner: "Both", week: "Week 1" },
      { id: "company-objects", title: "Confirm the company can run a food business", detail: "Check Quintessence Analytics' legal form and that its objects (MOA for a company, LLP agreement for an LLP) cover food processing and trading. If not, add them - a special resolution and filing with the Registrar.", docs: "MOA / LLP agreement, board or partner resolution", owner: "Nishant", week: "Week 1" },
      { id: "trademark", title: "Check and file the Fripz trademark", detail: "Search \"Fripz\" on the IP India public search (classes 29 and 30 for foods, 31 for pet treats, 35 for retail). If it is free, file the application in the company's name - about ₹4,500 per class with Udyam MSME registration. Use \"™\" on packs until it is registered.", docs: "Logo file, Udyam certificate, company details", owner: "Nishant", week: "Week 1-2" },
      { id: "domain", title: "Take the domain and social handles", detail: "Register fripz.in / fripz.com (or the closest available) and the Instagram, YouTube and Facebook handles before anyone else does.", owner: "Niteesh", week: "Week 1" },
      { id: "bank", title: "Set up Fripz money tracking", detail: "A separate current account for Fripz, or at least a separate cost centre in the company's books, so the business's real profit is visible from day one.", docs: "Company KYC, board resolution", owner: "Nishant", week: "Week 2" },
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
      { id: "recipes", title: "Fix the recipes and the taste SOP", detail: "Trial batches of the pilot products; lock one recipe card per product; run the 5-person taste panel (7/9 or more to approve) and keep a golden sample.", docs: "Recipe cards, taste-panel sheets", owner: "Both", week: "Week 7-9" },
      { id: "lab-tests", title: "Lab tests: nutrition, safety, shelf life", detail: "At an NABL lab: nutrition values for the label, microbiology, moisture or water activity; start a shelf-life study to set the best-before date.", docs: "Product samples, lab reports", owner: "Niteesh", week: "Week 8-10" },
      { id: "suppliers", title: "Line up raw material and packaging suppliers", detail: "Fruit and vegetable sources by season, foil zip pouches and sachet strips, nitrogen, oxygen absorbers, labels, cartons. Agree prices and minimum orders.", owner: "Niteesh", week: "Week 6-9" },
      { id: "label", title: "Design and approve the label and packaging", detail: "Fripz brand design and the FSSAI and Legal Metrology label: product name, ingredients, nutrition, allergens, veg mark, net weight, MRP, best before, batch, FSSAI licence number, manufacturer address, customer care, barcode. Check it, then print.", docs: "Lab nutrition report, FSSAI number, barcode", owner: "Nishant", week: "Week 8-10" },
      { id: "staff", title: "Hire and train two helpers", detail: "Medical fitness certificates, hygiene training (caps, gloves, hand-washing), the batch record and packing routine.", docs: "Medical certificates, training record", owner: "Both", week: "Week 9-10" },
    ],
  },
  {
    id: "p5", title: "5. First production", when: "Week 10-12",
    steps: [
      { id: "go-check", title: "Go / no-go check", detail: "FSSAI licence received and displayed, Legal Metrology registration done, labels printed with the licence number, raw material in, packing room dry, staff trained. Only then start.", owner: "Both", week: "Week 10-11" },
      { id: "first-batch", title: "First production batch", detail: "Run the first sellable batch with a full batch record, end-of-batch checks and taste panel; pack, label and keep retained samples. Fripz is in production.", docs: "Batch record, retained samples", owner: "Both", week: "Week 11-12" },
    ],
  },
];

export const STEP_IDS = PHASES.flatMap((p) => p.steps.map((s) => s.id));
