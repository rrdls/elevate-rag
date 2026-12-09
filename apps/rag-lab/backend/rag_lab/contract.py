from typing import Literal

from pydantic import BaseModel

Mode = Literal["lexical", "semantic", "hybrid"]
MODES = ("lexical", "semantic", "hybrid")


class Evidence(BaseModel):
    id: str
    score: float
    rank: int
    text: str
    source: str
    page: int | None = None
    section: str | None = None


class Retrieval(BaseModel):
    query: str
    version: str | None
    mode: Mode
    rankings: dict[Mode, list[Evidence]]
    states: dict[Mode, str]
    context: list[Evidence]
