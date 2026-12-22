// Partner programme answers (owner, 2026-12-22): the questions partners kept asking by email, answered once on the
// page, for both brands. Source of truth is the Sales Partnership Agreement (market-reports-web
// .scratch/partner-packs/agreement.py) - keep these in step with it. NEVER state the commission rate on the website
// (owner): say "the rate in your agreement". Used by the page (accordion) and its FAQPage structured data.

export interface PartnerFaq { q: string; a: string }
export interface PartnerFaqGroup { title: string; items: PartnerFaq[] }

export const PARTNER_FAQ: PartnerFaqGroup[] = [
  {
    title: "Joining",
    items: [
      { q: "Does it cost anything to become a partner?", a: "No. There is no joining, training or portal fee, no deposit, no stock to buy and no capital commitment. There are no sales targets, quotas or minimum volumes either." },
      { q: "Who can become a partner?", a: "Individuals and companies in any country: independent sales professionals, consultants, advisers, industry professionals and business development teams. You do not need technical or research skills. All technical work, research and delivery stay with our team." },
      { q: "Is there a written agreement?", a: "Yes. One short Sales Partnership Agreement covers both Quintessence Analytics and Market-Reports.com. It runs for 12 months and renews automatically, and either side can end it with 30 days' notice by email. The partnership is non-exclusive, so you are free to work with other companies. We send the agreement with our partner programme guide after you get in touch." },
      { q: "Who is behind Quintessence Analytics?", a: "Quintessence Analytics Private Limited, a company incorporated in India and registered in Hyderabad, Telangana. It also runs Market-Reports.com. Our certificate of incorporation is available on request." },
    ],
  },
  {
    title: "Your clients",
    items: [
      { q: "How do I register a client?", a: "There is no portal or form. When your client is ready to go ahead, you email us the client's details (company, address, country, contact name and business email) and what the client is buying. The client is yours from that day." },
      { q: "What if the company is already in contact with you?", a: "If the company was already our client, or another partner sent its details first, we tell you within one working day. Otherwise the client is registered to you." },
      { q: "Will you contact my clients directly?", a: "No. Your clients stay with you. Apart from the agreement or order form, the invoice, the delivery and replies to questions the client sends us, we do not contact your clients and we offer them nothing except through you." },
      { q: "Do I earn on repeat orders and new projects?", a: "Yes. You earn on every payment from your client during the agreement, including new projects, monthly running fees, repeat orders and orders the client places directly with us. You keep earning on your clients' payments for 12 months after the agreement ends." },
    ],
  },
  {
    title: "Selling",
    items: [
      { q: "What can I sell?", a: "Quintessence Analytics AI agents and workflow automation, AI agent quality and evaluation, data, knowledge and decision systems, and fixed-scope pilots; and Market-Reports.com market research reports, new reports and consulting." },
      { q: "What can I show a client before it buys?", a: "Discovery calls, demos and scope estimates for AI work, and Report Previews for market research, all free of charge and as many as you need. You do not need to share the client's contact details for any of them." },
      { q: "How are prices set?", a: "AI work is quoted at a fixed price after a short scope, with pilots from US$1,000. Market research report prices are shown on Market-Reports.com. You may offer your client a discount within the limit set in your agreement; larger discounts can be agreed with us case by case." },
      { q: "How do projects work?", a: "Before we take on any project, we agree the project details, delivery and pricing in a written proposal. You can then refer the client to us, or keep the client yourself: you pay us the amount in the project quote before the project begins, we deliver the work to you, and you deliver it to your client." },
      { q: "Can a report or project be tailored to my client?", a: "Yes. Proposals are written for each client, and Market-Reports.com reports can be adapted to the client's requirement: changes within a report's scope are included in its price, and new research is quoted first." },
    ],
  },
  {
    title: "Payment",
    items: [
      { q: "How much commission do I earn?", a: "Your commission rate is set in your written partnership agreement and is calculated on what the client actually pays, excluding sales taxes and third-party costs passed through at cost. We share the full terms when you get in touch." },
      { q: "When am I paid?", a: "Within 7 days after the client's payment is credited to our bank account. For each payment we email you a payment note, you send us a simple invoice, and by the 5th working day of each month we send a statement of the previous month. Commission is paid in US dollars by bank transfer." },
      { q: "Can I invoice my client myself?", a: "Yes. You can keep the client, invoice it in your own name and collect the payment, then pay us the agreed amount before we deliver: for a project, the amount in the project quote; for a report, the agreed partner price. Or the client pays us and we pay your commission. You choose for each client." },
      { q: "What is the refund policy?", a: "All sales are final under our no-refund policy, which is why scopes, demos and previews come first. If a client's bank reverses a card payment, the commission on that payment is deducted from your next payment." },
      { q: "What about taxes?", a: "Each side is responsible for its own taxes. If Indian law requires us to withhold tax from a commission, we withhold only the amount required and give you the certificate so you can claim the credit. If a tax treaty gives a lower rate, we apply it once you send us your tax residency certificate." },
      { q: "Is my information kept confidential?", a: "Yes. Both sides keep client details, prices and the terms confidential during the agreement and for 2 years after it ends. Client details are used only to invoice and deliver." },
    ],
  },
];

export const PARTNER_FAQ_FLAT: PartnerFaq[] = PARTNER_FAQ.flatMap((g) => g.items);
