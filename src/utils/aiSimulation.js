import { AI_ANALYSIS, CHAT_TOPICS, DEFAULT_CHAT_ANSWER, ASSIGNMENT_GROUPS } from "../data/mockData";

// ===========================================================================
// Simulated RAG / AI logic — keyword-matching stand-ins for a real
// retrieval-augmented model. Swap these out for real API calls later.
// ===========================================================================

export function simulateRAGAnswer(query) {
  const q = query.toLowerCase();
  const match = CHAT_TOPICS.find((topic) => topic.keywords.some((k) => q.includes(k)));
  return match || DEFAULT_CHAT_ANSWER;
}

export function buildTimeline(inc) {
  const events = [];
  events.push({ type: "created", title: "Incident created", detail: `Auto-generated from ${inc.category.toLowerCase()} monitoring alert`, time: inc.created });
  events.push({ type: "assigned", title: "Assigned to engineer", detail: `Routed to ${inc.assignedTo} — ${inc.category} queue`, time: inc.created });
  if (AI_ANALYSIS[inc.id]) {
    events.push({ type: "ai", title: "AI analysis generated", detail: `Recommendation drafted with ${AI_ANALYSIS[inc.id].confidence}% confidence`, time: "moments later" });
  }
  if (inc.status === "In Progress") {
    events.push({ type: "status", title: "Status set to In Progress", detail: `${inc.assignedTo} began investigation`, time: "ongoing" });
  } else if (inc.status === "On Hold") {
    events.push({ type: "status", title: "Status set to On Hold", detail: "Waiting on third-party vendor response", time: "ongoing" });
  } else if (inc.status === "Resolved" || inc.status === "Closed") {
    events.push({ type: "status", title: "Status set to In Progress", detail: `${inc.assignedTo} began investigation`, time: "earlier" });
    events.push({ type: "resolved", title: "Incident resolved", detail: inc.resolutionNote || "Resolution verified and incident closed", time: "recently" });
    if (inc.status === "Closed") {
      events.push({ type: "closed", title: "Incident closed", detail: "Closure confirmed and incident archived", time: "just now" });
    }
  } else {
    events.push({ type: "status", title: "Awaiting triage", detail: "Queued for engineer review", time: "ongoing" });
  }
  return events;
}

const CATEGORY_RULES = [
  { cat: "Network", kws: ["vpn", "network", "wifi", "wi-fi", "router", "switch", "gateway", "dns", "firewall", "connectivity"] },
  { cat: "Application", kws: ["app", "application", "checkout", "order", "service", "api", "500", "error", "crash", "software", "portal"] },
  { cat: "Database", kws: ["database", "db", "replication", "query", "sql", "table", "backup"] },
  { cat: "Security", kws: ["security", "breach", "suspicious", "malware", "phishing", "credential", "unauthorized", "virus"] },
  { cat: "Hardware", kws: ["laptop", "battery", "printer", "monitor", "hardware", "device", "mouse", "keyboard", "screen"] },
  { cat: "Access", kws: ["access", "account", "reset", "locked", "permission", "mfa", "login", "password"] },
];
const URGENCY_CRITICAL = ["down", "outage", "breach", "cannot access", "all users", "production", "unavailable", "critical", "not working"];
const URGENCY_HIGH = ["error", "failing", "degraded", "slow", "multiple users", "intermittent"];

export function predictFromDescription(text) {
  const lower = text.toLowerCase();
  let best = { cat: "Application", score: 0 };
  CATEGORY_RULES.forEach((r) => {
    const score = r.kws.filter((k) => lower.includes(k)).length;
    if (score > best.score) best = { cat: r.cat, score };
  });
  const category = best.score > 0 ? best.cat : "Application";
  const categoryConfidence = best.score > 0 ? Math.min(97, 62 + best.score * 11) : 55;

  let priority = "Medium";
  if (URGENCY_CRITICAL.some((k) => lower.includes(k))) priority = "Critical";
  else if (URGENCY_HIGH.some((k) => lower.includes(k))) priority = "High";
  else if (category === "Hardware" || category === "Access") priority = "Low";
  const priorityConfidence = Math.max(58, categoryConfidence - 9);

  const group = ASSIGNMENT_GROUPS[category];
  const groupConfidence = Math.max(60, categoryConfidence - 4);

  return { category, categoryConfidence, priority, priorityConfidence, group, groupConfidence };
}
