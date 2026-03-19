from pydantic import BaseModel, Field


class SuggestionRequest(BaseModel):
    summary: str = Field(default="", description="Jira summary text")
    description: str = Field(default="", description="Jira description text")


class SuggestionItem(BaseModel):
    title: str
    excerpt: str
    score: float = 0.0
    source: str = "confluence"
    page_url: str | None = None


class SuggestionResponse(BaseModel):
    query: str
    suggestions: list[SuggestionItem]

