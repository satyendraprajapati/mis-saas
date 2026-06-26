from sqlalchemy import Column, String, Integer, Float, DateTime, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime
import uuid

Base = declarative_base()

class Upload(Base):
    __tablename__ = "uploads"

    id             = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id        = Column(UUID(as_uuid=True), nullable=True)
    filename       = Column(String, nullable=False)
    file_size_mb   = Column(Float)
    total_rows     = Column(Integer)
    total_columns  = Column(Integer)
    columns_list   = Column(JSON)
    numeric_summary = Column(JSON)
    status         = Column(String, default="success")
    uploaded_at    = Column(DateTime, default=datetime.utcnow)