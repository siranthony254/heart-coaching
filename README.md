# Heart Coaching — Relationship & Dating Coach Website

Warm, earthy Next.js 14 website for a Relationship & Dating Coach.
Converts Instagram followers → discovery call bookings.

## 🚀 Quick Start

```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## ✏️ Update Your Content (No Code Needed)

**One file controls everything:**
```
lib/content.ts
```

Edit it to change:
- Your name, bio, mission, credentials
- Hero headline & subheadline
- Pain points, transformation promises
- All 3 offers (free guide, 4-week, 12-week)
- Testimonials (quote, name, location, result)
- FAQ answers
- Booking link, Instagram, email

## 📁 File Structure

```
heart-coaching/
├── app/
│   ├── layout.tsx          # Navbar + Footer + fonts + SEO
│   ├── globals.css         # All styles, animations, brand tokens
│   ├── page.tsx            # Home (conversion landing page)
│   ├── about/page.tsx      # About (story + trust)
│   └── services/page.tsx   # Programs + FAQ + Apply
├── components/
│   ├── Navbar.tsx          # Sticky mobile-friendly nav
│   ├── Footer.tsx          # Footer with CTA strip
│   └── CTAButton.tsx       # Reusable button component
└── lib/
    └── content.ts          # ← EDIT THIS to update all content
```

## 🎨 Brand Colors

| Name        | Hex       | Used For              |
|-------------|-----------|----------------------|
| Terracotta  | `#C4622D` | Primary CTAs, accents |
| Rose        | `#E8B4A0` | Highlights, headings  |
| Linen       | `#FAF5EF` | Page backgrounds      |
| Walnut      | `#2C1810` | Dark sections, text   |
| Sage        | `#8FAF8F` | Free offer, checkmarks|
| Blush       | `#F2DDD5` | Soft section bg       |

To change brand colors, find the CSS variables in `app/globals.css` under `:root`.

## 🚀 Deploy Free on Vercel

1. Push to GitHub
2. [vercel.com](https://vercel.com) → New Project → Import repo
3. Click **Deploy** — live in ~90 seconds

## 🔗 Key Links to Update in `lib/content.ts`

```ts
applyUrl: "https://calendly.com/yourlink",   // Booking link
instagram: "https://instagram.com/yourhandle",
email: "hello@yoursite.com",
```

## 📱 Pages & Their Purpose

| Page      | URL         | Conversion Goal                     |
|-----------|-------------|-------------------------------------|
| Home      | `/`         | Hook → pain → transformation → CTA |
| About     | `/about`    | Trust, story, credibility           |
| Programs  | `/services` | Offer clarity → book discovery call |

---

Built for conversion. Mobile-first. Warm & human. 🌿
