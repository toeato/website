import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  Bot,
  RotateCcw,
  Check,
  Copy,
  Flame,
  ArrowRight,
  Square,
} from "lucide-react";
import { TOEATO_KNOWLEDGE_BASE, matchKnowledge } from "../data/toeatoKnowledge";
import { useSendChatMessageMutation } from "../store/api/chatApi";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  action?: {
    text: string;
    link: string;
    isExternal?: boolean;
  };
  source?: string;
  isTyping?: boolean;
}

const INITIAL_GREETING: ChatMessage = {
  id: "msg-welcome",
  role: "assistant",
  content: `Namaste! 🙏 I'm your **Toeato AI Assistant**.\n\nI can answer anything about Toeato — our mission, leadership team, customer mobile app, Kitchen Order Ticketing (KOT), courier fleet, admin telemetry, and partner registration!\n\nPick a topic below or type any question:`,
  timestamp: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  }),
  action: {
    text: "Explore Platform Features",
    link: "/product",
  },
};

export const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [sendChatMessage, { isLoading: isChatSending }] = useSendChatMessageMutation();

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimerRef = useRef<number | null>(null);
  const stopTypingRef = useRef<(() => void) | null>(null);
  const navigate = useNavigate();

  const scrollToBottom = useCallback((smooth = false) => {
    if (messagesContainerRef.current) {
      if (smooth) {
        messagesContainerRef.current.scrollTo({
          top: messagesContainerRef.current.scrollHeight,
          behavior: "smooth",
        });
      } else {
        messagesContainerRef.current.scrollTop =
          messagesContainerRef.current.scrollHeight;
      }
    } else {
      messagesEndRef.current?.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
      });
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      scrollToBottom(true);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, scrollToBottom]);

  // Clean up any ongoing typing timers on unmount
  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  // Types out assistant responses gradually like ChatGPT
  const streamBotResponse = (
    fullText: string,
    action?: { text: string; link: string; isExternal?: boolean },
    source?: string
  ) => {
    setIsLoading(false);
    setIsTyping(true);

    const botMessageId = `assistant-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newBotMessage: ChatMessage = {
      id: botMessageId,
      role: "assistant",
      content: "",
      timestamp,
      action,
      source,
      isTyping: true,
    };

    setMessages((prev) => [...prev, newBotMessage]);

    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    let currentIndex = 0;
    const totalLength = fullText.length;

    const stopTyping = () => {
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current);
        typingTimerRef.current = null;
      }
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMessageId
            ? { ...m, content: fullText, isTyping: false }
            : m
        )
      );
      setIsTyping(false);
      stopTypingRef.current = null;
      scrollToBottom(true);
      setTimeout(() => inputRef.current?.focus(), 100);
    };

    stopTypingRef.current = stopTyping;

    const stepTyping = () => {
      if (currentIndex >= totalLength) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMessageId
              ? { ...m, content: fullText, isTyping: false }
              : m
          )
        );
        setIsTyping(false);
        typingTimerRef.current = null;
        stopTypingRef.current = null;
        scrollToBottom(true);
        setTimeout(() => inputRef.current?.focus(), 100);
        return;
      }

      const remaining = totalLength - currentIndex;
      let step = 1;
      if (remaining > 350) {
        step = Math.min(remaining, Math.floor(Math.random() * 2) + 3); // 3-4 chars
      } else if (remaining > 150) {
        step = Math.min(remaining, Math.floor(Math.random() * 2) + 2); // 2-3 chars
      } else if (remaining > 50) {
        step = Math.min(remaining, Math.floor(Math.random() * 2) + 1); // 1-2 chars
      } else {
        step = 1;
      }

      currentIndex = Math.min(currentIndex + step, totalLength);
      const currentSlice = fullText.slice(0, currentIndex);

      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMessageId ? { ...m, content: currentSlice } : m
        )
      );

      scrollToBottom(false);

      // Natural pause cadence based on punctuation
      const lastChar = currentSlice[currentSlice.length - 1];
      let delay = 18;
      if (lastChar === "." || lastChar === "!" || lastChar === "?") {
        delay = 60;
      } else if (lastChar === "\n") {
        delay = 40;
      } else if (lastChar === ",") {
        delay = 32;
      }

      typingTimerRef.current = window.setTimeout(stepTyping, delay);
    };

    // Quick initial micro-delay to let the bubble render smoothly
    typingTimerRef.current = window.setTimeout(stepTyping, 40);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isLoading || isTyping) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    // 1. Try server-side Gemini API via RTK Query (/api/v1/chat or /api/chat)
    try {
      const historyPayload = messages.slice(-5).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const data = await sendChatMessage({
        message: query,
        history: historyPayload,
      }).unwrap();

      if (data?.reply) {
        // Check if knowledge base has an action button matching the query
        const matched = matchKnowledge(query);
        streamBotResponse(data.reply, matched?.action, data.source);
        return;
      }
    } catch (err) {
      console.warn(
        "RTK Query chat API call failed/unreachable, utilizing local knowledge engine:",
        err,
      );
    }

    // 2. Fallback to rich local knowledge base engine
    const matched = matchKnowledge(query);

    let replyText = "";
    let action = matched?.action;

    if (matched) {
      replyText = matched.answer;
    } else {
      // General comprehensive response
      replyText = `Thank you for asking about **"${query}"**!\n\nToeato is Nepal’s premier food delivery platform and restaurant software ecosystem based in **Birgunj-10, Nepal**.\n\nHere are some of the most requested topics I can help you with right away:\n• **Rider Registration**: Requirements, per-trip rates, and weekly eSewa payouts.\n• **Restaurant Onboarding**: 0% listing fee, free menu digitization, and KOT tablet setups.\n• **Leadership & Team**: Our Birgunj operations hub and company mission.\n• **App Download**: Available on Google Play Store & iOS.\n\nClick any topic below or ask for more specific details!`;
      action = {
        text: "View Partner Portal",
        link: "/register",
      };
    }

    streamBotResponse(replyText, action, "knowledge-base");
  };

  const handleActionClick = (action: {
    text: string;
    link: string;
    isExternal?: boolean;
  }) => {
    if (action.isExternal) {
      window.open(action.link, "_blank", "noopener,noreferrer");
    } else {
      navigate(action.link);
      setIsOpen(false);
    }
  };

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    stopTypingRef.current = null;
    setIsLoading(false);
    setIsTyping(false);
    setMessages([INITIAL_GREETING]);
    scrollToBottom(true);
  };

  return (
    <>
      {/* Floating Launcher / Close Button */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50">
        <div className="relative">
          {/* Pop-up Hint Tooltip on Load (only when closed) */}
          <AnimatePresence>
            {!isOpen && hasUnread && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5, scale: 0.9 }}
                className="absolute bottom-full right-0 mb-3 w-52 p-3 bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-200 text-xs cursor-pointer select-none"
                onClick={() => setIsOpen(true)}
              >
                <div className="flex items-center gap-2 mb-1 text-[#fe3c5b] font-bold">
                  <Sparkles className="w-3.5 h-3.5 fill-[#fe3c5b]" />
                  <span>Ask Toeato AI</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Have questions about our team, KOT, or partner registration?
                  Chat now!
                </p>
                <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-white border-r border-b border-slate-200 transform rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#fe3c5b] hover:bg-[#e02847] text-white shadow-lg shadow-rose-600/35 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-hidden focus:ring-4 focus:ring-rose-500/20"
            aria-label={
              isOpen ? "Close Toeato AI Chatbot" : "Open Toeato AI Chatbot"
            }
            id="chatbot-launcher-btn"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.div
                  key="close-icon"
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="chat-icon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <MessageCircle className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Live status badge (only when closed) */}
            {!isOpen && (
              <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white animate-pulse" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Chat Modal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-22 right-4 sm:bottom-24 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[550px] max-h-[calc(100vh-7.5rem)] bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden"
            id="chatbot-widget-window"
          >
            {/* Header */}
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#fe3c5b] to-rose-400 flex items-center justify-center text-white shadow-xs">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-white font-display">
                      Toeato AI Guide
                    </h3>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isTyping
                          ? "bg-rose-400 animate-ping"
                          : isLoading
                          ? "bg-amber-400 animate-pulse"
                          : "bg-emerald-400 animate-pulse"
                      }`}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono">
                    {isTyping
                      ? "Writing response..."
                      : isLoading
                      ? "Thinking..."
                      : "Birgunj Hub • Instant Q&A"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Reset conversation"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  aria-label="Restart chat"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  aria-label="Close chat"
                  id="chatbot-close-btn"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Topic Chips Bar */}
            <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar shrink-0">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px] px-1 font-mono shrink-0">
                Explore:
              </span>
              {TOEATO_KNOWLEDGE_BASE.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSendMessage(topic.question)}
                  disabled={isLoading || isTyping}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-rose-50 text-slate-700 hover:text-[#fe3c5b] font-medium transition-colors border border-slate-200/80 shrink-0 whitespace-nowrap shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {topic.label}
                </button>
              ))}
            </div>

            {/* Messages Scroll Area */}
            <div
              ref={messagesContainerRef}
              className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-slate-50/50 to-white text-xs"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";

                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-lg bg-rose-50 text-[#fe3c5b] border border-rose-200 flex items-center justify-center shrink-0 mt-0.5">
                        <Flame className="w-3.5 h-3.5 fill-[#fe3c5b]" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl p-3.5 shadow-2xs relative group ${
                        isUser
                          ? "bg-slate-900 text-white rounded-tr-xs"
                          : "bg-white text-slate-800 border border-slate-200/80 rounded-tl-xs"
                      }`}
                    >
                      {/* Markdown-like formatting helper with ChatGPT typewriter cursor */}
                      <div className="leading-relaxed whitespace-pre-wrap space-y-1 text-xs">
                        {msg.content === "" && msg.isTyping && (
                          <div className="flex items-center min-h-[1.25rem]">
                            <span
                              className="chatbot-typing-cursor"
                              aria-hidden="true"
                            />
                          </div>
                        )}

                        {msg.content
                          .split("\n\n")
                          .map((paragraph, pIdx, allParagraphs) => {
                            const isLastParagraph =
                              pIdx === allParagraphs.length - 1;
                            const isHeader = paragraph.startsWith("### ");
                            const cleanParagraph = isHeader
                              ? paragraph.replace(/^###\s+/, "")
                              : paragraph;

                            // Handle unclosed bold markers smoothly while writing
                            const boldParts = cleanParagraph.split("**");
                            const isUnclosedBold = boldParts.length % 2 === 0;

                            const formatted = boldParts.map((part, bIdx) => {
                              if (!part) return null;
                              const isBold =
                                bIdx % 2 === 1 ||
                                (isUnclosedBold &&
                                  bIdx === boldParts.length - 1);

                              if (isBold) {
                                return (
                                  <strong
                                    key={bIdx}
                                    className={
                                      isUser
                                        ? "text-rose-200"
                                        : "text-slate-950 font-bold"
                                    }
                                  >
                                    {part}
                                  </strong>
                                );
                              }
                              return <span key={bIdx}>{part}</span>;
                            });

                            return (
                              <div
                                key={pIdx}
                                className={
                                  isHeader
                                    ? "font-bold text-slate-950 text-xs mt-1"
                                    : ""
                                }
                              >
                                {formatted}
                                {msg.isTyping && isLastParagraph && (
                                  <span
                                    className="chatbot-typing-cursor"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                            );
                          })}
                      </div>

                      {/* Interactive Action Button if attached */}
                      {msg.action && !msg.isTyping && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-2"
                        >
                          <button
                            type="button"
                            onClick={() => handleActionClick(msg.action!)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] text-white text-[11px] font-bold shadow-xs transition-all hover:scale-102"
                          >
                            <span>{msg.action.text}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </motion.div>
                      )}

                      {/* Message Footer: Timestamp & Copy Button */}
                      <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                        <span>{msg.timestamp}</span>
                        {!isUser && !msg.isTyping && (
                          <button
                            type="button"
                            onClick={() => copyToClipboard(msg.id, msg.content)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-slate-600 ml-2"
                            title="Copy reply"
                            aria-label="Copy reply"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Thinking / Fetching indicator */}
              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-rose-50 text-[#fe3c5b] border border-rose-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Flame className="w-3.5 h-3.5 fill-[#fe3c5b]" />
                  </div>
                  <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-xs shadow-2xs flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#fe3c5b] animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-[#fe3c5b] animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 rounded-full bg-[#fe3c5b] animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form Footer */}
            <div className="p-3 bg-white border-t border-slate-200 shrink-0 space-y-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    isTyping
                      ? "Toeato AI is writing..."
                      : isLoading
                      ? "Waiting for response..."
                      : "Ask about team, KOT, registration..."
                  }
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:bg-white text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  id="chatbot-input-field"
                  aria-label="Ask Toeato AI a question"
                  disabled={isLoading || isTyping}
                />
                {isTyping ? (
                  <button
                    type="button"
                    onClick={() => stopTypingRef.current?.()}
                    className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center transition-all shadow-xs shrink-0"
                    title="Stop writing"
                    aria-label="Stop writing"
                    id="chatbot-stop-btn"
                  >
                    <Square className="w-3.5 h-3.5 fill-current text-white" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!inputText.trim() || isLoading}
                    className="w-9 h-9 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center transition-all shadow-xs shrink-0"
                    aria-label="Send query"
                    id="chatbot-send-btn"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
