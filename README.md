# Adornia — Custom Jewellery Design with Esha AI

Customers search, design, and shortlist custom jewellery with the help of
**Esha**, an AI jewellery design concierge.

This is a monorepo:

- **`/frontend`** — Next.js (TypeScript, Tailwind) app. See
  `frontend/README.md`.
- **`/backend`** — FastAPI (Python) service backed by MongoDB, with Esha's
  chat endpoint powered by Azure OpenAI. See `backend/README.md`.
- **`DEPLOYMENT.md`** — a suggested AWS deployment path (App Runner/ECS,
  ECR, Secrets Manager) and a `docker-compose.yml` for local development.

## Quick start

Backend:

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload
```

Frontend (in another terminal):

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Open http://localhost:3000. The app is fully usable without any external
services configured:

- No `MONGODB_URI`? The backend falls back to an in-memory database seeded
  with the sample catalog (data won't persist across restarts).
- No Azure OpenAI credentials? Esha shows a friendly fallback message
  instead of erroring; search, the design studio, and the shortlist all
  still work.

Or run everything (including a real MongoDB) with Docker Compose:

```bash
docker compose up --build
```

## Architecture

```
Browser
  │
  ▼
Next.js frontend (/frontend)  ──REST──►  FastAPI backend (/backend)  ──►  MongoDB
                                              │
                                              └──►  Azure OpenAI (Esha's chat)
```

The frontend has no server-side data store of its own — it's a pure client
for the backend's REST API. The shortlist is scoped to an anonymous
per-browser device ID (no login yet), sent as an `X-Device-Id` header.
