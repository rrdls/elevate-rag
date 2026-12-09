import re
from io import BytesIO
from pathlib import Path
from typing import Literal

from langchain_text_splitters import RecursiveCharacterTextSplitter
from pydantic import BaseModel, Field, model_validator
from pypdf import PdfReader


class ChunkConfig(BaseModel):
    strategy: Literal["fixed", "recursive", "structural"] = "structural"
    size: int = Field(800, ge=100, le=4000)
    overlap: int = Field(100, ge=0, le=1000)

    @model_validator(mode="after")
    def valid_overlap(self):
        if self.overlap >= self.size:
            raise ValueError("O overlap precisa ser menor que o tamanho do trecho.")
        return self


def sections(name, raw, structural):
    extension = Path(name).suffix.lower()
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
    if extension == ".md" and structural:
        starts = list(re.finditer(r"(?m)^#{1,6} +(.+)$", text))
        boundaries = [(0, None)] + [(heading.start(), heading[1]) for heading in starts]
        return [(text[start:(boundaries[i + 1][0] if i + 1 < len(boundaries) else len(text))], None, title)
                for i, (start, title) in enumerate(boundaries)]
    return [(text, None, None)]


def preview(name, raw, config):
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=config.size, chunk_overlap=config.overlap, add_start_index=True,
    )
    output = []
    for text, page, section in sections(name, raw, config.strategy == "structural"):
        if config.strategy == "fixed":
            stride = config.size - config.overlap
            ranges = range(0, max(0, len(text) - config.overlap), stride) if len(text) > config.size else [0]
            pieces = [(text[start:start + config.size], start) for start in ranges]
        else:
            pieces = [(doc.page_content, doc.metadata.get("start_index"))
                      for doc in splitter.create_documents([text])]
        for piece, offset in pieces:
            if piece.strip():
                output.append({"text": piece, "page": page, "section": section, "offset": offset})
    if not output:
        raise ValueError("O arquivo não tem texto extraível. PDFs digitalizados precisam de OCR.")
    if len(output) > 1500:
        raise ValueError("A prévia ultrapassou 1.500 trechos. Aumente o tamanho ou divida o arquivo.")
    return {"name": name, "config": config.model_dump(), "chunks": output}
