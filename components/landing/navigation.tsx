"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import logo from "@/app/bglogo.png";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "How it works", href: "#how-it-works" },
  { name: "Developers", href: "#developers" },
  { name: "Pricing", href: "#pricing" },
  { name: "SDK", href: "#security" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
          <span className="font-mono uppercase tracking-widest text-background/70">Announcement</span>
          <span className="hidden md:inline text-background/80">
            Waitlist is now open for teams building payment products.
          </span>
          <a href="/waitlist" className="text-[rgb(0_0_255/var(--tw-text-opacity,1))] underline underline-offset-4 transition-opacity hover:opacity-80">
            Join waitlist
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
            <a href="#" className="flex items-center gap-2 group">
              <Image
                src={logo}
                alt="ArcenPay Logo"
                className={`transition-all duration-500 ${isScrolled ? "h-6 w-auto" : "h-8 w-auto"}`}
                style={{ filter: "brightness(0) saturate(100%) invert(9%) sepia(97%) saturate(6555%) hue-rotate(244deg) brightness(95%) contrast(156%)" }}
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
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a href="#" className={`text-foreground/70 hover:text-foreground transition-all duration-500 ${isScrolled ? "text-xs" : "text-sm"}`}>
                Sign in
              </a>
              <Button
                asChild
                size="sm"
                className={`bg-foreground hover:bg-foreground/90 text-background rounded-full transition-all duration-500 ${isScrolled ? "px-4 h-8 text-xs" : "px-6"}`}
              >
                <a href="/waitlist">Join waitlist</a>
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
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign in
              </Button>
              <Button
                asChild
                className="flex-1 bg-foreground text-background rounded-full h-14 text-base"
              >
                <a href="/waitlist" onClick={() => setIsMobileMenuOpen(false)}>Join waitlist</a>
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
