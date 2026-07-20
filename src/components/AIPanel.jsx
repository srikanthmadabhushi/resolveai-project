import React, { useState, useEffect } from "react";
import {
  X, Sparkles, ScanSearch, Layers, Cpu, CheckCircle2, RefreshCw, FileText,
  ExternalLink, XCircle, Copy, ThumbsUp, ThumbsDown
} from "lucide-react";
import { AI_ANALYSIS } from "../data/mockData";
import { PriorityBadge, ConfidenceRing, FeedbackButtons } from "./ui";

const SCAN_STEPS = [
  { icon: ScanSearch, label: "Scanning knowledge base for similar incidents" },
  { icon: Layers, label: "Cross-referencing retrieved KB chunks" },
  { icon: Cpu, label: "Synthesizing root cause & recommendation" },
];

export function AIPanel({ incident, onClose, t, dark, showToast, onDecision }) {
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(0);
  const [decision, setDecision] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const analysis = AI_ANALYSIS[incident.id];

  useEffect(() => {
    setLoading(true);
    setStep(0);
    setDecision(null);
    setFeedback(null);
    const t1 = setTimeout(() => setStep(1), 500);
    const t2 = setTimeout(() => setStep(2), 950);
    const t3 = setTimeout(() => setLoading(false), 1450);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [incident]);

  const copyResolution = () => {
    const text = `${incident.id} — Recommended Resolution\n\n${analysis.resolution}`;
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    showToast("Resolution copied to clipboard", Copy, "teal");
  };

  const decide = (val) => {
    setDecision(val);
    showToast(val === "approved" ? "Recommendation Approved" : "Recommendation Rejected", val === "approved" ? CheckCircle2 : XCircle, val === "approved" ? "teal" : "red");
    onDecision({ incidentId: incident.id, summary: analysis.resolution.slice(0, 90) + (analysis.resolution.length > 90 ? "…" : ""), confidence: analysis.confidence, decision: val });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className={`relative w-full sm:max-w-md h-full border-l overflow-y-auto anim-drawer ${t.cardBg}`}>
        <div className={`sticky top-0 z-10 flex items-center justify-between px-5 py-4 border-b backdrop-blur ${t.border} ${dark ? "bg-slate-900/90" : "bg-white/90"}`}>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Sparkles size={15} className="text-white" />
            </div>
            <div>
              <div className={`font-display font-semibold text-sm ${t.textPrimary}`}>AI Incident Analysis</div>
              <div className={`text-xs font-data ${t.textMuted}`}>{incident.id}</div>
            </div>
          </div>
          <button onClick={onClose} className={`p-1.5 rounded-lg ${t.hoverBg} ${t.textMuted}`}>
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-5">
          <div className="flex items-center gap-2 mb-5">
            <PriorityBadge priority={incident.priority} dark={dark} />
            <span className={`text-xs ${t.textMuted}`}>{incident.category}</span>
          </div>

          {!analysis ? (
            <div className={`rounded-xl border p-5 text-sm ${t.cardBgAlt} ${t.textSecondary}`}>
              No prior AI analysis is on file for this newly created incident yet. Approve or reject actions will apply once an analysis has been generated.
            </div>
          ) : loading ? (
            <div className={`relative overflow-hidden rounded-xl border p-5 ${t.cardBgAlt}`}>
              <div className="scan-line" />
              <div className="flex items-center gap-2 mb-4">
                <ScanSearch size={16} className="text-indigo-500" />
                <span className={`text-sm font-semibold ${t.textPrimary}`}>AI is thinking…</span>
              </div>
              <div className="space-y-3">
                {SCAN_STEPS.map((s, i) => {
                  const Icon = s.icon;
                  const active = i <= step;
                  return (
                    <div key={s.label} className={`flex items-center gap-2.5 anim-checklist ${active ? "opacity-100" : "opacity-35"}`} style={{ animationDelay: `${i * 120}ms` }}>
                      {active && i < step ? (
                        <CheckCircle2 size={15} className="text-teal-500 shrink-0" />
                      ) : active ? (
                        <RefreshCw size={15} className="text-indigo-500 shrink-0 animate-spin" />
                      ) : (
                        <Icon size={15} className={`${t.textMuted} shrink-0`} />
                      )}
                      <span className={`text-xs font-medium ${t.textSecondary}`}>{s.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-5 anim-fade-up">
              <section>
                <h3 className={`text-xs font-bold uppercase tracking-wide mb-2 ${t.textMuted}`}>Incident Summary</h3>
                <p className={`text-sm leading-relaxed ${t.textPrimary}`}>{analysis.summary}</p>
              </section>

              <section>
                <h3 className={`text-xs font-bold uppercase tracking-wide mb-2 ${t.textMuted}`}>Possible Root Cause</h3>
                <p className={`text-sm leading-relaxed ${t.textPrimary}`}>{analysis.rootCause}</p>
              </section>

              <section className={`rounded-xl border p-4 ${dark ? "bg-indigo-500/5 border-indigo-500/20" : "bg-indigo-50/60 border-indigo-100"}`}>
                <h3 className="text-xs font-bold uppercase tracking-wide mb-2 text-indigo-500">Recommended Resolution</h3>
                <p className={`text-sm leading-relaxed ${t.textPrimary}`}>{analysis.resolution}</p>
              </section>

              <section className="flex items-center gap-4">
                <ConfidenceRing value={analysis.confidence} />
                <div>
                  <div className={`text-xs font-bold uppercase tracking-wide mb-1 ${t.textMuted}`}>AI Confidence Score</div>
                  <p className={`text-xs leading-snug max-w-[180px] ${t.textSecondary}`}>
                    Based on {analysis.kb.length} retrieved knowledge articles and {Math.floor(analysis.confidence / 6)} similar historical incidents.
                  </p>
                </div>
              </section>

              <section>
                <h3 className={`text-xs font-bold uppercase tracking-wide mb-2 ${t.textMuted}`}>Knowledge Articles Used</h3>
                <div className="space-y-2">
                  {analysis.kb.map((k) => (
                    <div key={k.id} className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 ${t.cardBgAlt}`}>
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText size={14} className="text-indigo-500 shrink-0" />
                        <div className="min-w-0">
                          <div className={`text-xs font-semibold font-data ${t.textPrimary}`}>{k.id}</div>
                          <div className={`text-xs truncate ${t.textSecondary}`}>{k.title}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-[11px] font-semibold ${t.textMuted}`}>{k.relevance}%</span>
                        <ExternalLink size={13} className={t.textMuted} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${t.cardBgAlt}`}>
                <span className={`text-xs font-medium ${t.textSecondary}`}>Was this recommendation helpful?</span>
                <FeedbackButtons
                  t={t}
                  value={feedback}
                  onFeedback={(v) => { setFeedback(v); showToast(v === "up" ? "Thanks for the feedback" : "Thanks — we'll improve this", v === "up" ? ThumbsUp : ThumbsDown, v === "up" ? "teal" : "red"); }}
                />
              </section>

              {decision ? (
                <div className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${decision === "approved" ? "bg-teal-500/10 border-teal-500/30 text-teal-500" : "bg-red-500/10 border-red-500/30 text-red-500"}`}>
                  {decision === "approved" ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  {decision === "approved" ? "Recommendation approved and logged to the incident timeline." : "Recommendation rejected. Escalating to L3 for manual review."}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    onClick={() => decide("approved")}
                    className="col-span-1 flex items-center justify-center gap-1.5 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold py-2.5 rounded-lg transition"
                  >
                    <CheckCircle2 size={15} /> Approve
                  </button>
                  <button
                    onClick={() => decide("rejected")}
                    className={`col-span-1 flex items-center justify-center gap-1.5 border text-sm font-semibold py-2.5 rounded-lg transition ${dark ? "border-red-500/40 text-red-400 hover:bg-red-500/10" : "border-red-200 text-red-600 hover:bg-red-50"}`}
                  >
                    <XCircle size={15} /> Reject
                  </button>
                  <button
                    onClick={copyResolution}
                    className={`col-span-2 flex items-center justify-center gap-1.5 border text-sm font-semibold py-2.5 rounded-lg transition ${t.border} ${t.textSecondary} ${t.hoverBg}`}
                  >
                    <Copy size={15} /> Copy Resolution
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AIPanel;
