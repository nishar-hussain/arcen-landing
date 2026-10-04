import Image from "next/image";
import logo from "@/app/bglogo.png";

export function LitepaperNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="/" className="flex items-center">
          <Image
            src={logo}
            alt="ArcenPay"
            width={123}
            height={32}
            className="h-7 w-auto object-contain"
          />
        </a>
        <div className="flex items-center gap-6">
          <a
            href="https://docs.arcenpay.com/introduction"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-gray-900 transition-colors"
          >
            Docs
          </a>
          <a
            href="/"
            className="text-sm text-gray-400 hover:text-gray-900 transition-colors"
          >
            ← Back to site
          </a>
        </div>
      </div>
    </nav>
  );
}