from sqlalchemy import Column, Integer, String, DateTime, Text
from datetime import datetime
from database import Base

class Conversation(Base):
    __tablename__ = "conversations"
    
    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, index=True)
    user_id = Column(Integer, nullable=True)  # Removed foreign key
    message = Column(Text)
    response = Column(Text)
    message_type = Column(String, default="chat")  # chat, voice, doctor
    created_at = Column(DateTime, default=datetime.utcnow)
