"""HTTP helpers for a locally running Ollama server."""

import base64
import io
import json
import os
import re
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from PIL import Image, ImageOps

DEFAULT_PLANT_LABELS = [
    "Bacterial Leaf Blight",
    "Brown Spot",
    "Leaf Blast",
    "Leaf Scald",
    "Narrow Brown Spot",
    "Neck Blast",
    "Rice Hispa",
    "Sheath Blight",
    "Healthy Rice Leaf",
]


def _post_chat(payload: dict) -> str:
    base_url = os.environ.get("OLLAMA_BASE_URL", "http://localhost:11434").rstrip("/")
    request = Request(
        f"{base_url}/api/chat",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    timeout = float(os.environ.get("OLLAMA_TIMEOUT_SECONDS", "180"))

    try:
        with urlopen(request, timeout=timeout) as response:
            body = json.loads(response.read().decode("utf-8"))
    except HTTPError as exc:
        details = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Ollama trả HTTP {exc.code}: {details}") from exc
    except URLError as exc:
        raise RuntimeError(
            "Không kết nối được Ollama. Hãy mở Ollama và kiểm tra OLLAMA_BASE_URL."
        ) from exc

    message = body.get("message") or {}
    content = message.get("content")
    if not isinstance(content, str) or not content.strip():
        raise RuntimeError("Ollama trả về câu trả lời rỗng.")
    return content.strip()


def ollama_chat(
    prompt: str,
    *,
    system_prompt: str = None,
    model: str = None,
    image_b64: str = None,
    json_mode: bool = False,
) -> str:
    messages = []
    if system_prompt:
        messages.append({"role": "system", "content": system_prompt})
    user_message = {"role": "user", "content": prompt}
    if image_b64:
        user_message["images"] = [image_b64]
    messages.append(user_message)

    payload = {
        "model": model or os.environ.get("OLLAMA_MODEL", "qwen2.5vl:3b"),
        "messages": messages,
        "stream": False,
        "keep_alive": os.environ.get("OLLAMA_KEEP_ALIVE", "5m"),
        "options": {"temperature": float(os.environ.get("OLLAMA_TEMPERATURE", "0.2"))},
    }
    if json_mode:
        payload["format"] = "json"
    return _post_chat(payload)


def _available_labels() -> list:
    labels_path = os.environ.get("PLANT_LABELS_PATH")
    if labels_path:
        try:
            with open(labels_path, "r", encoding="utf-8") as label_file:
                labels = json.load(label_file)
            values = list(labels.values())
            if values and all(isinstance(value, str) for value in values):
                return values
            if labels and all(isinstance(value, int) for value in values):
                return [key for key, _ in sorted(labels.items(), key=lambda item: item[1])]
        except (OSError, json.JSONDecodeError):
            pass
    return DEFAULT_PLANT_LABELS


def _parse_json(text: str) -> dict:
    clean = re.sub(r"^```(?:json)?\s*|\s*```$", "", text.strip(), flags=re.IGNORECASE)
    try:
        return json.loads(clean)
    except json.JSONDecodeError:
        match = re.search(r"\{.*\}", clean, flags=re.DOTALL)
        if not match:
            raise RuntimeError("Model vision không trả về JSON nhận diện hợp lệ.")
        return json.loads(match.group(0))


def classify_plant_image(image: Image.Image) -> dict:
    """Classify a plant photo using the configured Ollama vision model."""
    image = ImageOps.exif_transpose(image).convert("RGB")
    image.thumbnail((1280, 1280))
    image_buffer = io.BytesIO()
    image.save(image_buffer, format="JPEG", quality=88, optimize=True)
    image_b64 = base64.b64encode(image_buffer.getvalue()).decode("ascii")

    labels = _available_labels()
    prompt = (
        "Phân loại ảnh lá lúa vào đúng một nhãn trong danh sách sau: "
        + ", ".join(labels)
        + ". Chỉ chọn nhãn khi ảnh có lá/cây lúa; nếu ảnh không phù hợp thì dùng unknown. "
        "Trả về JSON với các trường label (chuỗi), confidence (số 0 đến 1), "
        "explanation (một câu tiếng Việt). confidence chỉ là ước lượng của model, "
        "không phải xác suất đã hiệu chuẩn. Không tự tạo nhãn khác."
    )
    text = ollama_chat(
        prompt,
        model=os.environ.get("OLLAMA_VISION_MODEL")
        or os.environ.get("OLLAMA_MODEL", "qwen2.5vl:3b"),
        image_b64=image_b64,
        json_mode=True,
    )
    result = _parse_json(text)

    raw_label = str(result.get("label", "unknown")).strip()
    normalized_label = raw_label.casefold().replace("_", " ").replace("-", " ")
    label_map = {
        label.casefold().replace("_", " ").replace("-", " "): label
        for label in labels
    }
    label = label_map.get(normalized_label)
    if not label:
        return {"predictions": [], "top": {"label": "unknown", "confidence": 0.0}}

    try:
        confidence = max(0.0, min(1.0, float(result.get("confidence", 0.5))))
    except (TypeError, ValueError):
        confidence = 0.5

    return {
        "predictions": [{"label": label, "confidence": confidence}],
        "top": {"label": label, "confidence": confidence},
        "explanation": str(result.get("explanation", "")),
    }
