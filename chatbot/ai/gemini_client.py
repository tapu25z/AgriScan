"""Gemini API helpers for image-based plant diagnosis."""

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


def _api_key() -> str:
    api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    if not api_key:
        raise RuntimeError(
            "Thiếu GEMINI_API_KEY. Hãy thêm API key vào chatbot/.env rồi khởi động lại dịch vụ AI."
        )
    return api_key


def gemini_generate(
    prompt: str,
    *,
    system_prompt: str = None,
    model: str = None,
    image_data: bytes = None,
    mime_type: str = "image/jpeg",
    json_mode: bool = False,
    max_output_tokens: int = None,
) -> str:
    """Call Gemini with optional image input and return generated text."""
    model = model or os.environ.get("GEMINI_MODEL", "gemini-3.5-flash-lite")
    content = [{"type": "text", "text": prompt}]
    if image_data:
        content.append(
            {
                "type": "image",
                "data": base64.b64encode(image_data).decode("ascii"),
                "mime_type": mime_type,
            }
        )

    generation_config = {
        "temperature": float(os.environ.get("GEMINI_TEMPERATURE", "0.2")),
        "max_output_tokens": max_output_tokens
        or int(os.environ.get("GEMINI_MAX_OUTPUT_TOKENS", "1024")),
    }
    request = {
        "model": model,
        "input": content,
        "generation_config": generation_config,
        # Do not retain a server-side conversation for one-shot API calls.
        "store": False,
    }
    if system_prompt:
        request["system_instruction"] = system_prompt
    if json_mode:
        request["response_format"] = {
            "type": "text",
            "mime_type": "application/json",
        }

    api_request = Request(
        "https://generativelanguage.googleapis.com/v1/interactions",
        data=json.dumps(request).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": _api_key(),
        },
        method="POST",
    )
    timeout = float(os.environ.get("GEMINI_TIMEOUT_SECONDS", "90"))
    try:
        with urlopen(api_request, timeout=timeout) as response:
            result = json.loads(response.read().decode("utf-8"))
    except HTTPError as exc:
        # Avoid exposing request contents or credentials in client-facing errors.
        try:
            error = json.loads(exc.read().decode("utf-8"))
            code = (error.get("error") or {}).get("status", "")
        except (json.JSONDecodeError, UnicodeDecodeError):
            code = ""
        if exc.code == 429 or code == "RESOURCE_EXHAUSTED":
            raise RuntimeError(
                "Gemini API đã hết hạn mức tạm thời. Hãy kiểm tra quota trong Google AI Studio rồi thử lại."
            ) from exc
        if exc.code in {401, 403} or code == "PERMISSION_DENIED":
            raise RuntimeError(
                "Gemini API từ chối yêu cầu. Hãy kiểm tra API key và quyền truy cập model."
            ) from exc
        raise RuntimeError("Không gọi được Gemini API. Hãy thử lại sau.") from exc
    except URLError as exc:
        raise RuntimeError("Không kết nối được Gemini API. Hãy kiểm tra mạng rồi thử lại.") from exc
    except json.JSONDecodeError as exc:
        raise RuntimeError("Gemini API trả về phản hồi không hợp lệ.") from exc

    text = result.get("output_text")
    if not text:
        output_steps = [
            step for step in result.get("steps", [])
            if step.get("type") == "model_output"
        ]
        if output_steps:
            text = "\n".join(
                block.get("text", "")
                for block in output_steps[-1].get("content", [])
                if block.get("type") == "text"
            )
    if not isinstance(text, str) or not text.strip():
        raise RuntimeError("Gemini API không trả về nội dung.")
    return text.strip()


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
            raise RuntimeError("Gemini không trả về JSON nhận diện hợp lệ.")
        return json.loads(match.group(0))


def classify_plant_image(image: Image.Image) -> dict:
    """Classify a plant photo using Gemini's vision input."""
    image = ImageOps.exif_transpose(image).convert("RGB")
    image.thumbnail((1280, 1280))
    image_buffer = io.BytesIO()
    image.save(image_buffer, format="JPEG", quality=88, optimize=True)

    labels = _available_labels()
    prompt = (
        "Bạn đang phân tích ảnh cây trồng để sàng lọc bệnh, không thay thế chuyên gia. "
        "Chọn đúng một nhãn trong danh sách sau nếu ảnh đủ rõ: "
        + ", ".join(labels)
        + ". Chỉ chọn nhãn phù hợp với cây trong ảnh; nếu không thấy cây/lá phù hợp, "
        "ảnh mờ, hoặc không đủ căn cứ thì dùng unknown. "
        "Trả về JSON đúng định dạng: {\"label\": chuỗi, \"confidence\": số từ 0 đến 1, "
        "\"explanation\": một câu tiếng Việt nêu dấu hiệu quan sát được}. "
        "Confidence chỉ là ước lượng chưa hiệu chuẩn, không khẳng định xác suất chính xác. "
        "Không tự tạo nhãn khác."
    )
    text = gemini_generate(
        prompt,
        model=os.environ.get("GEMINI_VISION_MODEL") or None,
        image_data=image_buffer.getvalue(),
        mime_type="image/jpeg",
        json_mode=True,
        max_output_tokens=512,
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
