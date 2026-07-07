# Adornia API (FastAPI)

REST API for the Adornia jewellery catalog, shortlist, and Esha (AI design
concierge, via Azure OpenAI).

## Getting started

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt   # includes the in-memory Mongo fallback + test tools
cp .env.example .env                  # then fill in values as needed
uvicorn app.main:app --reload
```

The API is served at http://localhost:8000. Interactive docs at
http://localhost:8000/docs.

### Without any setup

If `MONGODB_URI` is unset, the app uses an in-memory mock database
(`mongomock-motor`, included in `requirements-dev.txt`) seeded with the
sample catalog — so it runs immediately, but data doesn't persist across
restarts. Set `MONGODB_URI` (e.g. a MongoDB Atlas connection string) for
real, persistent storage — then install just `requirements.txt` in
production, since the mock DB isn't needed there.

If `AZURE_OPENAI_ENDPOINT` / `AZURE_OPENAI_API_KEY` / `AZURE_OPENAI_DEPLOYMENT`
are unset, `POST /api/esha/chat` returns a friendly fallback message
instead of erroring.

## Endpoints

- `GET /api/health` — status, and whether Mongo/Azure OpenAI are configured.
- `GET /api/products` — list catalog products. Query params: `category`,
  `metal`, `gemstone`, `q` (free text), `max_price`.
- `GET /api/products/{id}` — a single product, 404 if not found.
- `GET /api/shortlist` — list the caller's shortlist. Requires an
  `X-Device-Id` header (any stable client-generated string).
- `POST /api/shortlist` — add an item to the shortlist.
- `DELETE /api/shortlist/{id}` — remove an item.
- `POST /api/esha/chat` — send `{ messages, context }`, get back
  `{ reply, configured }`.

## Tests

```bash
pytest
```

Tests run against the in-memory mock database, so no external services are
required.

## Project structure

- `app/main.py` — app setup, CORS, startup seeding.
- `app/config.py` — settings from environment variables.
- `app/db.py` — MongoDB connection (real or in-memory fallback).
- `app/models.py` — Pydantic schemas (mirrors `frontend/src/lib/types.ts`).
- `app/seed_data.py` — sample catalog used to seed an empty database.
- `app/esha.py` — Esha's system prompt builder and fallback message.
- `app/routers/` — `products.py`, `shortlist.py`, `chat.py`.
