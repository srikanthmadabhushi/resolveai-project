import React, { useState } from "react";
import {
  Menu, Search, X, AlertCircle, Sun, Moon, Bell, ChevronDown,
  CircleUser, Settings as SettingsIcon, LogOut
} from "lucide-react";

export function Topbar({ t, dark, setDark, setMobileOpen, notifOpen, setNotifOpen, profileOpen, setProfileOpen, onLogout, pageTitle, pageSubtitle, setPage, onSelectIncident, incidents, notifications, onMarkRead, onMarkAllRead, onOpenProfile, profile }) {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const matches = query.trim()
    ? incidents.filter((inc) =>
        inc.id.toLowerCase().includes(query.toLowerCase()) ||
        inc.description.toLowerCase().includes(query.toLowerCase()) ||
        inc.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const pickIncident = (inc) => {
    onSelectIncident(inc);
    setQuery("");
    setSearchOpen(false);
  };

  const goTo = (key) => {
    setPage(key);
    setProfileOpen(false);
  };

  return (
    <header className={`sticky top-0 z-20 h-16 border-b backdrop-blur ${t.topbarBg} flex items-center gap-3 px-4 lg:px-6 shrink-0`}>
      <button onClick={() => setMobileOpen((v) => !v)} className={`lg:hidden p-2 rounded-lg ${t.hoverBg} ${t.textSecondary}`}>
        <Menu size={19} />
      </button>

      <div className="hidden md:block min-w-0">
        <h1 className={`font-display font-semibold text-base leading-tight ${t.textPrimary} truncate`}>{pageTitle}</h1>
        <p className={`text-xs ${t.textMuted} truncate`}>{pageSubtitle}</p>
      </div>

      <div className="flex-1" />

      <div className="relative hidden sm:block w-72" onClick={(e) => e.stopPropagation()}>
        <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${t.textMuted}`} />
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setSearchOpen(true); }}
          onFocus={() => setSearchOpen(true)}
          onBlur={() => setTimeout(() => setSearchOpen(false), 140)}
          onKeyDown={(e) => { if (e.key === "Escape") { setQuery(""); setSearchOpen(false); } }}
          placeholder="Search incidents, KB articles…"
          className={`w-full border rounded-lg pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${t.inputBg}`}
        />
        {query && (
          <button
            onMouseDown={(e) => { e.preventDefault(); setQuery(""); }}
            className={`absolute right-2.5 top-1/2 -translate-y-1/2 ${t.textMuted} hover:text-red-500 transition`}
          >
            <X size={14} />
          </button>
        )}
        {searchOpen && query.trim() && (
          <div className={`absolute right-0 left-0 mt-2 rounded-xl border shadow-xl overflow-hidden anim-fade-up ${t.dropdownBg}`}>
            {matches.length > 0 ? (
              <div className="max-h-80 overflow-y-auto">
                {matches.map((inc) => (
                  <button
                    key={inc.id}
                    onMouseDown={(e) => { e.preventDefault(); pickIncident(inc); }}
                    className={`w-full text-left flex items-center gap-3 px-4 py-2.5 border-b last:border-0 ${t.border} ${t.hoverBg} transition`}
                  >
                    <AlertCircle size={14} className="text-indigo-500 shrink-0" />
                    <div className="min-w-0">
                      <div className={`text-xs font-semibold font-data ${t.textPrimary}`}>{inc.id} <span className={`font-body font-normal ${t.textMuted}`}>· {inc.category}</span></div>
                      <div className={`text-xs truncate ${t.textSecondary}`}>{inc.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className={`px-4 py-4 text-xs ${t.textMuted}`}>No incidents match "{query}"</div>
            )}
          </div>
        )}
      </div>

      <button
        onClick={() => setDark(!dark)}
        className={`p-2 rounded-lg ${t.hoverBg} ${t.textSecondary} transition`}
        title="Toggle dark mode"
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div className="relative" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() => { setNotifOpen((v) => !v); setProfileOpen(false); }}
          className={`p-2 rounded-lg ${t.hoverBg} ${t.textSecondary} relative transition`}
        >
          <Bell size={18} />
          {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />}
        </button>
        {notifOpen && (
          <div className={`absolute right-0 mt-2 w-80 rounded-xl border shadow-xl overflow-hidden anim-fade-up ${t.dropdownBg}`}>
            <div className={`px-4 py-3 border-b ${t.border} flex items-center justify-between`}>
              <span className={`text-sm font-semibold ${t.textPrimary}`}>Notification Center</span>
              {unreadCount > 0 ? (
                <button onClick={onMarkAllRead} className="text-[11px] font-medium text-indigo-500 hover:underline">{unreadCount} new · Mark all read</button>
              ) : (
                <span className={`text-[11px] font-medium ${t.textMuted}`}>All caught up</span>
              )}
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 && <div className={`px-4 py-6 text-xs text-center ${t.textMuted}`}>No notifications yet</div>}
              {notifications.map((n) => {
                const Icon = n.icon;
                const toneCls = n.tone === "red" ? "bg-red-500/10 text-red-500" : n.tone === "teal" ? "bg-teal-500/10 text-teal-500" : "bg-indigo-500/10 text-indigo-500";
                return (
                  <button
                    key={n.id}
                    onClick={() => onMarkRead(n.id)}
                    className={`w-full text-left flex gap-3 px-4 py-3 border-b last:border-0 ${t.border} ${t.hoverBg} transition ${n.read ? "opacity-50" : ""}`}
                  >
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${toneCls}`}>
                      <Icon size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-medium leading-snug ${t.textPrimary}`}>{n.title}</p>
                      <p className={`text-xs mt-0.5 leading-snug ${t.textMuted}`}>{n.detail}</p>
                      <p className={`text-[11px] mt-1 ${t.textMuted}`}>{n.time}</p>
                    </div>
                    {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-1.5 ml-auto shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="relative" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() => { setProfileOpen((v) => !v); setNotifOpen(false); }}
          className={`flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 rounded-lg ${t.hoverBg} transition`}
        >
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-semibold">{profile.initials}</div>
          <div className="hidden sm:block text-left leading-none">
            <div className={`text-xs font-semibold ${t.textPrimary}`}>{profile.name}</div>
            <div className={`text-[11px] ${t.textMuted}`}>{profile.shortRole}</div>
          </div>
          <ChevronDown size={14} className={t.textMuted} />
        </button>
        {profileOpen && (
          <div className={`absolute right-0 mt-2 w-52 rounded-xl border shadow-xl overflow-hidden anim-fade-up ${t.dropdownBg}`}>
            <div className={`px-4 py-3 border-b ${t.border}`}>
              <div className={`text-sm font-semibold ${t.textPrimary}`}>{profile.name}</div>
              <div className={`text-xs ${t.textMuted}`}>{profile.email}</div>
            </div>
            <button onClick={() => { onOpenProfile(); setProfileOpen(false); }} className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm ${t.textSecondary} ${t.hoverBg} transition`}>
              <CircleUser size={15} /> Profile
            </button>
            <button onClick={() => goTo("settings")} className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm ${t.textSecondary} ${t.hoverBg} transition`}>
              <SettingsIcon size={15} /> Settings
            </button>
            <button onClick={onLogout} className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 border-t ${t.border} hover:bg-red-500/10 transition`}>
              <LogOut size={15} /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Topbar;
