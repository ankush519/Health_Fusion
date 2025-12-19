from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from utils.gemini_client import gemini_client
from models.appointment import Appointment
from models.conversation import Conversation
from database import get_db
from sqlalchemy.orm import Session
import uuid

router = APIRouter(prefix="/api/doctor", tags=["doctor-consultation"])

class DoctorSpecialty(BaseModel):
    id: str
    name: str
    description: str

class AppointmentRequest(BaseModel):
    specialty: str
    preferred_date: Optional[str] = None

class ConsultationMessage(BaseModel):
    appointment_id: int
    message: str
    is_voice: bool = False

class ConsultationResponse(BaseModel):
    response: str
    appointment_id: int

# Available doctor specialties
SPECIALTIES = [
    {
        "id": "general",
        "name": "General Physician",
        "description": "For common health concerns, check-ups, and general medical advice"
    },
    {
        "id": "cardiology",
        "name": "Cardiologist",
        "description": "Heart and cardiovascular system specialists"
    },
    {
        "id": "dermatology",
        "name": "Dermatologist",
        "description": "Skin, hair, and nail conditions"
    },
    {
        "id": "orthopedics",
        "name": "Orthopedic",
        "description": "Bone, joint, and muscle problems"
    },
    {
        "id": "pediatrics",
        "name": "Pediatrician",
        "description": "Healthcare for infants, children, and adolescents"
    },
    {
        "id": "psychiatry",
        "name": "Psychiatrist",
        "description": "Mental health and emotional well-being"
    },
    {
        "id": "nutrition",
        "name": "Nutritionist",
        "description": "Diet, nutrition, and weight management"
    },
    {
        "id": "gynecology",
        "name": "Gynecologist",
        "description": "Women's reproductive health"
    }
]

@router.get("/specialties", response_model=List[DoctorSpecialty])
async def get_specialties():
    """Get list of available doctor specialties"""
    return SPECIALTIES

@router.post("/book-appointment")
async def book_appointment(
    request: AppointmentRequest,
    db: Session = Depends(get_db)
):
    """Book a virtual doctor appointment"""
    try:
        # Create appointment
        appointment = Appointment(
            doctor_specialty=request.specialty,
            appointment_date=datetime.utcnow(),
            status="scheduled"
        )
        db.add(appointment)
        db.commit()
        db.refresh(appointment)
        
        return {
            "appointment_id": appointment.id,
            "specialty": appointment.doctor_specialty,
            "status": appointment.status,
            "message": f"Appointment booked with {request.specialty} specialist"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error booking appointment: {str(e)}")

@router.post("/consult", response_model=ConsultationResponse)
async def consult_doctor(
    consultation: ConsultationMessage,
    db: Session = Depends(get_db)
):
    """Have a consultation with virtual doctor"""
    try:
        # Get appointment
        appointment = db.query(Appointment).filter(
            Appointment.id == consultation.appointment_id
        ).first()
        
        if not appointment:
            raise HTTPException(status_code=404, detail="Appointment not found")
        
        # Get specialty info
        specialty_info = next(
            (s for s in SPECIALTIES if s["id"] == appointment.doctor_specialty),
            SPECIALTIES[0]
        )
        
        # Create doctor persona prompt
        system_prompt = f"""You are a virtual {specialty_info['name']} in the HealthFusion telemedicine platform.
You are conducting a voice/video consultation with a patient.

Your role:
- Listen carefully to patient concerns
- Ask relevant follow-up questions
- Provide professional medical advice within your specialty
- Be empathetic and reassuring
- Recommend tests or treatments when appropriate
- Know when to refer to emergency services or other specialists

Specialty: {specialty_info['name']}
Description: {specialty_info['description']}

Important: This is a virtual consultation. For serious emergencies, always advise calling emergency services.
Provide clear, professional medical guidance while being warm and approachable."""

        # Generate response
        response_text = await gemini_client.generate_response(
            consultation.message,
            system_instruction=system_prompt
        )
        
        # Save conversation
        conversation = Conversation(
            session_id=f"appointment_{consultation.appointment_id}",
            message=consultation.message,
            response=response_text,
            message_type="voice" if consultation.is_voice else "doctor"
        )
        db.add(conversation)
        
        # Update appointment transcript
        current_transcript = appointment.transcript or ""
        new_transcript = f"{current_transcript}\n\nPatient: {consultation.message}\n\nDoctor: {response_text}"
        appointment.transcript = new_transcript
        
        db.commit()
        
        return ConsultationResponse(
            response=response_text,
            appointment_id=consultation.appointment_id
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Consultation error: {str(e)}")

@router.get("/appointment/{appointment_id}")
async def get_appointment(appointment_id: int, db: Session = Depends(get_db)):
    """Get appointment details and transcript"""
    try:
        appointment = db.query(Appointment).filter(
            Appointment.id == appointment_id
        ).first()
        
        if not appointment:
            raise HTTPException(status_code=404, detail="Appointment not found")
        
        return {
            "id": appointment.id,
            "specialty": appointment.doctor_specialty,
            "status": appointment.status,
            "transcript": appointment.transcript,
            "created_at": appointment.created_at.isoformat()
        }
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching appointment: {str(e)}")

@router.post("/end-consultation/{appointment_id}")
async def end_consultation(appointment_id: int, db: Session = Depends(get_db)):
    """End a consultation and mark appointment as completed"""
    try:
        appointment = db.query(Appointment).filter(
            Appointment.id == appointment_id
        ).first()
        
        if not appointment:
            raise HTTPException(status_code=404, detail="Appointment not found")
        
        appointment.status = "completed"
        db.commit()
        
        return {
            "message": "Consultation ended successfully",
            "appointment_id": appointment_id,
            "status": "completed"
        }
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error ending consultation: {str(e)}")
