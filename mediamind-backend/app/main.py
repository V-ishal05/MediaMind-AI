from fastapi import FastAPI
from app.database import db
from fastapi.middleware.cors import CORSMiddleware
from app.chat_routes import router as chat_router

# ✅ IMPORT ROUTER
from app.auth_routes import router as auth_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router)


# ✅ REGISTER ROUTER
app.include_router(auth_router)


@app.get("/")
def root():
    return {"message": "MediaMind AI backend running"}


@app.get("/db-test")
def db_test():
    return {
        "status": "MongoDB connected",
        "collections": db.list_collection_names()
    }
