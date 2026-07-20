import React from "react";
import { AlertCircle, ShieldAlert, Clock, Sparkles, ShieldCheck, Cpu, RefreshCw, Plus } from "lucide-react";
import { KpiCard } from "../components/ui";
import { IncidentTable } from "../components/IncidentTable";
import { RecentRecommendations } from "../components/RecentRecommendations";

export function DashboardPage({ t, dark, incidents, kpi, refreshing, onRefresh, recentRecommendations, onCreateIncident, onAnalyze, onViewDetails, onExport, onViewIncidentById }) {
  const priorityRank = { Critical: 0, High: 1, Medium: 2, Low: 3 };
  const queue = [...incidents].filter((i) => i.status !== "Closed").sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority]).slice(0, 5);

  const cards = [
    { key: "open", icon: AlertCircle, label: "Open Incidents", accent: "bg-indigo-500" },
    { key: "critical", icon: ShieldAlert, label: "Critical Incidents", accent: "bg-red-500" },
    { key: "mttr", icon: Clock, label: "MTTR", accent: "bg-amber-500" },
    { key: "aiAccuracy", icon: Sparkles, label: "AI Resolution Accuracy", accent: "bg-violet-500" },
    { key: "sla", icon: ShieldCheck, label: "SLA Compliance", accent: "bg-sky-500" },
    { key: "aiRecs", icon: Cpu, label: "AI Recommendations Today", accent: "bg-teal-500" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className={`font-display font-semibold text-sm ${t.textPrimary}`}>Key Metrics</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            disabled={refreshing}
            className={`inline-flex items-center gap-1.5 border text-xs font-semibold px-3 py-1.5 rounded-lg transition disabled:opacity-70 ${t.border} ${t.textSecondary} ${t.hoverBg}`}
          >
            <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} /> {refreshing ? "Refreshing…" : "Refresh"}
          </button>
          <button
            onClick={onCreateIncident}
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition"
          >
            <Plus size={13} /> Create Incident
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {cards.map((c) => (
          <KpiCard key={c.key} t={t} icon={c.icon} label={c.label} value={kpi[c.key].value} delta={kpi[c.key].delta} deltaTone={kpi[c.key].tone} accent={c.accent} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className={`font-display font-semibold text-sm ${t.textPrimary}`}>Priority Queue</h2>
            <span className={`text-xs font-medium ${t.textMuted}`}>Top 5 open by priority</span>
          </div>
          <IncidentTable incidents={queue} t={t} dark={dark} onAnalyze={onAnalyze} onViewDetails={onViewDetails} onExport={onExport} />
        </div>
        <div>
          <div className="mb-3 h-[21px]" />
          <RecentRecommendations items={recentRecommendations} t={t} dark={dark} onViewIncident={onViewIncidentById} />
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
