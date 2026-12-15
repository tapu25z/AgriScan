# Run Agri-Scan AI locally

## Run the complete app on your Mac

The default local stack uses Docker Compose for PostgreSQL, the Spring Boot API,
the FastAPI AI service, and the Next.js web app. Vision and chat requests go to
the Gemini Developer API; no local model download or GPU is needed.

1. Install and start Docker Desktop.
2. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/api-keys).
3. Copy the AI service environment template and add the key:

   ```bash
   cp chatbot/.env.example chatbot/.env
   # Set GEMINI_API_KEY in chatbot/.env
   ```

4. From the repository root, run:

   ```bash
   pnpm local:up
   ```

   This creates `.env` from `.env.example` if needed and builds the services.
   The Gemini key is read only by the AI service from `chatbot/.env`.
5. Open:
   - Web: <http://localhost:3001>
   - API: <http://localhost:4000/api>

Stop the stack with `pnpm local:down`; inspect logs with `pnpm local:logs`.
Local `.env` values and data volumes are for development only. Free-tier model
access and quotas depend on the Google AI Studio project. Free-tier requests may
be used to improve Google products, so avoid sending personal or sensitive images.

The AI service sends uploaded plant photos to the configured Gemini vision model.

Vision output is an estimate from a general purpose model. Its confidence value
is not calibrated like the project's separately trained ViT-MoE checkpoint.
To use that checkpoint instead, install `chatbot/requirements-vit.txt`,
add `vit_moe_best.pth` and `class_to_idx.json` under `chatbot/models/`,
and set `AI_VISION_PROVIDER=vit_moe`.

## Cloud deployment (Vercel + Render + Supabase)

The repository is prepared for this split:

- `frontend/web` is the Vercel Next.js project.
- `agri-scan-api` is the Spring Boot API on Render.
- `agri-scan-ai` is the FastAPI/Gemini service on Render.
- Supabase provides PostgreSQL and the `plant-images` Storage bucket.

### 1. Prepare Supabase

Create a Supabase project and run [`infra/supabase/storage-bucket.sql`](infra/supabase/storage-bucket.sql)
in its SQL Editor. This creates a **public** image bucket to match the app's
existing public image links. The service-role key is only used by Spring Boot;
never add it to Vercel or browser environment variables.

Use the Supabase **Session pooler** connection details for Render if its network
cannot reach the project's IPv6 direct endpoint. Set `DB_URL` in JDBC form, for
example `jdbc:postgresql://<pooler-host>:5432/postgres?sslmode=require`, and use
the matching pooler username/password. Existing local database rows are not
copied automatically; this setup creates/updates the schema in Supabase.

### 2. Deploy the Render services

Create a Render Blueprint from this repository and select `render.yaml`. Render
automatically generates the JWT secret and a shared internal key for the AI and
Spring services. Set the remaining values marked `sync: false` in Render's
dashboard:

- AI service: `GEMINI_API_KEY`.
- Spring API: Supabase `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `SUPABASE_URL`,
  and `SUPABASE_SERVICE_ROLE_KEY`.
- Spring's `AI_SERVICE_URL` and `PUBLIC_API_URL` automatically follow the
  Render service URLs.
- Set Spring's `WEB_ORIGIN` after Vercel creates the web URL.

`DDL_AUTO=update` is set so a new Supabase project can initialize the current
JPA schema. For a production release, replace this with versioned database
migrations and `DDL_AUTO=validate`.

### 3. Deploy the Vercel web app

Create a Vercel project for this monorepo with Root Directory `frontend/web`.
Enable access to workspace files outside that directory. `vercel.json` builds
the shared workspace package before Next.js. Set `NEXT_PUBLIC_API_URL` to the
Spring API's public URL, then deploy. Copy the resulting Vercel origin into
Render's `WEB_ORIGIN` and redeploy the Spring API.

The Render Blueprint uses free instances for the initial demo. They sleep when
idle, so the first request may take about a minute to wake up. Uploaded images
now go to Supabase Storage when its server-only settings are present; local
development can continue using `uploads/`.
