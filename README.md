# Hexaware Lumino

A full-stack Learning Management System (LMS) built with **FastAPI** (backend) and **React + Vite** (frontend).

---

## Project Structure

```
hexaware-lumino/
├── backend/          # FastAPI + SQLAlchemy + SQLite
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models/
│   │   ├── routers/
│   │   └── schemas/
│   └── requirements.txt
└── frontend/         # React + Vite + Tailwind CSS
    ├── src/
    │   ├── App.jsx
    │   ├── context/
    │   ├── components/
    │   ├── pages/
    │   └── lib/
    └── package.json
```

---

## Backend Setup

### Prerequisites
- Python 3.11+

### Steps

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# (Optional) Create a .env file to override defaults
# DATABASE_URL=sqlite:///./lumino.db
# SECRET_KEY=your-secret-key-here

# Run the development server
uvicorn app.main:app --reload --port 8000
```

API will be available at: http://localhost:8000  
Interactive docs: http://localhost:8000/docs

---

## Frontend Setup

### Prerequisites
- Node.js 18+

### Steps

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

App will be available at: http://localhost:5173

---

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /auth/register | No | Register new user |
| POST | /auth/login | No | Login (returns JWT) |
| GET | /auth/me | Yes | Get current user |
| GET | /courses/ | No | List all courses |
| GET | /courses/{id} | No | Get course by ID |
| POST | /courses/ | Yes (instructor) | Create course |
| PUT | /courses/{id} | Yes (instructor/admin) | Update course |
| DELETE | /courses/{id} | Yes (instructor/admin) | Delete course |
| POST | /courses/{id}/enroll | Yes | Enroll in course |
| GET | /courses/my/enrollments | Yes | My enrollments |
| GET | /profile/ | Yes | Get profile |
| PUT | /profile/ | Yes | Update profile |

---

## Frontend Routes

| Path | Access | Description |
|------|--------|-------------|
| / | Public | Landing page |
| /login | Public | Login form |
| /register | Public | Registration form |
| /courses | Public | Course catalog |
| /courses/:id | Public | Course detail + enroll |
| /dashboard | Auth required | User dashboard |
| /profile | Auth required | Edit profile |

---

## Tech Stack

**Backend**
- FastAPI 0.115
- SQLAlchemy 2.0 (SQLite)
- Pydantic v2
- python-jose (JWT)
- passlib + bcrypt (password hashing)

**Frontend**
- React 19 + Vite
- React Router v6
- Axios (with JWT interceptor)
- Tailwind CSS v4
