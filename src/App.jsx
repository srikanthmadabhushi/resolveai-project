import React, { useState } from "react";
import {
  X, Bot, FileDown, CheckCircle2, XCircle, RefreshCw, ClipboardCheck,
  Archive, Plus
} from "lucide-react";

import { useTheme } from "./hooks/useTheme";
import { INITIAL_INCIDENTS, INITIAL_NOTIFICATIONS, INITIAL_RECOMMENDATIONS, SLA_TARGET } from "./data/mockData";

import GlobalStyle from "./components/GlobalStyle";
import { Toast } from "./components/ui";
import { LoginScreen } from "./components/LoginScreen";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { AIPanel } from "./components/AIPanel";
import { IncidentFormModal } from "./components/IncidentFormModal";
import { IncidentDetailsDrawer } from "./components/IncidentDetailsDrawer";
import { ProfileModal } from "./components/ProfileModal";
import { ChatAssistant } from "./components/ChatAssistant";

import { DashboardPage } from "./pages/DashboardPage";
import { IncidentsPage } from "./pages/IncidentsPage";
import { KnowledgeBasePage } from "./pages/KnowledgeBasePage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { SettingsPage } from "./pages/SettingsPage";

const PAGE_META = {
  dashboard: { title: "Service Desk Overview", subtitle: "Tuesday shift · live incident queue" },
  incidents: { title: "Incidents", subtitle: "All open and recently resolved incidents" },
  knowledge: { title: "Knowledge Base", subtitle: "Articles referenced by the AI resolution engine" },
  analytics: { title: "Analytics", subtitle: "Trends and breakdowns across the service desk" },
  settings: { title: "Settings", subtitle: "Manage your profile and workspace preferences" },
};

const INITIAL_KPI = {
  open: { value: "47", delta: "+3 vs yesterday", tone: "up" },
  critical: { value: "6", delta: "-2 vs yesterday", tone: "down" },
  mttr: { value: "3.2h", delta: "-0.4h", tone: "down" },
  aiAccuracy: { value: "92.4%", delta: "+1.2%", tone: "up" },
  sla: { value: "94.6%", delta: "+1.1%", tone: "up" },
  aiRecs: { value: "128", delta: "+18", tone: "up" },
};

function jitterKpi(prev) {
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const openNext = clamp(Math.round(parseFloat(prev.open.value) + (Math.floor(Math.random() * 7) - 3)), 30, 70);
  const criticalNext = clamp(Math.round(parseFloat(prev.critical.value) + (Math.floor(Math.random() * 3) - 1)), 0, 12);
  const mttrNext = clamp(parseFloat(prev.mttr.value) + (Math.random() * 0.6 - 0.3), 1.5, 6).toFixed(1);
  const aiAccNext = clamp(parseFloat(prev.aiAccuracy.value) + (Math.random() * 0.8 - 0.3), 85, 98).toFixed(1);
  const slaNext = clamp(parseFloat(prev.sla.value) + (Math.random() * 0.8 - 0.3), 85, 99.5).toFixed(1);
  const recsNext = clamp(Math.round(parseFloat(prev.aiRecs.value) + (Math.floor(Math.random() * 11) - 4)), 60, 220);

  const tone = (next, prevVal, higherIsGood) => {
    const diff = parseFloat(next) - parseFloat(prevVal);
    if (diff === 0) return "neutral";
    return higherIsGood ? (diff > 0 ? "up" : "down") : (diff > 0 ? "down" : "up");
  };

  return {
    open: { value: String(openNext), delta: "Refreshed just now", tone: tone(openNext, prev.open.value, false) },
    critical: { value: String(criticalNext), delta: "Refreshed just now", tone: tone(criticalNext, prev.critical.value, false) },
    mttr: { value: `${mttrNext}h`, delta: "Refreshed just now", tone: tone(mttrNext, parseFloat(prev.mttr.value), false) },
    aiAccuracy: { value: `${aiAccNext}%`, delta: "Refreshed just now", tone: tone(aiAccNext, parseFloat(prev.aiAccuracy.value), true) },
    sla: { value: `${slaNext}%`, delta: "Refreshed just now", tone: tone(slaNext, parseFloat(prev.sla.value), true) },
    aiRecs: { value: String(recsNext), delta: "Refreshed just now", tone: tone(recsNext, prev.aiRecs.value, true) },
  };
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [selectedIncidentId, setSelectedIncidentId] = useState(null);
  const [detailsIncidentId, setDetailsIncidentId] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const [incidents, setIncidents] = useState(INITIAL_INCIDENTS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [recentRecommendations, setRecentRecommendations] = useState(INITIAL_RECOMMENDATIONS);
  const [kpi, setKpi] = useState(INITIAL_KPI);
  const [refreshing, setRefreshing] = useState(false);
  const [nextNumber, setNextNumber] = useState(10300);

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);

  const [profile, setProfile] = useState({
    name: "Alex Chen", role: "L2 Network & Security Engineer", shortRole: "L2 Engineer",
    email: "a.chen@resolveai.io", initials: "AC",
  });

  const t = useTheme(dark);

  const showToast = (message, icon, tone) => {
    setToast({ message, icon, tone });
    setTimeout(() => setToast(null), 2600);
  };

  const addNotification = (title, detail, icon, tone) => {
    setNotifications((prev) => [{ id: `n${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title, detail, time: "Just now", icon, tone, read: false }, ...prev]);
  };

  const markRead = (id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const handleExport = (inc, done) => {
    showToast(`Exporting ${inc.id} report (PDF)…`, FileDown, "indigo");
    setTimeout(() => {
      showToast(`${inc.id} report exported`, CheckCircle2, "teal");
      if (done) done();
    }, 1200);
  };

  const handleRefreshDashboard = () => {
    setRefreshing(true);
    setTimeout(() => {
      setKpi((prev) => jitterKpi(prev));
      setRefreshing(false);
      showToast("Dashboard refreshed", RefreshCw, "indigo");
    }, 900);
  };

  const handleCreateIncident = (payload) => {
    const id = `INC${String(nextNumber).padStart(7, "0")}`;
    const target = SLA_TARGET[payload.priority];
    const newIncident = {
      id, priority: payload.priority, category: payload.category, description: payload.description,
      assignedTo: payload.assignedTo, status: "New", created: "Just now",
      sla: { status: "on-track", remaining: target, target },
    };
    setIncidents((prev) => [newIncident, ...prev]);
    setNextNumber((n) => n + 1);
    addNotification("New incident created", `${id} — ${payload.description.slice(0, 60)}${payload.description.length > 60 ? "…" : ""}`, Plus, "indigo");
    showToast("Incident Created", CheckCircle2, "teal");
    setCreateOpen(false);
  };

  const handleEditIncident = (payload) => {
    setIncidents((prev) => prev.map((i) => (i.id === editTarget.id ? { ...i, ...payload } : i)));
    showToast("Incident Updated", ClipboardCheck, "indigo");
    setEditTarget(null);
  };

  const handleStatusChange = (id, next) => {
    setIncidents((prev) => prev.map((i) => (i.id === id ? { ...i, status: next } : i)));
    addNotification("Incident status changed", `${id} moved to ${next}`, RefreshCw, "indigo");
    showToast(`Incident Updated — ${next}`, ClipboardCheck, "indigo");
  };

  const handleResolve = (id, note) => {
    setIncidents((prev) => prev.map((i) => (i.id === id ? { ...i, status: "Resolved", resolutionNote: note, sla: { ...i.sla, status: "met", remaining: null } } : i)));
    addNotification("Incident resolved", `${id} marked as Resolved`, CheckCircle2, "teal");
    showToast("Incident Resolved", CheckCircle2, "teal");
  };

  const handleCloseIncident = (id) => {
    setIncidents((prev) => prev.map((i) => (i.id === id ? { ...i, status: "Closed" } : i)));
    addNotification("Incident closed", `${id} closed and archived`, Archive, "indigo");
    showToast("Incident Closed", Archive, "indigo");
  };

  const handleAIDecision = (entry) => {
    setRecentRecommendations((prev) => [{ ...entry, id: `r${Date.now()}`, time: "Just now" }, ...prev].slice(0, 8));
    addNotification(`Recommendation ${entry.decision}`, `${entry.incidentId} — AI recommendation ${entry.decision}`, entry.decision === "approved" ? CheckCircle2 : XCircle, entry.decision === "approved" ? "teal" : "red");
  };

  const viewIncidentById = (id) => {
    const inc = incidents.find((i) => i.id === id);
    if (inc) setDetailsIncidentId(inc.id);
  };

  if (!loggedIn) {
    return (
      <div className="font-body">
        <GlobalStyle />
        <LoginScreen onLogin={() => setLoggedIn(true)} />
      </div>
    );
  }

  const meta = PAGE_META[page];
  const selectedIncident = incidents.find((i) => i.id === selectedIncidentId) || null;
  const detailsIncident = incidents.find((i) => i.id === detailsIncidentId) || null;

  return (
    <div className={`min-h-screen font-body ${t.appBg}`} onClick={() => { if (notifOpen) setNotifOpen(false); if (profileOpen) setProfileOpen(false); }}>
      <GlobalStyle />
      <div className="flex">
        <Sidebar page={page} setPage={setPage} t={t} dark={dark} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <div className="flex-1 min-w-0 flex flex-col">
          <Topbar
            t={t} dark={dark} setDark={setDark} setMobileOpen={setMobileOpen}
            notifOpen={notifOpen} setNotifOpen={setNotifOpen}
            profileOpen={profileOpen} setProfileOpen={setProfileOpen}
            onLogout={() => setLoggedIn(false)}
            pageTitle={meta.title} pageSubtitle={meta.subtitle}
            setPage={setPage} onSelectIncident={(inc) => setDetailsIncidentId(inc.id)}
            incidents={incidents} notifications={notifications}
            onMarkRead={markRead} onMarkAllRead={markAllRead}
            onOpenProfile={() => setProfileModalOpen(true)} profile={profile}
          />
          <main className="flex-1 p-4 lg:p-6">
            <div className="md:hidden mb-4">
              <h1 className={`font-display font-semibold text-lg ${t.textPrimary}`}>{meta.title}</h1>
              <p className={`text-xs ${t.textMuted}`}>{meta.subtitle}</p>
            </div>
            {page === "dashboard" && (
              <DashboardPage
                t={t} dark={dark} incidents={incidents} kpi={kpi} refreshing={refreshing}
                onRefresh={handleRefreshDashboard} recentRecommendations={recentRecommendations}
                onCreateIncident={() => setCreateOpen(true)}
                onAnalyze={(inc) => setSelectedIncidentId(inc.id)}
                onViewDetails={(inc) => setDetailsIncidentId(inc.id)}
                onExport={handleExport} onViewIncidentById={viewIncidentById}
              />
            )}
            {page === "incidents" && (
              <IncidentsPage
                t={t} dark={dark} incidents={incidents}
                onAnalyze={(inc) => setSelectedIncidentId(inc.id)}
                onViewDetails={(inc) => setDetailsIncidentId(inc.id)}
                onExport={handleExport} onCreateIncident={() => setCreateOpen(true)}
              />
            )}
            {page === "knowledge" && <KnowledgeBasePage t={t} dark={dark} />}
            {page === "analytics" && <AnalyticsPage t={t} dark={dark} />}
            {page === "settings" && <SettingsPage t={t} dark={dark} setDark={setDark} profile={profile} onOpenProfile={() => setProfileModalOpen(true)} />}
          </main>
        </div>
      </div>

      {selectedIncident && (
        <AIPanel incident={selectedIncident} onClose={() => setSelectedIncidentId(null)} t={t} dark={dark} showToast={showToast} onDecision={handleAIDecision} />
      )}
      {detailsIncident && (
        <IncidentDetailsDrawer
          incident={detailsIncident} onClose={() => setDetailsIncidentId(null)} t={t} dark={dark} showToast={showToast}
          onOpenAI={(inc) => setSelectedIncidentId(inc.id)}
          onEdit={(inc) => { setEditTarget(inc); setDetailsIncidentId(null); }}
          onStatusChange={handleStatusChange} onResolve={handleResolve} onCloseIncident={handleCloseIncident}
        />
      )}
      {createOpen && (
        <IncidentFormModal mode="create" initial={null} onClose={() => setCreateOpen(false)} onSubmit={handleCreateIncident} t={t} dark={dark} showToast={showToast} />
      )}
      {editTarget && (
        <IncidentFormModal mode="edit" initial={editTarget} onClose={() => setEditTarget(null)} onSubmit={handleEditIncident} t={t} dark={dark} showToast={showToast} />
      )}
      <ProfileModal open={profileModalOpen} onClose={() => setProfileModalOpen(false)} t={t} dark={dark} profile={profile} setProfile={setProfile} showToast={showToast} />

      <ChatAssistant open={chatOpen} onClose={() => setChatOpen(false)} t={t} dark={dark} showToast={showToast} />
      <button
        onClick={() => setChatOpen((v) => !v)}
        className="fixed z-[46] bottom-5 right-5 h-14 w-14 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 shadow-2xl shadow-indigo-900/40 flex items-center justify-center text-white hover:scale-105 transition"
        title="AI Assistant"
      >
        {chatOpen ? <X size={22} /> : <Bot size={22} />}
      </button>

      <Toast toast={toast} />
    </div>
  );
}
