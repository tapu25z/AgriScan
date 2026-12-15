"""Small LLM adapters for Gemini API and optional legacy providers."""

import os
import traceback
from types import SimpleNamespace

from dotenv import load_dotenv

load_dotenv()

DEFAULT_MODEL = "gemini-3.5-flash-lite"
DEFAULT_OLLAMA_MODEL = "qwen2.5vl:3b"


class OllamaLLM:
    """Minimal LangChain-compatible wrapper around Ollama's local HTTP API."""

    def __init__(self, model_name: str = DEFAULT_OLLAMA_MODEL):
        self.model_name = model_name

    def invoke(self, prompt: str, system_prompt: str = None, **kwargs):
        from ai.ollama_client import ollama_chat

        content = ollama_chat(
            prompt,
            system_prompt=system_prompt,
            model=self.model_name,
            json_mode=kwargs.get("format") == "json",
        )
        return SimpleNamespace(content=content, raw={"model": self.model_name})

    def generate(self, prompts: list, system_prompt: str = None, **kwargs):
        results = []
        for prompt in prompts:
            result = self.invoke(prompt, system_prompt=system_prompt, **kwargs)
            results.append([SimpleNamespace(text=result.content)])
        return SimpleNamespace(generations=results, raw=results)

    def __call__(self, prompt: str, **kwargs):
        return self.invoke(prompt, **kwargs).content


class AnthropicLLM:
    """Anthropic adapter loaded only when explicitly selected."""

    def __init__(self, api_key: str, model_name: str):
        from anthropic import Anthropic

        self.model_name = model_name
        self.client = Anthropic(api_key=api_key)

    def invoke(self, prompt: str, system_prompt: str = None, **kwargs):
        create_kwargs = {
            "model": self.model_name,
            "max_tokens": kwargs.get("max_tokens", 4096),
            "messages": [{"role": "user", "content": prompt}],
        }
        if system_prompt:
            create_kwargs["system"] = system_prompt
        response = self.client.messages.create(**create_kwargs)
        text = "".join(
            block.text
            for block in response.content
            if getattr(block, "type", None) == "text"
        )
        return SimpleNamespace(content=text, raw=response)

    def generate(self, prompts: list, system_prompt: str = None, **kwargs):
        results = []
        for prompt in prompts:
            result = self.invoke(prompt, system_prompt=system_prompt, **kwargs)
            results.append([SimpleNamespace(text=result.content)])
        return SimpleNamespace(generations=results, raw=results)

    def __call__(self, prompt: str, **kwargs):
        return self.invoke(prompt, **kwargs).content


class GeminiLLM:
    """Minimal LangChain-compatible wrapper around the Gemini Developer API."""

    def __init__(self, model_name: str = DEFAULT_MODEL):
        self.model_name = model_name

    def invoke(self, prompt: str, system_prompt: str = None, **kwargs):
        from ai.gemini_client import gemini_generate

        content = gemini_generate(
            prompt,
            system_prompt=system_prompt,
            model=self.model_name,
            json_mode=kwargs.get("format") == "json",
            max_output_tokens=kwargs.get("max_tokens"),
        )
        return SimpleNamespace(content=content, raw={"model": self.model_name})

    def generate(self, prompts: list, system_prompt: str = None, **kwargs):
        results = []
        for prompt in prompts:
            result = self.invoke(prompt, system_prompt=system_prompt, **kwargs)
            results.append([SimpleNamespace(text=result.content)])
        return SimpleNamespace(generations=results, raw=results)

    def __call__(self, prompt: str, **kwargs):
        return self.invoke(prompt, **kwargs).content


_LLM_CACHE = {}


def get_llm(model_name: str = None):
    """Return the configured provider; Gemini requires an API key."""
    provider = os.environ.get("LLM_PROVIDER", "gemini").strip().lower()
    if provider == "gemini":
        resolved_model = (
            model_name
            or os.environ.get("GEMINI_MODEL")
            or DEFAULT_MODEL
        )
        cache_key = f"gemini:{resolved_model}"
        if cache_key not in _LLM_CACHE:
            _LLM_CACHE[cache_key] = GeminiLLM(resolved_model)
        return _LLM_CACHE[cache_key]

    if provider == "ollama":
        resolved_model = os.environ.get("OLLAMA_MODEL", DEFAULT_OLLAMA_MODEL)
        cache_key = f"ollama:{resolved_model}"
        if cache_key not in _LLM_CACHE:
            _LLM_CACHE[cache_key] = OllamaLLM(resolved_model)
        return _LLM_CACHE[cache_key]

    if provider != "anthropic":
        raise RuntimeError("LLM_PROVIDER phải là 'gemini', 'ollama' hoặc 'anthropic'.")

    api_key = os.environ.get("ANTHROPIC_API_KEY")
    resolved_model = (
        model_name
        or os.environ.get("ANTHROPIC_MODEL")
        or "claude-sonnet-4-5"
    )
    if not api_key:
        raise RuntimeError("Thiếu ANTHROPIC_API_KEY khi LLM_PROVIDER=anthropic.")

    cache_key = f"anthropic:{resolved_model}"
    if cache_key not in _LLM_CACHE:
        try:
            _LLM_CACHE[cache_key] = AnthropicLLM(api_key, resolved_model)
        except Exception as exc:
            print(f"[llm.py] Khởi tạo Anthropic thất bại: {exc}")
            traceback.print_exc()
            raise
    return _LLM_CACHE[cache_key]
