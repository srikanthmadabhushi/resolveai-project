import React, { useState } from "react";
import { TrendingUp, Layers, AlertCircle, Clock, Cpu } from "lucide-react";
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, Legend
} from "recharts";
import {
  CATEGORY_DATA, PRIORITY_DATA, RESOLUTION_TIME_DATA, AI_USAGE_DATA, TREND_DATA
} from "../data/mockData";

const CHART_TABS = [
  { key: "trend", label: "Incident Trend", icon: TrendingUp },
  { key: "categories", label: "Categories", icon: Layers },
  { key: "priority", label: "Priority", icon: AlertCircle },
  { key: "resolution", label: "Resolution Time", icon: Clock },
  { key: "usage", label: "AI Usage", icon: Cpu },
];

export function AnalyticsPage({ t, dark }) {
  const [spotlight, setSpotlight] = useState("trend");
  const axisColor = dark ? "#64748b" : "#94a3b8";
  const gridColor = dark ? "#1e293b" : "#e2e8f0";
  const tooltipStyle = {
    background: dark ? "#0f172a" : "#ffffff",
    border: `1px solid ${dark ? "#334155" : "#e2e8f0"}`,
    borderRadius: 10,
    fontSize: 12,
    color: dark ? "#e2e8f0" : "#0f172a",
  };
  const activeTab = CHART_TABS.find((c) => c.key === spotlight);

  return (
    <div className="space-y-5">
      <div className={`rounded-xl border p-5 ${t.cardBg}`}>
        <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
          <div>
            <h3 className={`font-display font-semibold text-sm ${t.textPrimary}`}>Analytics Spotlight</h3>
            <p className={`text-xs ${t.textMuted}`}>Switch between views to focus on a single metric</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto py-3">
          {CHART_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.key === spotlight;
            return (
              <button
                key={tab.key}
                onClick={() => setSpotlight(tab.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition border ${active ? "bg-indigo-600 border-indigo-600 text-white" : `${t.cardBgAlt} ${t.textSecondary} ${t.hoverBg}`}`}
              >
                <Icon size={13} /> {tab.label}
              </button>
            );
          })}
        </div>

        {spotlight === "trend" && (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={TREND_DATA}>
              <defs>
                <linearGradient id="spotOpenedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="spotResolvedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: axisColor }} axisLine={{ stroke: gridColor }} tickLine={false} interval={1} />
              <YAxis tick={{ fontSize: 12, fill: axisColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: axisColor }} />
              <Area type="monotone" dataKey="opened" stroke="#6366f1" strokeWidth={2} fill="url(#spotOpenedGrad)" name="Opened" />
              <Area type="monotone" dataKey="resolved" stroke="#14b8a6" strokeWidth={2} fill="url(#spotResolvedGrad)" name="Resolved" />
            </AreaChart>
          </ResponsiveContainer>
        )}
        {spotlight === "categories" && (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={CATEGORY_DATA} dataKey="value" nameKey="name" innerRadius={0} outerRadius={110} paddingAngle={2}>
                {CATEGORY_DATA.map((entry) => <Cell key={entry.name} fill={entry.color} stroke="none" />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: axisColor }} />
            </PieChart>
          </ResponsiveContainer>
        )}
        {spotlight === "priority" && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={PRIORITY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: axisColor }} axisLine={{ stroke: gridColor }} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: axisColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: dark ? "#1e293b" : "#f1f5f9" }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {PRIORITY_DATA.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
        {spotlight === "resolution" && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={RESOLUTION_TIME_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: axisColor }} axisLine={{ stroke: gridColor }} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: axisColor }} axisLine={false} tickLine={false} unit="h" />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: dark ? "#1e293b" : "#f1f5f9" }} />
              <Bar dataKey="hours" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
        {spotlight === "usage" && (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={AI_USAGE_DATA}>
              <defs>
                <linearGradient id="spotIssuedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="spotApprovedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: axisColor }} axisLine={{ stroke: gridColor }} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: axisColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: axisColor }} />
              <Area type="monotone" dataKey="issued" stroke="#a855f7" strokeWidth={2} fill="url(#spotIssuedGrad)" name="Issued" />
              <Area type="monotone" dataKey="approved" stroke="#14b8a6" strokeWidth={2} fill="url(#spotApprovedGrad)" name="Approved" />
            </AreaChart>
          </ResponsiveContainer>
        )}
        <p className={`text-xs mt-2 ${t.textMuted}`}>Currently viewing: {activeTab.label}</p>
      </div>

      <div>
        <h3 className={`font-display font-semibold text-sm mb-3 ${t.textPrimary}`}>All Metrics</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className={`rounded-xl border p-5 ${t.cardBg}`}>
          <h3 className={`font-display font-semibold text-sm mb-1 ${t.textPrimary}`}>Incident Categories</h3>
          <p className={`text-xs mb-4 ${t.textMuted}`}>Share of open incidents, last 30 days</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={CATEGORY_DATA} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: axisColor }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: axisColor }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: dark ? "#1e293b" : "#f1f5f9" }} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16}>
                {CATEGORY_DATA.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={`rounded-xl border p-5 ${t.cardBg}`}>
          <h3 className={`font-display font-semibold text-sm mb-1 ${t.textPrimary}`}>Priority Distribution</h3>
          <p className={`text-xs mb-4 ${t.textMuted}`}>Current open queue breakdown</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={PRIORITY_DATA} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {PRIORITY_DATA.map((entry) => <Cell key={entry.name} fill={entry.color} stroke="none" />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: axisColor }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className={`rounded-xl border p-5 ${t.cardBg}`}>
          <h3 className={`font-display font-semibold text-sm mb-1 ${t.textPrimary}`}>Resolution Time</h3>
          <p className={`text-xs mb-4 ${t.textMuted}`}>Average hours to resolve, by category</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={RESOLUTION_TIME_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: axisColor }} axisLine={{ stroke: gridColor }} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: axisColor }} axisLine={false} tickLine={false} unit="h" />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: dark ? "#1e293b" : "#f1f5f9" }} />
              <Bar dataKey="hours" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={`rounded-xl border p-5 ${t.cardBg}`}>
          <h3 className={`font-display font-semibold text-sm mb-1 ${t.textPrimary}`}>AI Usage</h3>
          <p className={`text-xs mb-4 ${t.textMuted}`}>Recommendations issued vs. approved, weekly</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={AI_USAGE_DATA}>
              <defs>
                <linearGradient id="issuedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="approvedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: axisColor }} axisLine={{ stroke: gridColor }} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: axisColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: axisColor }} />
              <Area type="monotone" dataKey="issued" stroke="#a855f7" strokeWidth={2} fill="url(#approvedGrad)" name="Issued" />
              <Area type="monotone" dataKey="approved" stroke="#14b8a6" strokeWidth={2} fill="url(#approvedGrad)" name="Approved" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
