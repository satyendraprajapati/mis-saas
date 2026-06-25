from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="MIS SaaS API",
    description="MIS Reporting API for Indian SMEs",
    version="0.1.0"
)

# CORS — React frontend ko API access karne do
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {
        "status": "running",
        "message": "MIS SaaS API chal raha hai! 🚀",
        "version": "0.1.0"
    }