import { siteConfig } from "@/lib/content";

interface CTAProps {
  label?: string;
  url?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function CTAButton({
  label = siteConfig.hero.cta,
  url = siteConfig.applyUrl,
  variant = "primary",
  size = "md",
  className = "",
}: CTAProps) {
  const sizes = { sm: "px-5 py-2.5 text-sm", md: "px-7 py-3.5 text-base", lg: "px-9 py-4 text-lg" };

  const styles = {
    primary: { background: "var(--terracotta)", color: "#fff", border: "2px solid var(--terracotta)" },
    outline: { background: "transparent", color: "var(--walnut)", border: "2px solid var(--walnut)" },
    ghost:   { background: "rgba(250,245,239,0.15)", color: "var(--linen)", border: "2px solid rgba(250,245,239,0.3)" },
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-heart inline-flex items-center gap-2 rounded-full font-semibold transition-all ${sizes[size]} ${className}`}
      style={styles[variant]}
    >
      {label}
      <span aria-hidden>→</span>
    </a>
  );
}
