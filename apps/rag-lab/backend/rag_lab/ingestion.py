from io import BytesIO
from pathlib import Path
from typing import Literal

from langchain_text_splitters import RecursiveCharacterTextSplitter
from markdown_it import MarkdownIt
from pydantic import BaseModel, Field, model_validator
from pypdf import PdfReader


class ChunkConfig(BaseModel):
    strategy: Literal["fixed", "recursive"]
    size: int = Field(ge=100, le=4000)
    overlap: int = Field(ge=0, le=1000)

    @model_validator(mode="after")
    def valid_overlap(self):
        if self.overlap >= self.size:
            raise ValueError("O overlap precisa ser menor que o tamanho do trecho.")
        return self


class StructuralConfig(BaseModel):
    strategy: Literal["structural"] = "structural"


def markdown_sections(text):
    lines = text.splitlines(keepends=True)
    tokens = MarkdownIt("commonmark").parse(text)
    boundaries = [(0, None)]
    for index, token in enumerate(tokens):
        if token.type == "heading_open" and token.level == 0 and token.map:
            boundaries.append((token.map[0], tokens[index + 1].content))
    return [("".join(lines[start:end]), None, title)
            for (start, title), (end, _) in zip(boundaries, boundaries[1:] + [(len(lines), None)])]


def sections(name, raw, structural):
    extension = Path(name).suffix.lower()
    if structural and extension != ".md":
        raise ValueError("A estratégia Estrutural está disponível para arquivos Markdown.")
    if extension == ".pdf":
        try:
            reader = PdfReader(BytesIO(raw))
            if len(reader.pages) > 200:
                raise ValueError("Envie um PDF com até 200 páginas.")
            return [(page.extract_text() or "", index + 1, None)
                    for index, page in enumerate(reader.pages)]
        except ValueError:
            raise
        except Exception:
            raise ValueError("Não foi possível extrair texto deste PDF.") from None
    if extension not in {".md", ".txt"}:
        raise ValueError("Use um PDF, Markdown ou TXT.")
    try:
        text = raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        raise ValueError("Salve o texto usando a codificação UTF-8.") from None
    return markdown_sections(text) if structural else [(text, None, None)]


def preview(name, raw, config: ChunkConfig | StructuralConfig):
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=config.size, chunk_overlap=config.overlap, add_start_index=True,
    ) if config.strategy == "recursive" else None
    output = []
    for text, page, section in sections(name, raw, config.strategy == "structural"):
        if config.strategy == "fixed":
            stride = config.size - config.overlap
            ranges = range(0, max(0, len(text) - config.overlap), stride) if len(text) > config.size else [0]
            pieces = [(text[start:start + config.size], start) for start in ranges]
        elif splitter:
            pieces = [(doc.page_content, doc.metadata.get("start_index"))
                      for doc in splitter.create_documents([text])]
        else:
            pieces = [(text, 0)]
        for piece, offset in pieces:
            if piece.strip():
                output.append({"text": piece, "page": page, "section": section, "offset": offset})
    if not output:
        raise ValueError("O arquivo não tem texto extraível. PDFs digitalizados precisam de OCR.")
    if len(output) > 1500:
        raise ValueError("A prévia ultrapassou 1.500 trechos. Divida o arquivo ou ajuste a estratégia.")
    return {"name": name, "config": config.model_dump(), "chunks": output}
