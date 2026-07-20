import {
  ShieldAlert, CheckCircle2, RefreshCw, LayoutDashboard, AlertCircle, BookOpen,
  BarChart3, Settings as SettingsIcon, XCircle, Clock, Plus, Archive
} from "lucide-react";

// ===========================================================================
// Simulated enterprise data — no backend, everything lives in this module.
// ===========================================================================

export const EMPLOYEES = {
  "A. Chen": { name: "Alex Chen", role: "L2 Network & Security Engineer", email: "a.chen@resolveai.io", initials: "AC" },
  "R. Patel": { name: "Raj Patel", role: "L2 Application Engineer", email: "r.patel@resolveai.io", initials: "RP" },
  "M. Silva": { name: "Maria Silva", role: "L1 Database & Access Engineer", email: "m.silva@resolveai.io", initials: "MS" },
  "J. Kim": { name: "Jordan Kim", role: "L1 Hardware Support", email: "j.kim@resolveai.io", initials: "JK" },
  "S. Owens": { name: "Sam Owens", role: "L2 Network Engineer", email: "s.owens@resolveai.io", initials: "SO" },
};

export const ASSIGNMENT_GROUPS = {
  Network: { group: "Network Operations", lead: "S. Owens" },
  Application: { group: "Application Support", lead: "R. Patel" },
  Database: { group: "Database Administration", lead: "M. Silva" },
  Security: { group: "Security Operations", lead: "A. Chen" },
  Hardware: { group: "Hardware & Field Support", lead: "J. Kim" },
  Access: { group: "Identity & Access Management", lead: "M. Silva" },
};

export const SLA_TARGET = { Critical: "2h", High: "4h", Medium: "8h", Low: "24h" };

export const INITIAL_INCIDENTS = [
  { id: "INC0010234", priority: "Critical", category: "Network", description: "VPN gateway intermittent disconnects for EMEA users", assignedTo: "A. Chen", status: "In Progress", created: "1h 12m ago", sla: { status: "at-risk", remaining: "48m", target: "2h" } },
  { id: "INC0010214", priority: "Critical", category: "Security", description: "Suspicious login attempts detected on admin portal", assignedTo: "A. Chen", status: "New", created: "2h 08m ago", sla: { status: "breached", remaining: "-8m", target: "2h" } },
  { id: "INC0010229", priority: "High", category: "Application", description: "Order processing service returning 500 errors on checkout", assignedTo: "R. Patel", status: "New", created: "1h 20m ago", sla: { status: "on-track", remaining: "2h 40m", target: "4h" } },
  { id: "INC0010207", priority: "High", category: "Network", description: "Wi-Fi outage — Building 4, 3rd floor", assignedTo: "S. Owens", status: "In Progress", created: "3h 25m ago", sla: { status: "at-risk", remaining: "35m", target: "4h" } },
  { id: "INC0010221", priority: "Medium", category: "Database", description: "Replication lag on reporting DB cluster", assignedTo: "M. Silva", status: "In Progress", created: "2h 50m ago", sla: { status: "on-track", remaining: "5h 10m", target: "8h" } },
  { id: "INC0010199", priority: "Medium", category: "Application", description: "CRM sync failing for EU region", assignedTo: "R. Patel", status: "On Hold", created: "6h 55m ago", sla: { status: "at-risk", remaining: "1h 05m", target: "8h" } },
  { id: "INC0010218", priority: "Low", category: "Hardware", description: "Laptop battery not charging — Finance dept", assignedTo: "J. Kim", status: "Resolved", created: "1d ago", resolutionNote: "Replaced battery (SKU BAT-DL7420); verified charging.", sla: { status: "met", remaining: null, target: "24h" } },
  { id: "INC0010188", priority: "Low", category: "Access", description: "Password reset request — contractor account", assignedTo: "M. Silva", status: "Closed", created: "2d ago", resolutionNote: "Identity verified, password reset, MFA re-registered.", sla: { status: "met", remaining: null, target: "24h" } },
];

export const AI_ANALYSIS = {
  INC0010234: {
    summary: "EMEA-based VPN users are experiencing repeated session drops on Gateway Cluster 3, correlating with a firmware update pushed at 02:14 UTC.",
    rootCause: "IKEv2 rekey negotiation is timing out after the recent firmware update to the EMEA gateway cluster, causing tunnels to drop every 18–25 minutes under moderate load.",
    resolution: "Roll back Gateway Cluster 3 to firmware 9.2.1 during the next maintenance window, or apply vendor hotfix VPN-HF-2291 which resolves the rekey timeout. Notify affected EMEA users of a brief reconnect.",
    confidence: 91,
    kb: [
      { id: "KB0231", title: "VPN Gateway Firmware Rollback Procedure", relevance: 96 },
      { id: "KB0104", title: "IKEv2 Tunnel Troubleshooting Playbook", relevance: 88 },
      { id: "KB0177", title: "EMEA Network Change Log — Q2", relevance: 74 },
    ],
  },
  INC0010214: {
    summary: "Twelve failed login attempts followed by one successful login from an unrecognized IP range were detected on the admin portal within 90 seconds.",
    rootCause: "Pattern is consistent with a credential-stuffing attempt; the successful login used a valid but stale service account password that was never rotated.",
    resolution: "Force-rotate the affected service account credentials immediately, enforce MFA on the admin portal, and block the source IP range at the WAF.",
    confidence: 95,
    kb: [
      { id: "KB0011", title: "Credential Stuffing Response Playbook", relevance: 97 },
      { id: "KB0029", title: "Admin Portal MFA Enforcement Guide", relevance: 85 },
    ],
  },
  INC0010229: {
    summary: "The order-processing microservice is returning HTTP 500 errors for roughly 6% of checkout requests since 09:40 local time.",
    rootCause: "Connection pool exhaustion in the payments adapter is causing downstream timeouts, triggered by a spike in retry traffic from the mobile app.",
    resolution: "Increase the payments adapter connection pool from 20 to 50 and deploy hotfix build 4.18.3, which caps retry storms with exponential backoff.",
    confidence: 87,
    kb: [
      { id: "KB0142", title: "Order Service Connection Pool Tuning", relevance: 93 },
      { id: "KB0098", title: "Payments Adapter Runbook", relevance: 81 },
      { id: "KB0056", title: "Mobile Retry Storm Postmortem — March", relevance: 69 },
    ],
  },
  INC0010207: {
    summary: "Wireless connectivity is down for the 3rd floor of Building 4, affecting an estimated 40 employees since 08:15.",
    rootCause: "The floor's access point controller lost uplink after a switch port flapped, likely due to a failing SFP transceiver.",
    resolution: "Replace the SFP transceiver on switch port Gi1/0/24 and restart the access point controller to restore uplink.",
    confidence: 89,
    kb: [
      { id: "KB0155", title: "Building Access Point Controller Recovery", relevance: 92 },
      { id: "KB0033", title: "Switch Hardware Fault Diagnostics", relevance: 80 },
    ],
  },
  INC0010221: {
    summary: "Replication lag on the reporting database cluster has grown to 14 minutes, delaying dashboards that depend on near-real-time data.",
    rootCause: "A large nightly ETL batch job is competing with replication I/O on the same disk volume, throttling the replica's apply rate.",
    resolution: "Move the ETL batch job to the dedicated analytics volume and schedule it outside the 07:00–09:00 replication-sensitive window.",
    confidence: 83,
    kb: [
      { id: "KB0063", title: "Reporting Cluster Replication Guide", relevance: 90 },
      { id: "KB0071", title: "ETL Scheduling Best Practices", relevance: 77 },
    ],
  },
  INC0010199: {
    summary: "CRM synchronization jobs for the EU region have failed for three consecutive runs, leaving customer records up to 6 hours stale.",
    rootCause: "An expired OAuth token for the EU CRM connector is causing authentication failures on every sync attempt.",
    resolution: "Refresh the OAuth credentials for the EU CRM connector and enable the 30-day expiry alert to prevent recurrence.",
    confidence: 90,
    kb: [
      { id: "KB0087", title: "CRM Connector OAuth Renewal", relevance: 94 },
      { id: "KB0091", title: "EU Sync Job Monitoring Setup", relevance: 78 },
    ],
  },
  INC0010218: {
    summary: "A finance department laptop is not holding charge, with battery health reported at 41%.",
    rootCause: "Battery cell degradation from age — the device is 3.2 years old, beyond the typical 3-year service life.",
    resolution: "Dispatch a replacement battery from hardware stock (SKU BAT-DL7420) and schedule a same-day swap with the employee.",
    confidence: 78,
    kb: [{ id: "KB0004", title: "Laptop Battery Replacement Procedure", relevance: 85 }],
  },
  INC0010188: {
    summary: "A contractor account is locked out after exceeding failed password attempts, with no indication of malicious activity.",
    rootCause: "Standard lockout following 5 failed attempts during a routine password expiry cycle.",
    resolution: "Verify contractor identity per policy, reset the password, and require MFA re-registration on next login.",
    confidence: 96,
    kb: [{ id: "KB0002", title: "Contractor Account Reset Policy", relevance: 98 }],
  },
};

export const KB_ARTICLES = [
  { id: "KB0231", title: "VPN Gateway Firmware Rollback Procedure", category: "Network", uses: 214, updated: "3 days ago" },
  { id: "KB0011", title: "Credential Stuffing Response Playbook", category: "Security", uses: 189, updated: "1 week ago" },
  { id: "KB0142", title: "Order Service Connection Pool Tuning", category: "Application", uses: 156, updated: "5 days ago" },
  { id: "KB0155", title: "Building Access Point Controller Recovery", category: "Network", uses: 132, updated: "2 weeks ago" },
  { id: "KB0063", title: "Reporting Cluster Replication Guide", category: "Database", uses: 98, updated: "1 month ago" },
  { id: "KB0087", title: "CRM Connector OAuth Renewal", category: "Application", uses: 87, updated: "6 days ago" },
  { id: "KB0029", title: "Admin Portal MFA Enforcement Guide", category: "Security", uses: 71, updated: "2 days ago" },
  { id: "KB0004", title: "Laptop Battery Replacement Procedure", category: "Hardware", uses: 64, updated: "3 weeks ago" },
  { id: "KB0301", title: "Service Level Agreement Policy", category: "Process", uses: 241, updated: "1 week ago" },
  { id: "KB0410", title: "Monthly Service Desk Performance Report", category: "Process", uses: 58, updated: "4 days ago" },
];

export const CATEGORY_DATA = [
  { name: "Network", value: 28, color: "#6366f1" },
  { name: "Application", value: 24, color: "#14b8a6" },
  { name: "Database", value: 15, color: "#f59e0b" },
  { name: "Security", value: 12, color: "#ef4444" },
  { name: "Hardware", value: 11, color: "#a855f7" },
  { name: "Access", value: 10, color: "#64748b" },
];

export const PRIORITY_DATA = [
  { name: "Critical", value: 6, color: "#ef4444" },
  { name: "High", value: 14, color: "#f59e0b" },
  { name: "Medium", value: 19, color: "#6366f1" },
  { name: "Low", value: 8, color: "#14b8a6" },
];

export const RESOLUTION_TIME_DATA = [
  { name: "Network", hours: 2.1 },
  { name: "Application", hours: 4.3 },
  { name: "Database", hours: 3.6 },
  { name: "Security", hours: 1.8 },
  { name: "Hardware", hours: 5.2 },
  { name: "Access", hours: 0.9 },
];

export const AI_USAGE_DATA = [
  { week: "Wk 1", issued: 420, approved: 356 },
  { week: "Wk 2", issued: 468, approved: 402 },
  { week: "Wk 3", issued: 512, approved: 449 },
  { week: "Wk 4", issued: 501, approved: 468 },
  { week: "Wk 5", issued: 545, approved: 501 },
  { week: "Wk 6", issued: 588, approved: 542 },
];

export const TREND_DATA = [
  { day: "Jun 17", opened: 18, resolved: 15 },
  { day: "Jun 18", opened: 22, resolved: 19 },
  { day: "Jun 19", opened: 15, resolved: 20 },
  { day: "Jun 20", opened: 24, resolved: 18 },
  { day: "Jun 21", opened: 12, resolved: 16 },
  { day: "Jun 22", opened: 9, resolved: 11 },
  { day: "Jun 23", opened: 8, resolved: 9 },
  { day: "Jun 24", opened: 21, resolved: 17 },
  { day: "Jun 25", opened: 26, resolved: 22 },
  { day: "Jun 26", opened: 19, resolved: 24 },
  { day: "Jun 27", opened: 17, resolved: 20 },
  { day: "Jun 28", opened: 10, resolved: 14 },
  { day: "Jun 29", opened: 14, resolved: 15 },
  { day: "Jun 30", opened: 20, resolved: 23 },
];

export const INITIAL_NOTIFICATIONS = [
  { id: "n1", title: "AI flagged a new Critical incident", detail: "INC0010214 — suspicious admin portal logins", time: "4 min ago", icon: ShieldAlert, tone: "red", read: false },
  { id: "n2", title: "Recommendation approved", detail: "R. Patel approved AI resolution for INC0010199", time: "22 min ago", icon: CheckCircle2, tone: "teal", read: false },
  { id: "n3", title: "Knowledge base synced", detail: "18 articles refreshed from ServiceNow KB", time: "1 hour ago", icon: RefreshCw, tone: "indigo", read: false },
];

export const INITIAL_RECOMMENDATIONS = [
  { id: "r1", incidentId: "INC0010199", summary: "Refresh OAuth credentials for the EU CRM connector", confidence: 90, decision: "approved", time: "22 min ago" },
  { id: "r2", incidentId: "INC0010188", summary: "Reset contractor password and require MFA re-registration", confidence: 96, decision: "approved", time: "1 hour ago" },
  { id: "r3", incidentId: "INC0010218", summary: "Dispatch replacement battery (SKU BAT-DL7420)", confidence: 78, decision: "pending", time: "2 hours ago" },
];

export const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "incidents", label: "Incidents", icon: AlertCircle },
  { key: "knowledge", label: "Knowledge Base", icon: BookOpen },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
  { key: "settings", label: "Settings", icon: SettingsIcon },
];

export const CHAT_TOPICS = [
  { keywords: ["vpn", "tunnel", "gateway"], text: "VPN gateway drops are most often caused by IKEv2 rekey timeouts after a firmware change. Check whether the affected gateway was recently updated, and roll back or apply the vendor hotfix before re-provisioning tunnels.", sources: [{ id: "KB0231", title: "VPN Gateway Firmware Rollback Procedure" }, { id: "KB0104", title: "IKEv2 Tunnel Troubleshooting Playbook" }], confidence: 90 },
  { keywords: ["password", "reset", "locked", "lockout"], text: "For account lockouts, verify the requester's identity per policy, then reset the password and require MFA re-registration on next login. Contractor accounts follow a stricter identity check before reset.", sources: [{ id: "KB0002", title: "Contractor Account Reset Policy" }], confidence: 94 },
  { keywords: ["sla", "breach", "target"], text: "SLA targets are 2 hours for Critical, 4 hours for High, 8 hours for Medium, and 24 hours for Low priority incidents. An incident is flagged At Risk once less than 25% of its SLA window remains.", sources: [{ id: "KB0301", title: "Service Level Agreement Policy" }], confidence: 97 },
  { keywords: ["mttr", "resolution time", "average"], text: "Mean Time to Resolve is currently averaging 3.2 hours across all priorities this month, down from 3.6 hours last month — largely due to AI-assisted triage on Network and Security incidents.", sources: [{ id: "KB0410", title: "Monthly Service Desk Performance Report" }], confidence: 88 },
  { keywords: ["database", "replication", "lag"], text: "Replication lag is usually caused by I/O contention between scheduled batch jobs and the replication stream. Moving ETL jobs outside the replication-sensitive window typically resolves it within one cycle.", sources: [{ id: "KB0063", title: "Reporting Cluster Replication Guide" }, { id: "KB0071", title: "ETL Scheduling Best Practices" }], confidence: 85 },
  { keywords: ["wifi", "wi-fi", "wireless", "access point"], text: "Localized Wi-Fi outages are commonly traced to a failed access point controller uplink, often from a flapping switch port or failing SFP transceiver. Replacing the transceiver and restarting the controller usually restores service.", sources: [{ id: "KB0155", title: "Building Access Point Controller Recovery" }, { id: "KB0033", title: "Switch Hardware Fault Diagnostics" }], confidence: 89 },
  { keywords: ["security", "login", "credential", "suspicious"], text: "Repeated failed logins followed by a success from an unfamiliar IP is a classic credential-stuffing pattern. Rotate the affected credentials immediately, enforce MFA, and block the source range at the WAF.", sources: [{ id: "KB0011", title: "Credential Stuffing Response Playbook" }, { id: "KB0029", title: "Admin Portal MFA Enforcement Guide" }], confidence: 95 },
];
export const DEFAULT_CHAT_ANSWER = { text: "I searched the knowledge base but couldn't find a strong match for that. Try mentioning a system, error message, or incident number and I'll narrow the search.", sources: [], confidence: 42 };

