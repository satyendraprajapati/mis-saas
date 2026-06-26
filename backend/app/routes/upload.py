from fastapi import APIRouter, UploadFile, File
from app.services.file_parser import parse_uploaded_file
from app.database import supabase

router = APIRouter(prefix="/upload", tags=["Upload"])

@router.post("/")
async def upload_file(file: UploadFile = File(...)):

    # Step 1 — File parse karo
    file_bytes = await file.read()
    result = parse_uploaded_file(file_bytes, file.filename)

    # Step 2 — Supabase mein save karo
    record = {
        "filename":         result["filename"],
        "file_size_mb":     result["file_size_mb"],
        "total_rows":       result["total_rows"],
        "total_columns":    result["total_columns"],
        "columns_list":     result["columns"],
        "numeric_summary":  result["numeric_summary"],
        "status":           result["status"]
    }

    response = supabase.table("uploads").insert(record).execute()

    # Step 3 — Upload ID response mein add karo
    if response.data:
        result["upload_id"] = response.data[0]["id"]

    return result