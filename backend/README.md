# SOP Suggestion API - FastAPI Backend

Backend for the SOP Suggestion Helper Chrome extension.

## Setup

```bash
cd backend
pip install -r requirements.txt
```

## Run

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

- API: http://localhost:8000
- Docs: http://localhost:8000/docs

## Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/ping` | GET | Health check - returns `{"response": "pong"}` |
| `/` | GET | API info |

## Chrome Extension

The extension is configured to use `http://localhost:8000` by default. Change `API_BASE_URL` in `content.js` for production.
