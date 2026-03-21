# Brand Intake App — Supabase Database Schema Reference

This document maps every form field from the brand intake app to a proposed Supabase (PostgreSQL) database structure.

---

## Table: `brand_intakes`

### Meta / System Fields

| Column | Type | Nullable | Default | Notes |
|--------|------|----------|---------|-------|
| `id` | `uuid` | NO | `gen_random_uuid()` | Primary key |
| `created_at` | `timestamptz` | NO | `now()` | Auto-set on insert |
| `updated_at` | `timestamptz` | NO | `now()` | Auto-updated via trigger |
| `mode` | `text` | YES | — | `'full'` or `'quick'` |
| `status` | `text` | YES | `'draft'` | `'draft'`, `'submitted'`, `'reviewed'` |

---

### Section 1 — Business Fundamentals

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `business_name` | `text` | YES | e.g. "Grand Studio" |
| `website_url` | `text` | YES | e.g. "https://..." or "none" |
| `industry` | `text` | YES | Single-select. Options: E-commerce, SaaS/Tech, Health & Wellness, Food & Beverage, Professional Services, Education, Real Estate, Beauty & Fashion, Travel & Hospitality, Media & Entertainment, Nonprofit, Construction, Fitness, Creative/Design, Publishing, Other |
| `business_stage` | `text` | YES | Single-select. Options: Pre-launch, Early growth, Established, Mature, Pivoting |
| `business_model` | `text[]` | YES | Multi-select array. Options: B2C, B2B, Direct-to-Consumer, Marketplace, Service-based, Subscription, Creator/Personal, Hybrid |
| `business_description` | `text` | YES | What the business does & what makes it stand out (2–4 sentences) |
| `team_size` | `text` | YES | e.g. "5 — CEO, designer, 2 devs, marketing" or "Solo" |
| `contact_info` | `text` | YES | Phone, email, etc. |

---

### Section 2 — Client Backstory

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `backstory` | `text` | YES | Free-form narrative about the journey so far, key wins, struggles, turning points |

---

### Section 3 — Founder Vision

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `founder_vision` | `text` | YES | What inspired the business, what drives them, 1–3 year outlook |

---

### Section 4 — Products & Value

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `core_offering` | `text` | YES | What they sell or provide (1–3 sentences) |
| `products_pricing` | `text` | YES | Products/services with pricing details |
| `flagship_offering` | `text` | YES | Star product, or "none" |
| `price_tier` | `text` | YES | Single-select. Options: Budget, Mid-range, Premium, Freemium, Varies |
| `differentiators` | `text[]` | YES | Multi-select array (max 3). Options: Price, Quality, Technology, Service, Brand Story, Niche Focus, Speed, Community, Sustainability, Results, Influencer-led, Other |
| `pain_point` | `text` | YES | One sentence describing the pain point solved |

---

### Section 5 — Target Audience

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `audience_age` | `text` | YES | Single-select. Options: Gen Z (18–25), Young Millennials (26–33), Older Millennials (34–41), Gen X (42–57), Boomers (58+), Multi-generational, Unsure |
| `audience_gender` | `text` | YES | Single-select. Options: Mostly female, Mostly male, Balanced, Non-binary/fluid, Unsure |
| `audience_location` | `text` | YES | Single-select. Options: US nationwide, US region, UK, EU, Canada, Australia/NZ, Middle East, Asia, Latin America, Global, Other |
| `audience_location_other` | `text` | YES | Conditional — only populated when `audience_location` = "Other" |
| `audience_income` | `text` | YES | Single-select. Options: Budget-conscious, Middle income, High income, High net worth, Mixed, N/A |
| `audience_values` | `text[]` | YES | Multi-select array (max 4). Options: Time, Money/deals, Status, Health, Career growth, Family, Creativity, Sustainability, Learning, Fun, Community, Convenience, Security, Other |
| `audience_platforms` | `text[]` | YES | Multi-select array. Options: Instagram, TikTok, YouTube, YouTube Shorts, LinkedIn, Facebook, X/Twitter, Pinterest, Threads, Reddit, Snapchat |

---

### Section 6 — Brand Voice & Visuals

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `brand_personality` | `text[]` | YES | Multi-select array (max 3). Options: Professional, Friendly, Bold, Playful, Luxury, Warm, Rebellious, Minimalist, Inspirational, Nerdy, Raw/Authentic, Artistic, Other |
| `communication_style` | `text` | YES | Single-select. Options: Formal, Conversational, Casual, Educational, Storytelling, Provocative |
| `brand_guidelines_status` | `text` | YES | Single-select. Options: Uploading now, Will share later, Need help creating, General idea only |
| `visual_aesthetic` | `text[]` | YES | Multi-select array (max 2). Options: Minimal/clean, Colorful/vibrant, Moody/dark, Earthy/organic, Retro/vintage, Futuristic, Elegant/luxury, Illustrative, Documentary, Soft/pastel, Recommend for me |
| `logo_status` | `text` | YES | Single-select. Options: Uploading/sharing now, Have it will share later, Need help creating |
| `typography_status` | `text` | YES | Single-select. Options: Uploading/sharing now, Have it will share later, Need help creating |
| `brand_colors_status` | `text` | YES | Single-select. Options: Uploading/sharing now, Have it will share later, Need help creating |
| `mood_board_status` | `text` | YES | Single-select. Options: Uploading/sharing now, Have it will share later, Need help creating |

---

### Section 7 — Current State

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `active_platforms` | `text[]` | YES | Multi-select array. Options: Instagram, TikTok, YouTube, YouTube Shorts, LinkedIn, Facebook, X/Twitter, Pinterest, Threads, Reddit |
| `social_links` | `text` | YES | Social media profile URLs (free text) |
| `follower_count` | `text` | YES | Single-select. Options: 0–500, 500–2K, 2K–10K, 10K–50K, 50K–100K, 100K+, Not sure |
| `posting_frequency` | `text` | YES | Single-select. Options: Haven't started, Sporadic, 1–2x/week, 3–5x/week, Daily, Multiple/day |
| `challenges` | `text[]` | YES | Multi-select array (max 3). Options: Growing followers, Engagement, Content ideas, Consistency, Content quality, Converting to sales, Algorithm changes, Time/bandwidth, Platform confusion, Competitors, Feeling generic, Other |
| `challenges_other` | `text` | YES | Conditional — only populated when `challenges` includes "Other" |
| `wins` | `text` | YES | Single-select. Options: Yes — details below, Maybe not sure what worked, Not yet, N/A |
| `wins_detail` | `text` | YES | Conditional — only populated when `wins` = "Yes — details below" |

---

### Section 8 — Goals

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `primary_goal` | `text` | YES | Single-select. Options: Brand awareness, Follower growth, Website traffic, Lead generation, Direct sales, Community building, Thought leadership, Recruiting, Product launch, Social cause |
| `secondary_goals` | `text[]` | YES | Multi-select array (max 2). Same options as `primary_goal` |
| `timeline` | `text` | YES | Single-select. Options: ASAP, 1–3 months, 3–6 months, 6–12 months, Ongoing |
| `execution_capacity` | `text` | YES | Single-select. Options: Solo founder, Internal team, Creator/freelancer, Agency, AI-first, Mix |
| `monthly_budget` | `text` | YES | Single-select. Options: $800–$2,000, $2,000–$3,000, $3,000+, Flexible |
| `success_vision` | `text` | YES | Free text describing what success looks like after 3 months |

---

### Section 9 — Content Preferences

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `content_formats` | `text[]` | YES | Multi-select array (max 5). Options: Short video, Long video, Carousels, Static images, Text posts, Stories, Live streams, Behind-the-scenes, UGC, Infographics, Memes, Podcast clips, Email, Blog, AI visuals |
| `topics_to_avoid` | `text[]` | YES | Multi-select array. Options: Political/divisive, Humor/sarcasm, Personal/private, Competitor mentions, Hard sells, Trend-chasing, Open to anything, Other |
| `upcoming_events` | `text[]` | YES | Multi-select array. Options: Product launch, Seasonal campaign, Event, Sale/promo, Evergreen focus, Multiple |
| `posts_per_week` | `text` | YES | Single-select. Options: 3–5/week, 5–7/week, 7–10/week, 10–14/week, Recommend for me |
| `admired_brands` | `text` | YES | Free text, e.g. "Glossier, Apple, Duolingo" |

---

### Generated Output

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| `generated_brief` | `text` | YES | The compiled Brand Intelligence Brief text |

---

## Summary

| Metric | Count |
|--------|-------|
| **Total columns** | 50 (+ 5 system fields) |
| **Text columns** | 27 |
| **Text array columns** | 18 |
| **System/meta columns** | 5 |
| **Conditional fields** | 3 (`audience_location_other`, `challenges_other`, `wins_detail`) |

### Column Types Used

- `uuid` — primary key
- `timestamptz` — timestamps
- `text` — single-value strings (free text + single-select)
- `text[]` — PostgreSQL arrays for multi-select fields

### Validation Notes

- **All form fields are optional** — no NOT NULL constraints on form data columns
- **Max selection limits** are enforced at the application level, not the database level:
  - `differentiators`: max 3
  - `audience_values`: max 4
  - `brand_personality`: max 3
  - `visual_aesthetic`: max 2
  - `secondary_goals`: max 2
  - `challenges`: max 3
  - `content_formats`: max 5
- **Conditional fields** should be NULL when their trigger condition is not met
