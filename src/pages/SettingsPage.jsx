import React, { useState } from "react";
import { CircleUser } from "lucide-react";

export function SettingsPage({ t, dark, setDark, profile, onOpenProfile }) {
  const [toggles, setToggles] = useState({ email: true, aiSuggest: true, weekly: false });
  const Toggle = ({ on, onClick }) => (
    <button onClick={onClick} className={`w-10 h-6 rounded-full transition relative shrink-0 ${on ? "bg-indigo-600" : dark ? "bg-slate-700" : "bg-slate-300"}`}>
      <span className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform shadow" style={{ transform: on ? "translateX(18px)" : "translateX(2px)" }} />
    </button>
  );

  return (
    <div className="max-w-2xl space-y-5">
      <div className={`rounded-xl border p-5 ${t.cardBg}`}>
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-semibold text-lg">{profile.initials}</div>
          <div className="min-w-0 flex-1">
            <div className={`font-display font-semibold ${t.textPrimary}`}>{profile.name}</div>
            <div className={`text-sm ${t.textMuted}`}>{profile.role}</div>
          </div>
          <button onClick={onOpenProfile} className={`shrink-0 inline-flex items-center gap-1.5 border text-xs font-semibold px-3 py-1.5 rounded-lg transition ${t.border} ${t.textSecondary} ${t.hoverBg}`}>
            <CircleUser size={13} /> View Profile
          </button>
        </div>
      </div>

      <div className={`rounded-xl border p-5 ${t.cardBg}`}>
        <h3 className={`font-display font-semibold text-sm mb-4 ${t.textPrimary}`}>Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-sm font-medium ${t.textPrimary}`}>Dark mode</div>
              <div className={`text-xs ${t.textMuted}`}>Use a dark interface across the workspace</div>
            </div>
            <Toggle on={dark} onClick={() => setDark(!dark)} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-sm font-medium ${t.textPrimary}`}>Email notifications</div>
              <div className={`text-xs ${t.textMuted}`}>Get notified when a critical incident is assigned to you</div>
            </div>
            <Toggle on={toggles.email} onClick={() => setToggles({ ...toggles, email: !toggles.email })} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-sm font-medium ${t.textPrimary}`}>AI auto-suggest</div>
              <div className={`text-xs ${t.textMuted}`}>Automatically surface AI recommendations on new incidents</div>
            </div>
            <Toggle on={toggles.aiSuggest} onClick={() => setToggles({ ...toggles, aiSuggest: !toggles.aiSuggest })} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-sm font-medium ${t.textPrimary}`}>Weekly digest</div>
              <div className={`text-xs ${t.textMuted}`}>Receive a summary of resolved incidents every Monday</div>
            </div>
            <Toggle on={toggles.weekly} onClick={() => setToggles({ ...toggles, weekly: !toggles.weekly })} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
