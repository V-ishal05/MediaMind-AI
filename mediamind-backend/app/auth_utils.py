from google.oauth2 import id_token
from google.auth.transport import requests
from passlib.context import CryptContext
import os

# ================= GOOGLE AUTH =================

GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")

def verify_google_token(token: str):
    try:
        idinfo = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            GOOGLE_CLIENT_ID
        )

        return {
    "email": idinfo["email"],
    "name": idinfo.get("name", ""),
    "sub": idinfo["sub"],
    "picture": idinfo.get("picture", "")
}


    except Exception as e:
        print("❌ Google token verification failed:", str(e))
        raise


# ================= PASSWORD HASHING =================

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str):
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str):
    return pwd_context.verify(plain_password, hashed_password)
