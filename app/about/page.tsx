import { siteConfig } from "@/lib/content";
import CTAButton from "@/components/CTAButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `About ${siteConfig.coachName} | ${siteConfig.coachTitle}`,
  description: "The real story behind the coaching — and why it works.",
};

export default function AboutPage() {
  const { coachName, coachBio, coachMission, coachCredentials } = siteConfig;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="relative py-28 px-5 overflow-hidden"
        style={{ background: "var(--blush)" }}
      >
        <div className="blob absolute -top-20 -left-20 w-80 h-80 opacity-30 pointer-events-none" style={{ background: "var(--rose)" }} />
        <div className="blob-2 absolute -bottom-10 right-0 w-64 h-64 opacity-20 pointer-events-none" style={{ background: "var(--sage)" }} />

        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "var(--terracotta)" }}>
            My Story
          </p>
          <h1
            className="font-display font-medium leading-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "var(--walnut)" }}
          >
            I Was You.<br />
            <em style={{ color: "var(--terracotta)" }}>Then I Chose Different.</em>
          </h1>
          <p className="text-base leading-relaxed" style={{ color: "rgba(44,24,16,0.6)", maxWidth: "48ch", margin: "0 auto" }}>
            The work I do isn&apos;t theoretical. It came from living through the patterns I now help others break.
          </p>
        </div>
      </section>

      {/* ── STORY ─────────────────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "var(--linen)" }}>
        <div className="max-w-3xl mx-auto">
          {/* Timeline bio */}
          <div className="space-y-0 mb-16">
            {coachBio.map((para, i) => (
              <div key={i} className="flex gap-8">
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-3 h-3 rounded-full shrink-0 mt-2" style={{ background: "var(--terracotta)" }} />
                  {i < coachBio.length - 1 && <div className="w-px flex-1 my-2" style={{ background: "rgba(44,24,16,0.12)" }} />}
                </div>
                <p
                  className="text-base md:text-lg leading-relaxed pb-10"
                  style={{ color: "rgba(44,24,16,0.7)" }}
                >
                  {para}
                </p>
              </div>
            ))}
          </div>

          {/* Mission card */}
          <div
            className="rounded-3xl p-10 relative overflow-hidden"
            style={{ background: "var(--walnut)" }}
          >
            <div className="blob absolute -top-10 -right-10 w-48 h-48 opacity-20 pointer-events-none" style={{ background: "var(--terracotta)" }} />
            <p className="text-xs font-semibold tracking-widest uppercase mb-5 relative" style={{ color: "var(--rose)", opacity: 0.8 }}>
              My Mission
            </p>
            <p
              className="font-display text-2xl md:text-3xl italic leading-snug relative"
              style={{ color: "var(--linen)" }}
            >
              &ldquo;{coachMission}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ── CREDENTIALS ─────────────────────────────────── */}
      <section className="py-16 px-5" style={{ background: "#fff" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--sage)" }}>
                Training & Credentials
              </p>
              <h2
                className="font-display font-medium mb-8 leading-tight"
                style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--walnut)" }}
              >
                Built on Real<br />Training, Not Just Lived Experience
              </h2>
              <ul className="space-y-4">
                {coachCredentials.map((c, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span style={{ color: "var(--sage)" }} className="mt-0.5 shrink-0 text-base">✓</span>
                    <span className="text-sm leading-relaxed" style={{ color: "rgba(44,24,16,0.7)" }}>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quote cards stack */}
            <div className="flex flex-col gap-4">
              {[
                { text: "I don't just teach relationship theory. I've lived the work and earned every insight.", icon: "🌿" },
                { text: "My approach blends evidence-based frameworks with genuine human warmth — because love isn't clinical.", icon: "💛" },
              ].map((q, i) => (
                <div
                  key={i}
                  className="card-warm rounded-2xl p-7"
                  style={{ background: "var(--linen)", border: "1px solid rgba(44,24,16,0.07)" }}
                >
                  <span className="text-2xl mb-4 block">{q.icon}</span>
                  <p
                    className="font-display text-lg italic leading-relaxed"
                    style={{ color: "rgba(44,24,16,0.75)" }}
                  >
                    &ldquo;{q.text}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ──────────────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "var(--linen)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--terracotta)" }}>
              How I Work
            </p>
            <h2
              className="font-display font-medium"
              style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--walnut)" }}
            >
              What You&apos;ll Always Get from Me
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: "🪞", title: "Honesty", desc: "I'll tell you what you need to hear — with kindness and care. No toxic positivity." },
              { icon: "🌱", title: "Patience", desc: "Real change doesn't happen in a week. I walk at your pace, not mine." },
              { icon: "🎯", title: "Practicality", desc: "Every session ends with something concrete you can act on — not just reflect on." },
            ].map((v, i) => (
              <div
                key={i}
                className="card-warm rounded-2xl p-7 text-center"
                style={{ background: "#fff", border: "1px solid rgba(44,24,16,0.07)" }}
              >
                <span className="text-4xl mb-5 block">{v.icon}</span>
                <h3 className="font-semibold mb-2" style={{ color: "var(--walnut)" }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(44,24,16,0.55)" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO IT'S FOR / NOT FOR ──────────────────────── */}
      <section className="py-16 px-5" style={{ background: "var(--blush)" }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div
            className="rounded-2xl p-8"
            style={{ background: "rgba(143,175,143,0.15)", border: "1px solid rgba(143,175,143,0.3)" }}
          >
            <h3 className="font-display text-2xl mb-6" style={{ color: "var(--walnut)" }}>✅ This is for you if…</h3>
            <ul className="space-y-3">
              {[
                "You keep repeating the same relationship patterns",
                "You're single and want to date with intention",
                "You're in a relationship but struggling to connect",
                "You're ready to do real inner work — not just vent",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "rgba(44,24,16,0.75)" }}>
                  <span style={{ color: "var(--sage)" }} className="shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div
            className="rounded-2xl p-8"
            style={{ background: "rgba(44,24,16,0.04)", border: "1px solid rgba(44,24,16,0.1)" }}
          >
            <h3 className="font-display text-2xl mb-6" style={{ color: "var(--walnut)" }}>❌ This isn&apos;t for you if…</h3>
            <ul className="space-y-3">
              {[
                "You want someone to validate staying in unhealthy situations",
                "You're looking for quick fixes or dating tricks",
                "You're not willing to look at your own patterns",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "rgba(44,24,16,0.55)" }}>
                  <span style={{ color: "var(--terracotta)" }} className="shrink-0">✗</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-xs mt-6 leading-relaxed" style={{ color: "rgba(44,24,16,0.4)" }}>
              If you&apos;re willing to be honest and do the work — you are absolutely in the right place.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-24 px-5 text-center" style={{ background: "var(--walnut)" }}>
        <div className="max-w-xl mx-auto">
          <span className="text-4xl block mb-6">💛</span>
          <h2
            className="font-display font-medium mb-5 leading-tight"
            style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--linen)" }}
          >
            If this feels like the right fit, <em style={{ color: "var(--rose)" }}>I&apos;d love to meet you.</em>
          </h2>
          <p className="mb-10 leading-relaxed" style={{ color: "rgba(250,245,239,0.6)" }}>
            Your free discovery call is a real conversation — no scripts, no sales pressure. Just us figuring out what you need.
          </p>
          <CTAButton size="lg" variant="ghost" />
          <p className="mt-5 text-xs" style={{ color: "rgba(250,245,239,0.3)" }}>30 minutes · Free · No commitment required</p>
        </div>
      </section>
    </>
  );
}
