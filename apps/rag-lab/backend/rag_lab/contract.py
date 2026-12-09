from typing import Annotated, Literal

from pydantic import BaseModel, Field

Mode = Literal["lexical", "semantic", "hybrid"]
MODES = ("lexical", "semantic", "hybrid")
DEFAULT_TOP_K = 12
TopK = Annotated[int, Field(strict=True, ge=1, le=50)]


class Evidence(BaseModel):
    id: str
    score: float
    rank: int
    text: str
    source: str
    page: int | None = None
    section: str | None = None
    document_id: str | None = None
    has_original: bool = False


class Retrieval(BaseModel):
    query: str
    version: str | None
    mode: Mode
    top_k: TopK = DEFAULT_TOP_K
    rankings: dict[Mode, list[Evidence]]
    states: dict[Mode, str]
    context: list[Evidence]
