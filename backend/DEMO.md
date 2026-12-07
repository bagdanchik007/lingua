# LinguaStruct – Demo in 5 Minuten

## 1. Backend
```bash
cd backend
python -m venv .venv
source .venv/Scripts/activate   # oder source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# DATABASE_URL=sqlite:///./linguastruct.db  SECRET_KEY=...
python -c "from app.core.database import Base, engine; from app import models; Base.metadata.create_all(bind=engine)"
uvicorn app.main:app --reload
```

## 2. Seed
- http://127.0.0.1:8000/docs
- Register + Login → Authorize
- POST `/api/v1/admin/seed`

## 3. Frontend
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
Öffne http://localhost:3000 → Registrieren → Onboarding → Dashboard
