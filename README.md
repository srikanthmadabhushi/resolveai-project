# ResolveAI Technologies — AI Incident Resolution Assistant

A simulated, enterprise-style IT Service Management (ITSM) dashboard inspired by
ServiceNow and Microsoft Copilot. Service desk engineers can triage incidents,
get AI-generated root-cause analysis and resolution recommendations, chat with
an AI assistant, and manage the full incident lifecycle (create → in progress
→ resolve → close) — all backed by simulated data in React state. No backend,
no database, no real AI API calls.

This project was migrated from a single-file Claude Artifacts prototype into a
properly structured, multi-file local React project.

## Tech Stack

- **React 18** (functional components + hooks)
- **Vite** — fast local dev server and build tool
- **Tailwind CSS** — utility-first styling
- **Recharts** — dashboard charts (trend, category, priority, resolution time, AI usage)
- **lucide-react** — icon set

## Project Structure

```
resolveai-project/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Root component: routing, global state, modals
│   ├── index.css               # Tailwind entry stylesheet
│   ├── data/
│   │   └── mockData.js         # All simulated enterprise data (incidents, KB, employees, charts)
│   ├── utils/
│   │   └── aiSimulation.js     # Simulated RAG answers, AI predictions, timeline builder
│   ├── hooks/
│   │   └── useTheme.js         # Dark/light theme token hook
│   ├── components/
│   │   ├── GlobalStyle.jsx     # Fonts + keyframe animations
│   │   ├── ui.jsx              # Badges, confidence bars, KPI card, toast, feedback buttons
│   │   ├── LoginScreen.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx          # Search, notifications, profile menu
│   │   ├── IncidentTable.jsx
│   │   ├── AIPanel.jsx         # AI analysis drawer (summary, root cause, resolution, confidence)
│   │   ├── IncidentFormModal.jsx  # Create/Edit incident with AI priority & category prediction
│   │   ├── IncidentDetailsDrawer.jsx # Timeline, SLA, resolve/close lifecycle actions
│   │   ├── ProfileModal.jsx
│   │   ├── ChatAssistant.jsx   # Floating AI chat widget
│   │   └── RecentRecommendations.jsx
│   └── pages/
│       ├── DashboardPage.jsx
│       ├── IncidentsPage.jsx
│       ├── KnowledgeBasePage.jsx
│       ├── AnalyticsPage.jsx
│       └── SettingsPage.jsx
```

## Running Locally

1. Make sure you have **Node.js** (v18+) and **npm** installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the URL Vite prints (typically `http://localhost:5173`) in your browser.

Login accepts **any** non-empty username/password — authentication is fully
simulated, no backend involved.

## Building for Production

```bash
npm run build
npm run preview
```

## Notes on the Simulation

- All incidents, knowledge base articles, employees, and chart data live in
  `src/data/mockData.js` and are seeded into React state on load.
- "AI" behavior (root-cause analysis, priority/category prediction, chat
  answers) is simulated with keyword-matching logic in
  `src/utils/aiSimulation.js` — no external API calls are made.
- Data resets on page refresh since there is no persistence layer; this is by
  design for the assignment scope.
