"use client";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50"
      style={{ background: "rgba(250,245,239,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(44,24,16,0.08)" }}
    >
      <nav className="max-w-5xl mx-auto px-5 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl group-hover:animate-pulse-soft" aria-hidden>🌿</span>
          <span
            className="font-display font-medium text-xl leading-none"
            style={{ color: "var(--walnut)" }}
          >
            {siteConfig.coachName.split(" ")[0]}{" "}
            <span style={{ color: "var(--terracotta)", fontStyle: "italic" }}>
              {siteConfig.coachName.split(" ")[1]}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium" style={{ color: "rgba(44,24,16,0.65)" }}>
          {[["Home", "/"], ["About", "/about"], ["Programs", "/services"]].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="relative py-1 hover:opacity-100 transition-opacity"
              style={{ opacity: 0.7 }}
            >
              {label}
            </Link>
          ))}
          <a
            href={siteConfig.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-heart px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ background: "var(--terracotta)" }}
          >
            Book Free Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-0.5 rounded-full transition-all duration-300"
              style={{
                background: "var(--walnut)",
                opacity: i === 1 && open ? 0 : 1,
                transform: i === 0 && open ? "rotate(45deg) translate(4px,4px)" : i === 2 && open ? "rotate(-45deg) translate(4px,-4px)" : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-5 py-6 flex flex-col gap-5 text-base font-medium"
          style={{ background: "var(--linen)", borderTop: "1px solid rgba(44,24,16,0.08)" }}
        >
          {[["Home", "/"], ["About", "/about"], ["Programs", "/services"]].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              style={{ color: "rgba(44,24,16,0.7)" }}
            >
              {label}
            </Link>
          ))}
          <a
            href={siteConfig.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-heart text-center py-3.5 rounded-full font-semibold text-white"
            style={{ background: "var(--terracotta)" }}
          >
            Book Your Free Discovery Call →
          </a>
        </div>
      )}
    </header>
  );
}
