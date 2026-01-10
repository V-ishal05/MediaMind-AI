import json
import os
import requests
from dotenv import load_dotenv

# -------------------------------------------------
# Load environment variables
# -------------------------------------------------
load_dotenv()
API_KEY = os.getenv("OPENROUTER_API_KEY")

if not API_KEY:
    raise ValueError("OPENROUTER_API_KEY not found in .env")

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

HEADERS = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json",
    "HTTP-Referer": "http://localhost",
    "X-Title": "MediaMind AI"
}

# -------------------------------------------------
# Load use cases from JSON
# -------------------------------------------------
with open("config/use_cases.json", "r", encoding="utf-8") as f:
    USE_CASES = json.load(f)["use_cases"]

USE_CASE_NAMES = [uc["name"] for uc in USE_CASES]

# -------------------------------------------------
# MODULE 1: Use Case Classification
# -------------------------------------------------
def classify_use_case(user_input):
    prompt = f"""
You are an intent classifier.

Choose ONLY ONE use case name from the list.
Return ONLY the exact use case name.

Use cases:
{chr(10).join(USE_CASE_NAMES)}

User input:
{user_input}
"""

    payload = {
        "model": "mistralai/mistral-7b-instruct",
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0,
        "max_tokens": 30
    }

    response = requests.post(OPENROUTER_URL, headers=HEADERS, json=payload)
    response.raise_for_status()

    result = response.json()["choices"][0]["message"]["content"]

    for name in USE_CASE_NAMES:
        if name.lower() in result.lower():
            return name

    return USE_CASE_NAMES[0]  # fallback

# -------------------------------------------------
# MODULE 2 (Basic): Content Generation
# -------------------------------------------------
def generate_content(use_case_name, user_input):
    use_case = next(uc for uc in USE_CASES if uc["name"] == use_case_name)

    system_prompt = use_case["prompts"]["system_prompt"]
    instructions = json.dumps(use_case["instructions"], indent=2)

    final_prompt = f"""
{system_prompt}

Follow these instructions strictly:
{instructions}

User requirement:
{user_input}

Generate optimized, well-structured content.
"""

    payload = {
        "model": "mistralai/mistral-7b-instruct",
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": final_prompt}
        ],
        "temperature": 0.7,
        "max_tokens": 500
    }

    response = requests.post(OPENROUTER_URL, headers=HEADERS, json=payload)
    response.raise_for_status()

    return response.json()["choices"][0]["message"]["content"]

# -------------------------------------------------
# MAIN
# -------------------------------------------------
if __name__ == "__main__":
    print("\n=== MediaMind AI | Module 1 + Content Generation ===\n")

    user_input = input("Enter your requirement: ")

    use_case = classify_use_case(user_input)
    output = generate_content(use_case, user_input)

    print("\n--- RESULT ---")
    print(f"Use Case Identified: {use_case}\n")
    print("Generated Content:\n")
    print(output)