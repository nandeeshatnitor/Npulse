# 🤖 Teams Feedback Bot

A Microsoft Teams bot built with Python that helps employees express workplace concerns, get suggestions, and submit structured feedback — all within Teams.

---

## ✨ Features

- 💬 Conversational AI assistant for workplace concerns
- 📋 Structured feedback form (5-question survey)
- 🏢 Fetches user department via Microsoft Graph API
- 🔒 Secure authentication using Azure Bot Framework
- ⚡ Built with FastAPI and `microsoft-teams` SDK

---

## 🛠️ Tech Stack

| Technology           | Purpose                       |
| -------------------- | ----------------------------- |
| Python 3.13          | Core language                 |
| FastAPI              | Web server / API              |
| microsoft-teams-apps | Teams bot SDK                 |
| Microsoft Graph API  | Fetch user profile/department |
| Azure Bot Framework  | Bot registration & auth       |
| ngrok                | Local development tunnel      |

---

## 📁 Project Structure

```
├── appPackage/
│   ├── manifest.json        # Teams app manifest
│   ├── color.png            # App icon (color)
│   └── outline.png          # App icon (outline)
├── env/
│   ├── .env.local           # Local environment variables
│   ├── .env.local.user      # Local secrets (not committed)
│   ├── .env.dev             # Dev environment variables
│   └── .env.dev.user        # Dev secrets (not committed)
├── infra/
│   ├── azure.bicep          # Azure infrastructure template
│   └── botRegistration/
│       └── azurebot.bicep   # Azure Bot registration template
├── .env                     # Root environment variables
├── m365agents.yml           # M365 Agents Toolkit config
├── m365agents.local.yml     # Local toolkit config
└── m365agents.playground.yml
```

---

## ⚙️ Prerequisites

- Python 3.13+
- [Microsoft 365 Developer Account](https://developer.microsoft.com/microsoft-365/dev-program) (free)
- [Azure Free Account](https://azure.microsoft.com/free) or [Bot Framework Dev Account](https://dev.botframework.com)
- [ngrok](https://ngrok.com) for local development

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/teams-feedback-bot.git
cd teams-feedback-bot
```

### 2. Create and Activate Virtual Environment

```bash
python -m venv my_env

# Windows
my_env\Scripts\activate

# Mac/Linux
source my_env/bin/activate
```

### 3. Install Dependencies

```bash
pip install microsoft-teams-apps fastapi uvicorn python-dotenv
```

### 4. Configure Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Update `.env`:

```env
PORT=3978
CLIENT_ID=<your-azure-app-id>
CLIENT_SECRET=<your-azure-client-secret>
```

Update `env/.env.local`:

```env
BOT_ID=<your-azure-app-id>
TEAMS_APP_ID=<your-teams-app-id>
TEAMS_APP_TENANT_ID=<your-tenant-id>
BOT_DOMAIN=<your-ngrok-domain>
BOT_ENDPOINT=https://<your-ngrok-domain>
```

Update `env/.env.local.user`:

```env
SECRET_BOT_PASSWORD=<your-azure-client-secret>
```

### 5. Start ngrok Tunnel

```bash
ngrok http 3978
```

Copy the HTTPS URL and set it as your `BOT_ENDPOINT` and update the **Messaging Endpoint** in your Azure Bot configuration.

### 6. Run the Bot

```bash
uvicorn app:app --port 3978 --reload
```

---

## 📦 Adding Bot to Microsoft Teams

1. Build the app package:

```powershell
cd appPackage
Compress-Archive -Path .\manifest.json, .\color.png, .\outline.png -DestinationPath ..\mybot.zip
```

2. Open **Microsoft Teams** → **Apps** → **Manage your apps**
3. Click **Upload an app** → **Upload a custom app**
4. Select `mybot.zip`
5. Click **Add**

---

## 🔑 Azure Bot Setup

1. Go to [Azure Portal](https://portal.azure.com) → Create **Azure Bot**
2. Go to **Microsoft Entra ID** → **App Registrations** → your bot app
3. From **Overview**: copy `Application (client) ID` → use as `CLIENT_ID` / `BOT_ID`
4. From **Certificates & secrets**: create a new secret → use as `CLIENT_SECRET`
5. Set **Messaging Endpoint** to `https://<your-ngrok-url>/api/messages`

---

## 🔐 Required API Permissions (Microsoft Graph)

To fetch user department, add these permissions in your Azure App Registration:

| Permission      | Type        | Purpose                         |
| --------------- | ----------- | ------------------------------- |
| `User.Read.All` | Application | Read user profiles & department |

> Don't forget to click **Grant admin consent** after adding permissions.

---

## 🤝 Bot Commands

| Command                    | Description                         |
| -------------------------- | ----------------------------------- |
| `hi`                       | Greet the bot                       |
| Any workplace concern      | Bot responds with suggestions       |
| Agree to survey            | Starts the 5-question feedback form |
| `stop` / `cancel` / `exit` | Stops the feedback form             |

---

## 🌍 Environment Variables Reference

| Variable              | Description                     |
| --------------------- | ------------------------------- |
| `CLIENT_ID`           | Azure App Registration ID       |
| `CLIENT_SECRET`       | Azure App Client Secret         |
| `BOT_ID`              | Same as CLIENT_ID               |
| `TEAMS_APP_ID`        | Teams App GUID                  |
| `TEAMS_APP_TENANT_ID` | Azure AD Tenant ID              |
| `BOT_DOMAIN`          | ngrok domain (without https://) |
| `BOT_ENDPOINT`        | Full bot URL with https://      |
| `SECRET_BOT_PASSWORD` | Same as CLIENT_SECRET           |
| `PORT`                | Bot server port (default: 3978) |
