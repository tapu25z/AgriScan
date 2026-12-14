# Spring Boot API migration

This API is being ported from the NestJS/MongoDB service. The existing NestJS backend remains available while the route set is migrated; do not run both APIs on port 4000 at the same time.

## Run locally without Docker

Install Java 21+, Maven, PostgreSQL 18+, Python 3.11+, and Ollama on the host. Create the local database, then start PostgreSQL and Ollama using their native service commands. For AI image and chat routes, run `ollama pull qwen2.5vl:3b`, create a Python virtual environment in `apps/ai-service`, install `requirements.txt`, then run `python -m uvicorn ai.main:app --reload --port 8000` from that directory.

```sh
createdb agriscan
cp apps/backend-spring/.env.spring.example .env.spring
# Edit DB_USERNAME, DB_PASSWORD, and JWT_SECRET in .env.spring.
mvn -f apps/backend-spring/pom.xml spring-boot:run
```

The API listens on `http://localhost:4000`, matching the web app's default API URL. Local registration OTPs are printed in the API terminal while `AUTH_LOG_OTP=true`; set it to `false` outside local development. For the frontend, run `pnpm dev:web` in a separate terminal.

## Ported in this initial slice

- Local OTP registration, login, JWT access and rotating refresh tokens, profile, logout, and plan upgrade.
- PostgreSQL entities and REST endpoints for plants, products, orders, and scan history.
- Order creation and stock updates run inside a PostgreSQL transaction.
- Image prediction and chat call the existing Python AI service directly over HTTP, without Redis or RabbitMQ.

OAuth, password recovery, admin reports/feedback, weather, garden tracking, persisted chat sessions, and a production data migration from MongoDB still need to be ported before switching the main setup to this API. Until then, the existing NestJS quickstart remains the feature-complete path.
