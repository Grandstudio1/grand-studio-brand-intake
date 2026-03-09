import { useState, useEffect, useRef } from "react";

const SECTIONS = [
  { id: "welcome", title: "Welcome", icon: "✦" },
  { id: "fundamentals", title: "Business Fundamentals", icon: "📌" },
  { id: "backstory", title: "Client Backstory", icon: "📖" },
  { id: "vision", title: "Founder Vision", icon: "💡" },
  { id: "products", title: "Products & Value", icon: "🛍️" },
  { id: "audience", title: "Target Audience", icon: "👤" },
  { id: "voice", title: "Brand Voice & Visuals", icon: "🎨" },
  { id: "state", title: "Current State", icon: "📊" },
  { id: "goals", title: "Goals", icon: "🎯" },
  { id: "plan", title: "Grand Studio Plan", icon: "📦" },
  { id: "content", title: "Content Preferences", icon: "🎬" },
  { id: "brief", title: "Your Brief", icon: "📋" },
];

const INDUSTRY_OPTIONS = [
  "E-commerce", "SaaS/Tech", "Health & Wellness", "Food & Beverage",
  "Professional Services", "Education", "Real Estate", "Beauty & Fashion",
  "Travel & Hospitality", "Media & Entertainment", "Nonprofit", "Construction",
  "Fitness", "Creative/Design", "Publishing", "Other"
];
const STAGE_OPTIONS = ["Pre-launch", "Early growth", "Established", "Mature", "Pivoting"];
const MODEL_OPTIONS = ["B2C", "B2B", "Direct-to-Consumer", "Marketplace", "Service-based", "Subscription", "Creator/Personal", "Hybrid"];
const PRICE_OPTIONS = ["Budget", "Mid-range", "Premium", "Freemium", "Varies"];
const DIFF_OPTIONS = ["Price", "Quality", "Technology", "Service", "Brand Story", "Niche Focus", "Speed", "Community", "Sustainability", "Results", "Influencer-led", "Other"];
const AGE_OPTIONS = ["Gen Z (18–25)", "Young Millennials (26–33)", "Older Millennials (34–41)", "Gen X (42–57)", "Boomers (58+)", "Multi-generational", "Unsure"];
const GENDER_OPTIONS = ["Mostly female", "Mostly male", "Balanced", "Non-binary/fluid", "Unsure"];
const LOCATION_OPTIONS = ["US nationwide", "US region", "UK", "EU", "Canada", "Australia/NZ", "Middle East", "Asia", "Latin America", "Global", "Other"];
const INCOME_OPTIONS = ["Budget-conscious", "Middle income", "High income", "High net worth", "Mixed", "N/A"];
const VALUES_OPTIONS = ["Time", "Money/deals", "Status", "Health", "Career growth", "Family", "Creativity", "Sustainability", "Learning", "Fun", "Community", "Convenience", "Security", "Other"];
const PLATFORM_OPTIONS = ["Instagram", "TikTok", "YouTube", "YouTube Shorts", "LinkedIn", "Facebook", "X/Twitter", "Pinterest", "Threads", "Reddit", "Snapchat"];
const PERSONALITY_OPTIONS = ["Professional", "Friendly", "Bold", "Playful", "Luxury", "Warm", "Rebellious", "Minimalist", "Inspirational", "Nerdy", "Raw/Authentic", "Artistic", "Other"];
const STYLE_OPTIONS = ["Formal", "Conversational", "Casual", "Educational", "Storytelling", "Provocative"];
const AESTHETIC_OPTIONS = ["Minimal/clean", "Colorful/vibrant", "Moody/dark", "Earthy/organic", "Retro/vintage", "Futuristic", "Elegant/luxury", "Illustrative", "Documentary", "Soft/pastel", "Recommend for me"];
const STATUS_OPTIONS = ["Uploading/sharing now", "Have it, will share later", "Need help creating"];
const CHALLENGE_OPTIONS = ["Growing followers", "Engagement", "Content ideas", "Consistency", "Content quality", "Converting to sales", "Algorithm changes", "Time/bandwidth", "Platform confusion", "Competitors", "Feeling generic", "Other"];
const GOAL_OPTIONS = ["Brand awareness", "Follower growth", "Website traffic", "Lead generation", "Direct sales", "Community building", "Thought leadership", "Recruiting", "Product launch", "Social cause"];
const TIMELINE_OPTIONS = ["ASAP", "1–3 months", "3–6 months", "6–12 months", "Ongoing"];
const CAPACITY_OPTIONS = ["Solo founder", "Internal team", "Creator/freelancer", "Agency", "AI-first", "Mix"];
const BUDGET_OPTIONS = ["$0 (organic only)", "$800–$2,000", "$2,000–$3,000", "$3,000+", "Flexible"];
const FORMAT_OPTIONS = ["Short video", "Long video", "Carousels", "Static images", "Text posts", "Stories", "Live streams", "Behind-the-scenes", "UGC", "Infographics", "Memes", "Podcast clips", "Email", "Blog", "AI visuals"];
const AVOID_OPTIONS = ["Political/divisive", "Humor/sarcasm", "Personal/private", "Competitor mentions", "Hard sells", "Trend-chasing", "Open to anything", "Other"];
const UPCOMING_OPTIONS = ["Product launch", "Seasonal campaign", "Event", "Sale/promo", "Evergreen focus", "Multiple"];
const FREQUENCY_OPTIONS = ["3–5/week", "5–7/week", "7–10/week", "10–14/week", "Recommend for me"];
const FOLLOWERS_OPTIONS = ["0–500", "500–2K", "2K–10K", "10K–50K", "50K–100K", "100K+", "Not sure"];
const POST_FREQ_OPTIONS = ["Haven't started", "Sporadic", "1–2x/week", "3–5x/week", "Daily", "Multiple/day"];
const WINS_OPTIONS = ["Yes — details below", "Maybe, not sure what worked", "Not yet", "N/A"];

/* ─── Tiny Components ─── */

function Chip({ label, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 16px",
        borderRadius: "100px",
        border: selected ? "2px solid #1a1a2e" : "1.5px solid #d0d0d8",
        background: selected ? "#1a1a2e" : "#fff",
        color: selected ? "#f0e6d3" : "#3a3a4a",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "13px",
        fontWeight: selected ? 600 : 400,
        cursor: "pointer",
        transition: "all 0.2s ease",
        whiteSpace: "nowrap",
      }}
    >
      {selected && <span style={{ marginRight: 6 }}>✓</span>}
      {label}
    </button>
  );
}

function TextInput({ value, onChange, placeholder, multiline }) {
  const sharedStyle = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1.5px solid #d0d0d8",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "14px",
    color: "#1a1a2e",
    background: "#fafaf8",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
    resize: multiline ? "vertical" : "none",
  };
  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        style={sharedStyle}
        onFocus={(e) => (e.target.style.borderColor = "#1a1a2e")}
        onBlur={(e) => (e.target.style.borderColor = "#d0d0d8")}
      />
    );
  }
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={sharedStyle}
      onFocus={(e) => (e.target.style.borderColor = "#1a1a2e")}
      onBlur={(e) => (e.target.style.borderColor = "#d0d0d8")}
    />
  );
}

function Question({ label, children, hint }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#1a1a2e", marginBottom: 4 }}>{label}</div>
      {hint && <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#888", marginBottom: 10, fontStyle: "italic" }}>{hint}</div>}
      {!hint && <div style={{ height: 6 }} />}
      {children}
    </div>
  );
}

function ChipGroup({ options, selected, onToggle, multi, max }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {options.map((opt) => (
        <Chip
          key={opt}
          label={opt}
          selected={multi ? (selected || []).includes(opt) : selected === opt}
          onClick={() => {
            if (multi) {
              const arr = selected || [];
              if (arr.includes(opt)) onToggle(arr.filter((x) => x !== opt));
              else if (!max || arr.length < max) onToggle([...arr, opt]);
            } else {
              onToggle(opt === selected ? "" : opt);
            }
          }}
        />
      ))}
    </div>
  );
}

/* ─── Section Renderers ─── */

function WelcomeSection({ onStart }) {
  const [mode, setMode] = useState(null);
  return (
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <div style={{ fontSize: 48, marginBottom: 8 }}>✦</div>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "#1a1a2e", marginBottom: 8 }}>Grand Studio</h1>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#666", marginBottom: 32, maxWidth: 420, margin: "0 auto 32px" }}>
        Build your Brand Intelligence Brief — a strategic foundation for your content, ads, and growth.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 380, margin: "0 auto" }}>
        {[
          { key: "full", label: "Full Intake", desc: "Thorough discovery — ~15 min", icon: "📋" },
          { key: "quick", label: "Quick Start", desc: "Essentials only — ~3 min", icon: "⚡" },
        ].map((opt) => (
          <button
            key={opt.key}
            onClick={() => { setMode(opt.key); onStart(opt.key); }}
            style={{
              display: "flex", alignItems: "center", gap: 14,
              padding: "16px 20px", borderRadius: 14,
              border: mode === opt.key ? "2px solid #1a1a2e" : "1.5px solid #d0d0d8",
              background: mode === opt.key ? "#1a1a2e" : "#fff",
              color: mode === opt.key ? "#f0e6d3" : "#1a1a2e",
              cursor: "pointer", textAlign: "left", fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.25s ease",
            }}
          >
            <span style={{ fontSize: 22 }}>{opt.icon}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{opt.label}</div>
              <div style={{ fontSize: 12, opacity: 0.7 }}>{opt.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function SectionFundamentals({ data, onChange }) {
  const d = data.fundamentals || {};
  const set = (k, v) => onChange("fundamentals", { ...d, [k]: v });
  return (
    <>
      <Question label="Business name"><TextInput value={d.name || ""} onChange={(v) => set("name", v)} placeholder="e.g. Grand Studio" /></Question>
      <Question label="Website URL"><TextInput value={d.url || ""} onChange={(v) => set("url", v)} placeholder="https://... or none" /></Question>
      <Question label="Industry"><ChipGroup options={INDUSTRY_OPTIONS} selected={d.industry} onToggle={(v) => set("industry", v)} /></Question>
      <Question label="Business stage"><ChipGroup options={STAGE_OPTIONS} selected={d.stage} onToggle={(v) => set("stage", v)} /></Question>
      <Question label="Business model" hint="Select all that apply"><ChipGroup options={MODEL_OPTIONS} selected={d.model} onToggle={(v) => set("model", v)} multi /></Question>
      <Question label="What does the business do & what makes it stand out?" hint="2–4 sentences"><TextInput value={d.description || ""} onChange={(v) => set("description", v)} placeholder="Describe your business..." multiline /></Question>
      <Question label="Team size & key roles"><TextInput value={d.team || ""} onChange={(v) => set("team", v)} placeholder='e.g. "5 — CEO, designer, 2 devs, marketing" or "Solo"' /></Question>
      <Question label="Contact info"><TextInput value={d.contact || ""} onChange={(v) => set("contact", v)} placeholder="Phone, email, etc." /></Question>
    </>
  );
}

function SectionBackstory({ data, onChange }) {
  const d = data.backstory || {};
  const set = (k, v) => onChange("backstory", { ...d, [k]: v });
  return (
    <>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "#1a1a2e", marginBottom: 6, fontStyle: "italic" }}>
        "Tell me the backstory — the journey so far, key wins, struggles, turning points."
      </div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888", marginBottom: 20 }}>Write freely. This will be distilled into a 3–5 sentence summary in your Brief.</p>
      <TextInput value={d.text || ""} onChange={(v) => set("text", v)} placeholder="The business started when..." multiline />
    </>
  );
}

function SectionVision({ data, onChange }) {
  const d = data.vision || {};
  const set = (k, v) => onChange("vision", { ...d, [k]: v });
  return (
    <>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "#1a1a2e", marginBottom: 6, fontStyle: "italic" }}>
        "What inspired this business? What drives you? Where do you see it in 1–3 years?"
      </div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888", marginBottom: 20 }}>Speak from the heart. This becomes your Founder Vision Statement.</p>
      <TextInput value={d.text || ""} onChange={(v) => set("text", v)} placeholder="I started this because..." multiline />
    </>
  );
}

function SectionProducts({ data, onChange }) {
  const d = data.products || {};
  const set = (k, v) => onChange("products", { ...d, [k]: v });
  return (
    <>
      <Question label="Core offering" hint="1–3 sentences"><TextInput value={d.offering || ""} onChange={(v) => set("offering", v)} placeholder="What do you sell or provide?" multiline /></Question>
      <Question label="Products/services with pricing"><TextInput value={d.pricing || ""} onChange={(v) => set("pricing", v)} placeholder="Product A — $X, Product B — $Y..." multiline /></Question>
      <Question label="Flagship or signature offerings"><TextInput value={d.flagship || ""} onChange={(v) => set("flagship", v)} placeholder="Your star product, or 'none'" /></Question>
      <Question label="Price positioning"><ChipGroup options={PRICE_OPTIONS} selected={d.priceTier} onToggle={(v) => set("priceTier", v)} /></Question>
      <Question label="What sets you apart?" hint="Pick up to 3"><ChipGroup options={DIFF_OPTIONS} selected={d.differentiators} onToggle={(v) => set("differentiators", v)} multi max={3} /></Question>
      <Question label="What pain point do you solve?"><TextInput value={d.pain || ""} onChange={(v) => set("pain", v)} placeholder="One sentence" /></Question>
    </>
  );
}

function SectionAudience({ data, onChange }) {
  const d = data.audience || {};
  const set = (k, v) => onChange("audience", { ...d, [k]: v });
  return (
    <>
      <Question label="Primary age group"><ChipGroup options={AGE_OPTIONS} selected={d.age} onToggle={(v) => set("age", v)} /></Question>
      <Question label="Gender skew"><ChipGroup options={GENDER_OPTIONS} selected={d.gender} onToggle={(v) => set("gender", v)} /></Question>
      <Question label="Location"><ChipGroup options={LOCATION_OPTIONS} selected={d.location} onToggle={(v) => set("location", v)} /></Question>
      <Question label="Income level"><ChipGroup options={INCOME_OPTIONS} selected={d.income} onToggle={(v) => set("income", v)} /></Question>
      <Question label="What does your audience value?" hint="Pick up to 4"><ChipGroup options={VALUES_OPTIONS} selected={d.values} onToggle={(v) => set("values", v)} multi max={4} /></Question>
      <Question label="Where do they hang out online?" hint="Select all"><ChipGroup options={PLATFORM_OPTIONS} selected={d.platforms} onToggle={(v) => set("platforms", v)} multi /></Question>
    </>
  );
}

function SectionVoice({ data, onChange }) {
  const d = data.voice || {};
  const set = (k, v) => onChange("voice", { ...d, [k]: v });
  return (
    <>
      <Question label="Brand personality" hint="Pick up to 3"><ChipGroup options={PERSONALITY_OPTIONS} selected={d.personality} onToggle={(v) => set("personality", v)} multi max={3} /></Question>
      <Question label="Communication style"><ChipGroup options={STYLE_OPTIONS} selected={d.commStyle} onToggle={(v) => set("commStyle", v)} /></Question>
      <Question label="Brand guidelines status"><ChipGroup options={["Uploading now", "Will share later", "Need help creating", "General idea only"]} selected={d.guidelines} onToggle={(v) => set("guidelines", v)} /></Question>
      <Question label="Visual aesthetic" hint="Pick up to 2"><ChipGroup options={AESTHETIC_OPTIONS} selected={d.aesthetic} onToggle={(v) => set("aesthetic", v)} multi max={2} /></Question>
      <Question label="Logo status"><ChipGroup options={STATUS_OPTIONS} selected={d.logo} onToggle={(v) => set("logo", v)} /></Question>
      <Question label="Typography"><ChipGroup options={STATUS_OPTIONS} selected={d.fonts} onToggle={(v) => set("fonts", v)} /></Question>
      <Question label="Brand colors"><ChipGroup options={STATUS_OPTIONS} selected={d.colors} onToggle={(v) => set("colors", v)} /></Question>
      <Question label="Mood board"><ChipGroup options={STATUS_OPTIONS} selected={d.moodboard} onToggle={(v) => set("moodboard", v)} /></Question>
    </>
  );
}

function SectionState({ data, onChange }) {
  const d = data.state || {};
  const set = (k, v) => onChange("state", { ...d, [k]: v });
  return (
    <>
      <Question label="Active platforms" hint="Select all"><ChipGroup options={PLATFORM_OPTIONS.slice(0, -1)} selected={d.activePlatforms} onToggle={(v) => set("activePlatforms", v)} multi /></Question>
      <Question label="Social media profile URLs"><TextInput value={d.socialLinks || ""} onChange={(v) => set("socialLinks", v)} placeholder="Paste your profile links..." multiline /></Question>
      <Question label="Approximate total followers"><ChipGroup options={FOLLOWERS_OPTIONS} selected={d.followers} onToggle={(v) => set("followers", v)} /></Question>
      <Question label="Current posting frequency"><ChipGroup options={POST_FREQ_OPTIONS} selected={d.frequency} onToggle={(v) => set("frequency", v)} /></Question>
      <Question label="Biggest challenges" hint="Pick up to 3"><ChipGroup options={CHALLENGE_OPTIONS} selected={d.challenges} onToggle={(v) => set("challenges", v)} multi max={3} /></Question>
      <Question label="Any wins or viral moments?"><ChipGroup options={WINS_OPTIONS} selected={d.wins} onToggle={(v) => set("wins", v)} /></Question>
      {d.wins === "Yes — details below" && (
        <Question label="Tell me about it"><TextInput value={d.winsDetail || ""} onChange={(v) => set("winsDetail", v)} placeholder="What happened?" multiline /></Question>
      )}
    </>
  );
}

function SectionGoals({ data, onChange }) {
  const d = data.goals || {};
  const set = (k, v) => onChange("goals", { ...d, [k]: v });
  return (
    <>
      <Question label="Primary goal"><ChipGroup options={GOAL_OPTIONS} selected={d.primary} onToggle={(v) => set("primary", v)} /></Question>
      <Question label="Secondary goals" hint="Pick up to 2"><ChipGroup options={GOAL_OPTIONS} selected={d.secondary} onToggle={(v) => set("secondary", v)} multi max={2} /></Question>
      <Question label="Timeline"><ChipGroup options={TIMELINE_OPTIONS} selected={d.timeline} onToggle={(v) => set("timeline", v)} /></Question>
      <Question label="Who will execute?"><ChipGroup options={CAPACITY_OPTIONS} selected={d.capacity} onToggle={(v) => set("capacity", v)} /></Question>
      <Question label="Monthly budget range"><ChipGroup options={BUDGET_OPTIONS} selected={d.budget} onToggle={(v) => set("budget", v)} /></Question>
    </>
  );
}

function SectionPlan({ data, onChange }) {
  const d = data.plan || {};
  const set = (k, v) => onChange("plan", { ...d, [k]: v });
  const name = data.fundamentals?.name || "Your Brand";
  const plans = [
    { key: "small", label: "Small Business", price: "$700/mo", color: "#2d8a4e", items: ["12 posts", "4 carousels/reels", "1 Meta campaign (2 ad sets)", "2 ad creatives", "A/B testing", "Analytics + calendar"] },
    { key: "growth", label: "Growth", price: "$1,899/mo", color: "#2563eb", items: ["20 posts", "6 carousels/reels + Stories", "2 Meta campaigns (4 ad sets)", "1 YouTube campaign", "4 ad creatives", "2hrs photo/video"] },
    { key: "custom", label: `${name} Custom ★`, price: "$2,799/mo", color: "#7c3aed", items: ["25 posts", "8 carousels/reels + Stories", "3 Meta campaigns (9 ad sets)", "9 ad creatives", "YouTube + LinkedIn ads", "4hrs photo/video"] },
  ];
  return (
    <>
      <Question label="Which plan fits best?">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {plans.map((p) => (
            <button
              key={p.key}
              onClick={() => set("selected", p.key)}
              style={{
                display: "flex", flexDirection: "column", gap: 8,
                padding: "18px 20px", borderRadius: 14, textAlign: "left",
                border: d.selected === p.key ? `2.5px solid ${p.color}` : "1.5px solid #d0d0d8",
                background: d.selected === p.key ? `${p.color}0a` : "#fff",
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s ease", position: "relative",
              }}
            >
              {p.key === "custom" && (
                <span style={{ position: "absolute", top: -10, right: 16, background: p.color, color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 100, letterSpacing: 0.5 }}>RECOMMENDED</span>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: 15, color: "#1a1a2e" }}>{p.label}</span>
                <span style={{ fontWeight: 700, fontSize: 15, color: p.color }}>{p.price}</span>
              </div>
              <div style={{ fontSize: 12, color: "#666", lineHeight: 1.6 }}>{p.items.join(" · ")}</div>
            </button>
          ))}
        </div>
      </Question>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#888", marginTop: -12 }}>All plans: 3-month minimum. Ad spend not included (~$500/mo min). 20% ad management fee.</p>
      <Question label="Add-ons or special requests"><TextInput value={d.addons || ""} onChange={(v) => set("addons", v)} placeholder='e.g. "Extra photo shoot" or "none"' /></Question>
    </>
  );
}

function SectionContent({ data, onChange }) {
  const d = data.content || {};
  const set = (k, v) => onChange("content", { ...d, [k]: v });
  return (
    <>
      <Question label="Preferred content formats" hint="Pick up to 5"><ChipGroup options={FORMAT_OPTIONS} selected={d.formats} onToggle={(v) => set("formats", v)} multi max={5} /></Question>
      <Question label="Topics or approaches to avoid"><ChipGroup options={AVOID_OPTIONS} selected={d.avoid} onToggle={(v) => set("avoid", v)} multi /></Question>
      <Question label="Upcoming events or launches"><ChipGroup options={UPCOMING_OPTIONS} selected={d.upcoming} onToggle={(v) => set("upcoming", v)} multi /></Question>
      <Question label="Ideal posts per week"><ChipGroup options={FREQUENCY_OPTIONS} selected={d.postsPerWeek} onToggle={(v) => set("postsPerWeek", v)} /></Question>
      <Question label="Brands you admire (for style inspiration)"><TextInput value={d.admired || ""} onChange={(v) => set("admired", v)} placeholder='e.g. "Glossier, Apple, Duolingo" or "none"' /></Question>
    </>
  );
}

/* ─── Brief Generator ─── */
function arr(v) { return Array.isArray(v) ? v.join(", ") : v || "—"; }

function generateBrief(data) {
  const f = data.fundamentals || {};
  const b = data.backstory || {};
  const v = data.vision || {};
  const p = data.products || {};
  const a = data.audience || {};
  const vo = data.voice || {};
  const s = data.state || {};
  const g = data.goals || {};
  const pl = data.plan || {};
  const c = data.content || {};
  const planMap = { small: "Small Business — $700/mo", growth: "Growth — $1,899/mo", custom: `${f.name || "Custom"} Custom — $2,799/mo` };
  return `═══════════════════════════════════════
  BRAND INTELLIGENCE BRIEF: ${(f.name || "BRAND").toUpperCase()}
═══════════════════════════════════════

📌 BRAND OVERVIEW
   Industry: ${f.industry || "—"}
   Stage: ${f.stage || "—"}
   Model: ${arr(f.model)}
   Price Tier: ${p.priceTier || "—"}
   Differentiators: ${arr(p.differentiators)}
   Pain Point: ${p.pain || "—"}
   Standout: ${f.description || "—"}

📞 CONTACT
   ${f.contact || "—"}

👥 TEAM
   ${f.team || "—"}

📖 CLIENT BACKSTORY
   ${b.text || "—"}

💡 FOUNDER VISION
   ${v.text || "—"}

🛍️ PRODUCTS & PRICING
   Core: ${p.offering || "—"}
   Pricing: ${p.pricing || "—"}
   Flagship: ${p.flagship || "—"}

👤 TARGET AUDIENCE
   Age: ${a.age || "—"}
   Gender: ${a.gender || "—"}
   Location: ${a.location || "—"}
   Income: ${a.income || "—"}
   Values: ${arr(a.values)}
   Platforms: ${arr(a.platforms)}

🎨 BRAND VOICE
   Personality: ${arr(vo.personality)}
   Style: ${vo.commStyle || "—"}
   Aesthetic: ${arr(vo.aesthetic)}
   Guidelines: ${vo.guidelines || "—"}

🖼️ VISUAL IDENTITY
   Logo: ${vo.logo || "—"}
   Typography: ${vo.fonts || "—"}
   Colors: ${vo.colors || "—"}
   Mood Board: ${vo.moodboard || "—"}

📊 CURRENT STATE
   Active Platforms: ${arr(s.activePlatforms)}
   Social Links: ${s.socialLinks || "—"}
   Followers: ${s.followers || "—"}
   Posting Frequency: ${s.frequency || "—"}
   Challenges: ${arr(s.challenges)}
   Wins: ${s.wins || "—"}${s.winsDetail ? " — " + s.winsDetail : ""}

🎯 GOALS & STRATEGY
   Primary: ${g.primary || "—"}
   Secondary: ${arr(g.secondary)}
   Timeline: ${g.timeline || "—"}
   Budget: ${g.budget || "—"}
   Execution: ${g.capacity || "—"}
   Formats: ${arr(c.formats)}

📦 GRAND STUDIO PLAN
   Plan: ${planMap[pl.selected] || "—"}
   Add-ons: ${pl.addons || "None"}
   Recommended Ad Budget: ~$500/mo minimum
   Ad Management Fee: 20% of spend

⚠️ NOTES & GUARDRAILS
   Avoid: ${arr(c.avoid)}
   Upcoming: ${arr(c.upcoming)}
   Posts/Week: ${c.postsPerWeek || "—"}
   Admired Brands: ${c.admired || "—"}

═══════════════════════════════════════`;
}

function BriefView({ data }) {
  const [copied, setCopied] = useState(false);
  const [emailStatus, setEmailStatus] = useState("idle"); // idle | sending | sent | error
  const [emailError, setEmailError] = useState("");
  const brief = generateBrief(data);
  const brandName = data.fundamentals?.name || "New Client";

  const handleSendEmail = async () => {
    setEmailStatus("sending");
    setEmailError("");
    try {
      const res = await fetch("/api/send-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief, brandName }),
      });
      const text = await res.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch {
        throw new Error(text || "Server returned an invalid response");
      }
      if (!res.ok) {
        throw new Error(result.details || result.error || "Send failed");
      }
      setEmailStatus("sent");
    } catch (err) {
      setEmailStatus("error");
      setEmailError(err.message || "Something went wrong");
    }
  };

  const emailButtonStyle = {
    idle: { bg: "#2563eb", text: "Email Brief to Grand Studio ✉", cursor: "pointer" },
    sending: { bg: "#6b7280", text: "Sending…", cursor: "wait" },
    sent: { bg: "#2d8a4e", text: "✓ Email Sent Successfully", cursor: "default" },
    error: { bg: "#dc2626", text: "✕ Failed — Click to Retry", cursor: "pointer" },
  }[emailStatus];

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>📋</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#1a1a2e", margin: 0 }}>Your Brand Intelligence Brief</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888", marginTop: 6 }}>Copy this into Strategy & Content GPT or Trends & Optimization GPT.</p>
      </div>
      <pre style={{
        fontFamily: "'DM Mono', 'Courier New', monospace", fontSize: 12, lineHeight: 1.7,
        background: "#1a1a2e", color: "#f0e6d3", padding: 24, borderRadius: 14,
        overflowX: "auto", whiteSpace: "pre-wrap", wordBreak: "break-word",
      }}>{brief}</pre>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
        <button
          onClick={() => { navigator.clipboard.writeText(brief); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
          style={{
            flex: 1, minWidth: 200, padding: "14px 0",
            borderRadius: 12, border: "none", background: copied ? "#2d8a4e" : "#1a1a2e",
            color: "#f0e6d3", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
            cursor: "pointer", transition: "background 0.3s",
          }}
        >{copied ? "✓ Copied" : "Copy Brief"}</button>

        <button
          onClick={() => { if (emailStatus !== "sending" && emailStatus !== "sent") handleSendEmail(); }}
          disabled={emailStatus === "sending" || emailStatus === "sent"}
          style={{
            flex: 1, minWidth: 200, padding: "14px 0",
            borderRadius: 12, border: "none", background: emailButtonStyle.bg,
            color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
            cursor: emailButtonStyle.cursor, transition: "background 0.3s",
            opacity: emailStatus === "sending" ? 0.8 : 1,
          }}
        >{emailButtonStyle.text}</button>
      </div>

      {emailStatus === "error" && emailError && (
        <div style={{
          marginTop: 10, padding: "10px 14px", borderRadius: 8,
          background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b",
          fontFamily: "'DM Sans', sans-serif", fontSize: 12,
        }}>
          Error: {emailError}
        </div>
      )}

      {emailStatus === "sent" && (
        <div style={{
          marginTop: 10, padding: "10px 14px", borderRadius: 8,
          background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#166534",
          fontFamily: "'DM Sans', sans-serif", fontSize: 12,
        }}>
          Brief emailed to grandstudioky@gmail.com and mark@grandstudio.ky
        </div>
      )}
    </div>
  );
}

/* ─── Main App ─── */
export default function BrandIntakeApp() {
  const [mode, setMode] = useState(null); // "full" | "quick"
  const [currentSection, setCurrentSection] = useState(0);
  const [data, setData] = useState({});
  const contentRef = useRef(null);

  const activeSections = mode
    ? (mode === "quick"
      ? SECTIONS.filter((s) => ["welcome","fundamentals","backstory","vision","products","audience","voice","state","goals","plan","content","brief"].includes(s.id))
      : SECTIONS)
    : [SECTIONS[0]];

  const handleStart = (m) => { setMode(m); setCurrentSection(1); };
  const handleChange = (section, val) => setData((prev) => ({ ...prev, [section]: val }));

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentSection]);

  const sectionRenderers = {
    welcome: <WelcomeSection onStart={handleStart} />,
    fundamentals: <SectionFundamentals data={data} onChange={handleChange} />,
    backstory: <SectionBackstory data={data} onChange={handleChange} />,
    vision: <SectionVision data={data} onChange={handleChange} />,
    products: <SectionProducts data={data} onChange={handleChange} />,
    audience: <SectionAudience data={data} onChange={handleChange} />,
    voice: <SectionVoice data={data} onChange={handleChange} />,
    state: <SectionState data={data} onChange={handleChange} />,
    goals: <SectionGoals data={data} onChange={handleChange} />,
    plan: <SectionPlan data={data} onChange={handleChange} />,
    content: <SectionContent data={data} onChange={handleChange} />,
    brief: <BriefView data={data} />,
  };

  const sec = activeSections[currentSection] || activeSections[0];
  const progress = mode ? Math.round((currentSection / (activeSections.length - 1)) * 100) : 0;

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "#f5f3ee", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#1a1a2e", padding: "16px 24px", flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 640, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: "#f0e6d3", fontSize: 18 }}>✦</span>
            <span style={{ color: "#f0e6d3", fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 16 }}>Grand Studio</span>
          </div>
          {mode && (
            <span style={{ color: "#f0e6d380", fontSize: 12 }}>
              {currentSection} of {activeSections.length - 1}
            </span>
          )}
        </div>
        {mode && (
          <div style={{ maxWidth: 640, margin: "10px auto 0", height: 3, background: "#f0e6d320", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: "#f0e6d3", borderRadius: 2, transition: "width 0.4s ease" }} />
          </div>
        )}
      </div>

      {/* Sidebar progress (desktop) + Content */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden", maxWidth: 900, width: "100%", margin: "0 auto" }}>
        {/* Sidebar */}
        {mode && (
          <div style={{ width: 200, flexShrink: 0, padding: "20px 16px", overflowY: "auto", borderRight: "1px solid #e0ddd6" }}>
            {activeSections.slice(1).map((s, i) => {
              const idx = i + 1;
              const done = idx < currentSection;
              const active = idx === currentSection;
              return (
                <button
                  key={s.id}
                  onClick={() => idx <= currentSection && setCurrentSection(idx)}
                  style={{
                    display: "flex", alignItems: "center", gap: 8, width: "100%",
                    padding: "8px 10px", marginBottom: 2, borderRadius: 8, border: "none",
                    background: active ? "#1a1a2e0d" : "transparent",
                    cursor: idx <= currentSection ? "pointer" : "default",
                    opacity: idx > currentSection ? 0.35 : 1,
                    transition: "all 0.2s",
                  }}
                >
                  <span style={{ fontSize: 14 }}>{done ? "✓" : s.icon}</span>
                  <span style={{ fontSize: 12, fontWeight: active ? 600 : 400, color: "#1a1a2e", textAlign: "left" }}>{s.title}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Main content */}
        <div ref={contentRef} style={{ flex: 1, overflowY: "auto", padding: "32px 28px 120px" }}>
          {sec.id !== "welcome" && sec.id !== "brief" && (
            <div style={{ marginBottom: 28 }}>
              <span style={{ fontSize: 28, display: "block", marginBottom: 4 }}>{sec.icon}</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: "#1a1a2e", margin: 0 }}>{sec.title}</h2>
            </div>
          )}
          {sectionRenderers[sec.id]}
        </div>
      </div>

      {/* Footer nav */}
      {mode && currentSection > 0 && (
        <div style={{
          flexShrink: 0, padding: "14px 24px", borderTop: "1px solid #e0ddd6",
          background: "#f5f3ee", display: "flex", justifyContent: "space-between",
          maxWidth: 900, width: "100%", margin: "0 auto", boxSizing: "border-box",
        }}>
          <button
            onClick={() => setCurrentSection((c) => Math.max(1, c - 1))}
            disabled={currentSection <= 1}
            style={{
              padding: "10px 24px", borderRadius: 10, border: "1.5px solid #d0d0d8",
              background: "#fff", color: "#1a1a2e", fontFamily: "'DM Sans', sans-serif",
              fontSize: 13, fontWeight: 600, cursor: currentSection <= 1 ? "default" : "pointer",
              opacity: currentSection <= 1 ? 0.3 : 1, transition: "opacity 0.2s",
            }}
          >← Back</button>
          <button
            onClick={() => setCurrentSection((c) => Math.min(activeSections.length - 1, c + 1))}
            style={{
              padding: "10px 28px", borderRadius: 10, border: "none",
              background: "#1a1a2e", color: "#f0e6d3", fontFamily: "'DM Sans', sans-serif",
              fontSize: 13, fontWeight: 600, cursor: "pointer",
            }}
          >{currentSection >= activeSections.length - 2 ? "Generate Brief ✦" : "Continue →"}</button>
        </div>
      )}
    </div>
  );
}
