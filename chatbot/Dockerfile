FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy toàn bộ mã nguồn AI vào
COPY . .

EXPOSE 10000

CMD ["sh", "-c", "uvicorn ai.main:app --host 0.0.0.0 --port ${PORT:-10000}"]
