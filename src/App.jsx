import { useState, useEffect, useRef } from "react";

const SECTIONS = [
  { id: "welcome", title: "Welcome", icon: "✦" },
  { id: "fundamentals", title: "Brand Basics", icon: "📌" },
  { id: "backstory", title: "Client Backstory", icon: "📖" },
  { id: "vision", title: "Founder Vision", icon: "💡" },
  { id: "products", title: "Products & Value", icon: "🛍️" },
  { id: "identity", title: "Brand Identity", icon: "✦" },
  { id: "audience", title: "Target Audience", icon: "👤" },
  { id: "voice", title: "Voice & Tone", icon: "🎙️" },
  { id: "visualStyle", title: "Visual Style", icon: "🎨" },
  { id: "colors", title: "Color Palette", icon: "🎨" },
  { id: "typo", title: "Typography", icon: "✏️" },
  { id: "composition", title: "Composition & Layout", icon: "📐" },
  { id: "signals", title: "Content Signals", icon: "📡" },
  { id: "state", title: "Current State", icon: "📊" },
  { id: "goals", title: "Goals", icon: "🎯" },
  { id: "content", title: "Content Preferences", icon: "🎬" },
  { id: "assets", title: "Brand Assets", icon: "📦" },
  { id: "brief", title: "Your Brief", icon: "📋" },
];

const QUICK_SECTIONS = [
  "welcome", "fundamentals", "backstory", "vision", "products",
  "audience", "voice", "state", "goals", "content", "brief",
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
const BUDGET_OPTIONS = ["$800–$2,000", "$2,000–$3,000", "$3,000+", "Flexible"];
const FORMAT_OPTIONS = ["Short video", "Long video", "Carousels", "Static images", "Text posts", "Stories", "Live streams", "Behind-the-scenes", "UGC", "Infographics", "Memes", "Podcast clips", "Email", "Blog", "AI visuals"];
const AVOID_OPTIONS = ["Political/divisive", "Humor/sarcasm", "Personal/private", "Competitor mentions", "Hard sells", "Trend-chasing", "Open to anything", "Other"];
const UPCOMING_OPTIONS = ["Product launch", "Seasonal campaign", "Event", "Sale/promo", "Evergreen focus", "Multiple"];
const FREQUENCY_OPTIONS = ["3–5/week", "5–7/week", "7–10/week", "10–14/week", "Recommend for me"];
const FOLLOWERS_OPTIONS = ["0–500", "500–2K", "2K–10K", "10K–50K", "50K–100K", "100K+", "Not sure"];
const POST_FREQ_OPTIONS = ["Haven't started", "Sporadic", "1–2x/week", "3–5x/week", "Daily", "Multiple/day"];
const WINS_OPTIONS = ["Yes — details below", "Maybe, not sure what worked", "Not yet", "N/A"];
const LOGO_PLACEMENT_OPTIONS = ["Bottom-center", "Bottom-right", "Top-right", "Top-left", "Center", "None"];
const TONE_LABELS = ["Warm / Friendly", "Professional / Expert", "Playful / Light", "Inspirational / Aspirational", "Calm / Reflective", "Bold / Confident"];

function Logo({ width = 120 }) {
  return <img src="/logo.png" alt="Grand Studio" style={{ width, height: "auto", objectFit: "contain" }} />;
}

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

function SubHeading({ children }) {
  return (
    <div style={{
      fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600,
      color: "#1a1a2e", marginTop: 20, marginBottom: 16,
      paddingBottom: 8, borderBottom: "1px solid #e0ddd6",
    }}>
      {children}
    </div>
  );
}

function ColorEntry({ label, value, onChange }) {
  const v = value || {};
  const set = (k, val) => onChange({ ...v, [k]: val });
  return (
    <div style={{ marginBottom: 20, padding: "16px", borderRadius: 12, background: "#fafaf8", border: "1.5px solid #e0ddd6" }}>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13, color: "#1a1a2e", marginBottom: 12 }}>{label}</div>
      <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 10, marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, color: "#888", marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>Hex Code</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="color"
              value={v.hex || "#000000"}
              onChange={(e) => set("hex", e.target.value)}
              style={{ width: 32, height: 32, border: "1px solid #d0d0d8", borderRadius: 6, cursor: "pointer", padding: 2 }}
            />
            <input
              type="text"
              value={v.hex || ""}
              onChange={(e) => set("hex", e.target.value)}
              placeholder="#000000"
              style={{
                width: 80, padding: "8px 10px", borderRadius: 8, border: "1.5px solid #d0d0d8",
                fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#1a1a2e", background: "#fff",
                outline: "none", boxSizing: "border-box",
              }}
            />
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: "#888", marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>Color Name</div>
          <input
            type="text"
            value={v.name || ""}
            onChange={(e) => set("name", e.target.value)}
            placeholder='e.g. "warm oatmeal cream"'
            style={{
              width: "100%", padding: "8px 10px", borderRadius: 8, border: "1.5px solid #d0d0d8",
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#1a1a2e", background: "#fff",
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>
      </div>
      <div>
        <div style={{ fontSize: 11, color: "#888", marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>Description for AI</div>
        <input
          type="text"
          value={v.description || ""}
          onChange={(e) => set("description", e.target.value)}
          placeholder='e.g. "Use as the main page background for warmth"'
          style={{
            width: "100%", padding: "8px 10px", borderRadius: 8, border: "1.5px solid #d0d0d8",
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#1a1a2e", background: "#fff",
            outline: "none", boxSizing: "border-box",
          }}
        />
      </div>
    </div>
  );
}

function FontEntry({ label, value, onChange, optional }) {
  const v = value || {};
  const set = (k, val) => onChange({ ...v, [k]: val });
  const fieldStyle = {
    width: "100%", padding: "8px 10px", borderRadius: 8, border: "1.5px solid #d0d0d8",
    fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#1a1a2e", background: "#fff",
    outline: "none", boxSizing: "border-box",
  };
  const labelStyle = { fontSize: 11, color: "#888", marginBottom: 4, fontFamily: "'DM Sans', sans-serif" };
  return (
    <div style={{ marginBottom: 20, padding: "16px", borderRadius: 12, background: "#fafaf8", border: "1.5px solid #e0ddd6" }}>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13, color: "#1a1a2e", marginBottom: 12 }}>
        {label} {optional && <span style={{ fontWeight: 400, color: "#aaa" }}>(optional)</span>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <div>
          <div style={labelStyle}>Font name / style</div>
          <input type="text" value={v.fontName || ""} onChange={(e) => set("fontName", e.target.value)} placeholder='e.g. "Playfair Display, elegant serif"' style={fieldStyle} />
        </div>
        <div>
          <div style={labelStyle}>Weight</div>
          <input type="text" value={v.weight || ""} onChange={(e) => set("weight", e.target.value)} placeholder='e.g. "Regular — never bold"' style={fieldStyle} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <div>
          <div style={labelStyle}>Case</div>
          <input type="text" value={v.case || ""} onChange={(e) => set("case", e.target.value)} placeholder='e.g. "Title case"' style={fieldStyle} />
        </div>
        <div>
          <div style={labelStyle}>Fallback fonts</div>
          <input type="text" value={v.fallback || ""} onChange={(e) => set("fallback", e.target.value)} placeholder='e.g. "Georgia, Times New Roman"' style={fieldStyle} />
        </div>
      </div>
      <div>
        <div style={labelStyle}>Description for AI</div>
        <input type="text" value={v.description || ""} onChange={(e) => set("description", e.target.value)} placeholder='e.g. "Elegant serif with moderate contrast, used large for impact"' style={fieldStyle} />
      </div>
    </div>
  );
}

function ToneMix({ value, onChange }) {
  const v = value || {};
  const total = TONE_LABELS.reduce((sum, t) => sum + (parseInt(v[t]) || 0), 0);
  const inputStyle = {
    width: 60, padding: "6px 8px", borderRadius: 8, border: "1.5px solid #d0d0d8",
    fontFamily: "'DM Mono', monospace", fontSize: 13, color: "#1a1a2e", background: "#fff",
    outline: "none", textAlign: "center",
  };
  return (
    <div>
      {TONE_LABELS.map((tone) => (
        <div key={tone} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#3a3a4a" }}>{tone}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input
              type="number"
              min="0"
              max="100"
              value={v[tone] || ""}
              onChange={(e) => onChange({ ...v, [tone]: e.target.value })}
              placeholder="0"
              style={inputStyle}
            />
            <span style={{ fontSize: 13, color: "#888" }}>%</span>
          </div>
        </div>
      ))}
      <div style={{
        marginTop: 8, padding: "8px 12px", borderRadius: 8,
        background: total === 100 ? "#f0fdf4" : total > 100 ? "#fef2f2" : "#fafaf8",
        border: `1px solid ${total === 100 ? "#bbf7d0" : total > 100 ? "#fecaca" : "#e0ddd6"}`,
        fontFamily: "'DM Sans', sans-serif", fontSize: 12,
        color: total === 100 ? "#166534" : total > 100 ? "#991b1b" : "#888",
      }}>
        Total: {total}% {total === 100 ? "✓" : total > 0 ? `(should equal 100%)` : ""}
      </div>
    </div>
  );
}

function AssetChecklist({ value, onChange }) {
  const items = [
    { key: "logo", label: "Logo file (PNG or SVG, transparent background preferred)" },
    { key: "fonts", label: "Font files for heading, body, and any other brand fonts (OTF, TTF, or WOFF)" },
    { key: "photos", label: "Brand photos — 5-10 images that best represent your visual style" },
    { key: "moodboard", label: "Moodboard — visual references, Pinterest boards, or inspiration images" },
    { key: "guidelines", label: "Existing brand guidelines (PDF or document, if you have one)" },
    { key: "productPhotos", label: "Product photos (if applicable)" },
  ];
  const v = value || {};
  return (
    <div>
      {items.map((item) => (
        <label
          key={item.key}
          style={{
            display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 14, cursor: "pointer",
            padding: "12px 14px", borderRadius: 10, background: v[item.key] ? "#f0fdf4" : "#fafaf8",
            border: `1.5px solid ${v[item.key] ? "#bbf7d0" : "#e0ddd6"}`, transition: "all 0.2s",
          }}
        >
          <input
            type="checkbox"
            checked={!!v[item.key]}
            onChange={(e) => onChange({ ...v, [item.key]: e.target.checked })}
            style={{ marginTop: 2, accentColor: "#1a1a2e" }}
          />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#3a3a4a", lineHeight: 1.5 }}>{item.label}</span>
        </label>
      ))}
    </div>
  );
}

/* ─── Section Renderers ─── */

function WelcomeSection({ onStart }) {
  const [mode, setMode] = useState(null);
  return (
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <div style={{ marginBottom: 16 }}><Logo width={220} /></div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#666", marginBottom: 8, maxWidth: 480, margin: "0 auto 8px" }}>
        Build your Brand Intelligence Brief — a strategic foundation for your content, ads, and growth.
      </p>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#999", marginBottom: 32, maxWidth: 480, margin: "0 auto 32px" }}>
        The more detail you provide, the more accurately we can generate on-brand content for your campaign. Don't worry if you can't answer everything right away — we can fill in gaps together during onboarding.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 380, margin: "0 auto" }}>
        {[
          { key: "full", label: "Full Intake", desc: "Thorough discovery — ~20 min", icon: "📋" },
          { key: "quick", label: "Quick Start", desc: "Essentials only — ~5 min", icon: "⚡" },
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
      <Question label="Brand name" hint="As it should appear on all content"><TextInput value={d.name || ""} onChange={(v) => set("name", v)} placeholder="e.g. Grand Studio" /></Question>
      <Question label="Tagline" hint="Do you have a tagline or slogan?"><TextInput value={d.tagline || ""} onChange={(v) => set("tagline", v)} placeholder='e.g. "Design that speaks." or leave blank' /></Question>
      <Question label="Website URL"><TextInput value={d.url || ""} onChange={(v) => set("url", v)} placeholder="https://... or none" /></Question>
      <Question label="CTA style" hint="How does your brand typically ask people to take action?"><TextInput value={d.ctaStyle || ""} onChange={(v) => set("ctaStyle", v)} placeholder='e.g. "Gentle and inviting", "Direct and bold", "Conversational — like a friend recommending something"' multiline /></Question>
      <Question label="Industry"><ChipGroup options={INDUSTRY_OPTIONS} selected={d.industry} onToggle={(v) => set("industry", v)} /></Question>
      {d.industry === "Other" && (
        <Question label="What industry are you in?"><TextInput value={d.industryOther || ""} onChange={(v) => set("industryOther", v)} placeholder="e.g. Automotive, Agriculture, Legal..." /></Question>
      )}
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

function SectionIdentity({ data, onChange }) {
  const d = data.identity || {};
  const set = (k, v) => onChange("identity", { ...d, [k]: v });
  return (
    <>
      <Question label="Brand essence" hint="In one sentence, what is the philosophical anchor of your brand? What does it stand for at the deepest level?">
        <TextInput value={d.essence || ""} onChange={(v) => set("essence", v)} placeholder='e.g. "Made to outlast the moment." / "Where nature meets nurture." / "Quiet luxury, earned through craft."' />
      </Question>
      <Question label="Personality — three words" hint="If you had to describe your brand's personality in exactly three words, what would they be?">
        <TextInput value={d.threeWords || ""} onChange={(v) => set("threeWords", v)} placeholder='e.g. "Sparse. Earnest. Enduring." / "Warm. Playful. Grounded."' />
      </Question>
      <Question label="Personality metaphor" hint="If your brand were a person, who would they be? Describe their lifestyle, taste, habits, and how they carry themselves.">
        <TextInput value={d.metaphor || ""} onChange={(v) => set("metaphor", v)} placeholder='e.g. "An architect who grows their own vegetables, dresses in natural linen, and has a library full of dog-eared books on landscape photography."' multiline />
      </Question>
    </>
  );
}

function SectionAudience({ data, onChange }) {
  const d = data.audience || {};
  const set = (k, v) => onChange("audience", { ...d, [k]: v });
  return (
    <>
      <SubHeading>Primary Audience</SubHeading>
      <Question label="Describe your core customer or audience" hint="Include age range, values, lifestyle, what they're drawn to, how they make purchasing decisions, and where they spend time online.">
        <TextInput value={d.primaryDesc || ""} onChange={(v) => set("primaryDesc", v)} placeholder="Our ideal customer is..." multiline />
      </Question>
      <Question label="Primary age group"><ChipGroup options={AGE_OPTIONS} selected={d.age} onToggle={(v) => set("age", v)} /></Question>
      <Question label="Gender skew"><ChipGroup options={GENDER_OPTIONS} selected={d.gender} onToggle={(v) => set("gender", v)} /></Question>
      <Question label="Location"><ChipGroup options={LOCATION_OPTIONS} selected={d.location} onToggle={(v) => set("location", v)} /></Question>
      {d.location === "Other" && (
        <Question label="Where do you operate from?"><TextInput value={d.locationOther || ""} onChange={(v) => set("locationOther", v)} placeholder="e.g. Southeast Asia, Africa, Caribbean..." /></Question>
      )}
      <Question label="Income level"><ChipGroup options={INCOME_OPTIONS} selected={d.income} onToggle={(v) => set("income", v)} /></Question>
      <Question label="What does your audience value?" hint="Pick up to 4"><ChipGroup options={VALUES_OPTIONS} selected={d.values} onToggle={(v) => set("values", v)} multi max={4} /></Question>
      <Question label="Where do they hang out online?" hint="Select all"><ChipGroup options={PLATFORM_OPTIONS} selected={d.platforms} onToggle={(v) => set("platforms", v)} multi /></Question>

      <SubHeading>Secondary / Aspirational Audience</SubHeading>
      <Question label="Is there an aspirational or secondary audience you'd like to reach?" hint="Who are they, what do they follow, and what are they looking for in a brand?">
        <TextInput value={d.secondaryDesc || ""} onChange={(v) => set("secondaryDesc", v)} placeholder="Describe your secondary audience..." multiline />
      </Question>
    </>
  );
}

function SectionVoice({ data, onChange }) {
  const d = data.voice || {};
  const set = (k, v) => onChange("voice", { ...d, [k]: v });
  return (
    <>
      <Question label="Voice description" hint="How does your brand sound when it speaks? Describe the overall voice as if you were briefing a copywriter.">
        <TextInput value={d.voiceDesc || ""} onChange={(v) => set("voiceDesc", v)} placeholder='e.g. "Warm and knowledgeable, like a trusted friend who happens to be an expert." / "Minimal and confident — says more with less."' multiline />
      </Question>
      <Question label="Brand personality" hint="Pick up to 3"><ChipGroup options={PERSONALITY_OPTIONS} selected={d.personality} onToggle={(v) => set("personality", v)} multi max={3} /></Question>
      <Question label="Communication style"><ChipGroup options={STYLE_OPTIONS} selected={d.commStyle} onToggle={(v) => set("commStyle", v)} /></Question>

      <SubHeading>Tone Mix</SubHeading>
      <Question label="Assign rough percentages to the tones below" hint="Should add up to 100%. Feel free to leave blank if unsure.">
        <ToneMix value={d.toneMix} onChange={(v) => set("toneMix", v)} />
      </Question>
    </>
  );
}

function SectionVisualStyle({ data, onChange }) {
  const d = data.visualStyle || {};
  const set = (k, v) => onChange("visualStyle", { ...d, [k]: v });
  return (
    <>
      <Question label="Overall visual style" hint="Describe how your brand should look visually. Think about mood, aesthetic, and feeling.">
        <TextInput value={d.overallStyle || ""} onChange={(v) => set("overallStyle", v)} placeholder='e.g. "Soft, natural, editorial — like a lifestyle magazine spread." / "Clean, modern, high-contrast with bold graphic elements."' multiline />
      </Question>
      <Question label="Visual aesthetic" hint="Pick up to 2"><ChipGroup options={AESTHETIC_OPTIONS} selected={d.aesthetic} onToggle={(v) => set("aesthetic", v)} multi max={2} /></Question>
      <Question label="Photography defaults" hint="Describe lighting preference, camera feel, overall mood, and anything to avoid.">
        <TextInput value={d.photography || ""} onChange={(v) => set("photography", v)} placeholder='e.g. "Soft natural light, golden hour preferred. 50mm lens feel, shallow depth of field. Warm, authentic, intentional mood. Avoid flash photography."' multiline />
      </Question>
      <Question label="Brand guidelines status"><ChipGroup options={["Uploading now", "Will share later", "Need help creating", "General idea only"]} selected={d.guidelines} onToggle={(v) => set("guidelines", v)} /></Question>
      <Question label="Logo status"><ChipGroup options={STATUS_OPTIONS} selected={d.logo} onToggle={(v) => set("logo", v)} /></Question>
      <Question label="Mood board"><ChipGroup options={STATUS_OPTIONS} selected={d.moodboard} onToggle={(v) => set("moodboard", v)} /></Question>
    </>
  );
}

function SectionColors({ data, onChange }) {
  const d = data.colors || {};
  const set = (k, v) => onChange("colors", { ...d, [k]: v });
  return (
    <>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888", marginBottom: 24 }}>
        For each color, provide the hex code, a descriptive name, and how it should be used. Fill in as many or as few as apply.
      </p>

      <SubHeading>Background Colors</SubHeading>
      <ColorEntry label="Primary background" value={d.bgPrimary} onChange={(v) => set("bgPrimary", v)} />
      <ColorEntry label="Secondary background" value={d.bgSecondary} onChange={(v) => set("bgSecondary", v)} />
      <ColorEntry label="Dark background" value={d.bgDark} onChange={(v) => set("bgDark", v)} />

      <SubHeading>Text Colors</SubHeading>
      <ColorEntry label="Primary text" value={d.textPrimary} onChange={(v) => set("textPrimary", v)} />
      <ColorEntry label="Secondary text" value={d.textSecondary} onChange={(v) => set("textSecondary", v)} />
      <ColorEntry label="Light text" value={d.textLight} onChange={(v) => set("textLight", v)} />

      <SubHeading>Accent Colors</SubHeading>
      <ColorEntry label="Primary accent" value={d.accentPrimary} onChange={(v) => set("accentPrimary", v)} />
      <ColorEntry label="Secondary accent" value={d.accentSecondary} onChange={(v) => set("accentSecondary", v)} />

      <Question label="Color usage rules" hint="Are there any rules about how colors should (or should not) be used together?">
        <TextInput value={d.colorRules || ""} onChange={(v) => set("colorRules", v)} placeholder='e.g. "Accent color appears at most once per composition. Never use pure white — always use the warm off-white."' multiline />
      </Question>
    </>
  );
}

function SectionTypography({ data, onChange }) {
  const d = data.typo || {};
  const set = (k, v) => onChange("typo", { ...d, [k]: v });
  return (
    <>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888", marginBottom: 24 }}>
        For each typographic role, describe the font and how it should be used. If you have font files, we'll upload them separately during onboarding.
      </p>
      <FontEntry label="Heading Font" value={d.heading} onChange={(v) => set("heading", v)} />
      <FontEntry label="Body Font" value={d.body} onChange={(v) => set("body", v)} />
      <FontEntry label="Quote / Pull-quote Font" value={d.quote} onChange={(v) => set("quote", v)} optional />
      <FontEntry label="Label / Caption Font" value={d.label} onChange={(v) => set("label", v)} optional />

      <Question label="Typography rules" hint="Are there any rules about how type should be used across your content?">
        <TextInput value={d.typoRules || ""} onChange={(v) => set("typoRules", v)} placeholder='e.g. "Heading font is never bold — hierarchy through size only. Body text is always left-aligned, never centered."' multiline />
      </Question>
    </>
  );
}

function SectionComposition({ data, onChange }) {
  const d = data.composition || {};
  const set = (k, v) => onChange("composition", { ...d, [k]: v });
  return (
    <>
      <Question label="Logo placement" hint="Where should your logo typically appear on social content?">
        <ChipGroup options={LOGO_PLACEMENT_OPTIONS} selected={d.logoPlacement} onToggle={(v) => set("logoPlacement", v)} />
      </Question>
      <Question label="Logo size" hint="Approximate logo height in pixels (for a 1080px-wide image). Leave blank if unsure.">
        <TextInput value={d.logoSize || ""} onChange={(v) => set("logoSize", v)} placeholder="e.g. 40" />
      </Question>
      <Question label="White space preference" hint="How much breathing room should your content have?">
        <TextInput value={d.whiteSpace || ""} onChange={(v) => set("whiteSpace", v)} placeholder='e.g. "30-40% — generous white space, never crowded"' />
      </Question>
      <Question label="Photography zone" hint="What percentage of the image should be dedicated to photography vs. design elements?">
        <TextInput value={d.photoZone || ""} onChange={(v) => set("photoZone", v)} placeholder='e.g. "70-80% photography, rest is layout/text space"' />
      </Question>
      <Question label="Preferred lighting" hint="Describe your ideal lighting for generated imagery.">
        <TextInput value={d.lighting || ""} onChange={(v) => set("lighting", v)} placeholder='e.g. "Soft directional light from upper-left, warm golden tones, gentle shadows"' />
      </Question>
      <Question label="Safe zone" hint="Pixels to keep clear of important content at the edges (for platform UI overlaps). Leave blank if unsure.">
        <TextInput value={d.safeZone || ""} onChange={(v) => set("safeZone", v)} placeholder="e.g. 60" />
      </Question>
      <Question label="Maximum text elements" hint="How many text elements should appear in a single image at most?">
        <TextInput value={d.maxTextElements || ""} onChange={(v) => set("maxTextElements", v)} placeholder='e.g. "2-3 maximum — keep it clean"' />
      </Question>
      <Question label="Composition avoids" hint="List anything that should never appear in your visual compositions.">
        <TextInput value={d.avoids || ""} onChange={(v) => set("avoids", v)} placeholder='e.g. "cluttered layouts, harsh drop shadows, neon colors, stock photo aesthetics"' multiline />
      </Question>
      <Question label="Transition style" hint="For carousels/reels — how should visual transitions between slides feel?">
        <TextInput value={d.transitionStyle || ""} onChange={(v) => set("transitionStyle", v)} placeholder='e.g. "Gentle fade with consistent color palette" / "Hard cut, each slide self-contained"' />
      </Question>
    </>
  );
}

function SectionSignals({ data, onChange }) {
  const d = data.signals || {};
  const set = (k, v) => onChange("signals", { ...d, [k]: v });
  return (
    <>
      <Question label="Positive signals" hint="List visual qualities and keywords that your brand content should always aim for. These steer the AI toward your brand's look.">
        <TextInput value={d.positive || ""} onChange={(v) => set("positive", v)} placeholder='e.g. "warm earthy tones, editorial quality, natural textures, golden hour light, handcrafted feel, intimate close-ups"' multiline />
      </Question>
      <Question label="Negative prompts (avoids)" hint="List visual qualities and elements that should never appear in your content. These tell the AI what to steer away from.">
        <TextInput value={d.negative || ""} onChange={(v) => set("negative", v)} placeholder='e.g. "dark moody backgrounds, neon colors, harsh studio flash, corporate stock photo look, busy patterns"' multiline />
      </Question>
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
      {(d.challenges || []).includes("Other") && (
        <Question label="Describe your challenge"><TextInput value={d.challengesOther || ""} onChange={(v) => set("challengesOther", v)} placeholder="Tell us more about your challenge..." multiline /></Question>
      )}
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
      <Question label="In your own words, describe what success looks like after 3 months of working with us"><TextInput value={d.successVision || ""} onChange={(v) => set("successVision", v)} placeholder="What does success look like for you?" multiline /></Question>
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

function SectionAssets({ data, onChange }) {
  const d = data.assets || {};
  const set = (k, v) => onChange("assets", { ...d, [k]: v });
  return (
    <>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888", marginBottom: 24 }}>
        During onboarding, please have the following ready to upload. Check off what you have available:
      </p>
      <AssetChecklist value={d.checklist} onChange={(v) => set("checklist", v)} />
    </>
  );
}

/* ─── Brief Generator ─── */
function arr(v) { return Array.isArray(v) ? v.join(", ") : v || "—"; }
function colorStr(c) { if (!c || (!c.hex && !c.name)) return "—"; return [c.hex, c.name, c.description].filter(Boolean).join(" — "); }
function fontStr(f) { if (!f || !f.fontName) return "—"; return [f.fontName, f.weight && `(${f.weight})`, f.case, f.description].filter(Boolean).join(" — "); }
function toneStr(mix) { if (!mix) return "—"; return TONE_LABELS.map((t) => mix[t] ? `${t}: ${mix[t]}%` : null).filter(Boolean).join(", ") || "—"; }

function generateBrief(data) {
  const f = data.fundamentals || {};
  const b = data.backstory || {};
  const v = data.vision || {};
  const p = data.products || {};
  const id = data.identity || {};
  const a = data.audience || {};
  const vo = data.voice || {};
  const vs = data.visualStyle || {};
  const col = data.colors || {};
  const tp = data.typo || {};
  const comp = data.composition || {};
  const sig = data.signals || {};
  const s = data.state || {};
  const g = data.goals || {};
  const c = data.content || {};
  const as = data.assets || {};
  return `═══════════════════════════════════════
  BRAND INTELLIGENCE BRIEF: ${(f.name || "BRAND").toUpperCase()}
═══════════════════════════════════════

📌 BRAND BASICS
   Brand Name: ${f.name || "—"}
   Tagline: ${f.tagline || "—"}
   CTA Style: ${f.ctaStyle || "—"}
   Industry: ${f.industry || "—"}
   Stage: ${f.stage || "—"}
   Model: ${arr(f.model)}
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
   Price Tier: ${p.priceTier || "—"}
   Differentiators: ${arr(p.differentiators)}
   Pain Point: ${p.pain || "—"}

✦ BRAND IDENTITY
   Brand Essence: ${id.essence || "—"}
   Personality (3 words): ${id.threeWords || "—"}
   Personality Metaphor: ${id.metaphor || "—"}

👤 TARGET AUDIENCE
   Primary Audience: ${a.primaryDesc || "—"}
   Age: ${a.age || "—"}
   Gender: ${a.gender || "—"}
   Location: ${a.location || "—"}${a.location === "Other" && a.locationOther ? " — " + a.locationOther : ""}
   Income: ${a.income || "—"}
   Values: ${arr(a.values)}
   Platforms: ${arr(a.platforms)}
   Secondary Audience: ${a.secondaryDesc || "—"}

🎙️ VOICE & TONE
   Voice Description: ${vo.voiceDesc || "—"}
   Personality: ${arr(vo.personality)}
   Communication Style: ${vo.commStyle || "—"}
   Tone Mix: ${toneStr(vo.toneMix)}

🎨 VISUAL STYLE
   Overall Style: ${vs.overallStyle || "—"}
   Aesthetic: ${arr(vs.aesthetic)}
   Photography: ${vs.photography || "—"}
   Guidelines: ${vs.guidelines || "—"}
   Logo: ${vs.logo || "—"}
   Mood Board: ${vs.moodboard || "—"}

🎨 COLOR PALETTE
   Background — Primary: ${colorStr(col.bgPrimary)}
   Background — Secondary: ${colorStr(col.bgSecondary)}
   Background — Dark: ${colorStr(col.bgDark)}
   Text — Primary: ${colorStr(col.textPrimary)}
   Text — Secondary: ${colorStr(col.textSecondary)}
   Text — Light: ${colorStr(col.textLight)}
   Accent — Primary: ${colorStr(col.accentPrimary)}
   Accent — Secondary: ${colorStr(col.accentSecondary)}
   Color Rules: ${col.colorRules || "—"}

✏️ TYPOGRAPHY
   Heading: ${fontStr(tp.heading)}
   Body: ${fontStr(tp.body)}
   Quote: ${fontStr(tp.quote)}
   Label: ${fontStr(tp.label)}
   Typography Rules: ${tp.typoRules || "—"}

📐 COMPOSITION & LAYOUT
   Logo Placement: ${comp.logoPlacement || "—"}
   Logo Size: ${comp.logoSize || "—"}
   White Space: ${comp.whiteSpace || "—"}
   Photography Zone: ${comp.photoZone || "—"}
   Preferred Lighting: ${comp.lighting || "—"}
   Safe Zone: ${comp.safeZone || "—"}
   Max Text Elements: ${comp.maxTextElements || "—"}
   Composition Avoids: ${comp.avoids || "—"}
   Transition Style: ${comp.transitionStyle || "—"}

📡 CONTENT SIGNALS
   Positive Signals: ${sig.positive || "—"}
   Negative Prompts: ${sig.negative || "—"}

📊 CURRENT STATE
   Active Platforms: ${arr(s.activePlatforms)}
   Social Links: ${s.socialLinks || "—"}
   Followers: ${s.followers || "—"}
   Posting Frequency: ${s.frequency || "—"}
   Challenges: ${arr(s.challenges)}${s.challengesOther ? " — " + s.challengesOther : ""}
   Wins: ${s.wins || "—"}${s.winsDetail ? " — " + s.winsDetail : ""}

🎯 GOALS & STRATEGY
   Primary: ${g.primary || "—"}
   Secondary: ${arr(g.secondary)}
   Timeline: ${g.timeline || "—"}
   Budget: ${g.budget || "—"}
   Execution: ${g.capacity || "—"}
   Success Vision: ${g.successVision || "—"}
   Formats: ${arr(c.formats)}

⚠️ NOTES & GUARDRAILS
   Avoid: ${arr(c.avoid)}
   Upcoming: ${arr(c.upcoming)}
   Posts/Week: ${c.postsPerWeek || "—"}
   Admired Brands: ${c.admired || "—"}

📦 BRAND ASSETS STATUS
   ${Object.entries(as.checklist || {}).filter(([,v]) => v).map(([k]) => `✓ ${k}`).join("\n   ") || "No assets checked"}

═══════════════════════════════════════`;
}

function BriefView({ data }) {
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const brief = generateBrief(data);
  const brandName = data.fundamentals?.name || "New Client";

  const handleSubmit = async () => {
    setSubmitStatus("sending");
    setSubmitError("");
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
      setSubmitStatus("sent");
    } catch (err) {
      setSubmitStatus("error");
      setSubmitError(err.message || "Something went wrong");
    }
  };

  const buttonStyle = {
    idle: { bg: "#1a1a2e", text: "Submit", cursor: "pointer" },
    sending: { bg: "#6b7280", text: "Submitting…", cursor: "wait" },
    sent: { bg: "#2d8a4e", text: "✓ Submitted Successfully", cursor: "default" },
    error: { bg: "#dc2626", text: "✕ Failed — Click to Retry", cursor: "pointer" },
  }[submitStatus];

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ marginBottom: 8 }}><Logo width={180} /></div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#1a1a2e", margin: "0 0 16px" }}>Client Questionnaire</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#555", lineHeight: 1.7, maxWidth: 520, margin: "0 auto 12px" }}>
          Thank you for taking the time to complete this questionnaire. Your responses are essential in helping us craft strategies that are not only effective, but deeply aligned with who you are as a brand.
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#555", lineHeight: 1.7, maxWidth: 520, margin: "0 auto 12px" }}>
          The information you share will guide us in understanding your vision, defining your voice, and identifying the best ways to connect with your ideal audience. Every answer helps us build a customized plan designed to represent your brand authentically and deliver meaningful results.
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#555", lineHeight: 1.7, maxWidth: 520, margin: "0 auto" }}>
          Please be as detailed and honest as possible. The more we know, the better we can serve you.
        </p>
      </div>

      <button
        onClick={() => { if (submitStatus !== "sending" && submitStatus !== "sent") handleSubmit(); }}
        disabled={submitStatus === "sending" || submitStatus === "sent"}
        style={{
          width: "100%", padding: "16px 0",
          borderRadius: 12, border: "none", background: buttonStyle.bg,
          color: "#f0e6d3", fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600,
          cursor: buttonStyle.cursor, transition: "background 0.3s",
          opacity: submitStatus === "sending" ? 0.8 : 1,
        }}
      >{buttonStyle.text}</button>

      {submitStatus === "error" && submitError && (
        <div style={{
          marginTop: 10, padding: "10px 14px", borderRadius: 8,
          background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b",
          fontFamily: "'DM Sans', sans-serif", fontSize: 12,
        }}>
          Error: {submitError}
        </div>
      )}

      {submitStatus === "sent" && (
        <div style={{
          marginTop: 10, padding: "10px 14px", borderRadius: 8,
          background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#166534",
          fontFamily: "'DM Sans', sans-serif", fontSize: 12,
        }}>
          Your questionnaire has been submitted successfully. We'll be in touch soon!
        </div>
      )}
    </div>
  );
}

/* ─── Main App ─── */
export default function BrandIntakeApp() {
  const [mode, setMode] = useState(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [data, setData] = useState({});
  const contentRef = useRef(null);

  const activeSections = mode
    ? (mode === "quick"
      ? SECTIONS.filter((s) => QUICK_SECTIONS.includes(s.id))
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
    identity: <SectionIdentity data={data} onChange={handleChange} />,
    audience: <SectionAudience data={data} onChange={handleChange} />,
    voice: <SectionVoice data={data} onChange={handleChange} />,
    visualStyle: <SectionVisualStyle data={data} onChange={handleChange} />,
    colors: <SectionColors data={data} onChange={handleChange} />,
    typo: <SectionTypography data={data} onChange={handleChange} />,
    composition: <SectionComposition data={data} onChange={handleChange} />,
    signals: <SectionSignals data={data} onChange={handleChange} />,
    state: <SectionState data={data} onChange={handleChange} />,
    goals: <SectionGoals data={data} onChange={handleChange} />,
    content: <SectionContent data={data} onChange={handleChange} />,
    assets: <SectionAssets data={data} onChange={handleChange} />,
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
            <Logo width={120} />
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
                  {done ? <span style={{ fontSize: 14 }}>✓</span> : <Logo width={60} />}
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
              <Logo width={140} />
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
          >{currentSection >= activeSections.length - 2 ? "Submit" : "Continue →"}</button>
        </div>
      )}
    </div>
  );
}
