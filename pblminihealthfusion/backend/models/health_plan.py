from sqlalchemy import Column, Integer, String, DateTime, JSON
from datetime import datetime
from database import Base

class HealthPlan(Base):
    __tablename__ = "health_plans"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=True)  # Removed foreign key
    plan_type = Column(String)  # diet, workout, combined
    goals = Column(JSON)  # User's health goals
    diet_plan = Column(JSON, nullable=True)
    workout_plan = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
