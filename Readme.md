# 🐾 Adopt-Pet

**This is a development project.** It is not production-ready. Data is stored in-memory and resets on server restart. Authentication is basic and not suitable for real-world use.

A full-stack pet adoption app. Browse available pets, register an account, and adopt your perfect companion!

---

## Features

- 🐶 **Browse Pets** — view all available pets with photos and details
- 🔍 **Pet Details** — see full info for each pet including species, description and adoption status
- 📝 **Register** — create an account to start adopting
- 🔐 **Login** — log in to your existing account
- 🏠 **My Pets** — view all the pets you have adopted
- ❤️ **Adopt a Pet** — adopt available pets with a single click

---

## Project Structure

```
adopt-pet/
├── server/        # Python FastAPI backend
└── ui/
    └── pet-ui/    # React + Vite + TypeScript frontend
```

---

## Backend (Python / FastAPI)

### Tech Stack

- Python 3.14
- FastAPI
- Uvicorn
- Passlib + Argon2 (password hashing)
- In-memory storage (no database)

### Getting Started

```bash
cd server
```

Create and activate a virtual environment:

```bash
python -m venv .venv
source .venv/bin/activate  # on Windows: .venv\Scripts\activate
```

Install dependencies:

```bash
make install
# or
pip install -r requirements.txt
```

Run the server:

```bash
make run
# or
uvicorn app.app:app --reload
```

The server runs at `http://localhost:8000`.

### API Endpoints

| Method | Endpoint          | Description                |
| ------ | ----------------- | -------------------------- |
| GET    | `/pets`           | Get all pets               |
| GET    | `/pets/:id`       | Get pet by ID              |
| POST   | `/pets/:id/adopt` | Adopt a pet                |
| POST   | `/auth/register`  | Register a new user        |
| POST   | `/auth/login`     | Login                      |
| GET    | `/user/:id/pets`  | Get pets adopted by a user |

---

## Frontend (React / Vite / TypeScript)

### Tech Stack

- React 18
- TypeScript
- Vite
- Material UI (MUI)
- React Router DOM
- Axios

### Getting Started

```bash
cd ui/pet-ui
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in `ui/pet-ui`:

```dotenv
VITE_SERVER_URL=http://localhost
VITE_SERVER_PORT=8000
```

Run the app:

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

### Pages

| Path             | Description                        |
| ---------------- | ---------------------------------- |
| `/`              | Home — browse all pets             |
| `/pets/:id`      | Pet details and adopt button       |
| `/auth/register` | Register page                      |
| `/auth/login`    | Login page                         |
| `/user`          | User profile                       |
| `/user/myPets`   | Pets adopted by the logged-in user |

---

## ⚠️ Dev Limitations

- **No database** — all data is stored in memory and lost on server restart
- **No JWT** — authentication is session-based via React Context only
- **No HTTPS** — runs on HTTP locally
- **Passwords** are hashed but auth is still minimal
- **Not deployed** — local development only
