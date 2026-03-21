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
  const a = data.audience || {};
  const vo = data.voice || {};
  const vs = data.visualStyle || {};
  const s = data.state || {};
  const g = data.goals || {};
  const c = data.content || {};

  const payload = JSON.stringify({
    mode: mode || null,
    status: "submitted",
    business_name: f.name || null,
    website_url: f.website || null,
    industry: f.industry || null,
    business_stage: f.stage || null,
    business_model: f.model || null,
    business_description: f.description || null,
    team_size: f.team || null,
    contact_info: f.contact || null,
    backstory: b.text || null,
    founder_vision: v.text || null,
    core_offering: p.offering || null,
    products_pricing: p.pricing || null,
    flagship_offering: p.flagship || null,
    price_tier: p.priceTier || null,
    differentiators: p.differentiators || null,
    pain_point: p.pain || null,
    audience_age: a.age || null,
    audience_gender: a.gender || null,
    audience_location: a.location || null,
    audience_location_other: a.locationOther || null,
    audience_income: a.income || null,
    audience_values: a.values || null,
    audience_platforms: a.platforms || null,
    brand_personality: vo.personality || null,
    communication_style: vo.commStyle || null,
    brand_guidelines_status: vs.guidelines || null,
    visual_aesthetic: vs.aesthetic || null,
    logo_status: vs.logo || null,
    mood_board_status: vs.moodboard || null,
    active_platforms: s.activePlatforms || null,
    social_links: s.socialLinks || null,
    follower_count: s.followers || null,
    posting_frequency: s.frequency || null,
    challenges: s.challenges || null,
    challenges_other: s.challengesOther || null,
    wins: s.wins || null,
    wins_detail: s.winsDetail || null,
    primary_goal: g.primary || null,
    secondary_goals: g.secondary || null,
    timeline: g.timeline || null,
    execution_capacity: g.capacity || null,
    monthly_budget: g.budget || null,
    success_vision: g.successVision || null,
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
