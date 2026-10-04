export function BlockQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="border-l-2 border-gray-900 pl-5 text-gray-800 font-medium leading-[1.8] my-2">
      {children}
    </blockquote>
  );
}