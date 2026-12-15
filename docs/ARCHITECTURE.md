# AGRI-SCAN-AI Architecture

A **pnpm workspace** monorepo grouped by responsibility: `frontend/web`, `frontend/mobile`, `backend/spring` (active Spring Boot API), `backend/api` (legacy NestJS API, not in the default runtime), and `chatbot` (FastAPI VLM/RAG). `@agri-scan/shared` contains client schemas and utilities.

```text
frontend/          Web and mobile clients
backend/           Product APIs (Spring Boot active; NestJS legacy)
chatbot/           Vision, VLM, and RAG endpoints
packages/          Shared database and TypeScript packages
infra/             Docker Compose configuration
scripts/           Local development helpers
```

## Overall diagram

```
        ┌────────────┐        ┌────────────┐
        │   web      │        │   mobile   │
        │ (Next.js)  │        │ (Expo RN)  │
        └─────┬──────┘        └─────┬──────┘
              │  HTTPS (REST /api)  │
              └──────────┬──────────┘
                         ▼
                 ┌───────────────┐        ┌───────────────┐
                 │ Spring Boot   │◀──────▶│ PostgreSQL    │
                 │ API /api      │        │ JPA entities  │
                 └──────┬────────┘        └───────────────┘
                        │ HTTP
                        ▼
                 ┌──────────────┐
                 │ ai-service   │
                 │   FastAPI    │
                 └──────────────┘
```

## Boundaries & dependencies
| Component | Depends on | Provides |
|-----------|------------|----------|
| frontend/web, frontend/mobile | Spring API (REST) | UI |
| backend/spring | PostgreSQL, chatbot (AI routes only) | REST `/api`, auth, plants, products, orders, scans |
| chatbot | model weights, Chroma, VLM | `/predict`, `/chat` |
| @agri-scan/shared | — | zod schemas, utils (used by web/mobile) |

## Infrastructure (dev)
`infra/docker-compose/docker-compose.yml`: `postgres`, `ai-service`, Spring `backend`, and `web` on `agri-net`; volumes `asa-postgres-data` and `asa-upload-data`. The AI service uses Gemini API; its key is supplied only through `chatbot/.env`.

The legacy NestJS API still contains MongoDB-backed modules for admin reports,
feedback, weather, garden tracking, and chat sessions. Those routes are not
started by the default stack and need porting before the legacy API can be
removed. The PostgreSQL setup starts with a fresh database; no MongoDB data
migration is included.

## Technical debt

**Resolved (Phase B, 2026-07-10):**
- ✅ Fixed `ai-service/requirements.txt` (added google-genai + torch/torchvision/numpy; removed redundant deps).
- ✅ Switched `ai-service/.env.example` to Gemini (`GOOGLE_API_KEY`).
- ✅ Removed dead code `ai/worker.py`, `ai/main_backup.py`.
- ✅ `/predict` fixed the `_label` key → `yolo_label`.
- ✅ Build order: added `pnpm build` / `build:packages` / `build:backend` at the root (building backend/web individually used to fail because `@agri-scan/*` was not built yet).
- ✅ Web: restored `MOCK_PLANTS` (an orphaned import broke `next build`).
- ✅ Backend: 3 scaffold specs failed due to missing DI mocks → provided mock providers, 4/4 pass.
- ✅ `order.schema.ts`: removed the duplicate `orderStatus` index (Mongoose warning).

- ✅ Backend lint: **334 → 0** (fixed at the root, without disabling rules). Added `common/types/authenticated-request.ts` + `common/utils/error.util.ts`; typed DTO/axios/`req.user`; completed timestamps in schemas; removed `as any`. Added `pnpm --filter backend lint` to the quality gate.

**Remaining (proposed):**
- FastAPI `on_event("startup")` is deprecated → should use `lifespan`.
- Backend CORS defaults to localhost; set `WEB_ORIGIN` for production.
- The My Garden catalog (`MOCK_PLANTS`) is currently static data — should be sourced from `plant.service`/backend.
