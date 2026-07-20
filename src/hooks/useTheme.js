import { useMemo } from "react";

export function useTheme(dark) {
  return useMemo(() => ({
    appBg: dark ? "bg-slate-950" : "bg-slate-50",
    sidebarBg: dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200",
    topbarBg: dark ? "bg-slate-900/80 border-slate-800" : "bg-white/80 border-slate-200",
    cardBg: dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200",
    cardBgAlt: dark ? "bg-slate-800/60 border-slate-700" : "bg-slate-50 border-slate-200",
    textPrimary: dark ? "text-slate-100" : "text-slate-900",
    textSecondary: dark ? "text-slate-400" : "text-slate-500",
    textMuted: dark ? "text-slate-500" : "text-slate-400",
    border: dark ? "border-slate-800" : "border-slate-200",
    hoverBg: dark ? "hover:bg-slate-800" : "hover:bg-slate-100",
    inputBg: dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400",
    tableRowHover: dark ? "hover:bg-slate-800/60" : "hover:bg-slate-50",
    dropdownBg: dark ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200",
  }), [dark]);
}

export default useTheme;
