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

model="$(sed -n 's/^OLLAMA_MODEL=//p' .env | head -n 1)"
model="${model:-qwen2.5vl:3b}"

docker compose -f "$compose_file" up --build -d
ollama_ready=false
for _attempt in {1..60}; do
  if docker compose -f "$compose_file" exec -T ollama ollama list >/dev/null 2>&1; then
    ollama_ready=true
    break
  fi
  sleep 2
done

if [ "$ollama_ready" != true ]; then
  echo "Ollama container chưa sẵn sàng. Kiểm tra bằng: pnpm local:logs"
  exit 1
fi

echo "Đang tải model Ollama: $model"
docker compose -f "$compose_file" exec -T ollama ollama pull "$model"

echo
echo "Agri-Scan AI đã khởi động:"
echo "  Web:       http://localhost:3000"
echo "  API:       http://localhost:4000/api"
echo "  Ollama:    http://localhost:11434"
echo "  Mail inbox http://localhost:8025 (mã OTP local)"
