import type { ReactNode } from "react";

export function LitepaperSection({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mb-16 scroll-mt-24">
      <div className="flex items-baseline gap-4 mb-5">
        <span className="text-xs font-mono text-gray-400 shrink-0">{index}</span>
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      </div>
      <div className="pl-8 flex flex-col gap-4">{children}</div>
    </section>
  );
}