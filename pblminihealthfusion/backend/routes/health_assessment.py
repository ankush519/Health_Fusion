from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from utils.gemini_client import gemini_client
from models.health_plan import HealthPlan
from database import get_db
from sqlalchemy.orm import Session
import json

router = APIRouter(prefix="/api/health-assessment", tags=["health-assessment"])

class HealthAssessmentRequest(BaseModel):
    age: int
    gender: str
    weight: float  # in kg
    height: float  # in cm
    activity_level: str  # sedentary, light, moderate, active, very_active
    health_goals: List[str]  # weight_loss, muscle_gain, general_fitness, etc.
    dietary_preferences: Optional[str] = "none"  # vegetarian, vegan, none
    medical_conditions: Optional[List[str]] = []
    current_fitness_level: str  # beginner, intermediate, advanced

class HealthPlanResponse(BaseModel):
    diet_plan: dict
    workout_plan: dict
    recommendations: List[str]
    estimated_timeline: str

@router.post("/", response_model=HealthPlanResponse)
async def create_health_plan(
    assessment: HealthAssessmentRequest,
    db: Session = Depends(get_db)
):
    """Generate personalized health plan based on assessment"""
    try:
        # Calculate BMI
        height_m = assessment.height / 100
        bmi = assessment.weight / (height_m ** 2)
        
        # Create detailed prompt for Gemini
        prompt = f"""Create a comprehensive personalized health plan for the following individual:

Age: {assessment.age}
Gender: {assessment.gender}
Weight: {assessment.weight} kg
Height: {assessment.height} cm
BMI: {bmi:.1f}
Activity Level: {assessment.activity_level}
Current Fitness Level: {assessment.current_fitness_level}
Health Goals: {', '.join(assessment.health_goals)}
Dietary Preferences: {assessment.dietary_preferences}
Medical Conditions: {', '.join(assessment.medical_conditions) if assessment.medical_conditions else 'None'}

Please provide a detailed plan in JSON format with the following structure:
{{
    "diet_plan": {{
        "daily_calories": number,
        "macros": {{"protein": "X g", "carbs": "X g", "fats": "X g"}},
        "meal_plan": {{
            "breakfast": ["option1", "option2", "option3"],
            "lunch": ["option1", "option2", "option3"],
            "dinner": ["option1", "option2", "option3"],
            "snacks": ["option1", "option2"]
        }},
        "hydration": "X liters per day"
    }},
    "workout_plan": {{
        "frequency": "X days per week",
        "duration": "X minutes per session",
        "weekly_schedule": {{
            "monday": {{"type": "cardio/strength/rest", "exercises": ["exercise1", "exercise2"]}},
            "tuesday": {{"type": "cardio/strength/rest", "exercises": ["exercise1", "exercise2"]}},
            "wednesday": {{"type": "cardio/strength/rest", "exercises": ["exercise1", "exercise2"]}},
            "thursday": {{"type": "cardio/strength/rest", "exercises": ["exercise1", "exercise2"]}},
            "friday": {{"type": "cardio/strength/rest", "exercises": ["exercise1", "exercise2"]}},
            "saturday": {{"type": "cardio/strength/rest", "exercises": ["exercise1", "exercise2"]}},
            "sunday": {{"type": "cardio/strength/rest", "exercises": ["exercise1", "exercise2"]}}
        }}
    }},
    "recommendations": ["recommendation1", "recommendation2", "recommendation3"],
    "estimated_timeline": "X weeks/months to see results"
}}

Make the plan realistic, safe, and tailored to their fitness level and goals."""

        # Get response from Gemini
        response = await gemini_client.generate_response(prompt)
        
        # Try to parse JSON response
        try:
            # Extract JSON from response
            json_start = response.find('{')
            json_end = response.rfind('}') + 1
            json_str = response[json_start:json_end]
            plan_data = json.loads(json_str)
        except:
            # If JSON parsing fails, create a structured response
            plan_data = {
                "diet_plan": {
                    "daily_calories": 2000,
                    "macros": {"protein": "150g", "carbs": "200g", "fats": "60g"},
                    "meal_plan": {
                        "breakfast": ["Oatmeal with fruits", "Greek yogurt with nuts", "Scrambled eggs with toast"],
                        "lunch": ["Grilled chicken salad", "Quinoa bowl", "Fish with vegetables"],
                        "dinner": ["Lean protein with veggies", "Stir-fry", "Grilled salmon"],
                        "snacks": ["Fruits", "Nuts", "Protein shake"]
                    },
                    "hydration": "2-3 liters per day"
                },
                "workout_plan": {
                    "frequency": "4-5 days per week",
                    "duration": "45-60 minutes",
                    "weekly_schedule": {
                        "monday": {"type": "strength", "exercises": ["Squats", "Bench Press", "Rows"]},
                        "tuesday": {"type": "cardio", "exercises": ["Running", "Cycling"]},
                        "wednesday": {"type": "rest", "exercises": []},
                        "thursday": {"type": "strength", "exercises": ["Deadlifts", "Shoulder Press"]},
                        "friday": {"type": "cardio", "exercises": ["HIIT", "Swimming"]},
                        "saturday": {"type": "strength", "exercises": ["Full body workout"]},
                        "sunday": {"type": "rest", "exercises": []}
                    }
                },
                "recommendations": [
                    "Stay consistent with your routine",
                    "Track your progress weekly",
                    "Get adequate sleep (7-8 hours)",
                    "Stay hydrated throughout the day"
                ],
                "estimated_timeline": "8-12 weeks to see significant results"
            }
        
        # Save to database
        health_plan = HealthPlan(
            plan_type="combined",
            goals=assessment.health_goals,
            diet_plan=plan_data.get("diet_plan"),
            workout_plan=plan_data.get("workout_plan")
        )
        db.add(health_plan)
        db.commit()
        
        return HealthPlanResponse(
            diet_plan=plan_data.get("diet_plan", {}),
            workout_plan=plan_data.get("workout_plan", {}),
            recommendations=plan_data.get("recommendations", []),
            estimated_timeline=plan_data.get("estimated_timeline", "8-12 weeks")
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating health plan: {str(e)}")
