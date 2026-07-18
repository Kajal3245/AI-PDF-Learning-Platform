import os
import json
import re

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    base_url="https://openrouter.ai/api/v1"
)


def generate_quiz(pdf_text: str):

    prompt = f"""
You are an AI Quiz Generator.

Create 10 multiple-choice questions from the PDF.

Return ONLY valid JSON.

Format:

{{
    "questions":[
        {{
            "question":"",
            "options":[
                "",
                "",
                "",
                ""
            ],
            "answer":""
        }}
    ]
}}

PDF:

{pdf_text[:8000]}
"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-20b:free",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.2,
        max_tokens=1500
    )

    content = response.choices[0].message.content

    content = content.replace("```json", "")
    content = content.replace("```", "")
    content = content.strip()

    match = re.search(r"\{.*\}", content, re.DOTALL)

    if not match:
        raise Exception("JSON not found.")

    return json.loads(match.group())