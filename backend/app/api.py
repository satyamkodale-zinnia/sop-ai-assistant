from fastapi import APIRouter

from app.schemas.suggestion import SuggestionRequest, SuggestionResponse
from app.services.search import search_sops

router = APIRouter()


@router.get("/ping")
async def ping() -> dict[str, str]:
    return {"response": "pong", "status": "ok"}


@router.get("/")
async def root() -> dict[str, object]:
    return {
        "service": "SOP Suggestion API",
        "version": "1.0.0",
        "endpoints": ["/ping", "/suggest", "/docs"],
    }


@router.post("/suggest", response_model=SuggestionResponse)
async def suggest(payload: SuggestionRequest) -> SuggestionResponse:
    query_parts = [payload.summary.strip(), payload.description.strip()]
    query = " ".join(part for part in query_parts if part).strip()
    suggestions = search_sops(query)
    return SuggestionResponse(query=query, suggestions=suggestions)

