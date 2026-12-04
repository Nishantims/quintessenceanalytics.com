import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieConsent";

const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61595333826034" },
  { label: "Instagram", href: "https://www.instagram.com/quintessenceanalytics/" },
];

const SERVICES = [
  "AI Agent Development & Automation",
  "AI Agent Quality & Evaluation",
  "AI Governance & Risk",
  "AI Workflow Automation",
  "AI Data & Knowledge Systems",
  "Enterprise Data Analytics",
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-dark-surface text-dark-text">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-body text-[19px] font-extrabold tracking-tight text-dark-text">
                QA<span className="qa-logo-cycle">.com</span>
              </span>
              <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-dark-text/50">
                Quintessence Analytics
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-dark-text/60">
              Enterprise AI solutions &amp; AI assurance. We build AI agents, automate real workflows, and
              evaluate AI systems for reliability, security, and governance — every output reviewed by a
              senior analyst.
            </p>
            <p className="mt-4 text-[13px] text-dark-text/45">
              Parent company of{" "}
              <Link href="https://market-reports.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue hover:underline">
                Market Reports ↗
              </Link>
            </p>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wide text-dark-text/45">Services</p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-[14px] text-dark-text/70 hover:text-pink">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wide text-dark-text/45">Company</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/solutions" className="text-[14px] text-dark-text/70 hover:text-pink">Solutions</Link></li>
              <li><Link href="/pricing" className="text-[14px] text-dark-text/70 hover:text-pink">Engagements</Link></li>
              <li><Link href="/industries" className="text-[14px] text-dark-text/70 hover:text-pink">Industries</Link></li>
              <li><Link href="/insights" className="text-[14px] text-dark-text/70 hover:text-pink">Insights</Link></li>
              <li><Link href="/about" className="text-[14px] text-dark-text/70 hover:text-pink">About</Link></li>
              <li><Link href="/partners" className="text-[14px] text-dark-text/70 hover:text-pink">Partners</Link></li>
              <li><Link href="/contact" className="text-[14px] text-dark-text/70 hover:text-pink">Contact</Link></li>
              <li><Link href="https://market-reports.com" target="_blank" rel="noopener noreferrer" className="text-[14px] text-dark-text/70 hover:text-pink">Market Reports ↗</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wide text-dark-text/45">Get in touch</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-dark-text/70">
              <li>
                <a href="mailto:contact@quintessenceanalytics.com" className="hover:text-pink">
                  contact@quintessenceanalytics.com
                </a>
              </li>
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-pink">
                    {s.label} ↗
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-dark-text/20 px-4 py-2 text-[13px] font-semibold text-dark-text transition-colors hover:border-pink hover:text-pink"
                >
                  Start a conversation →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-dark-text/10 pt-8 text-[12px] text-dark-text/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Quintessence Analytics Private Limited. All rights reserved.</p>
          <p className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-pink">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-pink">Terms of Use</Link>
            <CookieSettingsButton className="hover:text-pink" />
          </p>
          <p className="font-data">Distilled from signal, not noise.</p>
        </div>
      </div>
    </footer>
  );
}
