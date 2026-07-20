import React, { useState, useEffect, useRef } from "react";
import { X, Bot, FileText, ScanSearch, Send, ThumbsUp, ThumbsDown } from "lucide-react";
import { simulateRAGAnswer } from "../utils/aiSimulation";
import { ConfidenceBar, FeedbackButtons } from "./ui";

export function ChatAssistant({ open, onClose, t, dark, showToast }) {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi, I'm the ResolveAI assistant. Ask me about an incident, an error, or a policy — I'll search the knowledge base and cite my sources.", sources: [], confidence: null },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [feedback, setFeedback] = useState({});
  const endRef = useRef(null);

  useEffect(() => {
    if (endRef.current) endRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking, open]);

  const send = () => {
    const q = input.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const ans = simulateRAGAnswer(q);
      setMessages((m) => [...m, { role: "assistant", ...ans }]);
      setThinking(false);
    }, 950 + Math.random() * 500);
  };

  const giveFeedback = (idx, val) => {
    setFeedback((f) => ({ ...f, [idx]: val }));
    showToast(val === "up" ? "Thanks for the feedback" : "Thanks — we'll improve this", val === "up" ? ThumbsUp : ThumbsDown, val === "up" ? "teal" : "red");
  };

  if (!open) return null;

  return (
    <div className={`fixed z-[45] bottom-24 right-5 w-[380px] max-w-[calc(100vw-2rem)] h-[540px] max-h-[72vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden anim-fade-up ${t.cardBg}`}>
      <div className={`flex items-center gap-2.5 px-4 py-3.5 border-b shrink-0 ${t.border} ${dark ? "bg-slate-800/40" : "bg-slate-50"}`}>
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0">
          <Bot size={16} className="text-white" />
        </div>
        <div className="min-w-0">
          <div className={`text-sm font-semibold ${t.textPrimary}`}>AI Assistant</div>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 anim-pulse-soft" />
            <span className={`text-[11px] ${t.textMuted}`}>RAG-powered · KB synced</span>
          </div>
        </div>
        <button onClick={onClose} className={`ml-auto p-1.5 rounded-lg ${t.hoverBg} ${t.textMuted}`}>
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`anim-bubble flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            {msg.role === "user" ? (
              <div className="max-w-[85%] bg-indigo-600 text-white text-sm rounded-2xl rounded-tr-sm px-3.5 py-2.5">{msg.text}</div>
            ) : (
              <div className={`max-w-[90%] rounded-2xl rounded-tl-sm px-3.5 py-3 border ${t.cardBgAlt}`}>
                <p className={`text-sm leading-relaxed ${t.textPrimary}`}>{msg.text}</p>
                {msg.confidence !== null && msg.confidence !== undefined && (
                  <div className="mt-2.5">
                    <ConfidenceBar value={msg.confidence} />
                  </div>
                )}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {msg.sources.map((s) => (
                      <span key={s.id} className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-md border ${dark ? "bg-slate-900 border-slate-700 text-slate-300" : "bg-white border-slate-200 text-slate-600"}`}>
                        <FileText size={10} className="text-indigo-500" /> {s.id}
                      </span>
                    ))}
                  </div>
                )}
                {msg.confidence !== null && msg.confidence !== undefined && (
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className={`text-[11px] ${t.textMuted}`}>Was this helpful?</span>
                    <FeedbackButtons t={t} value={feedback[idx]} onFeedback={(v) => giveFeedback(idx, v)} />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        {thinking && (
          <div className="flex justify-start anim-bubble">
            <div className={`rounded-2xl rounded-tl-sm px-4 py-3 border flex items-center gap-2 ${t.cardBgAlt}`}>
              <ScanSearch size={13} className="text-indigo-500" />
              <span className={`text-xs font-medium ${t.textSecondary}`}>Thinking</span>
              <span className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dot-bounce" style={{ animationDelay: "0ms" }} />
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dot-bounce" style={{ animationDelay: "150ms" }} />
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dot-bounce" style={{ animationDelay: "300ms" }} />
              </span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className={`p-3 border-t shrink-0 ${t.border}`}>
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") send(); }}
            placeholder="Ask about an incident or policy…"
            className={`flex-1 border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${t.inputBg}`}
          />
          <button
            onClick={send}
            className="h-[38px] w-[38px] shrink-0 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center transition"
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatAssistant;
