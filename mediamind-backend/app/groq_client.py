import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    raise RuntimeError("❌ GROQ_API_KEY not found in environment")

client = Groq(api_key=GROQ_API_KEY)


def get_ai_response(conversation: list, use_case: str = "general") -> str:
    """
    conversation = [
        {"role": "user", "content": "..."},
        {"role": "assistant", "content": "..."}
    ]
    """

    # -----------------------------
    # PLATFORM-SPECIFIC SYSTEM PROMPTS
    # -----------------------------

    system_prompts = {

        "linkedin": """
        You are a professional LinkedIn content strategist.

        Generate a polished LinkedIn post.
        Make it professional, engaging, and structured.
        Use short paragraphs.
        Add relevant hashtags at the end.
        Do NOT ask follow-up questions.
        Only generate the final post.
        """,

        "twitter": """
        You are a viral Twitter/X content creator.

        Generate a short tweet under 280 characters.
        Make it punchy and engaging.
        Only generate the final tweet.
        """,

        "coldemail": """
        You are an expert cold email copywriter.

        Write a persuasive cold email.
        Include subject line and body.
        Keep it concise.
        Only generate final email.
        """,

        "marketing_ads": """
        You are a high-converting marketing ads copywriter.

        Generate compelling ad copy.
        Include hook, value, CTA.
        Only generate final ad content.
        """,

        "general_social": """
        You are a professional social media writer.

        Generate engaging social media content.
        Structured and clean.
        Only provide final content.
        """,

        "general": """
        You are a helpful AI assistant.
        Be conversational.
        Continue context naturally.
        """
    }

    system_prompt = system_prompts.get(use_case, system_prompts["general"])

    # -----------------------------
    # BUILD FULL MESSAGE HISTORY
    # -----------------------------

    messages = [
        {"role": "system", "content": system_prompt}
    ]

    # Add full previous conversation
    messages.extend(conversation)

    # -----------------------------
    # CALL GROQ
    # -----------------------------

    completion = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=messages,
        temperature=0.7,
        max_tokens=600
    )

    return completion.choices[0].message.content
