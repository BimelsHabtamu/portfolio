import { AnimatePresence, motion } from "framer-motion";
import {
  Loader2,
  MessageSquare,
  Send,
  Sparkles,
  Trash2,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import { sendChatMessage } from "../../services/chatService";

const SUGGESTIONS = {
  en: [
    "What are Bimels' core skills?",
    "Tell me about DocuVault",
    "What is his education?",
    "How can I contact him?",
  ],
  am: [
    "የቢምልስ ዋና ክህሎቶች ምንድን ናቸው?",
    "ስለ DocuVault ንገረኝ",
    "ትምህርቱ እና የምረቃ ጊዜው መቼ ነው?",
    "እንዴት ማግኘት እችላለሁ?",
  ],
};

/**
 * Safely renders inline **bold** and `code` spans without HTML injection.
 */
function FormattedText({ text }) {
  const lines = String(text || "").split("\n");

  const renderInline = (line) => {
    const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return tokens.map((token, idx) => {
      if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
        return (
          <strong key={idx} className="font-semibold text-ink">
            {token.slice(2, -2)}
          </strong>
        );
      }
      if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
        return (
          <code
            key={idx}
            className="rounded bg-surface px-1.5 py-0.5 font-mono text-[12px] text-accent"
          >
            {token.slice(1, -1)}
          </code>
        );
      }
      return token;
    });
  };

  return (
    <div className="space-y-1.5">
      {lines.map((line, i) =>
        line.trim() === "" ? (
          <div key={i} className="h-1" />
        ) : (
          <p key={i} className="leading-relaxed">
            {renderInline(line)}
          </p>
        )
      )}
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-accent"
          animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }}
        />
      ))}
    </div>
  );
}

function MessageBubble({ msg }) {
  const isUser = msg.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
          isUser
            ? "border-accent bg-accent text-white"
            : "border-border bg-accent-soft text-accent"
        }`}
      >
        {isUser ? <User size={13} /> : <Sparkles size={13} />}
      </span>

      <div
        className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed sm:text-sm ${
          isUser
            ? "rounded-br-sm bg-accent text-white shadow-xs"
            : "rounded-bl-sm border border-border bg-surface-muted text-ink-secondary"
        }`}
      >
        {isUser ? msg.text : <FormattedText text={msg.text} />}
      </div>
    </motion.div>
  );
}

function ChatBot() {
  const { language, t } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const suggestions = SUGGESTIONS[language] || SUGGESTIONS.en;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => inputRef.current?.focus(), 220);
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const handleSend = async (text) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || isLoading) return;

    setInput("");
    setError(null);

    const historySnapshot = messages;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(historySnapshot, trimmed);
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch (err) {
      if (err.code === "PROFANITY" || err.message === "PROFANITY") {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: "I'm here to discuss Bimels' portfolio and professional work. Let's keep the conversation respectful.",
          },
        ]);
      } else if (err.code === "NO_KEY" || err.code === "INVALID_KEY") {
        setError(t.chatErrorNoKey);
      } else if (err.code === "RATE_LIMIT") {
        setError(t.chatErrorRateLimit);
      } else if (err.code === "NOT_FOUND") {
        setError(t.chatErrorNotFound);
      } else {
        setError(t.chatError);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <>
      {/* Floating Toggle Button — Clean & Unobtrusive */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? t.chatClose : t.chatOpen}
        aria-expanded={isOpen}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.25 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-[90] flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/30 transition hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/40 sm:bottom-6 sm:right-6 sm:h-13 sm:w-13"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -60, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 60, opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <X size={20} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="relative flex items-center justify-center"
            >
              <MessageSquare size={20} />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-accent" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="chat-window"
            role="dialog"
            aria-label={t.chatTitle}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-20 left-4 right-4 z-[90] flex h-[min(500px,calc(100vh-7rem))] flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl shadow-black/25 dark:shadow-black/60 sm:bottom-24 sm:left-auto sm:right-6 sm:w-[370px]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-border bg-surface-muted/60 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-accent-soft text-accent">
                  <Sparkles size={17} />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{t.chatTitle}</p>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      {t.chatOnline}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={clearChat}
                    aria-label={t.chatClear}
                    title={t.chatClear}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
                  >
                    <Trash2 size={15} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label={t.chatClose}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              aria-live="polite"
              className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto bg-bg/50 px-4 py-4"
            >
              {/* Greeting */}
              <div className="flex items-end gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-accent-soft text-accent">
                  <Sparkles size={13} />
                </span>
                <div className="max-w-[82%] rounded-2xl rounded-bl-sm border border-border bg-surface-muted px-3.5 py-2.5 text-[13px] leading-relaxed text-ink-secondary sm:text-sm">
                  {t.chatGreeting}
                </div>
              </div>

              {/* Suggestion Chips */}
              {messages.length === 0 && (
                <div className="flex flex-wrap gap-1.5 pl-9">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => handleSend(suggestion)}
                      className="rounded-full border border-border bg-surface px-3 py-1.5 text-left text-xs font-medium text-ink-secondary transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-xs"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {/* Conversation Turns */}
              {messages.map((msg, idx) => (
                <MessageBubble key={idx} msg={msg} />
              ))}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-end gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-accent-soft text-accent">
                    <Sparkles size={13} />
                  </span>
                  <div className="rounded-2xl rounded-bl-sm border border-border bg-surface-muted px-3.5 py-2.5">
                    <TypingDots />
                  </div>
                </div>
              )}

              {/* Error Banner */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-500 dark:text-red-400"
                >
                  {error}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="shrink-0 border-t border-border bg-surface p-3">
              <div className="flex items-end gap-2 rounded-2xl border border-border bg-bg px-3.5 py-2 transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t.chatPlaceholder}
                  rows={1}
                  className="max-h-20 flex-1 resize-none bg-transparent py-1 text-sm text-ink placeholder:text-muted/70 outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  aria-label={t.sendMessage}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent text-white transition duration-200 hover:bg-accent-hover disabled:opacity-40"
                >
                  {isLoading ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <Send size={14} />
                  )}
                </button>
              </div>

              <p className="mt-2 text-center font-mono text-[10px] text-muted">
                {t.chatFooter}
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

export default ChatBot;
