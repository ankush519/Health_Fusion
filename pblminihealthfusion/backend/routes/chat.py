from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from utils.gemini_client import gemini_client
from agents.health_agent import health_agent
from models.conversation import Conversation
from database import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
import uuid

router = APIRouter(prefix="/api/chat", tags=["chat"])

class ChatMessage(BaseModel):
    message: str
    session_id: Optional[str] = None
    use_agent: bool = True  # Use LangGraph agent or simple chat

class ChatResponse(BaseModel):
    response: str
    session_id: str

@router.post("/", response_model=ChatResponse)
async def chat(chat_msg: ChatMessage, db: Session = Depends(get_db)):
    """Chat with AI assistant"""
    try:
        # Generate or use existing session ID
        session_id = chat_msg.session_id or str(uuid.uuid4())
        
        # Use LangGraph agent for intelligent responses
        if chat_msg.use_agent:
            response_text = await health_agent.chat(chat_msg.message)
        else:
            # Fallback to simple Gemini chat
            response_text = await gemini_client.chat(session_id, chat_msg.message)
        
        # Save conversation to database
        conversation = Conversation(
            session_id=session_id,
            message=chat_msg.message,
            response=response_text,
            message_type="chat"
        )
        db.add(conversation)
        db.commit()
        
        return ChatResponse(response=response_text, session_id=session_id)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat error: {str(e)}")

@router.get("/history/{session_id}")
async def get_chat_history(session_id: str, db: Session = Depends(get_db)):
    """Get chat history for a session"""
    try:
        conversations = db.query(Conversation).filter(
            Conversation.session_id == session_id
        ).order_by(Conversation.created_at).all()
        
        return {
            "session_id": session_id,
            "messages": [
                {
                    "message": conv.message,
                    "response": conv.response,
                    "timestamp": conv.created_at.isoformat()
                }
                for conv in conversations
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching history: {str(e)}")
