import React from "react";
import { ShieldCheck, Zap, ThumbsUp, ThumbsDown, Sparkles, TrendingUp, TrendingDown } from "lucide-react";

// ===========================================================================
// Small, reusable presentational components shared across the app.
// ===========================================================================

const PRIORITY_STYLES = {
  Critical: "bg-red-50 text-red-700 border-red-200",
  High: "bg-amber-50 text-amber-700 border-amber-200",
  Medium: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Low: "bg-teal-50 text-teal-700 border-teal-200",
};
const PRIORITY_STYLES_DARK = {
  Critical: "bg-red-500/10 text-red-400 border-red-500/30",
  High: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Medium: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
  Low: "bg-teal-500/10 text-teal-400 border-teal-500/30",
};
const STATUS_DOT = {
  New: "bg-indigo-500",
  "In Progress": "bg-amber-500",
  "On Hold": "bg-slate-400",
  Resolved: "bg-teal-500",
  Closed: "bg-slate-600",
};
const SLA_STYLES = {
  "on-track": { label: "On Track", light: "bg-teal-50 text-teal-700 border-teal-200", dark: "bg-teal-500/10 text-teal-400 border-teal-500/30" },
  "at-risk": { label: "At Risk", light: "bg-amber-50 text-amber-700 border-amber-200", dark: "bg-amber-500/10 text-amber-400 border-amber-500/30" },
  breached: { label: "Breached", light: "bg-red-50 text-red-700 border-red-200", dark: "bg-red-500/10 text-red-400 border-red-500/30" },
  met: { label: "SLA Met", light: "bg-teal-50 text-teal-700 border-teal-200", dark: "bg-teal-500/10 text-teal-400 border-teal-500/30" },
};

export function PriorityBadge({ priority, dark }) {
  const cls = dark ? PRIORITY_STYLES_DARK[priority] : PRIORITY_STYLES[priority];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border font-body ${cls}`}>
      {priority === "Critical" && <Zap size={12} className="fill-current" />}
      {priority}
    </span>
  );
}

export function StatusPill({ status, t }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-medium font-body ${t.textSecondary}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status]}`} />
      {status}
    </span>
  );
}

export function SlaBadge({ sla, dark }) {
  const s = SLA_STYLES[sla.status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border font-body ${dark ? s.dark : s.light}`}>
      <ShieldCheck size={12} />
      {s.label}{sla.remaining ? ` · ${sla.remaining}` : ""}
    </span>
  );
}

export function ConfidenceRing({ value, size = 88 }) {
  const r = 40;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (value / 100) * circumference;
  const color = value >= 90 ? "#14b8a6" : value >= 75 ? "#6366f1" : "#f59e0b";
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-200/40" />
        <circle
          cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset} className="anim-ring"
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-bold text-lg leading-none">{value}%</span>
      </div>
    </div>
  );
}

export function ConfidenceBar({ value }) {
  const color = value >= 90 ? "bg-teal-500" : value >= 75 ? "bg-indigo-500" : "bg-amber-500";
  return (
    <div className="flex items-center gap-2 w-full">
      <div className="flex-1 h-1.5 rounded-full bg-slate-500/15 overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%`, transition: "width 0.6s cubic-bezier(0.16,1,0.3,1)" }} />
      </div>
      <span className="text-[11px] font-semibold font-data shrink-0">{value}%</span>
    </div>
  );
}

export function FeedbackButtons({ t, value, onFeedback }) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => onFeedback("up")}
        className={`p-1.5 rounded-md transition ${value === "up" ? "bg-teal-500/15 text-teal-500" : `${t.textMuted} ${t.hoverBg}`}`}
        title="Helpful"
      >
        <ThumbsUp size={13} />
      </button>
      <button
        onClick={() => onFeedback("down")}
        className={`p-1.5 rounded-md transition ${value === "down" ? "bg-red-500/15 text-red-500" : `${t.textMuted} ${t.hoverBg}`}`}
        title="Not helpful"
      >
        <ThumbsDown size={13} />
      </button>
    </div>
  );
}

export function AiBadge({ confidence }) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-500">
      <Sparkles size={9} /> AI · {confidence}%
    </span>
  );
}


export function KpiCard({ icon: Icon, label, value, delta, deltaTone, accent, t }) {
  const up = deltaTone === "up";
  const down = deltaTone === "down";
  return (
    <div className={`rounded-xl border p-4 ${t.cardBg} transition hover:shadow-md`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${accent}`}>
          <Icon size={17} className="text-white" />
        </div>
        {delta && (
          <span className={`inline-flex items-center gap-1 text-xs font-semibold ${up ? "text-teal-500" : down ? "text-red-500" : t.textMuted}`}>
            {up && <TrendingUp size={12} />}
            {down && <TrendingDown size={12} />}
            {delta}
          </span>
        )}
      </div>
      <div className={`font-display font-bold text-2xl leading-none ${t.textPrimary}`}>{value}</div>
      <div className={`text-xs font-medium mt-1.5 ${t.textMuted}`}>{label}</div>
    </div>
  );
}


export function Toast({ toast }) {
  if (!toast) return null;
  const Icon = toast.icon;
  const toneCls = toast.tone === "red" ? "text-red-500" : toast.tone === "teal" ? "text-teal-500" : "text-indigo-500";
  return (
    <div className="fixed bottom-5 right-5 z-[70] anim-toast">
      <div className="flex items-center gap-2.5 bg-slate-900 border border-slate-700 text-slate-100 px-4 py-3 rounded-xl shadow-2xl text-sm font-medium">
        <Icon size={16} className={toneCls} />
        {toast.message}
      </div>
    </div>
  );
}

