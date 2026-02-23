from fastapi import APIRouter, HTTPException, Depends
from app.database import users_collection
from app.jwt_utils import create_access_token
from app.auth_utils import verify_google_token, hash_password, verify_password
from app.dependencies import get_current_user
from datetime import datetime


router = APIRouter(prefix="/auth", tags=["Authentication"])


# ================= GOOGLE LOGIN =================

@router.post("/google")
def google_login(data: dict):
    token_id = data.get("token_id")

    if not token_id:
        raise HTTPException(status_code=400, detail="token_id is required")

    # ✅ Verify Google token
    user_info = verify_google_token(token_id)


    email = user_info["email"]
    name = user_info.get("name", "")
    picture = user_info.get("picture", "")

    # 🔍 Check if user already exists
    user = users_collection.find_one({"email": email})
    is_new_user = False

    if not user:
        # 🆕 REGISTER NEW GOOGLE USER
        is_new_user = True
        user = {
            "profile_name": name,
            "email": email,
            "profile_picture": picture,
            "auth_provider": "google",
            "created_at": datetime.utcnow(),
            "theme": "light"  # default theme
        }

        result = users_collection.insert_one(user)
        user["_id"] = result.inserted_id

    else:
        # 🔄 Update profile picture if missing
        if picture and not user.get("profile_picture"):
            users_collection.update_one(
                {"_id": user["_id"]},
                {"$set": {"profile_name":name,"profile_picture": picture}}
            )
            user["profile_name"] = name 
            user["profile_picture"] = picture

    # 🔐 Create JWT
    access_token = create_access_token({
        "user_id": str(user["_id"]),
        "email": user["email"]
    })

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "is_new_user": is_new_user,
        "user": {
            "id": str(user["_id"]),
            "name": user.get("profile_name", ""),
            "email": user["email"]
        }
    }


# ================= EMAIL REGISTER =================

@router.post("/register")
def register_user(data: dict):

    email = data.get("email")
    password = data.get("password")
    confirm_password = data.get("confirmPassword")
    profile_name = data.get("profileName")
    dob = data.get("dob")
    gender = data.get("gender")

    if not email or not password or not profile_name:
        raise HTTPException(status_code=400, detail="All fields required")

    if password != confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")

    existing_user = users_collection.find_one({"email": email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already exists")

    hashed_password = hash_password(password)

    users_collection.insert_one({
        "profile_name": profile_name,
        "email": email,
        "password_hash": hashed_password,
        "date_of_birth": dob,
        "gender": gender,
        "auth_provider": "local",
        "created_at": datetime.utcnow(),
        "theme": "light" 
    })

    return {"message": "Registration successful"}


# ================= EMAIL LOGIN =================

@router.post("/login")
def login_user(data: dict):

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        raise HTTPException(status_code=400, detail="Email and password required")

    user = users_collection.find_one({"email": email})

    if not user:
        raise HTTPException(status_code=400, detail="Invalid credentials")

    if user.get("auth_provider") != "local":
        raise HTTPException(status_code=400, detail="Use Google Login")

    if not verify_password(password, user["password_hash"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")

    access_token = create_access_token({
        "user_id": str(user["_id"]),
        "email": user["email"]
    })

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": str(user["_id"]),
            "name": user.get("profile_name", ""),
            "email": user["email"]
        }
    }


# ================= GET PROFILE =================

@router.get("/me")
def get_profile(current_user: dict = Depends(get_current_user)):
    return {
        "id": str(current_user["_id"]),
        "name": current_user.get("profile_name", ""),
        "email": current_user.get("email"),
        "profile_picture": current_user.get("profile_picture", ""),
        "theme": current_user.get("theme", "light")  
    }
# ================= UPDATE THEME =================

@router.put("/theme")
def update_theme(data: dict, current_user: dict = Depends(get_current_user)):
    theme = data.get("theme")

    if theme not in ["light", "dark"]:
        raise HTTPException(status_code=400, detail="Invalid theme")

    users_collection.update_one(
        {"_id": current_user["_id"]},
        {"$set": {"theme": theme}}
    )

    return {"message": "Theme updated successfully"}
