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


def generate_course(pdf_text: str):

    prompt = f"""
You are an AI Course Generator.

Convert the following PDF into a structured learning course.

IMPORTANT:
- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT write explanations.
- Do NOT use ```json.

Return EXACTLY in this format:

{{
  "title": "",
  "description": "",
  "estimated_time": "",
  "objectives": [],
  "prerequisites": [],
  "difficulty": "",
  "table_of_contents": []
}}

PDF CONTENT:

{pdf_text[:8000]}
"""

    try:

        response = client.chat.completions.create(
            model="openai/gpt-oss-20b:free",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.2,
            max_tokens=1200
        )

        content = response.choices[0].message.content

        print("\n========== AI RESPONSE ==========")
        print(content)
        print("=================================\n")

        if not content:
            raise Exception("Empty response from AI")

        # Remove markdown
        content = content.replace("```json", "")
        content = content.replace("```", "")
        content = content.strip()

        # Extract JSON object
        match = re.search(r"\{.*\}", content, re.DOTALL)

        if not match:
            raise Exception("No JSON object found in AI response.")

        json_text = match.group()

        return json.loads(json_text)

    except Exception as e:
        print("\n========== ERROR ==========")
        print(e)
        print("===========================\n")
        raise Exception(str(e))