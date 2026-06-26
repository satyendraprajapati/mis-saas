from fastapi import APIRouter
from app.database import supabase

router = APIRouter(prefix="/reports", tags=["Reports"])


@router.get("/")
def get_all_reports():
    """Saari uploads ki list return karo"""
    response = (
        supabase.table("uploads")
        .select("id, filename, file_size_mb, total_rows, total_columns, status, uploaded_at")
        .order("uploaded_at", desc=True)
        .execute()
    )
    return {
        "reports": response.data,
        "total": len(response.data)
    }


@router.get("/{report_id}")
def get_single_report(report_id: str):
    """Ek specific report ki full detail"""
    response = (
        supabase.table("uploads")
        .select("*")
        .eq("id", report_id)
        .single()
        .execute()
    )
    return response.data