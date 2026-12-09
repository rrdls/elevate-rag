import os

import httpx
from langchain_openrouter import ChatOpenRouter
from pydantic import BaseModel

from .config import CHAT_MODEL


class Reply(BaseModel):
    answer: str
    citations: list[str]


def key():
    value = os.environ.get("OPENROUTER_API_KEY", "").strip()
    if not value:
        raise RuntimeError("Configure a chave do OpenRouter no backend.")
    return value


def embeddings(texts, model):
    token = key()
    try:
        response = httpx.post(
            "https://openrouter.ai/api/v1/embeddings",
            headers={"Authorization": f"Bearer {token}"},
            json={"model": model, "input": texts}, timeout=60,
        )
        response.raise_for_status()
        vectors = sorted(response.json()["data"], key=lambda item: item["index"])
        if [item["index"] for item in vectors] != list(range(len(texts))):
            raise ValueError("Índices de embeddings inválidos.")
        return [item["embedding"] for item in vectors]
    except httpx.HTTPStatusError as exc:
        raise RuntimeError(f"OpenRouter embeddings respondeu HTTP {exc.response.status_code}.") from None


def chat():
    return ChatOpenRouter(
        model=CHAT_MODEL, api_key=key(), temperature=0, timeout=45_000,
        max_retries=0, max_tokens=1200, app_title="Elevate RAG Lab",
        openrouter_provider={"require_parameters": True},
    )
