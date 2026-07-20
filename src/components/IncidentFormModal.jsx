import React, { useState, useEffect } from "react";
import { X, Plus, Pencil, RefreshCw, Users, AlertCircle } from "lucide-react";
import { EMPLOYEES, ASSIGNMENT_GROUPS } from "../data/mockData";
import { predictFromDescription } from "../utils/aiSimulation";
import { AiBadge } from "./ui";

const CATEGORIES_LIST = ["Network", "Application", "Database", "Security", "Hardware", "Access"];
const PRIORITIES_LIST = ["Critical", "High", "Medium", "Low"];

export function IncidentFormModal({ mode, initial, onClose, onSubmit, t, dark, showToast }) {
  const [description, setDescription] = useState(initial ? initial.description : "");
  const [category, setCategory] = useState(initial ? initial.category : "");
  const [priority, setPriority] = useState(initial ? initial.priority : "");
  const [assignedTo, setAssignedTo] = useState(initial ? initial.assignedTo : "");
  const [touchedCategory, setTouchedCategory] = useState(!!initial);
  const [touchedPriority, setTouchedPriority] = useState(!!initial);
  const [touchedAssignee, setTouchedAssignee] = useState(!!initial);
  const [predicting, setPredicting] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!description || description.trim().length < 10) { setPrediction(null); return; }
    setPredicting(true);
    const timer = setTimeout(() => {
      const result = predictFromDescription(description);
      setPrediction(result);
      setPredicting(false);
      setCategory((c) => (touchedCategory ? c : result.category));
      setPriority((p) => (touchedPriority ? p : result.priority));
      setAssignedTo((a) => (touchedAssignee ? a : result.group.lead));
    }, 700);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [description]);

  const group = category ? ASSIGNMENT_GROUPS[category] : null;
  const showAiCategoryBadge = prediction && !touchedCategory && category === prediction.category;
  const showAiPriorityBadge = prediction && !touchedPriority && priority === prediction.priority;
  const showAiGroupBadge = prediction && !touchedAssignee && category === prediction.category;

  const submit = () => {
    if (!description.trim() || !category || !priority || !assignedTo) {
      showToast("Please complete all required fields", AlertCircle, "red");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      onSubmit({ description: description.trim(), category, priority, assignedTo });
      setSubmitting(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className={`relative w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-2xl border shadow-2xl anim-modal ${t.cardBg}`}>
        <div className={`sticky top-0 z-10 flex items-center justify-between px-5 py-4 border-b backdrop-blur ${t.border} ${dark ? "bg-slate-900/90" : "bg-white/90"}`}>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              {mode === "create" ? <Plus size={15} className="text-white" /> : <Pencil size={14} className="text-white" />}
            </div>
            <div>
              <div className={`font-display font-semibold text-sm ${t.textPrimary}`}>{mode === "create" ? "Create New Incident" : `Edit Incident`}</div>
              {initial && <div className={`text-xs font-data ${t.textMuted}`}>{initial.id}</div>}
            </div>
          </div>
          <button onClick={onClose} className={`p-1.5 rounded-lg ${t.hoverBg} ${t.textMuted}`}>
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-5 space-y-5">
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wide mb-1.5 ${t.textMuted}`}>Short Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Describe the issue, e.g. 'VPN gateway is down for all EMEA users'…"
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none ${t.inputBg}`}
            />
            {predicting && (
              <div className="flex items-center gap-1.5 mt-1.5">
                <RefreshCw size={11} className="animate-spin text-indigo-500" />
                <span className={`text-[11px] font-medium ${t.textMuted}`}>AI is analyzing the description…</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className={`text-xs font-bold uppercase tracking-wide ${t.textMuted}`}>Category</label>
                {showAiCategoryBadge && <AiBadge confidence={prediction.categoryConfidence} />}
              </div>
              <select
                value={category}
                onChange={(e) => { setCategory(e.target.value); setTouchedCategory(true); }}
                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${t.inputBg}`}
              >
                <option value="">Select…</option>
                {CATEGORIES_LIST.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className={`text-xs font-bold uppercase tracking-wide ${t.textMuted}`}>Priority</label>
                {showAiPriorityBadge && <AiBadge confidence={prediction.priorityConfidence} />}
              </div>
              <select
                value={priority}
                onChange={(e) => { setPriority(e.target.value); setTouchedPriority(true); }}
                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${t.inputBg}`}
              >
                <option value="">Select…</option>
                {PRIORITIES_LIST.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          {group && (
            <div className={`rounded-xl border p-4 ${t.cardBgAlt}`}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Users size={13} className="text-indigo-500" />
                  <span className={`text-xs font-bold uppercase tracking-wide ${t.textMuted}`}>Suggested Assignment Group</span>
                </div>
                {showAiGroupBadge && <AiBadge confidence={prediction.groupConfidence} />}
              </div>
              <div className={`text-sm font-semibold ${t.textPrimary}`}>{group.group}</div>
              <div className={`text-xs mt-0.5 ${t.textSecondary}`}>Lead: {EMPLOYEES[group.lead].name} · {EMPLOYEES[group.lead].role}</div>
            </div>
          )}

          <div>
            <label className={`block text-xs font-bold uppercase tracking-wide mb-1.5 ${t.textMuted}`}>Assigned Engineer</label>
            <select
              value={assignedTo}
              onChange={(e) => { setAssignedTo(e.target.value); setTouchedAssignee(true); }}
              className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${t.inputBg}`}
            >
              <option value="">Select…</option>
              {Object.keys(EMPLOYEES).map((key) => <option key={key} value={key}>{EMPLOYEES[key].name} — {EMPLOYEES[key].role}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              onClick={onClose}
              className={`flex items-center justify-center gap-1.5 border text-sm font-semibold py-2.5 rounded-lg transition ${t.border} ${t.textSecondary} ${t.hoverBg}`}
            >
              Cancel
            </button>
            <button
              onClick={submit}
              disabled={submitting}
              className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-70 text-white text-sm font-semibold py-2.5 rounded-lg transition"
            >
              {submitting ? <RefreshCw size={15} className="animate-spin" /> : (mode === "create" ? <Plus size={15} /> : <Pencil size={13} />)}
              {submitting ? "Saving…" : mode === "create" ? "Create Incident" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IncidentFormModal;
