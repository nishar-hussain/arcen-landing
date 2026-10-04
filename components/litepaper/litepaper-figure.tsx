export function LitepaperFigure({
  src,
  alt,
  caption,
  num,
}: {
  src: string;
  alt: string;
  caption: string;
  num: string;
}) {
  return (
    <figure className="rounded-xl border border-gray-200 overflow-hidden">
      <div className="bg-white p-2">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full max-h-[70vh] object-contain mx-auto"
        />
      </div>
      <figcaption className="px-4 py-2 border-t border-gray-200 flex items-baseline gap-3">
        <span className="font-mono text-[11px] text-gray-400 shrink-0">
          {num}
        </span>
        <span className="text-xs text-gray-500">{caption}</span>
      </figcaption>
    </figure>
  );
}