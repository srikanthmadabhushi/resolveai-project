import React, { useState } from "react";
import { Search, Filter, ArrowUpDown, Plus } from "lucide-react";
import { IncidentTable } from "../components/IncidentTable";

export function IncidentsPage({ t, dark, incidents, onAnalyze, onViewDetails, onExport, onCreateIncident }) {
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("priority");
  const [query, setQuery] = useState("");

  const categories = ["All", ...Array.from(new Set(incidents.map((i) => i.category)))];
  const statuses = ["All", "New", "In Progress", "On Hold", "Resolved", "Closed"];
  const priorityRank = { Critical: 0, High: 1, Medium: 2, Low: 3 };
  const statusRank = { New: 0, "In Progress": 1, "On Hold": 2, Resolved: 3, Closed: 4 };

  const filtered = incidents
    .filter((inc) =>
      (priorityFilter === "All" || inc.priority === priorityFilter) &&
      (categoryFilter === "All" || inc.category === categoryFilter) &&
      (statusFilter === "All" || inc.status === statusFilter) &&
      (query === "" || inc.id.toLowerCase().includes(query.toLowerCase()) || inc.description.toLowerCase().includes(query.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === "priority") return priorityRank[a.priority] - priorityRank[b.priority];
      if (sortBy === "status") return statusRank[a.status] - statusRank[b.status];
      return a.id.localeCompare(b.id);
    });

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
        <div className="relative w-full lg:w-72">
          <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${t.textMuted}`} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search incident number or description…"
            className={`w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${t.inputBg}`}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className={`px-3 py-2 rounded-lg text-xs font-semibold border ${t.cardBgAlt} ${t.textSecondary} focus:outline-none focus:ring-2 focus:ring-indigo-500`}
          >
            {categories.map((c) => <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={`px-3 py-2 rounded-lg text-xs font-semibold border ${t.cardBgAlt} ${t.textSecondary} focus:outline-none focus:ring-2 focus:ring-indigo-500`}
          >
            {statuses.map((s) => <option key={s} value={s}>{s === "All" ? "All Statuses" : s}</option>)}
          </select>
          <div className="flex items-center gap-1.5">
            <ArrowUpDown size={13} className={t.textMuted} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold border ${t.cardBgAlt} ${t.textSecondary} focus:outline-none focus:ring-2 focus:ring-indigo-500`}
            >
              <option value="priority">Sort: Priority</option>
              <option value="status">Sort: Status</option>
              <option value="id">Sort: Incident #</option>
            </select>
          </div>
          <button
            onClick={onCreateIncident}
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-2 rounded-lg transition shrink-0"
          >
            <Plus size={13} /> New Incident
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 overflow-x-auto">
        <Filter size={14} className={t.textMuted} />
        {["All", "Critical", "High", "Medium", "Low"].map((p) => (
          <button
            key={p}
            onClick={() => setPriorityFilter(p)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition border ${priorityFilter === p ? "bg-indigo-600 border-indigo-600 text-white" : `${t.cardBgAlt} ${t.textSecondary}`}`}
          >
            {p}
          </button>
        ))}
      </div>
      <IncidentTable incidents={filtered} t={t} dark={dark} onAnalyze={onAnalyze} onViewDetails={onViewDetails} onExport={onExport} />
    </div>
  );
}

export default IncidentsPage;
