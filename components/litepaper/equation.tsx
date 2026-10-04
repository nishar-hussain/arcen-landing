import type { ReactNode } from "react";

export function Equation({
  children,
  num,
}: {
  children: ReactNode;
  num?: string;
}) {
  return (
    <figure className="my-6">
      <div className="flex items-center gap-6 py-5 px-5 rounded-lg border border-gray-200 bg-gray-50">
        <div className="flex-1 overflow-x-auto">
          <div className="font-mono text-[15px] text-gray-800 leading-relaxed whitespace-nowrap w-max mx-auto">
            {children}
          </div>
        </div>
        {num && (
          <span className="font-mono text-[11px] text-gray-400 shrink-0">
            {num}
          </span>
        )}
      </div>
    </figure>
  );
}