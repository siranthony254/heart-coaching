import Link from "next/link";
import { siteConfig } from "@/lib/content";

export default function Footer() {
  return (
    <footer style={{ background: "var(--walnut)", color: "rgba(250,245,239,0.6)" }} className="py-14 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">
          {/* Brand */}
          <div className="max-w-xs">
            <p className="font-display text-2xl mb-2" style={{ color: "var(--linen)" }}>
              {siteConfig.coachName}
            </p>
            <p className="text-sm mb-4" style={{ color: "var(--rose)", opacity: 0.9 }}>
              {siteConfig.coachTagline}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "rgba(250,245,239,0.45)" }}>
              Helping people build relationships that feel genuinely good — not just good enough.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <nav className="flex flex-col gap-2.5 text-sm">
              <p className="font-semibold mb-1 text-xs tracking-widest uppercase" style={{ color: "var(--rose)" }}>
                Pages
              </p>
              {[["Home", "/"], ["About", "/about"], ["Programs", "/services"]].map(([label, href]) => (
                <Link key={href} href={href} className="hover:opacity-100 transition-opacity" style={{ opacity: 0.55 }}>
                  {label}
                </Link>
              ))}
            </nav>
            <nav className="flex flex-col gap-2.5 text-sm">
              <p className="font-semibold mb-1 text-xs tracking-widest uppercase" style={{ color: "var(--rose)" }}>
                Connect
              </p>
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity" style={{ opacity: 0.55 }}>Instagram</a>
              <a href={`mailto:${siteConfig.email}`} className="hover:opacity-100 transition-opacity" style={{ opacity: 0.55 }}>{siteConfig.email}</a>
              <a href={siteConfig.applyUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity" style={{ color: "var(--rose)", opacity: 0.9 }}>Book a Call</a>
            </nav>
          </div>
        </div>

        {/* Bottom strip */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(250,245,239,0.1)" }}
        >
          <p className="text-xs" style={{ color: "rgba(250,245,239,0.3)" }}>
            © {new Date().getFullYear()} {siteConfig.coachName}. All rights reserved.
          </p>
          <a
            href={siteConfig.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-heart px-6 py-2.5 rounded-full text-sm font-semibold"
            style={{ background: "var(--terracotta)", color: "#fff" }}
          >
            Book Free Discovery Call →
          </a>
        </div>
      </div>
    </footer>
  );
}
