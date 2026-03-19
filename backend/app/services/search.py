from app.schemas.suggestion import SuggestionItem


def search_sops(query: str) -> list[SuggestionItem]:
    query = query.strip()
    if not query:
        return []

    return [
        SuggestionItem(
            title="Sample SOP Match",
            excerpt="Placeholder suggestion. Replace with vector search over Confluence chunks.",
            score=0.99,
            source="mock",
            page_url=None,
        )
    ]

