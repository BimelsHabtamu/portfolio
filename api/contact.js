import { Resend } from "resend";

const HTML_ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);
}

function sanitizeHeader(value) {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

function isValidEmail(email) {
  return (
    email.length <= 200 &&
    /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email)
  );
}

function cleanField(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function row(label, valueHtml) {
  if (!valueHtml) return "";
  return `
    <tr>
      <td style="padding:8px 12px 8px 0;color:#6b7280;font-size:13px;white-space:nowrap;vertical-align:top;font-weight:600;">${escapeHtml(label)}</td>
      <td style="padding:8px 0;color:#111827;font-size:13px;">${valueHtml}</td>
    </tr>`;
}

function parseRequestBody(req) {
  const raw = req.body;
  if (!raw) return {};
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  if (Buffer.isBuffer(raw)) {
    try {
      return JSON.parse(raw.toString("utf8"));
    } catch {
      return {};
    }
  }
  return typeof raw === "object" ? raw : {};
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const rawKey = process.env.RESEND_API_KEY || "";
  const apiKey = rawKey.trim().replace(/^["']|["']$/g, "");
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return res.status(503).json({ error: "Email service is not configured." });
  }

  try {
    const body = parseRequestBody(req);

    const safeName = cleanField(body.name, 100);
    const safeEmail = cleanField(body.email, 200);
    const safePhone = cleanField(body.phone, 50);
    const safeCompany = cleanField(body.company, 100);
    const safeProjectType =
      cleanField(body.projectType, 100) || "Portfolio Inquiry";
    const safeBudget = cleanField(body.budget, 50);
    const safeTimeline = cleanField(body.timeline, 50);
    const rawMessage = typeof body.message === "string" ? body.message.trim() : "";

    // Validation
    if (safeName.length < 2) {
      return res
        .status(400)
        .json({ error: "Name is required (at least 2 characters)." });
    }
    if (!safeEmail || !isValidEmail(safeEmail)) {
      return res
        .status(400)
        .json({ error: "A valid email address is required." });
    }
    if (rawMessage.length < 10) {
      return res.status(400).json({
        error: "Project details are required (at least 10 characters).",
      });
    }
    if (rawMessage.length > 1000) {
      return res
        .status(400)
        .json({ error: "Message is too long (max 1000 characters)." });
    }

    const safeMessage = rawMessage.slice(0, 1000);
    const escapedEmail = escapeHtml(safeEmail);
    const escapedName = escapeHtml(safeName);

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "bimelshabtamu152@gmail.com",
      replyTo: sanitizeHeader(safeEmail),
      subject: sanitizeHeader(
        `[Portfolio] New inquiry from ${safeName} — ${safeProjectType}`
      ),
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <div style="background:linear-gradient(135deg,#4f46e5,#6366f1);padding:28px 32px;">
            <h2 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">New Project Inquiry</h2>
            <p style="margin:6px 0 0;color:rgba(255,255,255,0.8);font-size:13px;">Submitted via your portfolio contact form</p>
          </div>

          <!-- Details table -->
          <div style="padding:28px 32px;">
            <table style="width:100%;border-collapse:collapse;">
              ${row("Name", escapedName)}
              ${row("Email", `<a href="mailto:${escapedEmail}" style="color:#4f46e5;">${escapedEmail}</a>`)}
              ${safePhone ? row("Phone", escapeHtml(safePhone)) : ""}
              ${safeCompany ? row("Company", escapeHtml(safeCompany)) : ""}
              ${row("Project Type", escapeHtml(safeProjectType))}
              ${safeBudget ? row("Budget", escapeHtml(safeBudget)) : ""}
              ${safeTimeline ? row("Timeline", escapeHtml(safeTimeline)) : ""}
            </table>

            <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;" />

            <h3 style="margin:0 0 10px;font-size:14px;color:#374151;font-weight:700;">Project Details</h3>
            <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:16px;font-size:13px;color:#111827;line-height:1.7;white-space:pre-wrap;">${escapeHtml(safeMessage)}</div>

            <p style="margin-top:24px;font-size:11px;color:#9ca3af;">
              Reply directly to this email to respond to ${escapedName}.
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return res
        .status(500)
        .json({ error: "Failed to send email. Please try again." });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Contact handler error:", err);
    return res
      .status(500)
      .json({ error: "Something went wrong. Please try again." });
  }
}
