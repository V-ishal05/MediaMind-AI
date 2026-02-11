from fastapi import APIRouter, HTTPException, Depends
from app.database import chat_sessions_collection, chat_messages_collection
from app.dependencies import get_current_user
from app.groq_client import get_ai_response
from datetime import datetime
from bson import ObjectId
from pydantic import BaseModel
from datetime import datetime, timedelta
from collections import defaultdict

# ✅ Router must be defined BEFORE using it
router = APIRouter(prefix="/chat", tags=["Chat"])


# -------------------------------
# REQUEST MODELS
# -------------------------------
class CreateSessionRequest(BaseModel):
    title: str | None = "New Chat"


# -------------------------------
# CREATE CHAT SESSION
# -------------------------------
@router.post("/session")
def create_chat_session(
    data: CreateSessionRequest,
    current_user: dict = Depends(get_current_user)
):
    session = {
        "user_id": str(current_user["_id"]),
        "title": data.title,
        "created_at": datetime.utcnow()
    }

    result = chat_sessions_collection.insert_one(session)

    return {
        "message": "Chat session created",
        "session_id": str(result.inserted_id),
        "title": data.title
    }


# -------------------------------
# SEND MESSAGE (MEMORY + AUTO TITLE)
# -------------------------------
@router.post("/message")
def send_message(
    data: dict,
    current_user: dict = Depends(get_current_user)
):
    session_id = data.get("session_id")
    message = data.get("message")
    use_case = data.get("use_case", "general")

    if not session_id or not message:
        raise HTTPException(
            status_code=400,
            detail="session_id and message are required"
        )

    if not ObjectId.is_valid(session_id):
        raise HTTPException(status_code=400, detail="Invalid session ID")

    # 🔐 Verify session ownership
    session = chat_sessions_collection.find_one({
        "_id": ObjectId(session_id),
        "user_id": str(current_user["_id"])
    })

    if not session:
        raise HTTPException(
            status_code=403,
            detail="Unauthorized session access"
        )

    # 🧑 Save user message
    chat_messages_collection.insert_one({
        "session_id": ObjectId(session_id),
        "user_id": str(current_user["_id"]),
        "role": "user",
        "message": message,
        "created_at": datetime.utcnow()
    })

    # 🔥 Sliding Context Window (Last 8 Messages)
    previous_messages = list(
        chat_messages_collection.find(
            {"session_id": ObjectId(session_id)}
        )
        .sort("created_at", -1)
        .limit(8)
    )

    # Maintain chronological order
    previous_messages.reverse()

    conversation = [
        {
            "role": msg["role"],
            "content": msg["message"]
        }
        for msg in previous_messages
    ]

    # 🤖 Generate AI response
    ai_reply = get_ai_response(conversation, use_case)

    # ================= AUTO TITLE GENERATION =================
    if session.get("title") == "New Chat":

        title_prompt = [
            {
                "role": "system",
                "content": "Generate a short 4-6 word title for this message. Only return the title."
            },
            {
                "role": "user",
                "content": message
            }
        ]

        generated_title = get_ai_response(title_prompt, use_case)

        generated_title = generated_title.strip().replace('"', '')

        chat_sessions_collection.update_one(
            {"_id": ObjectId(session_id)},
            {"$set": {"title": generated_title}}
        )

    # 💾 Save AI message
    chat_messages_collection.insert_one({
        "session_id": ObjectId(session_id),
        "user_id": str(current_user["_id"]),
        "role": "assistant",
        "message": ai_reply,
        "created_at": datetime.utcnow()
    })

    return {
        "assistant_message": ai_reply
    }


# -------------------------------
# GET USER SESSIONS
# -------------------------------
@router.get("/sessions")
def get_user_sessions(current_user: dict = Depends(get_current_user)):
    sessions = list(chat_sessions_collection.find(
        {"user_id": str(current_user["_id"])}
    ))

    for s in sessions:
        s["_id"] = str(s["_id"])

    return sessions
# -------------------------------
# RENAME SESSION
# -------------------------------
@router.put("/session/{session_id}")
def rename_session(
    session_id: str,
    data: dict,
    current_user: dict = Depends(get_current_user)
):
    if not ObjectId.is_valid(session_id):
        raise HTTPException(status_code=400, detail="Invalid session ID")

    session = chat_sessions_collection.find_one({
        "_id": ObjectId(session_id)
    })

    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    # 🔥 Check ownership separately
    if session["user_id"] != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Unauthorized")

    new_title = data.get("title")
    if not new_title:
        raise HTTPException(status_code=400, detail="Title is required")

    chat_sessions_collection.update_one(
        {"_id": ObjectId(session_id)},
        {"$set": {"title": new_title}}
    )

    return {"message": "Session renamed successfully"}

# -------------------------------
# DELETE SESSION
# -------------------------------
@router.delete("/session/{session_id}")
def delete_session(
    session_id: str,
    current_user: dict = Depends(get_current_user)
):
    if not ObjectId.is_valid(session_id):
        raise HTTPException(status_code=400, detail="Invalid session ID")

    session = chat_sessions_collection.find_one({
        "_id": ObjectId(session_id)
    })

    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    # 🔥 Ownership check
    if session["user_id"] != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Unauthorized")

    chat_messages_collection.delete_many({
        "session_id": ObjectId(session_id)
    })

    chat_sessions_collection.delete_one({
        "_id": ObjectId(session_id)
    })

    return {"message": "Session deleted successfully"}


# -------------------------------
# GET SESSION MESSAGES
# -------------------------------
@router.get("/messages/{session_id}")
def get_session_messages(
    session_id: str,
    current_user: dict = Depends(get_current_user)
):
    if not ObjectId.is_valid(session_id):
        raise HTTPException(status_code=400, detail="Invalid session ID")

    session = chat_sessions_collection.find_one({
        "_id": ObjectId(session_id),
        "user_id": str(current_user["_id"])
    })

    if not session:
        raise HTTPException(
            status_code=403,
            detail="Unauthorized session access"
        )

    messages = list(
        chat_messages_collection.find(
            {"session_id": ObjectId(session_id)}
        ).sort("created_at", 1)
    )

    for m in messages:
        m["_id"] = str(m["_id"])
        m["session_id"] = str(m["session_id"])

    return messages
# -------------------------------
# USER ANALYTICS
# -------------------------------
@router.get("/analytics")
def get_user_analytics(current_user: dict = Depends(get_current_user)):

    user_id = str(current_user["_id"])

    total_sessions = chat_sessions_collection.count_documents({
        "user_id": user_id
    })

    total_messages = chat_messages_collection.count_documents({
        "user_id": user_id
    })

    total_user_messages = chat_messages_collection.count_documents({
        "user_id": user_id,
        "role": "user"
    })

    total_ai_messages = chat_messages_collection.count_documents({
        "user_id": user_id,
        "role": "assistant"
    })

    # ================= DAILY MESSAGE STATS (Last 7 Days) =================
    last_7_days = datetime.utcnow() - timedelta(days=7)

    messages = list(chat_messages_collection.find({
        "user_id": user_id,
        "created_at": {"$gte": last_7_days}
    }))

    sessions = list(chat_sessions_collection.find({
        "user_id": user_id,
        "created_at": {"$gte": last_7_days}
    }))

    daily_messages = defaultdict(int)
    daily_sessions = defaultdict(int)

    for msg in messages:
        day = msg["created_at"].strftime("%Y-%m-%d")
        daily_messages[day] += 1

    for session in sessions:
        day = session["created_at"].strftime("%Y-%m-%d")
        daily_sessions[day] += 1

    return {
        "total_sessions": total_sessions,
        "total_messages": total_messages,
        "user_messages": total_user_messages,
        "assistant_messages": total_ai_messages,
        "daily_messages": daily_messages,
        "daily_sessions": daily_sessions
    }

