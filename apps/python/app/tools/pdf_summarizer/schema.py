from pydantic import BaseModel


class PaperLink(BaseModel):
    title: str
    authors: list[str] = []
    year: int | None = None
    pdf_url: str


class PaperSummary(PaperLink):
    summary: str | None = None
    pages_used: int = 0
    error: str | None = None   # filled if this one paper failed, the others still return


class SummaryResponse(BaseModel):
    topic: str
    search_query: str
    papers: list[PaperSummary]