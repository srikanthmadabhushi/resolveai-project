import React, { useState } from "react";
import { Download, RefreshCw, Sparkles } from "lucide-react";
import { PriorityBadge, StatusPill, SlaBadge } from "./ui";

export function IncidentTable({ incidents, t, dark, onAnalyze, onViewDetails, onExport }) {
  const [exportingId, setExportingId] = useState(null);

  const handleExportClick = (e, inc) => {
    e.stopPropagation();
    setExportingId(inc.id);
    onExport(inc, () => setExportingId(null));
  };

  return (
    <div className={`rounded-xl border overflow-hidden ${t.cardBg}`}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className={`border-b ${t.border} ${dark ? "bg-slate-800/40" : "bg-slate-50"}`}>
              {["Incident", "Priority", "Category", "Description", "Assigned To", "Status", "SLA", ""].map((h) => (
                <th key={h} className={`text-left font-semibold text-xs uppercase tracking-wide px-4 py-3 ${t.textMuted}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {incidents.map((inc) => (
              <tr
                key={inc.id}
                onClick={() => onViewDetails(inc)}
                className={`border-b last:border-0 cursor-pointer ${t.border} ${t.tableRowHover} transition`}
              >
                <td className={`px-4 py-3.5 font-data font-medium text-xs ${t.textPrimary}`}>{inc.id}</td>
                <td className="px-4 py-3.5"><PriorityBadge priority={inc.priority} dark={dark} /></td>
                <td className={`px-4 py-3.5 ${t.textSecondary}`}>{inc.category}</td>
                <td className={`px-4 py-3.5 max-w-xs ${t.textPrimary}`}>{inc.description}</td>
                <td className={`px-4 py-3.5 ${t.textSecondary}`}>{inc.assignedTo}</td>
                <td className="px-4 py-3.5"><StatusPill status={inc.status} t={t} /></td>
                <td className="px-4 py-3.5"><SlaBadge sla={inc.sla} dark={dark} /></td>
                <td className="px-4 py-3.5 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={(e) => handleExportClick(e, inc)}
                      disabled={exportingId === inc.id}
                      title="Export report"
                      className={`p-1.5 rounded-lg border ${t.border} ${t.textMuted} ${t.hoverBg} transition disabled:opacity-60`}
                    >
                      {exportingId === inc.id ? <RefreshCw size={13} className="animate-spin" /> : <Download size={13} />}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onAnalyze(inc); }}
                      className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition shadow-sm shadow-indigo-900/10"
                    >
                      <Sparkles size={12} /> Analyze with AI
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {incidents.length === 0 && (
              <tr><td colSpan={8} className={`text-center py-10 text-sm ${t.textMuted}`}>No incidents match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default IncidentTable;
