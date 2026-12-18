import asyncio
import os

import arxiv
import httpx

from .llm import llm
from .schema import PaperLink

S2_URL = "https://api.semanticscholar.org/graph/v1/paper/search"
HEADERS = {"User-Agent": "paper-summarizer/1.0"}


async def build_query(topic: str, background: str | None) -> str:
    prompt = (
        "Turn this into ONE short academic search query (3-8 words) that finds "
        "well-known, readable research papers. Return only the query, nothing else.\n"
        f"Favourite topic: {topic}\n"
        f"Background: {background or 'not given'}"
    )
    res = await llm.ainvoke(prompt)
    return res.content.strip().strip('"')


async def _search_semantic_scholar(client: httpx.AsyncClient, query: str) -> list[PaperLink]:
    headers = {}
    if key := os.getenv("S2_API_KEY"):            
        headers["x-api-key"] = key
    try:
        r = await client.get(
            S2_URL,
            params={
                "query": query,
                "limit": 20,
                "fields": "title,year,authors,openAccessPdf",
            },
            headers=headers,
            timeout=15,
        )
        r.raise_for_status()
    except httpx.HTTPError:
        return []

    papers = []
    for p in r.json().get("data", []):
        pdf = (p.get("openAccessPdf") or {}).get("url")
        if pdf:
            papers.append(
                PaperLink(
                    title=p["title"],
                    authors=[a["name"] for a in p.get("authors", [])][:3],
                    year=p.get("year"),
                    pdf_url=pdf,
                )
            )
    return papers


def _search_arxiv(query: str, limit: int = 10) -> list[PaperLink]:
    search = arxiv.Search(query=query, max_results=limit, sort_by=arxiv.SortCriterion.Relevance)
    return [
        PaperLink(
            title=r.title,
            authors=[a.name for a in r.authors][:3],
            year=r.published.year,
            pdf_url=r.pdf_url,
        )
        for r in arxiv.Client().results(search)
    ]


async def _is_real_pdf(client: httpx.AsyncClient, url: str) -> bool:
    """A real PDF starts with the bytes %PDF-. Many 'PDF' links are really web pages."""
    try:
        async with client.stream("GET", url, follow_redirects=True, timeout=15) as r:
            if r.status_code != 200:
                return False
            async for chunk in r.aiter_bytes():
                return chunk[:5] == b"%PDF-"
    except httpx.HTTPError:
        pass
    return False


async def find_papers(topic: str, background: str | None, count: int = 3) -> tuple[str, list[PaperLink]]:
    query = await build_query(topic, background)

    async with httpx.AsyncClient(headers=HEADERS) as client:
        candidates = await _search_semantic_scholar(client, query)
        if len(candidates) < count * 2:
            candidates += await asyncio.to_thread(_search_arxiv, query)

        unique = list({p.pdf_url: p for p in candidates}.values())[: count * 3]
        ok = await asyncio.gather(*(_is_real_pdf(client, p.pdf_url) for p in unique))

    verified = [p for p, good in zip(unique, ok) if good]
    return query, verified[:count]