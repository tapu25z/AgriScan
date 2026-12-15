# Spring Boot API

The active backend uses PostgreSQL. The legacy NestJS/MongoDB API is not part of the local runtime.

## Run locally without Docker

Install Java 21+, Maven, PostgreSQL 18+, Python 3.11+, and Ollama on the host. Create the local database, then start PostgreSQL and Ollama using their native service commands. For AI image and chat routes, run `ollama pull qwen2.5vl:3b`, create a Python virtual environment in `chatbot`, install `requirements.txt`, then run `python -m uvicorn ai.main:app --reload --port 8000` from that directory.

```sh
createdb agriscan
cp backend/spring/.env.spring.example .env.spring
# Set DB_USERNAME, DB_PASSWORD, and JWT_SECRET in .env.spring.
mvn -f backend/spring/pom.xml spring-boot:run
```

The API listens on `http://localhost:4000`, matching the web app's default API URL. Registration creates the account immediately; users can sign in after submitting the form. The web app listens on `http://localhost:3001`; run `pnpm dev:web` in a separate terminal.

## Current API coverage

- Direct email/password registration, login, JWT access and rotating refresh tokens, profile, logout, and plan upgrade.
- PostgreSQL entities and REST endpoints for plants, products, orders, and scan history.
- Order creation and stock updates run inside a PostgreSQL transaction.
- Image prediction and chat call the existing Python AI service directly over HTTP, without Redis or RabbitMQ.

OAuth, password recovery, admin reports/feedback, weather, garden tracking, and persisted chat sessions are not yet available in this backend. MongoDB data migration is not configured; the local setup starts a fresh PostgreSQL database.
