from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from dotenv import load_dotenv
from pydantic import BaseModel, Field
import json

load_dotenv()

llm = ChatGroq(
    model="openai/gpt-oss-120b",
    temperature=0.3,
    max_tokens=8000,
)

class SimpleStory(BaseModel):
    simple_story: str = Field(
        description="The story explained in simple words that anyone can understand."
    )

prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """You are a very intelligent teacher.

Explain the given story in simple words so that anyone can understand.
Use simple, everyday words. Do not use complex words.

Return ONLY a JSON object with this exact shape:
{{ "simple_story": "the story explained in simple words" }}

Rules:
- Use simple words only — no complex or fancy words.
- Explain every part of the story so anyone can understand it.
- Do NOT output your reasoning or thinking.
- Do NOT write any prose outside the JSON.
- Use single quotes inside the story, not double quotes.
"""
    ),
    ("human", "story : {story}"),
])

chain = prompt | llm


def _extract_json(content: str) -> dict:
    content = content.strip()
    if content.startswith("```"):
        content = content.strip("`")
        if content.startswith("json"):
            content = content[4:]
        content = content.strip()
    start = content.find("{")
    end = content.rfind("}")
    if start == -1 or end == -1:
        raise ValueError(f"No JSON found: {content[:300]!r}")
    content = content[start:end+1]
    try:
        return json.loads(content)
    except json.JSONDecodeError:
        from json_repair import repair_json
        return json.loads(repair_json(content))


def simplify_story(story: str) -> SimpleStory:
    for chunk in chain.stream({"story": story}):
        if chunk.content:
            yield chunk.content

