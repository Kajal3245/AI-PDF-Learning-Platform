import os

from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    base_url="https://openrouter.ai/api/v1"
)


def ask_openrouter(pdf_text: str, question: str):

    prompt = f"""
You are an intelligent AI PDF Tutor.

Your task is to answer the user's question ONLY using the information provided in the uploaded PDF.

Rules:
1. Never use outside knowledge.
2. If the answer is not found in the PDF, reply:
   "I could not find the answer in the uploaded PDF."
3. Give short, clear and accurate answers.
4. If suitable, use bullet points.
5. Do not invent information.
6. Keep the answer easy to understand.

-------------------------
PDF CONTENT
-------------------------

{pdf_text}

-------------------------
USER QUESTION
-------------------------

{question}

-------------------------
ANSWER
-------------------------
"""

    response = client.chat.completions.create(
        model="nvidia/nemotron-3-ultra-550b-a55b:free",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content