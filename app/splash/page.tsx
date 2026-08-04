import type { Metadata } from 'next';
import Image from "next/image";
import logo from "@/app/bglogo.png";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'ArcenPay',
  description: 'ArcenPay — The Protocol for On-Chain Subscriptions',
  alternates: { canonical: '/' },
  robots: { index: false, follow: false },
};

export default function SplashPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/lavender_sunset_landscape.png"
        alt="Lavender Sunset Landscape"
        fill
        sizes="100vw"
        priority
        className="absolute inset-0 object-cover object-center z-0"
      />
      
      {/* Subtle overlay to ensure logo pops if needed */}
      <div className="absolute inset-0 bg-black/5 z-0" />

      {/* Center Logo Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-4">
        <Link href="/" className="group flex flex-col items-center gap-4">
          <Image
            src={logo}
            alt="ArcenPay Logo"
            width={80}
            height={80}
            className="drop-shadow-lg transition-transform duration-500 group-hover:scale-110"
          />
          <h1 className="text-white text-5xl md:text-7xl font-display tracking-tight drop-shadow-xl text-center">
            ArcenPay
          </h1>
        </Link>
      </div>

      {/* Optional: Navigation hint */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-white/80 text-sm font-mono tracking-widest uppercase mb-2">Explore the platform</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent animate-pulse" />
      </div>
    </main>
  );
}
