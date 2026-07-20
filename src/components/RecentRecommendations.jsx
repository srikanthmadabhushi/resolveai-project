import React from "react";
import { Sparkles, CheckCircle2, XCircle, Clock } from "lucide-react";

export function RecentRecommendations({ items, t, dark, onViewIncident }) {
  const DECISION_STYLE = {
    approved: { icon: CheckCircle2, cls: "text-teal-500 bg-teal-500/10", label: "Approved" },
    rejected: { icon: XCircle, cls: "text-red-500 bg-red-500/10", label: "Rejected" },
    pending: { icon: Clock, cls: "text-amber-500 bg-amber-500/10", label: "Pending" },
  };
  return (
    <div className={`rounded-xl border ${t.cardBg}`}>
      <div className={`px-4 py-3.5 border-b ${t.border} flex items-center gap-2`}>
        <Sparkles size={15} className="text-indigo-500" />
        <h3 className={`font-display font-semibold text-sm ${t.textPrimary}`}>Recent AI Recommendations</h3>
      </div>
      <div className="divide-y divide-slate-500/10">
        {items.length === 0 && <div className={`px-4 py-6 text-xs text-center ${t.textMuted}`}>No recommendations yet.</div>}
        {items.slice(0, 5).map((r) => {
          const d = DECISION_STYLE[r.decision];
          const Icon = d.icon;
          return (
            <button
              key={r.id}
              onClick={() => onViewIncident(r.incidentId)}
              className={`w-full text-left flex items-start gap-3 px-4 py-3 ${t.hoverBg} transition`}
            >
              <div className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${d.cls}`}>
                <Icon size={14} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold font-data ${t.textPrimary}`}>{r.incidentId}</span>
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${d.cls}`}>{d.label}</span>
                </div>
                <p className={`text-xs mt-1 leading-snug ${t.textSecondary}`}>{r.summary}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className={`text-[11px] font-semibold ${t.textMuted}`}>{r.confidence}% confidence</span>
                  <span className={`text-[11px] ${t.textMuted}`}>· {r.time}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default RecentRecommendations;
