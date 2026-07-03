# 🧠 Employee Feedback Platform

A full-stack employee feedback platform built for Microsoft Teams. Employees share workplace concerns via a Teams bot, feedback is analyzed using sentiment analysis, and HR can monitor everything through a dedicated dashboard.

---

## 📦 Repository Structure

```
employee-feedback-platform/
│
├── 📁 agent/                 # Microsoft Teams Bot
├── 📁 backend/               # Sentiment Analysis API
└── 📁 frontend/              # HR Dashboard / Portal
```

---

## 🏗️ System Architecture

```
Employee (Teams)
      │
      ▼
┌─────────────────┐
│   Feedback Bot  │  ← Microsoft Teams Bot (Python)
│  (feedback-bot) │     Collects feedback via conversation
└────────┬────────┘
         │ Sends feedback
         ▼
┌─────────────────┐
│    Backend API  │  ← FastAPI (Python)
│   (backend/)    │     Sentiment Analysis + Data Storage
└────────┬────────┘
         │ Provides data
         ▼
┌─────────────────┐
│  HR Dashboard   │  ← Frontend (React / HTML)
│  (frontend/)    │     HR views reports & insights
└─────────────────┘
```

---

## 📁 Modules

### 🤖 1. Feedback Bot (`/feedback-bot`)
A conversational Microsoft Teams bot that:
- Engages employees on workplace concerns
- Provides actionable suggestions
- Collects structured feedback via a 5-question survey
- Fetches user department via Microsoft Graph API

**Tech:** Python, FastAPI, microsoft-teams-apps, Azure Bot Framework

---

### 🧠 2. Backend (`/backend`)
A REST API that:
- Receives feedback submitted by the bot
- Performs sentiment analysis (Positive / Negative / Neutral)
- Stores feedback data
- Exposes endpoints for the HR dashboard

**Tech:** Python, FastAPI, NLP / Sentiment Analysis

---

### 📊 3. Frontend (`/frontend`)
An HR portal that:
- Displays all submitted employee feedback
- Shows sentiment analysis results
- Provides charts and insights on team morale
- Helps HR take data-driven decisions

**Tech:** React / HTML, CSS, JavaScript

---

## 🚀 Getting Started

### Prerequisites
- Python 3.13+
- Node.js (for frontend)
- Microsoft 365 Developer Account (free)
- Azure Bot registration
- ngrok (for local bot development)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/employee-feedback-platform.git
cd employee-feedback-platform
```

---

### 2. Setup Feedback Bot

```bash
cd feedback-bot
python -m venv my_env

# Windows
my_env\Scripts\activate

# Mac/Linux
source my_env/bin/activate

pip install -r requirements.txt
```

Add your credentials in `feedback-bot/env/.env.local`:
```env
BOT_ID=<your-bot-id>
TEAMS_APP_ID=<your-teams-app-id>
TEAMS_APP_TENANT_ID=<your-tenant-id>
BOT_DOMAIN=<your-ngrok-domain>
BOT_ENDPOINT=https://<your-ngrok-domain>
```

Run the bot:
```bash
uvicorn app:app --port 3978 --reload
```

---

### 3. Setup Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
```

Add your credentials in `backend/.env`:
```env
PORT=8000
DATABASE_URL=<your-database-url>
```

Run the backend:
```bash
uvicorn main:app --port 8000 --reload
```

---

### 4. Setup Frontend

```bash
cd frontend
npm install
npm start
```

Frontend will run on `http://localhost:3000`

---

## 🔑 Environment Variables

### Feedback Bot (`feedback-bot/.env`)
| Variable | Description |
|----------|-------------|
| `CLIENT_ID` | Azure App Registration ID |
| `CLIENT_SECRET` | Azure App Client Secret |
| `BOT_ID` | Same as CLIENT_ID |
| `TEAMS_APP_ID` | Teams App GUID |
| `TEAMS_APP_TENANT_ID` | Azure AD Tenant ID |
| `BOT_DOMAIN` | ngrok domain |
| `BOT_ENDPOINT` | Full bot HTTPS URL |
| `SECRET_BOT_PASSWORD` | Same as CLIENT_SECRET |

### Backend (`backend/.env`)
| Variable | Description |
|----------|-------------|
| `PORT` | API server port (default: 8000) |
| `DATABASE_URL` | Database connection string |

### Frontend (`frontend/.env`)
| Variable | Description |
|----------|-------------|
| `REACT_APP_API_URL` | Backend API base URL |

---

## 🗺️ Roadmap

- [x] Teams Feedback Bot
- [x] Sentiment Analysis Backend
- [x] HR Dashboard Frontend
- [x] Monthly feedback summary reports

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---
