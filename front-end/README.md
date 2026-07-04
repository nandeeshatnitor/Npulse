# Npulse — HR Admin Dashboard (Front-End)

React + Vite frontend for the Npulse Employee Feedback platform. Gives HR admins a single dashboard to monitor workspace sentiment, review flagged employee concerns, and upload survey questionnaires — protected behind Microsoft (Azure AD) sign-in.

## Tech stack

- **React 19** + **Vite** — UI and build tooling
- **@azure/msal-browser** / **@azure/msal-react** — Microsoft Entra ID (Azure AD) authentication
- **xlsx (SheetJS)** — Excel import/export for survey questions and flagged concerns
- **oxlint** — linting

## Features

- Microsoft sign-in with graceful HR-group authorization (see [Authentication](#authentication) below)
- Sentiment summary donut chart (Happy / Unhappy / Sarcastic breakdown)
- Flagged employee concerns table with search, sort, and status filtering
- Excel upload for survey questions, with local fallback if cloud storage isn't configured
- Excel export of flagged concerns
- Responsive card-based layout matching Nitor's brand palette

## Getting started

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173` by default.

Other scripts:
```bash
npm run build     # production build
npm run preview   # preview the production build locally
npm run lint       # run oxlint
```

## Environment variables

Create a `.env` file in this folder (never commit this — it's already in `.gitignore`):

```
VITE_AZURE_CLIENT_ID=
VITE_AZURE_TENANT_ID=
VITE_HR_GROUP_ID=
```

| Variable | Where to get it |
|---|---|
| `VITE_AZURE_CLIENT_ID` | Azure Portal → App Registration → Overview → Application (client) ID |
| `VITE_AZURE_TENANT_ID` | Azure Portal → App Registration → Overview → Directory (tenant) ID |
| `VITE_HR_GROUP_ID` | Azure Portal → Entra ID → Groups → "Npulse HR Admins" → Object ID |

## Authentication

Sign-in is handled by MSAL against Microsoft Entra ID. Authorization degrades gracefully so the app is usable before IT provisioning is complete:

- If `VITE_HR_GROUP_ID` is **not set**, any authenticated Microsoft account can access the dashboard (dev/testing mode). A warning is logged to the console in this case.
- Once `VITE_HR_GROUP_ID` is set, `AuthGuard` checks the signed-in user's group membership via Microsoft Graph (`/me/memberOf`) and only allows members of that security group through.

No code changes are needed to go from dev mode to enforced HR-only access — just fill in the `.env` value once IT provides the group ID.

## Project structure

```
front-end/
├── public/              # static assets (favicon, icons, logo)
├── src/
│   ├── assets/
│   ├── App.jsx          # wraps the dashboard in AuthGuard
│   ├── AuthGuard.jsx     # MSAL auth + HR group authorization
│   ├── LoginPage.jsx    # Microsoft sign-in screen
│   ├── authConfig.js    # MSAL config, scopes, Graph endpoints
│   ├── NpulseDashboard.jsx  # main dashboard UI
│   ├── mockData.js      # sample data used until the backend API is live
│   └── main.jsx         # MSAL provider + app entry point
├── .env                 # not committed — see Environment variables
└── package.json
```

## Notes

- The dashboard currently runs on mock data (`src/mockData.js`) while the backend (Node/Express + PostgreSQL + Mistral AI sentiment pipeline) is being provisioned on Azure.
- Excel uploads attempt to sync to Azure Blob Storage; if that isn't configured yet, the file is still parsed and shown locally with a non-blocking warning.
