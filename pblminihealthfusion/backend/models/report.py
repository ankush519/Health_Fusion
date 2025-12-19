from sqlalchemy import Column, Integer, String, DateTime, JSON, Text
from datetime import datetime
from database import Base

class Report(Base):
    __tablename__ = "reports"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=True)  # Removed foreign key
    filename = Column(String)
    file_path = Column(String)
    extracted_text = Column(Text)
    analysis = Column(JSON)  # AI analysis results
    created_at = Column(DateTime, default=datetime.utcnow)
