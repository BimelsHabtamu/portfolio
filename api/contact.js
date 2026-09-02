const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function row(label, value) {
  if (!value) return "";
  return `
    <tr>
      <td style="padding:8px 12px 8px 0;color:#6b7280;font-size:13px;white-space:nowrap;vertical-align:top;font-weight:600;">${label}</td>
      <td style="padding:8px 0;color:#111827;font-size:13px;">${value}</td>
    </tr>`;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed." });

  try {
    const {
      name,
      email,
      phone,
      company,
      projectType,
      budget,
      timeline,
      message,
    } = req.body || {};

    // Required fields
    if (!name?.trim())
      return res.status(400).json({ error: "Name is required." });
    if (!email?.trim() || !isValidEmail(email.trim()))
      return res.status(400).json({ error: "A valid email address is required." });
    if (!projectType?.trim())
      return res.status(400).json({ error: "Project type is required." });
    if (!message?.trim())
      return res.status(400).json({ error: "Project details are required." });
    if (message.trim().length > 1000)
      return res.status(400).json({ error: "Message is too long (max 1000 characters)." });

    const safeName        = name.trim().slice(0, 100);
    const safeEmail       = email.trim().slice(0, 200);
    const safePhone       = (phone || "").trim().slice(0, 50);
    const safeCompany     = (company || "").trim().slice(0, 100);
    const safeProjectType = projectType.trim().slice(0, 100);
    const safeBudget      = (budget || "").trim().slice(0, 50);
    const safeTimeline    = (timeline || "").trim().slice(0, 50);
    const safeMessage     = message.trim().slice(0, 1000);

    const { error } = await resend.emails.send({
      from:    "Portfolio Contact <onboarding@resend.dev>",
      to:      "bimelshabtamu152@gmail.com",
      replyTo: safeEmail,
      subject: `[Portfolio] New inquiry from ${safeName} — ${safeProjectType}`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <div style="background:linear-gradient(135deg,#7c3aed,#4f46e5);padding:28px 32px;">
            <h2 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">New Project Inquiry</h2>
            <p style="margin:6px 0 0;color:rgba(255,255,255,0.75);font-size:13px;">Submitted via your portfolio contact form</p>
          </div>

          <!-- Details table -->
          <div style="padding:28px 32px;">
            <table style="width:100%;border-collapse:collapse;">
              ${row("Name",         safeName)}
              ${row("Email",        `<a href="mailto:${safeEmail}" style="color:#7c3aed;">${safeEmail}</a>`)}
              ${safePhone   ? row("Phone",    safePhone)       : ""}
              ${safeCompany ? row("Company",  safeCompany)     : ""}
              ${row("Project Type", safeProjectType)}
              ${safeBudget   ? row("Budget",   safeBudget)     : ""}
              ${safeTimeline ? row("Timeline", safeTimeline)   : ""}
            </table>

            <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;" />

            <h3 style="margin:0 0 10px;font-size:14px;color:#374151;font-weight:700;">Project Details</h3>
            <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:16px;font-size:13px;color:#111827;line-height:1.7;white-space:pre-wrap;">${safeMessage}</div>

            <p style="margin-top:24px;font-size:11px;color:#9ca3af;">
              Reply directly to this email to respond to ${safeName}.
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return res.status(500).json({ error: "Failed to send email. Please try again." });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Contact handler error:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
};
