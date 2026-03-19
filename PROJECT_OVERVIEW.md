# Project Overview

## Current version

The project is currently structured as an API-first Chrome extension plus Python backend for SOP suggestions.

### What the extension does now

- Captures Jira Service Management `Summary` and `Description`.
- Shows a floating helper panel with live text and counters.
- Pings the backend to confirm connectivity.
- Sends text to the backend `/suggest` endpoint so suggestion logic can be added centrally.

### What the backend does now

- Hosts a small FastAPI app.
- Exposes `/ping` and `/suggest`.
- Keeps the code organized into modules for config, schemas, and services.

## Architecture used

This project uses a layered architecture with a thin client and smart backend.

### Layers

- Browser layer: Chrome extension UI and field capture.
- API layer: FastAPI routes.
- Service layer: Confluence ingestion, embeddings, and search.
- Data layer: vector store or `pgvector`.

## Why this structure is good

- Browser code stays small and easier to maintain.
- Backend can evolve independently from the extension.
- Confluence search can be added without rewriting the Chrome extension.
- Search engine or vector DB can be swapped later with minimal impact.

## Future backend suggestions

### 1. Confluence ingestion

Create a sync job that fetches SOP pages from Confluence, cleans the content, and splits it into chunks.

### 2. Embedding generation

Generate embeddings for each chunk using a local or hosted embedding model.

### 3. Vector search

Store embeddings in `pgvector` or a vector database and search with the Jira summary/description text.

### 4. Suggestion ranking

Return the top 3 to 5 matches with title, score, excerpt, and page link.

### 5. Feedback loop

Track which suggestions are clicked so the ranking can improve later.

## Short term plan

1. Finish Confluence sync.
2. Implement real semantic search.
3. Render suggestions in the extension UI.
4. Add feedback tracking.

