"use client";

import Image from "next/image";
import logo from "@/app/bglogo.png";

export function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.005 4.044H5.078z" />
    </svg>
  );
}

export function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function TelegramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12zM5.894 11.779l11.566-4.458c.538-.196 1.006.128.832.94l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954z" />
    </svg>
  );
}

export function GitHubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.085 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function ArcenPayIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="512" height="512" fill="#0B59E5" rx="100"/>
      <polygon points="214,142 284,142 414,414 344,414" fill="#ffffff" />
      <circle cx="230" cy="265" r="45" fill="#1CA1FC" />
      <circle cx="170" cy="350" r="50" fill="#ffffff" />
    </svg>
  );
}

const footerLinks = {
  Product: [
    { name: "Features", href: "/#features" },
    { name: "How it works", href: "/#how-it-works" },
    { name: "Pricing", href: "/pricing" },
    { name: "SDK", href: "/#security" },
  ],
  Resources: [
    { name: "Documentation", href: "https://docs.arcenpay.com/introduction" },
    { name: "SDK Reference", href: "https://docs.arcenpay.com/sdk/react/overview" },
    { name: "Litepaper", href: "/litepaper" },
  ],
  Company: [
    { name: "About us", href: "/about" },
    { name: "Support", href: "/contact" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks = [
  { name: "X", href: "https://x.com/arcenpayhq", icon: XIcon },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/arcenpay/?viewAsMember=true", icon: LinkedInIcon },
  { name: "GitHub", href: "https://github.com/Arcenpay", icon: GitHubIcon },
  { name: "Telegram", href: "https://t.me/+u3MCqvRFeh43NWU1", icon: TelegramIcon },
];

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white overflow-hidden pt-20">
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Main Footer Grid */}
        <div className="pb-16 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Left Column (Brand Info) */}
          <div className="col-span-12 md:col-span-5 flex flex-col gap-8">

            {/* Proof on Bot Mainnet Card */}
            <div className="w-full max-w-[640px] rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-6 font-mono text-[11px] backdrop-blur-sm shadow-xl">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[11px] tracking-[0.15em] text-white font-bold uppercase">
                    PROOF ON BOT MAINNET
                  </span>
                </div>
                <span className="text-[10px] tracking-wider text-emerald-400/90 font-semibold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  LIVE
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4 py-0.5">
                  <span className="text-[11px] tracking-[0.15em] text-zinc-500 uppercase shrink-0">
                    CHAIN ID
                  </span>
                  <span className="text-[11px] text-emerald-400 font-semibold">
                    677
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 py-0.5">
                  <span className="text-[11px] tracking-[0.15em] text-zinc-500 uppercase shrink-0">
                    REGISTRY ADDRESS
                  </span>
                  <a
                    href="https://scan.botchain.ai/address/0xea549C49A1A97faC398F977BCC0D65256c5419d9"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="0xea549C49A1A97faC398F977BCC0D65256c5419d9"
                    className="text-[11px] text-emerald-400 hover:text-emerald-300 transition-colors text-right truncate min-w-0 font-mono hover:underline"
                  >
                    <span className="hidden sm:inline">0xea549C49A1A97faC398F977BCC0D65256c5419d9</span>
                    <span className="sm:hidden">0xea54...19d9</span>
                  </a>
                </div>

                <div className="flex items-center justify-between gap-3 py-0.5">
                  <span className="text-[11px] tracking-[0.15em] text-zinc-500 uppercase shrink-0">
                    LATEST RECEIPT
                  </span>
                  <a
                    href="https://scan.botchain.ai/tx/0xe3da1fd11f2be099030710576ba98a6342048d6f61eea67d0494c2fc951f73b2"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="0xe3da1fd11f2be099030710576ba98a6342048d6f61eea67d0494c2fc951f73b2"
                    className="text-[11px] text-emerald-400 hover:text-emerald-300 transition-colors text-right truncate min-w-0 font-mono hover:underline"
                  >
                    <span className="hidden xl:inline">0xe3da1fd11f2be099030710576ba98a6342048d6f61eea67d0494c2fc951f73b2</span>
                    <span className="xl:hidden">0xe3da...73b2</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-white/[0.08] mt-4 mb-3.5" />

              <div className="flex items-center justify-between sm:justify-start gap-4 sm:gap-6 flex-wrap">
                <a
                  href="https://botchain.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 hover:text-emerald-300 tracking-[0.05em] transition-opacity hover:opacity-80"
                >
                  Built on BOT Chain
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>

                <a
                  href="https://scan.botchain.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 hover:text-emerald-300 tracking-[0.05em] transition-opacity hover:opacity-80"
                >
                  BOTScan explorer
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white mb-4 max-w-sm">
                Billing infrastructure for on-chain subscriptions.
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
                One protocol. Every payment flow. Made by humans who care about the craft.
              </p>
            </div>
          </div>

          {/* Right Columns (Links) */}
          <div className="col-span-12 md:col-span-7 grid grid-cols-2 sm:grid-cols-5 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500 mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-2"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            
            {/* Connect Column */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500 mb-6">Connect</h3>
              <div className="flex gap-5 mb-12">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white transition-colors flex items-center justify-center group"
                      aria-label={link.name}
                    >
                      <Icon className="w-5 h-5 transition-transform group-hover:-translate-y-1" />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* Huge background text */}
        <div className="relative w-full mt-10 pt-16 pb-6 flex flex-col justify-end min-h-[160px] sm:min-h-[220px]">
          <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden h-full flex items-end justify-center pb-[2vw] z-0">
            <span className="font-bold text-[18vw] leading-none text-white/10 tracking-normal font-sans select-none">
              Arcenpay
            </span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 py-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs font-mono text-zinc-500 tracking-wider">
          <p className="text-center sm:text-left">
            &copy; {currentYear} &bull; ARCENPAY &bull; ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-zinc-400">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
