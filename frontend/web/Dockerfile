FROM node:20-alpine AS builder

RUN corepack enable && corepack prepare pnpm@9.15.9 --activate
WORKDIR /app

COPY . .
ENV CI=true
RUN pnpm install --frozen-lockfile

ENV NODE_OPTIONS="--max-old-space-size=4096"

ARG NEXT_PUBLIC_API_URL=http://localhost:4000
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

# Build the workspace package once before Next.js.
RUN pnpm --filter @agri-scan/shared build
# Build Web Frontend
RUN pnpm --filter web build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
# Thêm dòng này vào để pnpm chạy tự động, không hỏi han


# Copy các file cần thiết từ standalone build của Next.js
COPY --from=builder /app/frontend/web/public ./frontend/web/public
COPY --from=builder /app/frontend/web/.next/standalone ./
COPY --from=builder /app/frontend/web/.next/static ./frontend/web/.next/static

EXPOSE 3000

# File server.js được Next.js tự động tạo ra khi bật output: 'standalone'
CMD ["node", "frontend/web/server.js"]
