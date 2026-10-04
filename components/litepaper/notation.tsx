export type NotationItem = { symbol: string; meaning: string };

export function Notation({ items }: { items: NotationItem[] }) {
  return (
    <div className="rounded-xl border border-gray-200 overflow-hidden">
      {items.map((n) => (
        <div
          key={n.symbol}
          className="flex gap-4 px-4 py-2.5 border-b border-gray-100 last:border-0"
        >
          <span className="font-mono text-sm text-gray-900 w-32 shrink-0">
            {n.symbol}
          </span>
          <span className="text-sm text-gray-500 leading-relaxed">
            {n.meaning}
          </span>
        </div>
      ))}
    </div>
  );
}