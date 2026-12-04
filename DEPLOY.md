# Run Agri-Scan AI locally

## Run the complete app on your Mac

The default local stack uses Docker Compose for MongoDB, Redis, RabbitMQ,
Mailpit, Ollama, the NestJS API, the FastAPI AI service, and the Next.js web app.
Ollama runs on CPU inside Docker Desktop. The default vision and chat model is
`qwen2.5vl:3b`.

1. Install and start Docker Desktop.
2. From the repository root, run:

   ```bash
   pnpm local:up
   ```

   This creates `.env` from `.env.example`, builds the services, and downloads
   the Ollama model on the first run. The first build/model download can take a
   while.
3. Open:
   - Web: <http://localhost:3000>
   - API: <http://localhost:4000/api>
   - Mailpit inbox for local OTP messages: <http://localhost:8025>

Stop the stack with `pnpm local:down`; inspect logs with `pnpm local:logs`.
Local `.env` values and data volumes are for development only.

Ollama vision models can read images; the app sends uploaded photos to the
configured vision model.

Vision output is an estimate from a general purpose model. Its confidence value
is not calibrated like the project's separately trained ViT-MoE checkpoint.
To use that checkpoint instead, install `apps/ai-service/requirements-vit.txt`,
add `vit_moe_best.pth` and `class_to_idx.json` under `apps/ai-service/models/`,
and set `AI_VISION_PROVIDER=vit_moe`.
