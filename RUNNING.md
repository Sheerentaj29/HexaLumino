# Running Hexaware Lumino Locally

## Prerequisites
- Python 3.11+
- Node.js 18+
- Git

---

## Backend (FastAPI)

```bash
cd hexaware-lumino/backend

# 1. Create and activate virtual environment
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS/Linux

# 2. Install dependencies
pip install -r requirements.txt

# 3. Copy environment file
copy .env.example .env         # Windows
# cp .env.example .env         # macOS/Linux

# 4. Seed the database with courses and instructor
python -m app.utils.seed

# 5. Start the server
uvicorn app.main:app --reload --port 8000
```

Backend runs at: http://localhost:8000  
API docs (Swagger): http://localhost:8000/docs

---

## Frontend (React + Vite)

Open a **new terminal**:

```bash
cd hexaware-lumino/frontend

# 1. Install dependencies
npm install

# 2. Copy environment file
copy .env.example .env.local   # Windows
# cp .env.example .env.local   # macOS/Linux

# 3. Start the dev server
npm run dev
```

Frontend runs at: http://localhost:5173

---

## Demo Accounts

After running the seed script:

| Role       | Email                    | Password   |
|------------|--------------------------|------------|
| Instructor | instructor@lumino.com    | Lumino@123 |

Register a student account via the app's Register screen.

### OTP for testing
The demo OTP is always **`1234`** (set via `demo_otp` in config).

---

## Full User Flow

1. Open http://localhost:5173
2. Splash → Onboarding → "Get Started" → Auth Gateway
3. Register a new account → verify email → login
4. Complete profile setup (FillProfile → CreatePin → SetFingerprint → Congratulations)
5. Browse courses at `/courses`, enroll in one
6. View Home page — streak widget, continue learning cards
7. Log activity at `/streaks` → watch streak counter update
8. After completing a course, visit `/my-courses/{id}/certificate` to download the certificate

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `ModuleNotFoundError: email_validator` | `pip install "pydantic[email]==2.9.2"` |
| `bcrypt` crash with passlib | `pip install bcrypt==4.0.1` |
| CORS errors in browser | Ensure backend is on port 8000 and `VITE_API_URL=http://localhost:8000` in `.env.local` |
| Blank page after login | Check browser console; confirm `/auth/login` returns `{ access_token, user }` |
| Certificate download fails | Ensure course enrollment exists; check `/docs` → `GET /courses/{id}/certificate` |
