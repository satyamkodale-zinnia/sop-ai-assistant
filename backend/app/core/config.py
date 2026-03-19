from pydantic import BaseModel, Field


class Settings(BaseModel):
    app_name: str = "SOP Suggestion API"
    app_version: str = "1.0.0"
    cors_allow_origins: list[str] = Field(default_factory=lambda: ["*"])
    default_score_threshold: float = 0.0


settings = Settings()

