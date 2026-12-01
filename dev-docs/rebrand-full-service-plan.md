# Rebrand Plan: From Niche Flutter Studio → Full-Service Software Company

Status: research + proposed plan. No code changed yet.
Owner: Javeed Ishaq
Date: 2026-11-29

---

## 1. What the three reference companies actually do

All three are **product-marketplace + full-service agency** hybrids. The pattern is the same:

| Element | ElayneTech | Infinitie | WRTeam |
|---|---|---|---|
| Positioning | "Custom Software Development Company · Global IT Solutions" | "Build it. Own it. Win it." + marketplace | "AI-First Digital Transformation" + marketplace |
| Marketplace | Separate subdomain | Core of homepage (CodeCanyon Elite Author) | Separate subdomain, CodeCanyon author |
| Service breadth | Mobile, Web, JS, Ecommerce, Digital Marketing, DevOps | Reskinning, Customization, Installation, Web, App, UI/UX | Development, Design, Marketing, Customization |
| Tech callouts | Per-tech landing pages (React, Laravel, Flutter, AWS…) | Next.js, React, Node, Flutter, React Native | HTML/CSS/JS/React/Vue/Next + more |
| Trust signals | 5+ yrs, stats, testimonials, client logos, FAQ | 400+ ratings, Elite Author, 180+ countries, video testimonials | 10+ yrs, 23,000+ brands, stats, blogs |
| Process | Discover→Design→Build→Launch→Grow | Choose→Make it yours→Go live | Plan→Design→Develop→Test |
| Engagement models | Fixed / Dedicated team / T&M | Product + service à la carte | Product + service |
| Industries | 12 listed | Many | 7 listed |

**Key takeaway:** they win on *breadth + proof + a product catalogue*. Depth is shown through many per-tech pages, not one niche.

---

## 2. Gap analysis — current site vs. that model

Current Alchemify Space = **specialist** studio:
- Hero: "Flutter apps with AI built in, delivered for agencies and growing businesses."
- Nav: For Agencies · AI Features · Products · About · Blog
- Positioning is deliberately narrow ("we go deep on a few tools instead of claiming all of them").
- Only one real product (Glamio) + 2 "planned".
- Strong trust assets already in place: SECP, NTN, D-U-N-S, Google Play verified, founder-led.

Gaps vs. reference model:
1. **No "Services" hub** covering web, mobile, backend, ecommerce, AI, DevOps, UI/UX, marketing. (`/services/` just redirects to `/agencies/`.)
2. **No per-technology landing pages** (the main SEO + breadth engine for all three competitors).
3. **No "Hire Us / Get a Quote" funnel** distinct from the agency-white-label message.
4. **Marketplace under-leveraged** — Glamio is buried; no "browse all products" grid like Infinitie/WRTeam.
5. **No portfolio/case-study section** with real shipped work (arrays exist but are empty).
6. Homepage speaks *only* to agencies; a direct business buyer has no clear path.

---

## 3. Positioning decision (needs your confirmation)

The core tension: the current "we specialise, we don't claim everything" line is honest and converts well with agencies. The reference sites claim everything. Two viable directions:

- **Option A — Full-service company (matches references literally).** Rebrand as a full-stack software development company covering every field, keep white-label as *one* engagement model. Maximum breadth/SEO, but you must be able to deliver (or partner) across all listed techs.
- **Option B — Full-service *front*, specialist *depth* (recommended).** Present as a full-service company (web, mobile, backend, ecommerce, AI, DevOps, UI/UX) so you look like Elayn/WRTeam, but keep proof concentrated on Flutter + AI + Supabase where you have real shipped work. Breadth for discovery, depth for credibility.

The rest of this plan assumes **Option B** (safest, still achieves the "software company with every tech" goal). Tell me if you want pure Option A.

---

## 4. Proposed information architecture

```
/                         Home (full-service hero + 3 entry paths)
/services/                Services hub (all fields, grid)
  /services/web-development/
  /services/mobile-development/      (Flutter, React Native, native iOS/Android)
  /services/backend-development/
  /services/ecommerce/
  /services/ai-ml/
  /services/devops-cloud/
  /services/ui-ux-design/
  /services/custom-software/
/technologies/            (optional) per-tech SEO pages: react, nextjs, flutter,
                          laravel, node, supabase, aws, etc.
/products/                Marketplace grid (Glamio + planned + future CodeCanyon)
/work/                    Portfolio / case studies (real shipped apps)
/agencies/                White-label (keep, now one engagement model)
/ai-features/             Keep as a deep-dive / productised AI offer
/hire-us/  or /contact/  Single "Get a quote / Hire us" funnel
/about/  /blog/  /faq/    Keep
```

Nav (top): Services ▾ · Products · Work · For Agencies · About · Blog · **Get a Quote**
Footer: add full Services + Technologies columns like the references.

---

## 5. Page-by-page content plan

### 5.1 Home (`app/(marketing)/page.tsx`)
- Hero → "Full-stack software development company" + subline naming web, mobile, AI, ecommerce, cloud. Keep Flutter/AI proof in a secondary line.
- Keep trust strip (SECP / D-U-N-S / Google Play / NDA / timezone) — this already beats the references on credibility.
- Replace "Three ways" with **Services grid** (8 cards) linking to `/services/*`.
- Add **Products/Marketplace** band (Glamio + planned) — mirrors Infinitie/WRTeam.
- Add **Work/portfolio** band (uses existing empty `shippedApps` array — fill with Glamio + any client work).
- Keep Process, Stack (expand stack list), About founder, FAQ, CTA.
- Add **Industries we serve** strip (Real Estate, Ecommerce, Healthcare, On-Demand, Education, SaaS…) like all three refs.

### 5.2 Services hub (`app/(marketing)/services/page.tsx`)
- Replace the redirect with a real hub: intro + grid of 8 service cards (icon, title, 3 bullets, "Explore").
- Each card → its own `/services/<slug>/` page.

### 5.3 Service detail pages (new, 8 files)
Reusable template: PageHero → what it is → what you get (checklist) → tech we use → engagement models → related products → FAQ → CTA. Populate tech per field:
- Web: Next.js, React, Vue, Laravel, Node, PHP, WordPress
- Mobile: Flutter, React Native, iOS, Android, Ionic
- Backend: Node, Laravel, Supabase, Firebase, Postgres, REST/GraphQL
- Ecommerce: Shopify, WooCommerce, Magento, custom, payment gateways
- AI/ML: Claude/OpenAI APIs, on-device ML, RAG assistants, automation
- DevOps/Cloud: AWS, Azure, Docker, Kubernetes, CI/CD, Terraform
- UI/UX: Figma, design systems, prototyping
- Custom software: CRM/ERP, SaaS, rescue/maintenance

### 5.4 Products / Marketplace (`/products/`)
- Turn into a browsable grid with category filters (All, Booking, Ecommerce, SaaS, POS…).
- Glamio as the live card; planned products as "Notify me".
- Optional: a "Reskinning & Publishing" service card like Infinitie (you already offer "Branded for you").

### 5.5 Work / Portfolio (new `/work/` or reuse `/portfolio/`)
- Case-study cards: challenge → stack → outcome. Seed with Glamio; add client work as it lands (NDA-safe, logo/quote optional).

### 5.6 Get a Quote / Hire Us
- One clear funnel page (or reuse `/contact/`) with: engagement models (Fixed / Dedicated team / Time & materials — straight from Elayne), form, WhatsApp, booking link.

### 5.7 Keep & re-point
- `/agencies/` stays (white-label = one model).
- `/ai-features/` stays as productised AI proof.
- `/services/` and `/portfolio/` redirects get replaced by real pages.

---

## 6. SEO / discoverability (how the refs get traffic)
- Per-tech + per-service landing pages = long-tail SEO (biggest lever).
- Add `Service` + `Offer` JSON-LD per service page (you already do this on agencies/ai-features — replicate).
- Update `app/lib/seo.ts` titles/descriptions; keep `sitemap.ts` in sync with new routes.
- Industry pages are a phase-2 SEO expansion.

---

## 7. Implementation phases

**Phase 1 — Foundation (no new claims)**
1. Rewrite home hero + add Services grid, Products band, Industries strip.
2. Build `/services/` hub + 8 service detail pages from a shared template.
3. Expand `stack` list; update `mainNav` + Footer columns.
4. Fill `shippedApps`/portfolio with Glamio; add `/work/`.

**Phase 2 — Marketplace & funnel**
5. Products grid + filters; "Branded/Reskinning" card.
6. `/hire-us/` (or enhanced contact) with 3 engagement models.

**Phase 3 — SEO & proof**
7. Per-tech pages, JSON-LD everywhere, sitemap, meta.
8. Testimonials + client logos (replace empty arrays), industry pages.

**Phase 4 — Content**
9. Blog cadence (WRTeam/Infinitie both run active blogs for SEO).

---

## 8. Risks / decisions before I build
- **Breadth vs. honesty:** only list techs you can actually deliver or white-label via partners. Option B mitigates this.
- **Brand tagline** in `site.ts` ("Mobile apps. Full-stack AI. Built to ship.") must broaden to match new positioning.
- **Domain of proof:** keep Flutter/AI/Supabase as the "proven" core; label broader fields as "also available" until you have case studies.
- Confirm whether you want a separate `/hire-us/` or keep `/contact/`.

---

## 9. Files that will change (summary)
- `app/(marketing)/page.tsx` — home rewrite
- `app/(marketing)/services/page.tsx` — hub (replace redirect)
- `app/(marketing)/services/[slug]/page.tsx` or 8 static pages — new
- `app/(marketing)/products/page.tsx` — marketplace grid
- `app/(marketing)/work/page.tsx` — new (or revive portfolio)
- `app/(marketing)/hire-us/page.tsx` — new funnel (optional)
- `app/lib/site.ts` — tagline, `mainNav`
- `app/components/Header.tsx`, `Footer.tsx` — nav columns
- `app/lib/seo.ts`, `app/sitemap.ts` — new routes
- `app/components/marketing.tsx` — reuse existing primitives (no new lib)