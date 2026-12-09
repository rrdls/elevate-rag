import asyncio
import os

import httpx
import tiktoken
from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from langchain_openrouter import ChatOpenRouter
from pydantic import BaseModel

from .config import CHAT_MODEL


class Reply(BaseModel):
    answer: str
    citations: list[str]


class SearchQuery(BaseModel):
    query: str


def conversation_messages(turns):
    """Keep complete turns within the prompt budget, newest first for selection."""
    encoder = tiktoken.get_encoding("cl100k_base")
    remaining = 16_000
    pairs = []
    for turn in reversed(turns):
        messages = [HumanMessage(content=turn["question"])]
        if turn["answer"]:
            messages.append(AIMessage(content=turn["answer"]))
        cost = sum(len(encoder.encode_ordinary(message.content)) + 8 for message in messages)
        if cost > remaining:
            break
        pairs.append(messages)
        remaining -= cost
    return [message for pair in reversed(pairs) for message in pair]


async def rewrite_query(question, history):
    if not history:
        return question
    try:
        model = chat().with_structured_output(SearchQuery, method="json_schema", strict=True)
        async with asyncio.timeout(8):
            result = await model.ainvoke([
                SystemMessage(content=(
                    "Prepare a última pergunta para uma busca na base de documentos. "
                    "Se ela já for autônoma, mantenha o texto. Se depender da conversa, explicite "
                    "as referências necessárias, preservando restrições, país, data e identificadores "
                    "originais. Preserve o idioma. Devolva somente a consulta no campo query."
                )),
                *history,
                HumanMessage(content=question),
            ])
        return result.query.strip()[:2000] or question
    except Exception:
        return question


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
