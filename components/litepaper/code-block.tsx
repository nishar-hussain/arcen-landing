export function CodeBlock({
  label,
  children,
}: {
  label: string;
  children: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 overflow-hidden">
      <div className="px-4 py-2 border-b border-gray-200">
        <span className="text-xs font-mono text-gray-400 tracking-wider">
          {label}
        </span>
      </div>
      <pre className="px-4 py-4 text-sm font-mono text-gray-700 leading-relaxed overflow-x-auto">
        <code>{children}</code>
      </pre>
    </div>
  );
}