from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.file_parser import parse_uploaded_file

router = APIRouter(prefix="/upload", tags=["Upload"])


@router.post("/")
async def upload_file(file: UploadFile = File(...)):
    """
    Excel ya CSV file upload karo.
    Returns: cleaned summary with row count, columns, numeric totals.
    """

    # File bytes read karo
    file_bytes = await file.read()

    # Parser service ko bhejo
    result = parse_uploaded_file(file_bytes, file.filename)

    return result