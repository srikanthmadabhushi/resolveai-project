import React, { useState } from "react";
import { User, Lock, RefreshCw, Hexagon } from "lucide-react";

export function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (loading) return;
    setLoading(true);
    // Simulated authentication only — accepts any non-empty credentials, no backend call.
    setTimeout(() => onLogin(username.trim() || "a.chen"), 700);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") submit();
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center relative overflow-hidden font-body">
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: "radial-gradient(circle, #6366f1 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }} />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md mx-4 anim-fade-up">
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-900/40">
            <Hexagon size={20} className="text-white" fill="white" fillOpacity={0.15} strokeWidth={2} />
          </div>
          <div>
            <div className="font-display font-bold text-white text-lg leading-none tracking-tight">ResolveAI</div>
            <div className="text-slate-500 text-[11px] font-medium tracking-wide uppercase mt-0.5">Technologies</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl shadow-black/40 p-8">
          <h1 className="font-display font-semibold text-xl text-white mb-1">Sign in to the service desk</h1>
          <p className="text-slate-500 text-sm mb-6">AI Incident Resolution Assistant</p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Username</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="a.chen"
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="••••••••••"
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={submit}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-70 text-white font-semibold text-sm py-2.5 rounded-lg transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/30 mt-2"
            >
              {loading ? <RefreshCw size={15} className="animate-spin" /> : null}
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </div>

          <div className="flex items-center gap-2 mt-5 pt-5 border-t border-slate-800 text-xs text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 anim-pulse-soft" />
            Connected to ServiceNow · Knowledge base synced 4 min ago
          </div>
        </div>
        <p className="text-center text-slate-600 text-xs mt-5">Enterprise SSO available for authorized domains</p>
      </div>
    </div>
  );
}

export default LoginScreen;
