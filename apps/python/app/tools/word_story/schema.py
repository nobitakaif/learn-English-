import re
from pydantic import BaseModel, Field, field_validator

_ALLOWED = re.compile(r"^[A-Za-z][A-Za-z' \-]{0,38}$")

class StoryRequest(BaseModel):
    words : list[str] = Field(...,min_length=1, max_length=70)
    @field_validator("words")
    @classmethod
    def clean(cls, words:list[str])-> list[str]:
        seen, out  = set(),[]
        for w in words:
            w = re.sub(r"\s+", " ", w).strip()
            if not _ALLOWED.match(w):
                raise ValueError(f"'{w[:20]}' is not a valid word. Use letters only.")
            if w.lower() not in seen:          # drop duplicates
                seen.add(w.lower())
                out.append(w)
        return out

class WordUsage(BaseModel):
    word: str
    meaning : str = Field(description="One simple sentences that explain the word")
    when_to_use : str = Field(description ="1-2 sentences: real-life situations and tone")
    example : str=""

class StoryDraft(BaseModel):
    """what the model must return"""
    title :str
    story : str
    words : list[WordUsage]

class StoryResult(StoryDraft):
    """what your API returns"""
    missing_words : list[str] = []

    