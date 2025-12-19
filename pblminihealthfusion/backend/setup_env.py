
content = """GEMINI_API_KEY=AIzaSyB93MM9jOysBQ-LqotwMhA1ViWVHJEH3kY
DATABASE_URL=sqlite:///./healthfusion.db
SECRET_KEY=supersecretkey
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
"""
with open(".env", "w", encoding="utf-8") as f:
    f.write(content.strip())
print("Successfully wrote .env")
