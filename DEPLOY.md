# Deploy Agri-Scan AI

## Web demo on Vercel Free

This repository is a pnpm monorepo. The Vercel configuration in `apps/web/vercel.json` builds the web app and its shared workspace package.

1. In Vercel, choose **Add New → Project** and import `tapu25z/AGRI-SCAN-AI` from GitHub.
2. Set **Root Directory** to `apps/web` and keep the **Next.js** framework preset.
3. Make sure **Include source files outside of the Root Directory** is enabled. Vercel uses the root `pnpm-workspace.yaml` and `packages/shared` during the build.
4. Keep the detected install command. The build command is read from `apps/web/vercel.json`.
5. Deploy.

The deployed frontend can render without environment variables, but API-backed features need a separately deployed backend. Set `NEXT_PUBLIC_API_URL` in the Vercel project to the public base URL of the NestJS backend, for example `https://api.example.com` (no `/api` suffix). Redeploy after adding it.

## Full application

Vercel hosts the Next.js frontend. The NestJS API, FastAPI AI service, MongoDB, Redis, and RabbitMQ need separate hosting. The AI service also needs model files under `apps/ai-service/models/` and an `ANTHROPIC_API_KEY`; those files and credentials are not included in this repository.

For the backend, configure `WEB_ORIGIN` with the deployed frontend origin so browser requests pass CORS, then set the service URLs and credentials from `apps/backend/.env.example` and `apps/ai-service/.env.example` in the hosting provider's secret settings. Do not commit real `.env` files or API keys.

## Local Docker Compose

The existing Compose stack is for local development. It exposes internal services and uses local model files, so it is not a production-ready public deployment by itself. For a fully hosted demo, deploy the services separately and use their private connection URLs wherever possible.
