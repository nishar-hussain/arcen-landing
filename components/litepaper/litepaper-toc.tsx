import { cn } from "@/lib/utils";

export type TocItem = { id: string; index: string; label: string };

export function LitepaperToc({
  items,
  className,
}: {
  items: TocItem[];
  className?: string;
}) {
  return (
    <nav className={cn("space-y-0.5", className)} aria-label="Litepaper contents">
      <p className="text-[10px] font-mono text-gray-400 tracking-wider uppercase mb-4">
        Contents
      </p>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="flex items-center gap-2.5 py-1.5 text-xs transition-colors group text-gray-400 hover:text-gray-700"
        >
          <span className="font-mono w-4 shrink-0">{item.index}</span>
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}