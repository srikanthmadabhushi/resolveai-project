import React, { useState } from "react";
import { X, CheckCircle2, Clock, ThumbsUp, Pencil } from "lucide-react";

export function ProfileModal({ open, onClose, t, dark, profile, setProfile, showToast }) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftRole, setDraftRole] = useState(profile.role);

  if (!open) return null;

  const stats = [
    { label: "Incidents Resolved (30d)", value: "34", icon: CheckCircle2 },
    { label: "Avg. Resolution Time", value: "2.6h", icon: Clock },
    { label: "AI Recommendations Approved", value: "91%", icon: ThumbsUp },
  ];

  const save = () => {
    setProfile((p) => ({ ...p, name: draftName.trim() || p.name, role: draftRole.trim() || p.role, shortRole: (draftRole.trim() || p.role).split(" ").slice(0, 2).join(" ") }));
    setEditing(false);
    showToast("Profile updated", CheckCircle2, "teal");
  };

  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className={`relative w-full max-w-md rounded-2xl border shadow-2xl anim-modal ${t.cardBg}`}>
        <div className={`flex items-center justify-between px-5 py-4 border-b ${t.border}`}>
          <div className={`font-display font-semibold text-sm ${t.textPrimary}`}>User Profile</div>
          <button onClick={onClose} className={`p-1.5 rounded-lg ${t.hoverBg} ${t.textMuted}`}>
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-5 space-y-5">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-semibold text-xl shrink-0">
              {profile.initials}
            </div>
            <div className="min-w-0 flex-1">
              {editing ? (
                <div className="space-y-2">
                  <input value={draftName} onChange={(e) => setDraftName(e.target.value)} className={`w-full border rounded-lg px-2.5 py-1.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 ${t.inputBg}`} />
                  <input value={draftRole} onChange={(e) => setDraftRole(e.target.value)} className={`w-full border rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 ${t.inputBg}`} />
                </div>
              ) : (
                <>
                  <div className={`font-display font-semibold ${t.textPrimary}`}>{profile.name}</div>
                  <div className={`text-xs mt-0.5 ${t.textMuted}`}>{profile.role}</div>
                  <div className={`text-xs mt-0.5 ${t.textMuted}`}>{profile.email}</div>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className={`rounded-lg border p-3 text-center ${t.cardBgAlt}`}>
                  <Icon size={15} className="text-indigo-500 mx-auto mb-1.5" />
                  <div className={`font-display font-bold text-sm ${t.textPrimary}`}>{s.value}</div>
                  <div className={`text-[10px] mt-0.5 leading-tight ${t.textMuted}`}>{s.label}</div>
                </div>
              );
            })}
          </div>

          {editing ? (
            <div className="grid grid-cols-2 gap-2.5">
              <button onClick={() => setEditing(false)} className={`flex items-center justify-center gap-1.5 border text-sm font-semibold py-2.5 rounded-lg transition ${t.border} ${t.textSecondary} ${t.hoverBg}`}>Cancel</button>
              <button onClick={save} className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold py-2.5 rounded-lg transition">Save</button>
            </div>
          ) : (
            <button onClick={() => setEditing(true)} className={`w-full flex items-center justify-center gap-1.5 border text-sm font-semibold py-2.5 rounded-lg transition ${t.border} ${t.textSecondary} ${t.hoverBg}`}>
              <Pencil size={14} /> Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfileModal;
