# Legacy NestJS API

This API still uses MongoDB/Mongoose and is kept temporarily while the remaining
routes are ported. It is not used by `pnpm local:up`, `pnpm dev:all`, or the
default Docker Compose stack. The active API is `backend/spring`, backed by
PostgreSQL.

Do not start this service on port 4000 alongside the Spring API.
