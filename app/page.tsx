import { siteConfig } from "@/lib/content";
import CTAButton from "@/components/CTAButton";
import Link from "next/link";

export default function HomePage() {
  const { hero, painPoints, transformation, offers, steps, testimonials } = siteConfig;

  return (
    <>
      {/* ═══════════════════════════════════════════════
          HERO — Warm, intimate, immediate
      ═══════════════════════════════════════════════ */}
      <section
        className="relative min-h-[92vh] flex items-center overflow-hidden px-5 py-24"
        style={{ background: "var(--walnut)" }}
      >
        {/* Organic background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="blob animate-float absolute -top-20 -right-20 w-96 h-96 opacity-20"
            style={{ background: "var(--terracotta)" }}
          />
          <div
            className="blob-2 absolute bottom-10 -left-32 w-80 h-80 opacity-15"
            style={{ background: "var(--sage)" }}
          />
          <div
            className="blob absolute top-1/2 right-1/4 w-48 h-48 opacity-10"
            style={{ background: "var(--rose)" }}
          />
          {/* Subtle grid lines */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: "linear-gradient(rgba(250,245,239,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(250,245,239,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }} />
        </div>

        <div className="relative max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Left — Copy */}
          <div>
            {/* Badge */}
            <div
              className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-8"
              style={{ background: "rgba(232,180,160,0.15)", border: "1px solid rgba(232,180,160,0.3)", color: "var(--rose)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse-soft" style={{ background: "var(--rose)" }} />
              {hero.badge}
            </div>

            {/* Headline */}
            <h1
              className="animate-fade-up delay-1 font-display font-medium leading-[1.1] mb-6"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", color: "var(--linen)" }}
            >
              You Deserve a Love{" "}
              <em style={{ color: "var(--rose)" }}>That Doesn&apos;t Leave<br />You Guessing.</em>
            </h1>

            {/* Sub */}
            <p
              className="animate-fade-up delay-2 text-lg leading-relaxed mb-10"
              style={{ color: "rgba(250,245,239,0.65)", maxWidth: "42ch" }}
            >
              {hero.subheadline}
            </p>

            {/* CTAs */}
            <div className="animate-fade-up delay-3 flex flex-col sm:flex-row gap-4 mb-10">
              <CTAButton size="lg" />
              <Link
                href={hero.secondaryUrl}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-semibold text-base transition-all"
                style={{ color: "rgba(250,245,239,0.7)", border: "2px solid rgba(250,245,239,0.2)" }}
              >
                {hero.secondaryCta}
              </Link>
            </div>

            {/* Trust micro-line */}
            <p
              className="animate-fade-up delay-4 text-sm"
              style={{ color: "rgba(250,245,239,0.35)" }}
            >
              🌿 500+ people coached &nbsp;·&nbsp; 3 continents &nbsp;·&nbsp; No pressure, just clarity
            </p>
          </div>

          {/* Right — Floating testimonial card */}
          <div className="animate-fade-up delay-5 hidden md:flex flex-col gap-5">
            {/* Main quote card */}
            <div
              className="card-warm rounded-3xl p-8 relative"
              style={{ background: "rgba(250,245,239,0.07)", border: "1px solid rgba(250,245,239,0.12)", backdropFilter: "blur(8px)" }}
            >
              <div className="big-quote relative pl-6 pt-8">
                <p
                  className="font-display text-xl italic leading-relaxed mb-6"
                  style={{ color: "rgba(250,245,239,0.85)" }}
                >
                  &ldquo;I finally stopped dating people who couldn&apos;t show up for me. That shift changed my whole life.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: "var(--terracotta)", color: "#fff" }}
                  >
                    ZK
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--linen)" }}>Zara K.</p>
                    <p className="text-xs" style={{ color: "rgba(250,245,239,0.4)" }}>Nairobi · 12-Week Program</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mini stats row */}
            <div className="grid grid-cols-3 gap-3">
              {[["500+", "Clients"], ["94%", "Satisfaction"], ["4.9★", "Rating"]].map(([num, label]) => (
                <div
                  key={label}
                  className="rounded-2xl p-4 text-center"
                  style={{ background: "rgba(250,245,239,0.05)", border: "1px solid rgba(250,245,239,0.1)" }}
                >
                  <p className="font-display text-2xl font-medium" style={{ color: "var(--rose)" }}>{num}</p>
                  <p className="text-xs mt-1" style={{ color: "rgba(250,245,239,0.4)" }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PAIN POINTS — "You're not broken"
      ═══════════════════════════════════════════════ */}
      <section className="py-24 px-5" style={{ background: "var(--linen)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--terracotta)" }}
            >
              If any of this sounds familiar…
            </p>
            <h2
              className="font-display font-medium leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--walnut)" }}
            >
              You&apos;re Not Broken.<br />
              <em style={{ color: "var(--terracotta)" }}>You&apos;re Just Missing a Map.</em>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {painPoints.map((p, i) => (
              <div
                key={i}
                className="card-warm rounded-2xl p-7"
                style={{ background: "#fff", border: "1px solid rgba(44,24,16,0.07)" }}
              >
                <span className="text-3xl mb-4 block">{p.icon}</span>
                <h3 className="font-semibold text-base mb-2" style={{ color: "var(--walnut)" }}>{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(44,24,16,0.55)" }}>{p.desc}</p>
              </div>
            ))}
          </div>

          <div
            className="mt-10 rounded-3xl px-8 py-7 text-center"
            style={{ background: "var(--blush)", border: "1px solid rgba(196,98,45,0.15)" }}
          >
            <p
              className="font-display text-xl md:text-2xl italic"
              style={{ color: "var(--walnut)" }}
            >
              These patterns aren&apos;t your fault — but changing them is your responsibility. <br/>
              <span style={{ color: "var(--terracotta)" }}>That&apos;s where I come in.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FREE OFFER — Lead magnet
      ═══════════════════════════════════════════════ */}
      <section
        className="py-16 px-5"
        id="free-guide"
        style={{ background: "var(--sage)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "rgba(250,245,239,0.7)" }}>
            Free Resource
          </p>
          <h2
            className="font-display font-medium mb-4"
            style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", color: "var(--linen)" }}
          >
            {offers[0].name}
          </h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(250,245,239,0.8)", maxWidth: "46ch", margin: "0 auto 2rem" }}>
            {offers[0].desc}
          </p>
          <a
            href={offers[0].ctaUrl}
            className="btn-heart inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base"
            style={{ background: "var(--linen)", color: "var(--walnut)" }}
          >
            {offers[0].cta} →
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TRANSFORMATION — Before / After
      ═══════════════════════════════════════════════ */}
      <section className="py-24 px-5" style={{ background: "var(--linen)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--terracotta)" }}>
              The Shift
            </p>
            <h2
              className="font-display font-medium leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--walnut)" }}
            >
              From Confusion to Clarity
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Before */}
            <div
              className="rounded-3xl p-8"
              style={{ background: "rgba(44,24,16,0.04)", border: "1px solid rgba(44,24,16,0.1)" }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-6"
                style={{ color: "rgba(44,24,16,0.4)" }}
              >
                Right now, you might be…
              </p>
              <ul className="space-y-4">
                {transformation.before.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-base mt-0.5 shrink-0" style={{ color: "rgba(44,24,16,0.3)" }}>✗</span>
                    <span className="text-sm leading-relaxed" style={{ color: "rgba(44,24,16,0.6)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div
              className="rounded-3xl p-8 relative overflow-hidden"
              style={{ background: "var(--walnut)" }}
            >
              <div
                className="blob absolute -top-10 -right-10 w-40 h-40 opacity-20"
                style={{ background: "var(--terracotta)" }}
              />
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-6 relative"
                style={{ color: "var(--rose)", opacity: 0.8 }}
              >
                After working together…
              </p>
              <ul className="space-y-4 relative">
                {transformation.after.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-base mt-0.5 shrink-0" style={{ color: "var(--sage)" }}>✓</span>
                    <span className="text-sm leading-relaxed" style={{ color: "rgba(250,245,239,0.8)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          HOW IT WORKS — Steps
      ═══════════════════════════════════════════════ */}
      <section className="py-24 px-5" style={{ background: "#fff" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--sage)" }}>
              The Process
            </p>
            <h2
              className="font-display font-medium"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--walnut)" }}
            >
              What Working Together Looks Like
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {i < steps.length - 1 && (
                  <div
                    className="hidden md:block absolute top-8 left-full w-5 h-px z-10"
                    style={{ background: "rgba(44,24,16,0.15)" }}
                  />
                )}
                <div
                  className="card-warm rounded-2xl p-6 h-full"
                  style={{ background: "var(--linen)", border: "1px solid rgba(44,24,16,0.07)" }}
                >
                  <p
                    className="font-display text-4xl mb-4"
                    style={{ color: "var(--rose)", opacity: 0.6 }}
                  >
                    {step.num}
                  </p>
                  <h3 className="font-semibold mb-2 text-sm" style={{ color: "var(--walnut)" }}>{step.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(44,24,16,0.55)" }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TESTIMONIALS — Story-driven
      ═══════════════════════════════════════════════ */}
      <section className="py-24 px-5" style={{ background: "var(--linen)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--terracotta)" }}>
              Real Stories
            </p>
            <h2
              className="font-display font-medium"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--walnut)" }}
            >
              They Did the Work.<br />
              <em style={{ color: "var(--terracotta)" }}>This Is What Changed.</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="card-warm rounded-3xl p-7 flex flex-col"
                style={{ background: "#fff", border: "1px solid rgba(44,24,16,0.07)" }}
              >
                <span className="text-3xl mb-5 block">{t.emoji}</span>

                {/* Result badge */}
                <div
                  className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold mb-5"
                  style={{ background: "rgba(143,175,143,0.15)", color: "var(--sage)", border: "1px solid rgba(143,175,143,0.3)" }}
                >
                  {t.result}
                </div>

                <p
                  className="font-display text-lg italic leading-relaxed flex-1 mb-6"
                  style={{ color: "var(--walnut)", opacity: 0.8 }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div
                  className="pt-5 flex items-center gap-3"
                  style={{ borderTop: "1px solid rgba(44,24,16,0.08)" }}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: "var(--terracotta)" }}
                  >
                    {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--walnut)" }}>{t.name}</p>
                    <p className="text-xs" style={{ color: "rgba(44,24,16,0.4)" }}>{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FINAL CTA — Warm & personal
      ═══════════════════════════════════════════════ */}
      <section
        className="py-28 px-5 relative overflow-hidden"
        style={{ background: "var(--blush)" }}
      >
        <div
          className="blob absolute top-0 right-0 w-96 h-96 opacity-30 pointer-events-none"
          style={{ background: "var(--rose)" }}
        />
        <div className="relative max-w-2xl mx-auto text-center">
          <span className="text-5xl block mb-6">🌿</span>
          <h2
            className="font-display font-medium mb-5 leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--walnut)" }}
          >
            Ready to Stop Guessing<br />and Start Choosing?
          </h2>
          <p
            className="text-lg leading-relaxed mb-10"
            style={{ color: "rgba(44,24,16,0.65)", maxWidth: "42ch", margin: "0 auto 2.5rem" }}
          >
            Your free discovery call is a no-pressure conversation. We&apos;ll look at what&apos;s really getting in your way — and whether working together makes sense.
          </p>
          <CTAButton size="lg" />
          <p className="mt-5 text-sm" style={{ color: "rgba(44,24,16,0.4)" }}>
            30 minutes · Free · No commitment
          </p>
        </div>
      </section>
    </>
  );
}
