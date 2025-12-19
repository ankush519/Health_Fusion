from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config import settings
from database import init_db
from routes import chat, health_assessment, doctor_consultation, pdf_analysis

# Initialize FastAPI app
app = FastAPI(
    title="HealthFusion API",
    description="AI-powered health platform with agentic capabilities",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Initialize database
@app.on_event("startup")
async def startup_event():
    init_db()
    print("✅ Database initialized")
    print(f"✅ HealthFusion API running on http://localhost:8000")
    print(f"✅ API Documentation: http://localhost:8000/docs")

# Include routers
app.include_router(chat.router)
app.include_router(health_assessment.router)
app.include_router(doctor_consultation.router)
app.include_router(pdf_analysis.router)

@app.get("/")
async def root():
    return {
        "message": "Welcome to HealthFusion API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
