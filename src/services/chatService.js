/**
 * AI Chat Service
 * Calls the Vercel serverless function at /api/chat (powered by Groq Llama 3.3).
 */

const BAD_PATTERNS = [
  /\bfuck(ing|er|ed|s)?\b/i, /\bshit(ty|s|ted)?\b/i, /\bbitch(es|ing)?\b/i,
  /\basshole\b/i, /\bdick\b/i, /\bcunt\b/i, /\bpussy\b/i, /\bcock\b/i,
  /\bslut\b/i, /\bwhore\b/i, /\bnigg(er|a)\b/i, /\bfaggot\b/i,
  /\bidiot\b/i, /\bmoron\b/i, /\bretard\b/i,
  /\bkill\s+your?self\b/i, /\bgo\s+die\b/i,
  /\bleba\b/i, /\bwusha\b/i, /\bahiya\b/i, /\bdedeb\b/i,
];

export function containsProfanity(text) {
  return BAD_PATTERNS.some((pattern) => pattern.test(text));
}

/**
 * Send a chat turn to /api/chat.
 * @param {Array<{role: string, text: string}>} history
 * @param {string} userMessage
 * @returns {Promise<string>}
 */
export async function sendChatMessage(history, userMessage) {
  if (containsProfanity(userMessage)) {
    throw new Error("PROFANITY");
  }

  const formattedHistory = history.map((msg) => ({
    role: msg.role === "user" ? "user" : "assistant",
    content: msg.text,
  }));

  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: userMessage,
      history: formattedHistory,
    }),
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    // Non-JSON response fallback
  }

  if (!response.ok) {
    throw new Error(data.error || `HTTP ${response.status}`);
  }

  return data.answer ?? "Sorry, I couldn't generate a response.";
}
