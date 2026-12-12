"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { ScrollProgressBar, EASE_SMOOTH } from "./MotionPrimitives";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Nutrition & Science", href: "/nutrition" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "3-Week Menu", href: "/menu" },
  { label: "About Us", href: "/about" },
];

export function BenchBoxMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#58111A" />
      <rect
        x="7"
        y="12"
        width="26"
        height="19"
        rx="4"
        stroke="#FAF3E3"
        strokeWidth="2"
      />
      <path
        d="M14 12V10C14 8.34315 15.3431 7 17 7H23C24.6569 7 26 8.34315 26 10V12"
        stroke="#F2D583"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="7"
        y1="19"
        x2="33"
        y2="19"
        stroke="#F2D583"
        strokeWidth="1.75"
      />
      <circle cx="20" cy="25" r="2.2" fill="#FAF3E3" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-md border-b border-warm-border/80 shadow-[0_6px_28px_rgba(88,17,26,0.07)] py-3"
            : "bg-cream/85 backdrop-blur-md border-b border-warm-border/40 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
            onClick={() => setMobileOpen(false)}
          >
            <BenchBoxMark className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-none">
              <span className="font-display text-xl font-bold tracking-tight text-maroon-900 block">
                BenchBox
              </span>
              <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-gold-700 hidden sm:block mt-0.5">
                Better Breaks, Bold Beginnings
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                    active
                      ? "bg-maroon-900/10 text-maroon-900 font-semibold"
                      : "text-ink/85 hover:text-maroon-900 hover:bg-sand/70"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Contact Us CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm transition-all active:scale-[0.98] ${
                isActive("/contact")
                  ? "bg-gold-300 text-maroon-950 ring-2 ring-maroon-900/20"
                  : "bg-maroon-900 text-cream hover:bg-maroon-800 hover:shadow-md"
              }`}
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-warm-border bg-sand/70 text-maroon-900 hover:bg-sand transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_SMOOTH }}
            className="fixed inset-0 top-[64px] z-40 lg:hidden bg-cream/98 backdrop-blur-xl overflow-y-auto border-t border-warm-border"
          >
            <div className="px-6 py-8 flex flex-col gap-2 max-w-md mx-auto">
              {NAV_LINKS.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-3.5 px-4 rounded-xl font-display text-lg font-semibold transition-colors ${
                        active
                          ? "bg-maroon-900 text-cream"
                          : "text-maroon-900 hover:bg-sand/80"
                      }`}
                    >
                      {link.label}
                      <ArrowRight
                        className={`w-4 h-4 ${
                          active ? "text-gold-300" : "text-gold-700"
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-6 mt-4 border-t border-warm-border">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-maroon-900 text-cream text-base font-semibold shadow-md hover:bg-maroon-800 transition-colors"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
