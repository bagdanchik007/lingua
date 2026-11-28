# LinguaStruct Frontend

Next.js 14 · TypeScript · Tailwind
**Produktfokus:** nur **Deutsch & Englisch**.

## Start

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

- UI: http://localhost:3000
- API: NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1

## Seiten

| Route | Inhalt |
|-------|--------|
| / | Landing |
| /login, /register | Auth |
| /dashboard | Stats, Streak, Adaptive |
| /grammar | Grammatik-Liste |
| /vocabulary | Vokabel-Liste |
| /review | SRS-Karten Review |
| /exercises | Übungs-Player |
| /profile | Profil & Tagesziel |

## Phasen

- [x] F0 Setup
- [x] F1 Auth
- [x] F2 Dashboard / Grammatik / Vokabeln
- [x] F3 Review + Exercises
- [ ] F4 KI-Chat UI (später)
