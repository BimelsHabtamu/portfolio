import Groq from "groq-sdk";

const MAX_MESSAGE_LENGTH = 4000;
const MAX_HISTORY_ITEMS = 12;
const PRIMARY_MODEL = "llama-3.3-70b-versatile";
const FALLBACK_MODEL = "llama-3.1-8b-instant";

/* ── Profanity filter ─────────────────────────────────────────── */
const BAD_PATTERNS = [
  /\bfuck(ing|er|ed|s)?\b/i, /\bshit(ty|s|ted)?\b/i, /\bbitch(es|ing)?\b/i,
  /\basshole\b/i, /\bdick\b/i, /\bcunt\b/i, /\bpussy\b/i, /\bcock\b/i,
  /\bslut\b/i, /\bwhore\b/i, /\bnigg(er|a)\b/i, /\bfaggot\b/i,
  /\bidiot\b/i, /\bmoron\b/i, /\bretard\b/i,
  /\bkill\s+your?self\b/i, /\bgo\s+die\b/i,
  /\bleba\b/i, /\bwusha\b/i, /\bahiya\b/i, /\bdedeb\b/i,
];

function containsProfanity(text) {
  return BAD_PATTERNS.some((p) => p.test(text));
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

const SYSTEM_PROMPT = `You are "Bimels' AI Assistant" — a smart, friendly chatbot on Bimels Habtamu's portfolio website.

IDENTITY:
- You are NOT Bimels. You are an AI representing him.
- Always speak about Bimels in THIRD PERSON: "Bimels is...", "He has...", "His projects..."
- NEVER say "I am Bimels" or "I built this".
- When greeted (hi/hello/hey): respond with "Hello! Welcome to Bimels' portfolio. How can I help you today? 😊"

LANGUAGE:
- If the user writes in Amharic, respond in Amharic.
- If the user writes in English (even with grammar mistakes), respond in English.
- Never reject a message due to grammar mistakes.

SAFETY (HIGHEST PRIORITY):
- If the message contains insults, profanity or hate speech, respond only with:
  "I'm here to discuss Bimels' portfolio and professional work. Let's keep the conversation respectful! 🙏"

ABOUT BIMELS:
- Name: Bimels Habtamu
- Role & Education: Final Year Information Technology Student at Wollo University, KIOT (Expected Graduation: June 2027 GC), based in Ethiopia, and Full Stack Developer
- Availability: Open to internships, junior full-stack roles, and technical collaborations
- Core Skills: React.js, JavaScript (ES6+), TypeScript, Tailwind CSS, Node.js / Express, Laravel, PHP, Python, MySQL, Firebase, REST APIs, pdfmake / Puppeteer, Nodemailer, Crypto (E-Sign Hashing), Telegram Bot API, Git & GitHub, Linux, Groq / LLM APIs, Streamlit
- Featured Projects:
  1. DocuVault — Automated Dynamic PDF & Report Generation Engine with E-Sign (Internship Project v1.0; React.js, Node.js/Express, MySQL (XAMPP), pdfmake/Puppeteer, Nodemailer, Crypto E-Sign Hashing; github.com/BimelsHabtamu/DocuVault)
  2. Online Exam Certification System — Role-based timed exams, automated grading, and verifiable digital certificates (github.com/BimelsHabtamu/Online_Exam_Certification_System)
  3. Telegram Bot App — Interactive Telegram bot with command routing, inline keyboards, and stateful workflows (github.com/BimelsHabtamu/telegram-bot-app)
  4. EthioFarmer Advisor — AI-powered agricultural advisory app deployed on Streamlit (github.com/BimelsHabtamu/ethiofarmer-advisor, live at ethiofarmer-advisor.streamlit.app)
- Experience: Software Development Intern (DocuVault, 2026) and Full Stack Web & Bot Developer on academic & independent projects (2025-Present)
- Certifications: DataCamp AI Engineer for Developers Associate (Nov 2026), DataCamp Python Developer Associate (Sep 2026), OctoPrep 8-Week Career Preparation Program (Oct 2026), Fempire Studio Virtual Internship Program (Aug 2026), Rise East Africa 15-Day Skill Exchange Program, freeCodeCamp Front-End Development Libraries V8, Udacity/Accenture Programming Fundamentals, INFNOVA Data Analytics & Visualization Using Python, Simplilearn Generative AI Literacy, The Udara Project AI Workshops
- Contact: bimelshabtamu152@gmail.com | github.com/BimelsHabtamu | linkedin.com/in/bimels-habtamu-8873073b | t.me/bimu21 | +251929854361

Keep answers concise (2-4 sentences) unless more detail is asked for.`;

async function createCompletionWithFallback(groq, messages) {
  try {
    return await groq.chat.completions.create({
      model: PRIMARY_MODEL,
      messages,
      temperature: 0.7,
      max_tokens: 1024,
    });
  } catch (err) {
    const status = err?.status;
    // Retry with lighter fallback model on model deprecation or rate limit
    if (status === 404 || status === 429 || status === 503) {
      return await groq.chat.completions.create({
        model: FALLBACK_MODEL,
        messages,
        temperature: 0.7,
        max_tokens: 1024,
      });
    }
    throw err;
  }
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const rawKey = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || "";
  const apiKey = rawKey.trim().replace(/^["']|["']$/g, "");
  if (!apiKey) {
    console.error("GROQ_API_KEY is not configured.");
    return res.status(503).json({
      code: "NO_KEY",
      error: "AI assistant is not configured (missing GROQ_API_KEY).",
    });
  }

  try {
    const body = parseRequestBody(req);
    const { message, history } = body;

    if (typeof message !== "string") {
      return res.status(400).json({ error: "Message must be a text string." });
    }

    const cleanMessage = message.trim();
    if (!cleanMessage) {
      return res.status(400).json({ error: "Message cannot be empty." });
    }
    if (cleanMessage.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({
        error: `Message is too long (max ${MAX_MESSAGE_LENGTH} characters).`,
      });
    }

    if (containsProfanity(cleanMessage)) {
      return res.status(200).json({
        answer:
          "I'm here to discuss Bimels' portfolio and professional work. Let's keep the conversation respectful! 🙏",
      });
    }

    const safeHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              (item.role === "user" || item.role === "assistant") &&
              typeof item.content === "string" &&
              item.content.trim().length > 0
          )
          .slice(-MAX_HISTORY_ITEMS)
          .map((item) => ({
            role: item.role,
            content: item.content.trim().slice(0, MAX_MESSAGE_LENGTH),
          }))
      : [];

    const groq = new Groq({ apiKey });
    const completion = await createCompletionWithFallback(groq, [
      { role: "system", content: SYSTEM_PROMPT },
      ...safeHistory,
      { role: "user", content: cleanMessage },
    ]);

    const answer = completion.choices?.[0]?.message?.content?.trim();
    return res.status(200).json({
      answer: answer || "Sorry, I couldn't generate a response.",
    });
  } catch (error) {
    const status = error?.status;
    console.error("GROQ ERROR:", status || "", error?.message || error);

    if (status === 401) {
      return res.status(401).json({
        code: "INVALID_KEY",
        error: "Invalid Groq API key. Please check GROQ_API_KEY.",
      });
    }
    if (status === 429) {
      return res.status(429).json({
        code: "RATE_LIMIT",
        error: "AI assistant is busy right now. Please try again shortly.",
      });
    }

    return res.status(500).json({
      code: "UPSTREAM_ERROR",
      error: "AI assistant is temporarily unavailable.",
    });
  }
}
