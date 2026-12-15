#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$repo_root"

compose_file="infra/docker-compose/docker-compose.yml"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker chưa được cài. Hãy cài và mở Docker Desktop, rồi chạy lại pnpm local:up."
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  echo "Docker Desktop chưa khởi động. Hãy mở Docker Desktop, rồi chạy lại pnpm local:up."
  exit 1
fi

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Đã tạo .env từ .env.example với cấu hình local."
fi

if [ ! -f chatbot/.env ]; then
  cp chatbot/.env.example chatbot/.env
  echo "Đã tạo chatbot/.env. Thêm GEMINI_API_KEY trước khi chạy lại."
  echo "Tạo API key tại: https://aistudio.google.com/api-keys"
  exit 1
fi

if ! grep -Eq '^GEMINI_API_KEY=.{10,}$' chatbot/.env; then
  echo "Thiếu GEMINI_API_KEY trong chatbot/.env."
  echo "Tạo API key tại https://aistudio.google.com/api-keys rồi thêm vào chatbot/.env."
  exit 1
fi

docker compose -f "$compose_file" up --build -d

echo
echo "Agri-Scan AI đã khởi động:"
echo "  Web:       http://localhost:3001"
echo "  API:       http://localhost:4000/api"
echo "  PostgreSQL: localhost:5433"
echo "  AI service: http://localhost:8000 (Gemini API)"
