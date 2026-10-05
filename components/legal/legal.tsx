import type { ReactNode } from "react";

export function LegalBanner({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4 lg:p-5 text-sm text-foreground/80 leading-relaxed">
      {children}
    </div>
  );
}

export function LegalSection({
  id,
  n,
  title,
  children,
}: {
  id?: string;
  n: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-32">
      <h2 className="text-xl lg:text-2xl font-display mb-4 flex items-baseline gap-3">
        <span className="font-mono text-sm text-brand shrink-0">{n}</span>
        <span>{title}</span>
      </h2>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-5 space-y-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function LegalFlag({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/[0.06] px-3 py-2 text-sm text-foreground/80 leading-relaxed">
      <span aria-hidden className="shrink-0">
        ⚠️
      </span>
      <span>
        <strong className="font-semibold text-foreground">
          Legal review required.
        </strong>{" "}
        {children}
      </span>
    </p>
  );
}

export function LegalNote({ children }: { children: ReactNode }) {
  return (
    <p className="border-l-2 border-foreground/20 pl-4 text-sm text-muted-foreground/80 leading-relaxed">
      {children}
    </p>
  );
}

export function LegalContact() {
  return (
    <p>
      Questions or requests:{" "}
      <a
        href="mailto:support@arcenpay.com"
        className="underline hover:text-foreground transition-colors"
      >
        support@arcenpay.com
      </a>
      . General inquiries:{" "}
      <a
        href="mailto:hello@arcenpay.com"
        className="underline hover:text-foreground transition-colors"
      >
        hello@arcenpay.com
      </a>
      .
    </p>
  );
}