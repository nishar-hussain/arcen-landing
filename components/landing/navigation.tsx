"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import logo from "@/app/bglogo.png";

const navLinks = [
  { name: "Features", href: "/#features" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Pricing", href: "/pricing" },
  { name: "Components", href: "/#security" },
  { name: "$ARCENPAY", href: "/staking" },
];

const resourcesLinks = [
  {
    name: "Documentation",
    description: "Learn how to integrate and build with ArcenPay",
    href: "https://docs.arcenpay.com/introduction",
  },
  {
    name: "SDK Reference",
    description: "Explore the React SDK and components",
    href: "https://docs.arcenpay.com/sdk/react/overview",
  },
  {
    name: "Litepaper",
    description: "The thesis, architecture, and economics of ArcenPay",
    href: "/litepaper",
  },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const resourcesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <>
      {/* Announcement Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-10 border-b border-foreground/10 bg-foreground text-background">
        <div className="max-w-[1400px] mx-auto h-full px-4 lg:px-12 flex items-center justify-center gap-3 text-xs sm:text-sm">
          <span className="font-mono uppercase tracking-widest text-background/50">Announcement</span>
          <span className="text-background/80">
            Now available for teams building payment products.
          </span>
          <a href="https://cal.com/arcenpay/30min" target="_blank" rel="noopener noreferrer" className="text-[rgb(0_0_255/var(--tw-text-opacity,1))] underline underline-offset-4 transition-opacity hover:opacity-80">
            Book a demo
          </a>
        </div>
      </div>

      <header
        className={`fixed z-50 transition-all duration-500 ${isScrolled
            ? "top-14 left-4 right-4"
            : "top-10 left-0 right-0"
          }`}
      >
        <nav
          className={`mx-auto transition-all duration-500 ${isScrolled || isMobileMenuOpen
              ? "bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-2xl shadow-lg max-w-[1200px]"
              : "bg-transparent max-w-[1400px]"
            }`}
        >
          <div
            className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${isScrolled ? "h-14" : "h-20"
              }`}
          >
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 group">
              <Image
                src={logo}
                alt="ArcenPay Logo"
                width={123}
                height={32}
                sizes="(max-width: 768px) 90px, 123px"
                className={`transition-all duration-500 object-contain ${isScrolled ? "h-6 w-auto" : "h-8 w-auto"}`}
                priority
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-12">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full" />
                </a>
              ))}

              {/* Resources Dropdown */}
              <div
                ref={resourcesRef}
                className="relative"
                onMouseEnter={() => setResourcesOpen(true)}
                onMouseLeave={() => setResourcesOpen(false)}
              >
                <button
                  className="flex items-center gap-1 text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 pointer-events-none"
                >
                  Developer
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${resourcesOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Dropdown Panel */}
                {resourcesOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-72 z-50">
                    <div className="bg-background border border-foreground/10 rounded-2xl shadow-xl p-2">
                    {resourcesLinks.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        onClick={() => setResourcesOpen(false)}
                        className="block px-4 py-3 rounded-xl hover:bg-foreground/5 transition-colors duration-200 group"
                      >
                        <div className="text-sm font-medium text-foreground group-hover:text-foreground">
                          {item.name}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {item.description}
                        </div>
                      </a>
                    ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a href="https://app.arcenpay.com" target="_blank" rel="noopener noreferrer" className={`text-foreground/70 hover:text-foreground transition-all duration-500 ${isScrolled ? "text-xs" : "text-sm"}`}>
                Get Started
              </a>
              <Button
                asChild
                size="sm"
                className={`bg-foreground hover:bg-foreground/90 text-background rounded-full transition-all duration-500 ${isScrolled ? "px-4 h-8 text-xs" : "px-6"}`}
              >
                <a href="https://cal.com/arcenpay/30min" target="_blank" rel="noopener noreferrer">Book a demo</a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

        </nav>

        {/* Mobile Menu - Full Screen Overlay */}
        <div
          className={`md:hidden fixed inset-0 bg-background z-40 transition-all duration-500 ${isMobileMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
            }`}
          style={{ top: 0 }}
        >
          <div className="flex flex-col h-full px-8 pt-28 pb-8">
            {/* Navigation Links */}
            <div className="flex-1 flex flex-col justify-center gap-8">
              {navLinks.map((link, i) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-5xl font-display text-foreground hover:text-muted-foreground transition-all duration-500 ${isMobileMenuOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                    }`}
                  style={{ transitionDelay: isMobileMenuOpen ? `${i * 75}ms` : "0ms" }}
                >
                  {link.name}
                </a>
              ))}

              {/* Resources in mobile — expand inline */}
              <div
                className={`transition-all duration-500 ${isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: isMobileMenuOpen ? `${navLinks.length * 75}ms` : "0ms" }}
              >
                <div className="text-5xl font-display text-foreground/40 mb-4">Developer</div>
                <div className="flex flex-col gap-4 pl-2 border-l border-foreground/10">
                  {resourcesLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="group"
                    >
                      <div className="text-xl font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                        {item.name}
                      </div>
                      <div className="text-sm text-muted-foreground mt-0.5">{item.description}</div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTAs */}
            <div className={`flex gap-4 pt-8 border-t border-foreground/10 transition-all duration-500 ${isMobileMenuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: isMobileMenuOpen ? "300ms" : "0ms" }}
            >
              <Button
                variant="outline"
                className="flex-1 rounded-full h-14 text-base"
                asChild
              >
                <a href="https://app.arcenpay.com" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>
                  Get Started
                </a>
              </Button>
              <Button
                asChild
                className="flex-1 bg-foreground text-background rounded-full h-14 text-base"
              >
                <a href="https://cal.com/arcenpay/30min" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>Book a demo</a>
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
