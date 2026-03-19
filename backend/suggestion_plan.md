# SOP Suggestion Backend Plan

## Goal

Build a backend that returns relevant SOP suggestions when ops users type Jira summary and description in the Zinnia Service Desk portal.

The backend should use Confluence pages as the source of truth and avoid depending on an OpenAI chat/completion API for the core product.

## High-level flow

1. Sync Confluence pages into the backend.
2. Clean and chunk the page content into smaller searchable pieces.
3. Convert each chunk into embeddings.
4. Store embeddings in a vector database or `pgvector`.
5. When Jira summary/description is sent from the extension, run a similarity search.
6. Return the top matching SOP snippets back to the extension.

## Recommended architecture

```mermaid
flowchart LR
  jira[JiraPortal] --> ext[ChromeExtension]
  ext --> api[BackendAPI]
  api --> ingest[ConfluenceIngestion]
  ingest --> chunk[Chunking]
  chunk --> embed[EmbeddingGeneration]
  embed --> vector[VectorStore]
  ext --> api
  api --> search[VectorSearch]
  search --> vector
  vector --> api
  api --> ext
```

## Backend modules

- `backend/app/main.py` for app startup.
- `backend/app/api.py` for HTTP routes.
- `backend/app/schemas/` for request and response models.
- `backend/app/services/confluence.py` for syncing Confluence pages.
- `backend/app/services/embeddings.py` for embedding generation.
- `backend/app/services/search.py` for vector retrieval.
- `backend/app/core/config.py` for settings and environment variables.

## API contract

### `GET /ping`

Used by the extension to check backend connectivity.

### `POST /suggest`

Input:

- `summary`
- `description`

Output:

- `query`
- `suggestions[]` with title, excerpt, score, and optional page URL

## Vector search strategy

### Option 1: `pgvector`

Best for a small or medium internal project.

- Easy to manage if PostgreSQL already exists.
- Lower operational complexity.
- Good for early production use.

### Option 2: Managed vector DB

Useful if the data grows or search needs scale.

- Pinecone
- Weaviate
- Qdrant

## Embedding strategy

The long-term plan does not need OpenAI chat models.

Possible options:

- Local/open-source embeddings for full control.
- A lightweight embedding provider if the team wants faster setup.

For the MVP, embeddings are mainly needed to represent Confluence chunks and Jira request text in the same semantic space.

## Why this design helps

- Keeps the Chrome extension thin.
- Centralizes SOP logic in one backend.
- Makes Confluence the source of truth.
- Allows the search engine to change later without changing the extension.
- Supports both auto-suggestions while typing and manual lookup from the popup.

## Next implementation steps

1. Add a Confluence sync job.
2. Add text chunking for pages.
3. Add embedding generation.
4. Add vector storage.
5. Replace the mock `search_sops()` with real similarity search.
6. Render suggestions in the extension UI.

