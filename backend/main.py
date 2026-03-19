from app.main import app

"""
SOP Suggestion Helper - FastAPI Backend
Backend for Chrome extension to process summary/description and suggest SOPs.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="SOP Suggestion API",
    description="Backend for ops team SOP suggestions from Jira summary/description",
    version="1.0.0",
)

# CORS - allow Chrome extension and local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For dev; restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/ping")
async def ping():
    """Health check / connectivity test. Returns pong."""
    return {"response": "pong", "status": "ok"}


@app.get("/")
async def root():
    """API root - basic info."""
    return {
        "service": "SOP Suggestion API",
        "version": "1.0.0",
        "endpoints": ["/ping", "/docs"],
    }
