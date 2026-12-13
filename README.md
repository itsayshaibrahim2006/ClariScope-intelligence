<div align="center">

# 🔎 ClariScope

### **Clarity Before Commitment.**

Turn ambiguous client briefs into clear, traceable project decisions.

<p>
  <a href="https://clari-scope-intelligence.vercel.app">
    <img src="https://img.shields.io/badge/🚀_Open_ClariScope-Live-6C63FF?style=for-the-badge" alt="Open the live ClariScope app">
  </a>
  <a href="https://github.com/itsayshaibrahim2006/ClariScope-intelligence">
    <img src="https://img.shields.io/badge/💻_GitHub-Source_Code-181717?style=for-the-badge&logo=github" alt="ClariScope GitHub repository">
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=111827" alt="React 18">
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6">
  <img src="https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 20 or newer">
  <img src="https://img.shields.io/badge/Express-API-111827?style=flat-square&logo=express&logoColor=white" alt="Express API">
  <img src="https://img.shields.io/badge/AI-Groq-F55036?style=flat-square" alt="Groq AI">
  <img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Deployed on Vercel">
  <img src="https://img.shields.io/badge/License-MIT-22C55E?style=flat-square" alt="MIT License">
</p>

</div>

---

## 🌈 What is ClariScope?

ClariScope is an AI-powered requirements intelligence and scope management workspace for freelancers. It turns unstructured client briefs into editable requirements, helps surface uncertainty and scope changes, and keeps project decisions connected to their evidence.

**Make expectations visible. Keep changes traceable. Start every project with clarity.**

## ✨ What you can do

| 💡 Capability | 📋 How it helps |
| --- | --- |
| 🤖 **Analyze a brief** | Extract and classify requirements, then surface vague terms, assumptions, conflicts, dependencies, and risks. |
| 🔍 **Trace evidence** | Link findings to source sentences so important conclusions are easier to review. |
| 🔄 **Compare scope** | Compare original and updated briefs to identify added or changed requirements. |
| ✅ **Record decisions** | Document client clarifications, approvals, and rejections without treating suggestions as approval. |
| 📁 **Manage project briefs** | Edit structured briefs and keep project information organized. |
| 📊 **Understand estimates** | Review indicative complexity, timeline, cost, and resource estimates with rationale and confidence. |
| 📥 **Share reports** | Download a Markdown report with requirements, evidence, changes, decisions, risks, and history. |
| 🔐 **Keep accounts separate** | Use account-scoped projects with hashed passwords and secure session cookies. |

## 🧭 How it works

```text
Client brief
    ↓
AI-assisted requirement analysis
    ↓
Evidence-backed findings and editable project brief
    ↓
Scope comparison and client decisions
    ↓
Traceable project report
```

## 🛠️ Built with

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS |
| API | Node.js, Express |
| Data | MySQL-compatible database (including TiDB Cloud) |
| AI | Groq API |
| Hosting | Vercel frontend with an API rewrite configured in [`vercel.json`](./vercel.json) |

## 🚀 Run locally

### Prerequisites

- Node.js 20 or newer and npm
- A MySQL-compatible database
- A Groq API key for AI analysis and comparison

### 1. Clone the repository

```bash
git clone https://github.com/itsayshaibrahim2006/ClariScope-intelligence.git
cd ClariScope-intelligence
```

### 2. Configure the API

Create `server/.env` using [`server/.env.example`](./server/.env.example) as a template:

```dotenv
NODE_ENV=development
PORT=5000
FRONTEND_ORIGIN=http://localhost:5173
DB_HOST=your_database_host
DB_PORT=3306
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=clariscope
DB_SSL=false
GROQ_API_KEY=your_groq_api_key
```

Create the `clariscope` database and import [`database.sql`](./database.sql) if starting with a blank database. The API also applies additive migrations at startup. For a TLS-enabled database, set `DB_SSL=true`; configure `DB_SSL_CA` only if your database provider requires a custom CA certificate.

Install dependencies and start the API:

```bash
cd server
npm install
node server.js
```

### 3. Configure and start the frontend

In the repository root, create `.env` using [`.env.example`](./.env.example):

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api
```

In a second terminal, from the repository root:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## ☁️ Deployment

The live frontend is deployed at **[clari-scope-intelligence.vercel.app](https://clari-scope-intelligence.vercel.app)**. The Vercel project uses the repository root, the Vite preset, `npm run build`, and `dist` as the output directory.

Set this frontend environment variable for Production and Preview:

```dotenv
VITE_API_BASE_URL=/api
```

The rewrite in [`vercel.json`](./vercel.json) forwards `/api/*` requests to the configured API host. Keep database credentials and `GROQ_API_KEY` on the API host only; never add them to frontend environment variables. When changing the API host, update the rewrite destination and configure the API's allowed frontend origin.

## 🧪 Checks

From the repository root:

```bash
npm run build
npm test
```

From `server`:

```bash
npm test
```

## 🔒 Security notes

- Keep `.env` files and real credentials out of Git.
- Frontend `VITE_*` values are public in the built app; never put secrets in them.
- Use a disposable demo account if enabling demo login details.
- AI-generated estimates are indicative, not verified facts, quotations, or client commitments.

## 📄 License

Released under the [MIT License](./LICENSE).

<div align="center">

**[🚀 Open the live app](https://clari-scope-intelligence.vercel.app) · [💻 View the source](https://github.com/itsayshaibrahim2006/ClariScope-intelligence)**

</div>
