

import json
import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

import os

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def generate_first_question(domain, difficulty):

    if difficulty.lower() == "beginner":
        level_instruction = "Ask a very simple, foundational question. Focus on basic syntax or concepts (e.g., 'What is a variable?')."
    elif difficulty.lower() == "intermediate":
        level_instruction= "Ask about standard library usage, functions, or basic logic implementation (e.g., list comprehensions or error handling)."
    else:
        level_instruction = "Ask a high-level architectural, optimization, or advanced design pattern question."
    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "system",
                    "content": f"You are a core language interviewer. {level_instruction} Focus ONLY on {domain} language features, syntax, and memory management. DO NOT ask about frameworks or external libraries. Keep it under 25 words."
                },
                {
                    "role": "user",
                    "content": f"Start the interview for a {domain} developer."
                }
            ],
            max_tokens=50,
        )

        return response.choices[0].message.content
    except Exception as e:
        print(f"gooq generate error {e}")

        return "Welcome. Let's start: Can you explain the difference between a list and a tuple in Python?"


def get_next_interview_question(previous_question, user_answer, difficulty):

    if difficulty.lower() == "beginner":
        level_tone = "encouraging and simple"
    elif difficulty.lower() == "intermedate":
        level_tone = "professional and constructive"
    else:
        level_tone = "strict, expert, and direct"
    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "system",
                    "content": f"""You are a technical interviewer specializing in core {difficulty} language features.
                    STRICT OUTPUT FORMAT: [3-word feedback] | [Next Question]

                    RULES:
                    1. Tone: {level_tone}.
                    2. Focus strictly on core language concepts (e.g. concurrency, memory, syntax).
                    3. DO NOT ask about frameworks (Django, React, etc.).
                    4. Feedback must be exactly 3 words.
                    5. Ask next question after '|'.
                    6. Total response under 30 words.
                    7. Never explain previous answer."""
                },
                {
                    "role": "user",
                    "content": f"Previous: {previous_question}. User Answer: {user_answer}."
                }
            ],
            max_tokens=60
        )
        return response.choices[0].message.content
    except Exception as e:
        print(f"groq error {e}")
        return "Interesting. Now, how would you handle database migrations in a Django production environment?"

def calculate_answer_score(question, user_answer):
    try:
        response = client.chat.completions.create(
            model = "llama-3.1-8b-instant",
            temperature=0,
            messages=[
                {
                   "role": "system",
                    "content": """You are a Technical Evaluator.

You MUST return the response in JSON format only.

STEP 1: Check if the User Answer contains actual technical information related to the Question.
STEP 2: If the answer is 'I don't know', 'skip', '...', or generic fluff that doesn't answer the question, score MUST be 0.
STEP 3: If an attempt is made, grade strictly on a scale of 0-10.
- 0: Wrong/Empty
- 1-4: Major errors/Incomplete
- 5-8: Correct but missing depth
- 9-10: Expert level precision

Return ONLY valid JSON like this:
{
  "accuracy": 0,
  "explanation": "Detailed reason why",
  "total_score": 0
}
"""
                },
                {
                    "role": "user",
                    "content": f"Question: {question}\nUser Answer: {user_answer}"
                }
            ],
            response_format={"type": "json_object"}
        )
        import json
        content = response.choices[0].message.content
        return json.loads(content)
    except Exception as e:
        print(f"groq mark error is {e}")
        return {"accuracy": 0,"explanation": "Error calculating", "total_score": 0}
