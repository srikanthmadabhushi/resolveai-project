import React, { useState, useMemo } from "react";
import {
  FileText, User, Sparkles, RefreshCw, CheckCircle2, Archive, X, Pencil,
  Mail, PlayCircle, PauseCircle, ShieldCheck, FileDown
} from "lucide-react";
import { EMPLOYEES } from "../data/mockData";
import { buildTimeline } from "../utils/aiSimulation";
import { PriorityBadge, StatusPill, SlaBadge } from "./ui";

const TIMELINE_ICON = { created: FileText, assigned: User, ai: Sparkles, status: RefreshCw, resolved: CheckCircle2, closed: Archive };

export function IncidentDetailsDrawer({ incident, onClose, t, dark, showToast, onOpenAI, onEdit, onStatusChange, onResolve, onCloseIncident }) {
  const [exporting, setExporting] = useState(false);
  const [resolving, setResolving] = useState(false);
  const [resolutionNote, setResolutionNote] = useState("");
  const [closing, setClosing] = useState(false);
  const engineer = EMPLOYEES[incident.assignedTo];
  const timeline = useMemo(() => buildTimeline(incident), [incident]);

  const exportReport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      showToast("Incident report exported (PDF)", FileDown, "indigo");
    }, 1100);
  };

  const confirmResolve = () => {
    onResolve(incident.id, resolutionNote.trim() || "Resolution verified by engineer.");
    setResolving(false);
    setResolutionNote("");
  };

  const confirmClose = () => {
    setClosing(true);
    setTimeout(() => {
      onCloseIncident(incident.id);
      setClosing(false);
    }, 600);
  };

  let actions = [];
  if (incident.status === "New") {
    actions = [
      { label: "Start Progress", icon: PlayCircle, onClick: () => onStatusChange(incident.id, "In Progress"), cls: "bg-indigo-600 hover:bg-indigo-500 text-white" },
      { label: "Put On Hold", icon: PauseCircle, onClick: () => onStatusChange(incident.id, "On Hold"), cls: `border ${t.border} ${t.textSecondary} ${t.hoverBg}` },
    ];
  } else if (incident.status === "In Progress") {
    actions = [
      { label: "Put On Hold", icon: PauseCircle, onClick: () => onStatusChange(incident.id, "On Hold"), cls: `border ${t.border} ${t.textSecondary} ${t.hoverBg}` },
      { label: "Resolve Incident", icon: CheckCircle2, onClick: () => setResolving(true), cls: "bg-teal-600 hover:bg-teal-500 text-white" },
    ];
  } else if (incident.status === "On Hold") {
    actions = [
      { label: "Resume Progress", icon: PlayCircle, onClick: () => onStatusChange(incident.id, "In Progress"), cls: "bg-indigo-600 hover:bg-indigo-500 text-white" },
      { label: "Resolve Incident", icon: CheckCircle2, onClick: () => setResolving(true), cls: "bg-teal-600 hover:bg-teal-500 text-white" },
    ];
  } else if (incident.status === "Resolved") {
    actions = [
      { label: "Reopen", icon: RefreshCw, onClick: () => onStatusChange(incident.id, "In Progress"), cls: `border ${t.border} ${t.textSecondary} ${t.hoverBg}` },
      { label: closing ? "Closing…" : "Close Incident", icon: Archive, onClick: confirmClose, cls: "bg-slate-700 hover:bg-slate-600 text-white", disabled: closing },
    ];
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className={`relative w-full sm:max-w-md h-full border-l overflow-y-auto anim-drawer ${t.cardBg}`}>
        <div className={`sticky top-0 z-10 flex items-center justify-between px-5 py-4 border-b backdrop-blur ${t.border} ${dark ? "bg-slate-900/90" : "bg-white/90"}`}>
          <div>
            <div className={`font-display font-semibold text-sm ${t.textPrimary}`}>Incident Details</div>
            <div className={`text-xs font-data ${t.textMuted}`}>{incident.id}</div>
          </div>
          <div className="flex items-center gap-1">
            {incident.status !== "Closed" && (
              <button onClick={() => onEdit(incident)} title="Edit incident" className={`p-1.5 rounded-lg ${t.hoverBg} ${t.textMuted}`}>
                <Pencil size={16} />
              </button>
            )}
            <button onClick={onClose} className={`p-1.5 rounded-lg ${t.hoverBg} ${t.textMuted}`}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="px-5 py-5 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <PriorityBadge priority={incident.priority} dark={dark} />
            <StatusPill status={incident.status} t={t} />
            <SlaBadge sla={incident.sla} dark={dark} />
          </div>

          <section>
            <h3 className={`text-xs font-bold uppercase tracking-wide mb-2 ${t.textMuted}`}>Description</h3>
            <p className={`text-sm leading-relaxed ${t.textPrimary}`}>{incident.description}</p>
            <p className={`text-xs mt-2 ${t.textMuted}`}>{incident.category} · Created {incident.created}</p>
          </section>

          <section className={`rounded-xl border p-4 ${t.cardBgAlt}`}>
            <h3 className={`text-xs font-bold uppercase tracking-wide mb-3 ${t.textMuted}`}>Assigned Engineer</h3>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
                {engineer.initials}
              </div>
              <div className="min-w-0">
                <div className={`text-sm font-semibold ${t.textPrimary}`}>{engineer.name}</div>
                <div className={`text-xs ${t.textMuted}`}>{engineer.role}</div>
              </div>
              <a href={`mailto:${engineer.email}`} className={`ml-auto p-2 rounded-lg border ${t.border} ${t.textSecondary} ${t.hoverBg} transition shrink-0`} title={engineer.email}>
                <Mail size={14} />
              </a>
            </div>
          </section>

          <section className={`rounded-xl border p-4 ${t.cardBgAlt}`}>
            <h3 className={`text-xs font-bold uppercase tracking-wide mb-3 ${t.textMuted}`}>SLA Status</h3>
            <div className="flex items-center justify-between mb-1">
              <SlaBadge sla={incident.sla} dark={dark} />
              <span className={`text-xs font-medium ${t.textMuted}`}>Target {incident.sla.target}</span>
            </div>
          </section>

          {incident.status !== "Closed" && (
            <section>
              <h3 className={`text-xs font-bold uppercase tracking-wide mb-2 ${t.textMuted}`}>Update Incident</h3>
              {resolving ? (
                <div className={`rounded-xl border p-4 space-y-3 ${t.cardBgAlt}`}>
                  <label className={`block text-xs font-semibold ${t.textSecondary}`}>Resolution notes</label>
                  <textarea
                    value={resolutionNote}
                    onChange={(e) => setResolutionNote(e.target.value)}
                    rows={3}
                    placeholder="Describe how this incident was resolved…"
                    className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none ${t.inputBg}`}
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <button onClick={() => setResolving(false)} className={`flex items-center justify-center gap-1.5 border text-sm font-semibold py-2 rounded-lg transition ${t.border} ${t.textSecondary} ${t.hoverBg}`}>Cancel</button>
                    <button onClick={confirmResolve} className="flex items-center justify-center gap-1.5 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold py-2 rounded-lg transition">
                      <CheckCircle2 size={15} /> Confirm Resolve
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  {actions.map((a) => {
                    const Icon = a.icon;
                    return (
                      <button key={a.label} onClick={a.onClick} disabled={a.disabled} className={`flex items-center justify-center gap-1.5 text-sm font-semibold py-2.5 rounded-lg transition disabled:opacity-70 ${a.cls}`}>
                        {a.disabled ? <RefreshCw size={15} className="animate-spin" /> : <Icon size={15} />}
                        {a.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {incident.status === "Closed" && (
            <div className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${dark ? "bg-slate-800/60 border-slate-700 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"}`}>
              <Archive size={16} /> This incident is closed and archived.
            </div>
          )}

          <section>
            <h3 className={`text-xs font-bold uppercase tracking-wide mb-3 ${t.textMuted}`}>Timeline & Activity History</h3>
            <div className="relative pl-5">
              <div className={`absolute left-[7px] top-1 bottom-1 w-px ${dark ? "bg-slate-700" : "bg-slate-200"}`} />
              <div className="space-y-4">
                {timeline.map((ev, i) => {
                  const Icon = TIMELINE_ICON[ev.type] || FileText;
                  return (
                    <div key={i} className="relative">
                      <span className={`absolute -left-5 top-0.5 h-3.5 w-3.5 rounded-full flex items-center justify-center ${dark ? "bg-slate-900" : "bg-white"} border-2 ${ev.type === "ai" ? "border-indigo-500" : ev.type === "resolved" || ev.type === "closed" ? "border-teal-500" : "border-slate-400"}`}>
                        <Icon size={7} className={ev.type === "ai" ? "text-indigo-500" : ev.type === "resolved" || ev.type === "closed" ? "text-teal-500" : t.textMuted} />
                      </span>
                      <div className={`text-xs font-semibold ${t.textPrimary}`}>{ev.title}</div>
                      <div className={`text-xs mt-0.5 ${t.textSecondary}`}>{ev.detail}</div>
                      <div className={`text-[11px] mt-0.5 ${t.textMuted}`}>{ev.time}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              onClick={() => { onOpenAI(incident); onClose(); }}
              className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold py-2.5 rounded-lg transition"
            >
              <Sparkles size={15} /> Run AI Analysis
            </button>
            <button
              onClick={exportReport}
              disabled={exporting}
              className={`flex items-center justify-center gap-1.5 border text-sm font-semibold py-2.5 rounded-lg transition ${t.border} ${t.textSecondary} ${t.hoverBg} disabled:opacity-70`}
            >
              {exporting ? <RefreshCw size={15} className="animate-spin" /> : <FileDown size={15} />}
              {exporting ? "Exporting…" : "Export Report"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IncidentDetailsDrawer;
