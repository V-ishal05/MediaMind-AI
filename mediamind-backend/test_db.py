print("🚀 test_db.py started")

from backend.database.db import db

try:
    db.test.insert_one({"status": "MongoDB connected"})
    print("✅ MongoDB connection SUCCESSFUL")
except Exception as e:
    print("❌ MongoDB connection FAILED")
    print(e)

print("🏁 test_db.py finished")
