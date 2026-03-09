import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const RECIPIENTS = [
  "grandstudioky@gmail.com",
  "mark@grandstudio.ky",
];

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ error: "Email service not configured", details: "RESEND_API_KEY environment variable is missing" });
  }

  const { brief, brandName } = req.body;

  if (!brief) {
    return res.status(400).json({ error: "Missing brief content" });
  }

  // Basic rate-limit: reject if brief is unreasonably large
  if (brief.length > 50000) {
    return res.status(400).json({ error: "Brief content too large" });
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "Grand Studio Intake <intake@grandstudio.ky>",
      to: RECIPIENTS,
      subject: `Brand Intelligence Brief: ${brandName || "New Client"}`,
      text: brief,
      html: `
        <div style="font-family: 'Courier New', monospace; max-width: 700px; margin: 0 auto;">
          <div style="background: #1a1a2e; color: #f0e6d3; padding: 24px 28px; border-radius: 12px 12px 0 0;">
            <h1 style="margin: 0; font-size: 18px; font-weight: 600;">
              ✦ Brand Intelligence Brief
            </h1>
            <p style="margin: 8px 0 0; opacity: 0.7; font-size: 13px;">
              ${brandName || "New Client"} — ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
          <div style="background: #f5f3ee; padding: 28px; border: 1px solid #e0ddd6; border-top: none; border-radius: 0 0 12px 12px;">
            <pre style="white-space: pre-wrap; word-break: break-word; font-size: 13px; line-height: 1.7; color: #1a1a2e; margin: 0;">${brief.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>
          </div>
          <p style="text-align: center; font-size: 11px; color: #999; margin-top: 16px;">
            Sent from Grand Studio Brand Intake
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API error:", error);
      return res.status(500).json({ error: "Failed to send email", details: error.message });
    }

    return res.status(200).json({ success: true, id: data?.id });
  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Internal server error", details: err.message });
  }
}
