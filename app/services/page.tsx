import { siteConfig } from "@/lib/content";
import CTAButton from "@/components/CTAButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Programs | ${siteConfig.coachName}`,
  description: "Relationship coaching programs for singles and couples — from a free guide to full 1:1 transformation.",
};

export default function ServicesPage() {
  const { offers, steps, testimonials, faqs } = siteConfig;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="py-28 px-5 relative overflow-hidden"
        style={{ background: "var(--walnut)" }}
      >
        <div className="blob absolute top-0 right-0 w-96 h-96 opacity-15 pointer-events-none" style={{ background: "var(--rose)" }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "var(--rose)", opacity: 0.8 }}>
            Work With Me
          </p>
          <h1
            className="font-display font-medium mb-6 leading-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "var(--linen)" }}
          >
            Choose Your<br />
            <em style={{ color: "var(--rose)" }}>Starting Point</em>
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: "rgba(250,245,239,0.6)", maxWidth: "46ch", margin: "0 auto" }}>
            Whether you&apos;re just starting to explore or ready for full transformation — there&apos;s a place for you here.
          </p>
        </div>
      </section>

      {/* ── OFFER HIERARCHY ─────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "var(--linen)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-5">
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--terracotta)" }}>
              Programs
            </p>
            <p className="text-sm" style={{ color: "rgba(44,24,16,0.5)" }}>
              Start where you are. Upgrade when you&apos;re ready.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {offers.map((offer, i) => (
              <div
                key={i}
                className={`card-warm rounded-3xl p-8 flex flex-col relative overflow-hidden ${offer.highlight ? "md:scale-105 md:-mt-3 md:mb-3" : ""}`}
                style={{
                  background: offer.highlight ? "var(--walnut)" : "#fff",
                  border: offer.highlight ? "none" : "1px solid rgba(44,24,16,0.08)",
                  boxShadow: offer.highlight ? "0 24px 60px rgba(44,24,16,0.25)" : undefined,
                }}
              >
                {offer.highlight && (
                  <div className="blob absolute -top-10 -right-10 w-48 h-48 opacity-20 pointer-events-none" style={{ background: "var(--terracotta)" }} />
                )}

                {offer.highlight && (
                  <div
                    className="absolute top-5 right-5 text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ background: "var(--terracotta)", color: "#fff" }}
                  >
                    Most Popular
                  </div>
                )}

                {/* Tier badge */}
                <span
                  className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-5 self-start"
                  style={{
                    background: offer.highlight ? "rgba(250,245,239,0.1)" : "rgba(196,98,45,0.1)",
                    color: offer.highlight ? "var(--rose)" : "var(--terracotta)",
                  }}
                >
                  {offer.tier}
                </span>

                <h3
                  className="font-display text-2xl font-medium mb-3 leading-snug"
                  style={{ color: offer.highlight ? "var(--linen)" : "var(--walnut)" }}
                >
                  {offer.name}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-6 flex-1"
                  style={{ color: offer.highlight ? "rgba(250,245,239,0.6)" : "rgba(44,24,16,0.55)" }}
                >
                  {offer.desc}
                </p>

                {offer.includes && (
                  <ul className="space-y-2.5 mb-8">
                    {offer.includes.map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <span className="shrink-0 text-sm mt-0.5" style={{ color: offer.highlight ? "var(--sage)" : "var(--sage)" }}>✓</span>
                        <span className="text-xs leading-relaxed" style={{ color: offer.highlight ? "rgba(250,245,239,0.7)" : "rgba(44,24,16,0.65)" }}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <a
                  href={offer.ctaUrl}
                  target={offer.tier === "Free" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="btn-heart text-center py-3.5 rounded-full font-semibold text-sm relative"
                  style={{
                    background: offer.highlight ? "var(--terracotta)" : "var(--linen)",
                    color: offer.highlight ? "#fff" : "var(--walnut)",
                    border: offer.highlight ? "none" : "2px solid rgba(44,24,16,0.15)",
                  }}
                >
                  {offer.cta} →
                </a>
              </div>
            ))}
          </div>

          <p className="text-center text-xs mt-8" style={{ color: "rgba(44,24,16,0.4)" }}>
            Not sure which is right for you? The free discovery call will tell us both. No pressure.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "#fff" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--sage)" }}>Step by Step</p>
            <h2 className="font-display font-medium" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--walnut)" }}>
              From First Call to Lasting Change
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-5 h-px z-10" style={{ background: "rgba(44,24,16,0.12)" }} />
                )}
                <div
                  className="card-warm rounded-2xl p-6 h-full"
                  style={{ background: "var(--linen)", border: "1px solid rgba(44,24,16,0.07)" }}
                >
                  <p className="font-display text-4xl mb-4" style={{ color: "var(--rose)", opacity: 0.5 }}>{step.num}</p>
                  <h3 className="font-semibold mb-2 text-sm" style={{ color: "var(--walnut)" }}>{step.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(44,24,16,0.55)" }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED TESTIMONIAL ────────────────────────── */}
      <section className="py-20 px-5" style={{ background: "var(--blush)" }}>
        <div className="max-w-3xl mx-auto">
          <div
            className="rounded-3xl p-10 md:p-14 relative overflow-hidden"
            style={{ background: "var(--linen)", border: "1px solid rgba(44,24,16,0.08)" }}
          >
            <div className="blob absolute -top-10 -left-10 w-48 h-48 opacity-20 pointer-events-none" style={{ background: "var(--rose)" }} />
            <div className="relative">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: "var(--terracotta)" }}>★</span>
                ))}
              </div>
              <p
                className="font-display text-2xl md:text-3xl italic leading-relaxed mb-8"
                style={{ color: "var(--walnut)" }}
              >
                &ldquo;{testimonials[1].quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white"
                  style={{ background: "var(--terracotta)" }}
                >
                  PD
                </div>
                <div>
                  <p className="font-semibold" style={{ color: "var(--walnut)" }}>{testimonials[1].name}</p>
                  <p className="text-xs" style={{ color: "rgba(44,24,16,0.45)" }}>{testimonials[1].location} · {testimonials[1].result}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "var(--linen)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--terracotta)" }}>Questions</p>
            <h2 className="font-display font-medium" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--walnut)" }}>
              Things People Usually Ask
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl px-7 py-6"
                style={{ background: "#fff", border: "1px solid rgba(44,24,16,0.08)" }}
              >
                <h3 className="font-semibold mb-3 text-sm" style={{ color: "var(--walnut)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(44,24,16,0.6)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section className="py-28 px-5 text-center relative overflow-hidden" style={{ background: "var(--terracotta)" }}>
        <div className="blob absolute -top-20 left-0 w-80 h-80 opacity-20 pointer-events-none" style={{ background: "var(--walnut)" }} />
        <div className="blob-2 absolute bottom-0 right-0 w-64 h-64 opacity-20 pointer-events-none" style={{ background: "var(--rose)" }} />
        <div className="relative max-w-xl mx-auto">
          <h2
            className="font-display font-medium mb-5 leading-tight"
            style={{ fontSize: "clamp(2rem,5vw,3.5rem)", color: "#fff" }}
          >
            Your First Step Is Just a Conversation.
          </h2>
          <p className="text-lg leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.75)", maxWidth: "42ch", margin: "0 auto 2.5rem" }}>
            Book a free 30-minute discovery call. No pressure — just clarity on where you are and where you want to go.
          </p>
          <a
            href={siteConfig.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-heart inline-flex items-center gap-2 px-9 py-4 rounded-full font-semibold text-lg"
            style={{ background: "#fff", color: "var(--terracotta)" }}
          >
            Book My Free Call →
          </a>
          <p className="mt-5 text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>30 minutes · Free · No commitment</p>
        </div>
      </section>
    </>
  );
}
