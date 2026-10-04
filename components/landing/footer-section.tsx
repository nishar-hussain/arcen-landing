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
    { name: "Contact", href: "/contact" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks = [
  { name: "X", href: "https://x.com/arcenpayhq", icon: XIcon },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/arcenpay/?viewAsMember=true", icon: LinkedInIcon },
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
            <div
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "12px",
                padding: "20px 24px",
                fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
                width: "100%",
                maxWidth: "640px",
              }}
            >
              <p
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.15em",
                  color: "#ffffff",
                  textTransform: "uppercase",
                  marginBottom: "18px",
                  fontWeight: 700,
                }}
              >
                PROOF ON BOT MAINNET
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.15em",
                      color: "#6b7280",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    CHAIN ID
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#34d399",
                    }}
                  >
                    677
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.15em",
                      color: "#6b7280",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    REGISTRY ADDRESS
                  </span>
                  <a
                    href="https://scan.botchain.ai/address/0xea549C49A1A97faC398F977BCC0D65256c5419d9"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "11px",
                      color: "#34d399",
                      textDecoration: "none",
                      wordBreak: "break-all",
                      textAlign: "right",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    0xea549C49A1A97faC398F977BCC0D65256c5419d9
                  </a>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.15em",
                      color: "#6b7280",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    LATEST RECEIPT
                  </span>
                  <a
                    href="https://scan.botchain.ai/tx/0xe3da1fd11f2be099030710576ba98a6342048d6f61eea67d0494c2fc951f73b2"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "11px",
                      color: "#34d399",
                      textDecoration: "none",
                      wordBreak: "break-all",
                      textAlign: "right",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    0xe3da1fd11f2be099030710576ba98a6342048d6f61eea67d0494c2fc951f73b2
                  </a>
                </div>
              </div>

              <div
                style={{
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  marginTop: "16px",
                  marginBottom: "14px",
                }}
              />

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "24px",
                  flexWrap: "wrap",
                }}
              >
                <a
                  href="https://botchain.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "11px",
                    color: "#34d399",
                    textDecoration: "none",
                    letterSpacing: "0.05em",
                    transition: "opacity 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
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
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "11px",
                    color: "#34d399",
                    textDecoration: "none",
                    letterSpacing: "0.05em",
                    transition: "opacity 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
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
                {title === "Company" && (
                  <div className="mt-6 text-[10px] sm:text-xs text-zinc-500 font-mono tracking-widest uppercase whitespace-nowrap">
                    &copy; {currentYear} &bull; ARCENPAY &bull; ALL RIGHTS RESERVED
                  </div>
                )}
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

        {/* Bottom Section with huge text and copyright */}
        <div className="relative w-full mt-10 pt-16 pb-6 flex flex-col justify-end min-h-[200px] sm:min-h-[250px]">
          
          {/* Huge background text */}
          <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden h-full flex items-end justify-center pb-[2vw] z-0">
            <span className="font-bold text-[18vw] leading-none text-white/10 tracking-normal font-sans select-none">
              Arcenpay
            </span>
          </div>



        </div>
      </div>
    </footer>
  );
}
