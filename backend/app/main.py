from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import upload, reports          # ← reports add kiya

app = FastAPI(
    title="MIS SaaS API",
    description="MIS Reporting API for Indian SMEs",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload.router)
app.include_router(reports.router)              # ← yeh line add karo

@app.get("/")
def health_check():
    return {
        "status": "running",
        "message": "MIS SaaS API chal raha hai! 🚀",
        "version": "0.1.0"
    }