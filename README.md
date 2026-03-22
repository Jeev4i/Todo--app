# Todo App

A simple full-stack todo app built with FastAPI and React.

## Tech stack

- **Backend** — FastAPI, SQLite, SQLAlchemy
- **Frontend** — React, Vite

## Features

- Add todos
- Mark todos as complete
- Delete todos

## Running locally

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

API runs at `http://localhost:8000`
Docs at `http://localhost:8000/docs`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`

## Author

**Jeev4i** — [github.com/Jeev4i](https://github.com/Jeev4i)
