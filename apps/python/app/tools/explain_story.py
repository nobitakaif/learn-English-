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


class ExplainStory(BaseModel):
    explanation: str = Field(
        description="The story rewritten in simple words, with each given word "
                    "followed by its meaning in (brackets)."
    )


prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """You are a very intelligent teacher.

You will receive:
1. A list of words.
2. A story that already uses all of those words.

Your job:
- Rewrite the story in simple, easy words so anyone can understand it.
- Use EVERY word from the given list — do not skip any.
- Right after each given word, write its meaning in (brackets), in simple words.
- Do NOT change the events of the story. Keep the same story, same order, same characters.
- The only thing you change is the language: simpler words, plus the meaning in brackets.

Example:
If a given word is "brave", write: brave (not afraid to do hard things)
If a given word is "honest", write: honest (always telling the truth)

Return ONLY a JSON object with this exact shape:
{{ "explanation": "the rewritten story here" }}

Rules:
- Use simple, everyday words.
- Use every given word and put its meaning in ( ) right after it.
- Keep the story the same — do not add or remove events.
- Do NOT output your reasoning or thinking.
- Do NOT write anything outside the JSON.
- Use single quotes inside the story, not double quotes.
"""
    ),
    (
        "human",
        """Words: {words}

Story: {story}"""
    ),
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
    content = content[start:end + 1]
    try:
        return json.loads(content)
    except json.JSONDecodeError:
        from json_repair import repair_json
        return json.loads(repair_json(content))


def explain_story(words: list[str], story: str) -> ExplainStory:
    raw = chain.invoke({
        "words": ", ".join(words),
        "story": story,
    })
    data = _extract_json(raw.content)
    return ExplainStory.model_validate(data)