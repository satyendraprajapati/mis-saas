import pandas as pd
from fastapi import HTTPException
import io

ALLOWED_EXTENSIONS = {".xlsx", ".xls", ".csv"}
MAX_FILE_SIZE_MB = 10


def parse_uploaded_file(file_bytes: bytes, filename: str) -> dict:

    # Step 1 — Extension check
    ext = "." + filename.rsplit(".", 1)[-1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type '{ext}'. Only .xlsx, .xls, .csv allowed."
        )

    # Step 2 — File size check
    size_mb = len(file_bytes) / (1024 * 1024)
    if size_mb > MAX_FILE_SIZE_MB:
        raise HTTPException(
            status_code=400,
            detail=f"File too large ({size_mb:.1f} MB). Max allowed: {MAX_FILE_SIZE_MB} MB."
        )

    # Step 3 — Read file into DataFrame
    try:
        if ext == ".csv":
            df = pd.read_csv(io.BytesIO(file_bytes))
        else:
            df = pd.read_excel(io.BytesIO(file_bytes))
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Could not read file. Make sure it is a valid Excel or CSV file."
        )

    # Step 4 — Basic cleaning
    df.columns = df.columns.str.strip()       # Column names ke aage peeche spaces hata
    df = df.dropna(how="all")                 # Completely empty rows hata
    df = df.reset_index(drop=True)

    # Step 5 — Summary banao
    summary = build_summary(df, filename, size_mb)

    return summary


def build_summary(df: pd.DataFrame, filename: str, size_mb: float) -> dict:

    # Numeric columns dhundho
    numeric_cols = df.select_dtypes(include="number").columns.tolist()

    # Date columns dhundho
    date_cols = []
    for col in df.columns:
        if any(word in col.lower() for word in ["date", "month", "year", "din", "mahina"]):
            date_cols.append(col)

    # Numeric summary (Indian format — L, Cr)
    numeric_summary = {}
    for col in numeric_cols[:5]:  # Max 5 columns
        total = df[col].sum()
        numeric_summary[col] = {
            "total": round(total, 2),
            "average": round(df[col].mean(), 2),
            "max": round(df[col].max(), 2),
            "min": round(df[col].min(), 2),
            "formatted": format_indian_number(total)
        }

    # Preview — pehli 5 rows
    preview = df.head(5).fillna("").to_dict(orient="records")

    return {
        "filename": filename,
        "file_size_mb": round(size_mb, 2),
        "total_rows": len(df),
        "total_columns": len(df.columns),
        "columns": df.columns.tolist(),
        "numeric_columns": numeric_cols,
        "date_columns": date_cols,
        "numeric_summary": numeric_summary,
        "preview": preview,
        "status": "success"
    }


def format_indian_number(num: float) -> str:
    """1500000 → '15.0 L', 10000000 → '1.0 Cr'"""
    if abs(num) >= 1_00_00_000:
        return f"{num / 1_00_00_000:.1f} Cr"
    elif abs(num) >= 1_00_000:
        return f"{num / 1_00_000:.1f} L"
    elif abs(num) >= 1_000:
        return f"{num / 1_000:.1f} K"
    else:
        return str(round(num, 2))
    
def build_summary(df: pd.DataFrame, filename: str, size_mb: float) -> dict:

    # Unnamed columns hata do — Excel ki empty columns
    df = df.loc[:, ~df.columns.str.contains('^Unnamed')]

    # Numeric columns dhundho
    numeric_cols = df.select_dtypes(include="number").columns.tolist()

    # Date columns dhundho
    date_cols = []
    for col in df.columns:
        if any(word in col.lower() for word in ["date", "month", "year", "din", "mahina"]):
            date_cols.append(col)

    # Numeric summary — NaN ko 0 se replace karo
    numeric_summary = {}
    for col in numeric_cols[:5]:
        col_data = df[col].dropna()  # NaN rows ignore karo calculation mein

        if len(col_data) == 0:       # Agar poora column empty hai — skip karo
            continue

        total   = float(col_data.sum())
        average = float(col_data.mean())
        maximum = float(col_data.max())
        minimum = float(col_data.min())

        numeric_summary[col] = {
            "total":     round(total, 2),
            "average":   round(average, 2),
            "max":       round(maximum, 2),
            "min":       round(minimum, 2),
            "formatted": format_indian_number(total)
        }

    # Preview — pehli 5 rows, NaN ko empty string se replace karo
    preview = df.head(5).fillna("").astype(str).to_dict(orient="records")

    return {
        "filename":        filename,
        "file_size_mb":    round(size_mb, 2),
        "total_rows":      len(df),
        "total_columns":   len(df.columns),
        "columns":         df.columns.tolist(),
        "numeric_columns": numeric_cols,
        "date_columns":    date_cols,
        "numeric_summary": numeric_summary,
        "preview":         preview,
        "status":          "success"
    }