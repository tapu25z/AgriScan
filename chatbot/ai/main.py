import os

from dotenv import load_dotenv
from fastapi import FastAPI

from ai.endpoints import chat, plant_garden, predict
from ai.state import set_vector_db

load_dotenv()

app = FastAPI(title="Agri-Scan AI Service")


@app.on_event("startup")
def startup_event():
    if os.environ.get("AI_VISION_PROVIDER", "ollama").strip().lower() == "vit_moe":
        try:
            from ai.model import load_yolo

            load_yolo()
            print("[startup] ViT-MoE loaded successfully.")
        except Exception as e:
            print("[startup] ViT-MoE load error:", e)

    # RAG is optional. The local Ollama setup can run without downloading
    # embeddings or a separate knowledge-base dataset.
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
