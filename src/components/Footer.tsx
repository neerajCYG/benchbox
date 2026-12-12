import React from "react";
import Link from "next/link";
import { Award, ArrowUpRight, Mail } from "lucide-react";
import { BenchBoxMark } from "./Navbar";

const PAGE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Nutrition & Science", href: "/nutrition" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "3-Week Menu", href: "/menu" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-maroon-950 text-cream border-t border-gold-300/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <BenchBoxMark className="w-10 h-10" />
              <div>
                <span className="font-display text-2xl font-bold tracking-tight text-cream block leading-none">
                  BenchBox
                </span>
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-gold-300 block mt-1">
                  Better Breaks, Bold Beginnings.
                </span>
              </div>
            </Link>

            <p className="mt-5 font-display text-lg text-cream/90 leading-snug max-w-md">
              &ldquo;You get them ready for school. BenchBox gets their lunch
              ready.&rdquo;
            </p>

            <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream/[0.07] border border-gold-300/25 text-gold-300 text-xs font-semibold tracking-wider uppercase">
              <Award className="w-3.5 h-3.5" />
              Startup India Recognized • New Delhi
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300 mb-4">
              Pages
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-cream/80">
              {PAGE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-gold-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300 mb-4">
              Partnerships &amp; Support
            </h3>
            <p className="text-sm text-cream/80 leading-relaxed">
              Serving Senior &amp; Higher Secondary schools (Ages 7–18) across
              Delhi NCR with 100% pure vegetarian &amp; Jain meals.
            </p>
            <a
              href="mailto:primeplatefoodsllp@gmail.com"
              className="mt-3 inline-flex items-center gap-2 text-xs text-gold-300 hover:text-cream transition-colors break-all"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              primeplatefoodsllp@gmail.com
            </a>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold-300 text-maroon-950 font-bold text-sm hover:bg-cream transition-colors"
              >
                Contact Us
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <p>© {new Date().getFullYear()} BenchBox. All rights reserved.</p>
          <p>
            100% Pure Vegetarian • Dedicated Jain Stream • Food-Grade SS304
            Steel
          </p>
        </div>
      </div>
    </footer>
  );
}
