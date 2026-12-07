# LinguaStruct API

Backend for a grammar-first language learning platform (German & English focus).

## Stack

- Python 3.11+ / FastAPI
- SQLAlchemy 2.0 + Alembic
- PostgreSQL (SQLite for tests)
- JWT auth (access + refresh)
- Pydantic v2 settings

## Architecture

```
app/
  api/v1/     # HTTP routers (thin)
  services/   # business logic
  models/     # SQLAlchemy ORM
  schemas/    # request/response DTOs
  core/       # config, security, errors, db
  middleware/ # request-id, security headers, timing
  utils/      # pagination, validators, cache
```

## Setup

```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# set SECRET_KEY and DATABASE_URL
uvicorn app.main:app --reload
```

Docs: http://127.0.0.1:8000/docs

## Auth flow

1. `POST /api/v1/auth/register` — create account  
2. `POST /api/v1/auth/login` — OAuth2 password form → access + refresh tokens  
3. `Authorization: Bearer <access_token>` on protected routes  
4. `POST /api/v1/auth/refresh` — rotate tokens with refresh token  

## Database

- Default: PostgreSQL via `DATABASE_URL`
- Create tables: `python scripts/create_tables.py`
- Alembic: `alembic revision --autogenerate -m "msg"` / `alembic upgrade head`
- Seed sample content: `POST /api/v1/admin/seed` (authenticated)

## Tests

```bash
pytest
```

Tests use an in-memory SQLite database and FastAPI `TestClient`.

## Health

- `GET /health` — liveness + dependency status  
- `GET /ready` — readiness (database)  
- `GET /version` — build version  

## License

MIT
