import https from "https";

/**
 * POST /api/submit-to-portal
 * Maps intake form data to brand_intakes columns and forwards to the
 * Grand Studio Portal webhook at /api/intakes/webhook.
 */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const webhookUrl = process.env.PORTAL_WEBHOOK_URL;
  const secret = process.env.PORTAL_WEBHOOK_SECRET;

  if (!webhookUrl) {
    return res.status(500).json({ error: "PORTAL_WEBHOOK_URL not configured" });
  }

  const { data, mode } = req.body;
  if (!data || typeof data !== "object") {
    return res.status(400).json({ error: "Missing form data" });
  }

  const f = data.fundamentals || {};
  const b = data.backstory || {};
  const v = data.vision || {};
  const p = data.products || {};
  const id = data.identity || {};
  const a = data.audience || {};
  const vo = data.voice || {};
  const vs = data.visualStyle || {};
  const col = data.colors || {};
  const ty = data.typo || {};
  const comp = data.composition || {};
  const sig = data.signals || {};
  const s = data.state || {};
  const g = data.goals || {};
  const c = data.content || {};

  const payload = JSON.stringify({
    mode: mode || null,
    status: "submitted",
    // Fundamentals
    business_name: f.name || null,
    website_url: f.url || null,
    tagline: f.tagline || null,
    cta_style: f.ctaStyle || null,
    industry: f.industry || null,
    industry_other: f.industryOther || null,
    business_stage: f.stage || null,
    business_model: f.model || null,
    business_description: f.description || null,
    team_size: f.team || null,
    contact_info: f.contact || null,
    // Backstory & Vision
    backstory: b.text || null,
    founder_vision: v.text || null,
    // Products & Value
    core_offering: p.offering || null,
    products_pricing: p.pricing || null,
    flagship_offering: p.flagship || null,
    price_tier: p.priceTier || null,
    differentiators: p.differentiators || null,
    pain_point: p.pain || null,
    // Brand Identity
    brand_essence: id.essence || null,
    brand_metaphor: id.metaphor || null,
    // Target Audience
    audience_primary_desc: a.primaryDesc || null,
    audience_age: a.age || null,
    audience_gender: a.gender || null,
    audience_location: a.location || null,
    audience_location_other: a.locationOther || null,
    audience_income: a.income || null,
    audience_values: a.values || null,
    audience_platforms: a.platforms || null,
    audience_secondary_desc: a.secondaryDesc || null,
    // Voice & Tone
    voice_description: vo.voiceDesc || null,
    brand_personality: vo.personality || null,
    communication_style: vo.commStyle || null,
    tone_mix: vo.toneMix || null,
    // Visual Style
    overall_visual_style: vs.overallStyle || null,
    visual_aesthetic: vs.aesthetic || null,
    photography_direction: vs.photography || null,
    brand_guidelines_status: vs.guidelines || null,
    logo_status: vs.logo || null,
    mood_board_status: vs.moodboard || null,
    // Color Palette
    color_bg_primary: col.bgPrimary || null,
    color_bg_secondary: col.bgSecondary || null,
    color_bg_dark: col.bgDark || null,
    color_text_primary: col.textPrimary || null,
    color_text_secondary: col.textSecondary || null,
    color_text_light: col.textLight || null,
    color_accent_primary: col.accentPrimary || null,
    color_accent_secondary: col.accentSecondary || null,
    color_rules: col.colorRules || null,
    // Typography
    font_heading: ty.heading || null,
    font_body: ty.body || null,
    font_quote: ty.quote || null,
    font_label: ty.label || null,
    typography_rules: ty.typoRules || null,
    // Composition & Layout
    logo_placement: comp.logoPlacement || null,
    logo_size: comp.logoSize || null,
    white_space: comp.whiteSpace || null,
    photo_zone: comp.photoZone || null,
    safe_zone: comp.safeZone || null,
    max_text_elements: comp.maxTextElements || null,
    transition_style: comp.transitionStyle || null,
    // Content Signals
    positive_signals: sig.positive || null,
    // Current State
    social_links: s.socialLinks || null,
    follower_count: s.followers || null,
    posting_frequency: s.frequency || null,
    challenges: s.challenges || null,
    challenges_other: s.challengesOther || null,
    wins: s.wins || null,
    wins_detail: s.winsDetail || null,
    // Goals
    primary_goal: g.primary || null,
    secondary_goals: g.secondary || null,
    timeline: g.timeline || null,
    execution_capacity: g.capacity || null,
    monthly_budget: g.budget || null,
    success_vision: g.successVision || null,
    // Content Preferences
    content_formats: c.formats || null,
    topics_to_avoid: c.avoid || null,
    upcoming_events: c.upcoming || null,
    posts_per_week: c.postsPerWeek || null,
    admired_brands: c.admired || null,
  });

  try {
    const url = new URL(webhookUrl);
    const headers = {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(payload),
    };
    if (secret) headers["Authorization"] = `Bearer ${secret}`;

    const result = await new Promise((resolve, reject) => {
      const request = https.request(
        {
          hostname: url.hostname,
          port: 443,
          path: url.pathname,
          method: "POST",
          headers,
        },
        (response) => {
          let body = "";
          response.on("data", (chunk) => { body += chunk; });
          response.on("end", () => {
            try {
              resolve({ status: response.statusCode, data: JSON.parse(body) });
            } catch {
              resolve({ status: response.statusCode, data: { raw: body } });
            }
          });
        }
      );
      request.on("error", reject);
      request.write(payload);
      request.end();
    });

    if (result.status >= 400) {
      return res.status(result.status).json({
        error: "Portal webhook failed",
        details: result.data.error || "Unknown error",
      });
    }

    return res.status(200).json({ success: true, intakeId: result.data.id });
  } catch (err) {
    console.error("Portal webhook error:", err);
    return res.status(500).json({
      error: "Failed to reach portal",
      details: err.message,
    });
  }
}
