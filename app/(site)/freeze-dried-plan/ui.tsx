// Shared building blocks of the freeze-dried business plan page (/freeze-dried-plan).
export const A = { pink: "var(--pink)", blue: "var(--blue)", green: "var(--green)" } as const;
export type Accent = keyof typeof A;

export function Eyebrow({ children, accent }: { children: React.ReactNode; accent: Accent }) {
  return <span className="text-[15px] font-semibold uppercase tracking-wide" style={{ color: A[accent] }}>{children}</span>;
}
export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-3 max-w-3xl font-display text-[30px] font-bold leading-tight text-text-primary [text-wrap:balance]">{children}</h2>;
}
export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-14 font-display text-[22px] font-bold text-text-primary">{children}</h3>;
}
export function Lede({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-text-secondary">{children}</p>;
}
export function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-4xl text-[13px] leading-relaxed text-text-muted">{children}</p>;
}
function Dot({ accent }: { accent: Accent }) {
  return <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: A[accent] }} aria-hidden />;
}
export function List({ items, accent }: { items: string[]; accent: Accent }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((p) => (
        <li key={p} className="flex gap-2.5 text-[14.5px] leading-relaxed text-text-primary"><Dot accent={accent} />{p}</li>
      ))}
    </ul>
  );
}
export function Table({ head, rows, firstBold = true }: { head: string[]; rows: (string | React.ReactNode)[][]; firstBold?: boolean }) {
  // Wide tables scroll inside their own box on a phone instead of widening the page.
  const wide = head.length > 2;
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
            <tr key={i} className="border-b border-border align-top last:border-0">
              {r.map((c, j) => <td key={j} className={`px-4 py-3 leading-relaxed ${j === 0 && firstBold ? "font-semibold text-text-primary" : "text-text-secondary"}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Card({ title, body, accent }: { title: string; body: string; accent?: Accent }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <p className="text-[15px] font-semibold" style={{ color: accent ? A[accent] : "var(--text-primary)" }}>{title}</p>
      <p className="mt-1.5 text-[14px] leading-relaxed text-text-secondary">{body}</p>
    </div>
  );
}
