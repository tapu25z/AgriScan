import os
import hmac

from dotenv import load_dotenv
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from ai.endpoints import chat, plant_garden, predict
from ai.state import set_vector_db

load_dotenv()

app = FastAPI(title="Agri-Scan AI Service")
_service_key = os.environ.get("AI_SERVICE_API_KEY", "").strip()
_require_service_key = os.environ.get("REQUIRE_AI_SERVICE_API_KEY", "false").strip().lower() in {
    "1", "true", "yes",
}

if _require_service_key and not _service_key:
    raise RuntimeError("AI_SERVICE_API_KEY must be set when REQUIRE_AI_SERVICE_API_KEY is enabled")


@app.middleware("http")
async def protect_ai_endpoints(request: Request, call_next):
    if _service_key and request.url.path != "/":
        supplied_key = request.headers.get("X-AI-Service-Key", "")
        if not hmac.compare_digest(supplied_key, _service_key):
            return JSONResponse(status_code=401, content={"detail": "Unauthorized"})
    return await call_next(request)


@app.on_event("startup")
def startup_event():
    if os.environ.get("AI_VISION_PROVIDER", "gemini").strip().lower() == "vit_moe":
        try:
            from ai.model import load_yolo

            load_yolo()
            print("[startup] ViT-MoE loaded successfully.")
        except Exception as e:
            print("[startup] ViT-MoE load error:", e)

    # RAG is optional. Gemini can answer directly when no local knowledge base is configured.
    if os.environ.get("RAG_ENABLED", "false").strip().lower() not in {"1", "true", "yes"}:
        print("[startup] RAG disabled; using the configured LLM directly.")
        set_vector_db(None)
        return

    try:
        from ai.rag import init_vector_db

        set_vector_db(init_vector_db())
        print("[startup] Vector DB initialized successfully.")
    except Exception as e:
        print("[startup] Vector DB init error:", e)
        set_vector_db(None)


@app.get("/")
def home():
    return {"status": "ok", "service": "agri-scan-ai"}


app.include_router(predict.router)
app.include_router(chat.router)
app.include_router(plant_garden.router)
