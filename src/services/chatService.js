/**
 * AI Chat Service
 * Calls the serverless function at /api/chat (powered by Groq Llama 3.3).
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

function createChatError(message, code, status = 0) {
  const err = new Error(message);
  err.code = code;
  err.status = status;
  return err;
}

/**
 * Send a chat turn to /api/chat.
 * @param {Array<{role: string, text: string}>} history
 * @param {string} userMessage
 * @returns {Promise<string>}
 */
export async function sendChatMessage(history, userMessage) {
  if (containsProfanity(userMessage)) {
    throw createChatError("PROFANITY", "PROFANITY", 400);
  }

  const formattedHistory = history.map((msg) => ({
    role: msg.role === "user" ? "user" : "assistant",
    content: msg.text,
  }));

  let response;
  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: userMessage,
        history: formattedHistory,
      }),
    });
  } catch {
    throw createChatError("Network error", "NETWORK", 0);
  }

  let data = {};
  try {
    data = await response.json();
  } catch {
    // Non-JSON response (e.g., 404 HTML page from misconfigured server)
  }

  if (!response.ok) {
    const code =
      data.code ||
      (response.status === 404
        ? "NOT_FOUND"
        : response.status === 503
        ? "NO_KEY"
        : response.status === 401
        ? "INVALID_KEY"
        : response.status === 429
        ? "RATE_LIMIT"
        : "UPSTREAM_ERROR");

    throw createChatError(
      data.error || `HTTP ${response.status}`,
      code,
      response.status
    );
  }

  if (typeof data.answer !== "string" || !data.answer.trim()) {
    throw createChatError("Empty assistant response", "EMPTY_RESPONSE", 500);
  }

  return data.answer;
}
