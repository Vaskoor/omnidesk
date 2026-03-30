# OmniDesk

A full-stack social media management platform: unified inbox across
platforms, post scheduling with a calendar, real-time notifications via
socket.io, team management with RBAC, and analytics.

## Backend

Node.js, Express, MongoDB (mongoose), socket.io, passport auth, cron-based
scheduling. Frontend is React 18 + Redux Toolkit + Tailwind served by Vite.

## Automation services (this release)

- **Sentiment triage** (`backend/services/sentiment.js`) — lexicon scoring
  routes conversations to priority / normal / praise buckets, with urgent
  keyword escalation
- **Saved replies** (`backend/services/savedReplies.js`,
  `backend/models/SavedReply.js`) — team-shared templates with typed variable
  substitution and missing-variable validation
- **Automation API** (`backend/routes/automationRoutes.js`) —
  `POST /api/automation/triage-preview` for batch triage previews and
  template rendering endpoints

## Running

```bash
cd backend && npm install && npm run dev
cd frontend && npm install && npm run dev
```

Copy the frontend `.env` sample for the API base URL and socket endpoint.

## License

MIT — see [LICENSE](LICENSE).
