import io
import asyncio
import os
import traceback

from fastapi import APIRouter, File, UploadFile
from PIL import Image

from ai.schemas import PredictResp

router = APIRouter()


@router.post("/predict", response_model=PredictResp)
async def predict_endpoint(file: UploadFile = File(...)):
    """
    Chỉ nhận diện ảnh và trả về label + confidence.
    """
    try:
        contents = await file.read()
        pil = Image.open(io.BytesIO(contents))

        # Rotate photos from mobile cameras before sending them to vision.
        from PIL import ImageOps

        pil = ImageOps.exif_transpose(pil)
        pil = pil.convert("RGB")

        vision_provider = os.environ.get("AI_VISION_PROVIDER", "gemini").strip().lower()
        if vision_provider == "gemini":
            from ai.gemini_client import classify_plant_image

            pred = await asyncio.to_thread(classify_plant_image, pil)
        elif vision_provider == "ollama":
            from ai.ollama_client import classify_plant_image

            pred = await asyncio.to_thread(classify_plant_image, pil)
        elif vision_provider == "vit_moe":
            from ai.model import predict_pil_image

            pred = await asyncio.to_thread(
                predict_pil_image, pil, conf_threshold=0.0, top_k=3
            )
        else:
            raise RuntimeError(
                "AI_VISION_PROVIDER phải là 'gemini', 'ollama' hoặc 'vit_moe'."
            )
        top = pred.get("top", {})
        yolo_label = top.get("label")
        confidence = float(top.get("confidence", 0.0))

        if not yolo_label or yolo_label == "unknown":
            return {
                "success": False,
                "yolo_label": yolo_label,
                "confidence": confidence,
                "error": "Không nhận diện được ảnh. Hãy chụp rõ phần lá lúa.",
            }

        return {
            "success": True,
            "yolo_label": yolo_label,
            "confidence": confidence,
            "answer": pred.get("explanation"),
        }
    except Exception as e:
        traceback.print_exc()
        return {"success": False, "error": str(e)}
