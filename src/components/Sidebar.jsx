import React from "react";
import { Hexagon, Sparkles } from "lucide-react";
import { NAV_ITEMS } from "../data/mockData";

export function Sidebar({ page, setPage, t, dark, mobileOpen, setMobileOpen }) {
  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}
      <aside className={`fixed lg:sticky top-0 z-40 h-screen w-64 border-r ${t.sidebarBg} flex flex-col transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className={`h-16 flex items-center gap-2.5 px-5 border-b ${t.border} shrink-0`}>
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shrink-0">
            <Hexagon size={16} className="text-white" fill="white" fillOpacity={0.15} />
          </div>
          <div className="leading-none">
            <div className={`font-display font-bold text-sm tracking-tight ${t.textPrimary}`}>ResolveAI</div>
            <div className={`text-[10px] font-medium tracking-wide uppercase mt-0.5 ${t.textMuted}`}>Technologies</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = page === item.key;
            return (
              <button
                key={item.key}
                onClick={() => { setPage(item.key); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium font-body transition-all relative
                  ${active
                    ? dark ? "bg-indigo-500/15 text-indigo-300" : "bg-indigo-50 text-indigo-700"
                    : `${t.textSecondary} ${t.hoverBg}`
                  }`}
              >
                {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-indigo-500 rounded-full" />}
                <Icon size={17} strokeWidth={2} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className={`p-4 border-t ${t.border}`}>
          <div className={`rounded-xl p-3.5 ${dark ? "bg-slate-800/60" : "bg-slate-50"} border ${t.border}`}>
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles size={14} className="text-indigo-500" />
              <span className={`text-xs font-semibold ${t.textPrimary}`}>AI Engine Status</span>
            </div>
            <p className={`text-[11px] leading-snug ${t.textMuted}`}>RAG index synced · 4,812 KB chunks · v2.3.1</p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
