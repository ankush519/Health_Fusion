from typing import Dict, Any, List
from langchain.tools import tool

@tool
def get_health_information(query: str) -> str:
    """Get general health information based on user query"""
    # This is a placeholder - in production, you'd query a medical database
    health_info = {
        "fever": "Fever is a temporary increase in body temperature. Common causes include infections, medications, and heat exhaustion. Drink plenty of fluids and rest.",
        "headache": "Headaches can be caused by stress, dehydration, lack of sleep, or underlying conditions. Stay hydrated, rest, and consider over-the-counter pain relief.",
        "cold": "Common cold symptoms include runny nose, sore throat, and cough. Rest, stay hydrated, and consider vitamin C supplements.",
        "diabetes": "Diabetes is a condition affecting blood sugar levels. Management includes diet control, exercise, and medication as prescribed.",
        "hypertension": "High blood pressure requires lifestyle changes including reduced salt intake, regular exercise, and stress management."
    }
    
    query_lower = query.lower()
    for condition, info in health_info.items():
        if condition in query_lower:
            return info
    
    return "For specific medical concerns, please consult with a healthcare professional. I can provide general health information and guidance."

@tool
def get_exercise_recommendations(fitness_level: str, goals: str) -> Dict[str, Any]:
    """Get personalized exercise recommendations"""
    exercises = {
        "beginner": {
            "cardio": ["Walking 20-30 mins", "Light jogging", "Cycling"],
            "strength": ["Bodyweight squats", "Push-ups (modified)", "Planks"],
            "flexibility": ["Basic stretching", "Yoga for beginners"]
        },
        "intermediate": {
            "cardio": ["Running 30-45 mins", "Swimming", "HIIT workouts"],
            "strength": ["Weight training", "Pull-ups", "Lunges with weights"],
            "flexibility": ["Yoga", "Dynamic stretching"]
        },
        "advanced": {
            "cardio": ["Long-distance running", "Advanced HIIT", "Sports training"],
            "strength": ["Heavy weight training", "Olympic lifts", "Advanced calisthenics"],
            "flexibility": ["Advanced yoga", "Mobility training"]
        }
    }
    
    level = fitness_level.lower() if fitness_level.lower() in exercises else "beginner"
    return {
        "fitness_level": level,
        "recommendations": exercises[level],
        "frequency": "3-5 times per week",
        "duration": "45-60 minutes per session"
    }

@tool
def get_diet_recommendations(dietary_preference: str, health_goals: str) -> Dict[str, Any]:
    """Get personalized diet recommendations"""
    diet_plans = {
        "weight_loss": {
            "breakfast": ["Oatmeal with berries", "Greek yogurt with nuts", "Egg white omelet"],
            "lunch": ["Grilled chicken salad", "Quinoa bowl with vegetables", "Lean fish with greens"],
            "dinner": ["Grilled salmon with asparagus", "Turkey breast with sweet potato", "Vegetable stir-fry"],
            "snacks": ["Apple slices", "Almonds", "Carrot sticks with hummus"]
        },
        "muscle_gain": {
            "breakfast": ["Protein pancakes", "Scrambled eggs with avocado", "Protein smoothie"],
            "lunch": ["Chicken breast with brown rice", "Beef with quinoa", "Tuna sandwich"],
            "dinner": ["Steak with vegetables", "Chicken pasta", "Salmon with sweet potato"],
            "snacks": ["Protein shake", "Greek yogurt", "Nuts and dried fruit"]
        },
        "general_health": {
            "breakfast": ["Whole grain toast with avocado", "Smoothie bowl", "Oatmeal with fruits"],
            "lunch": ["Mixed salad with protein", "Whole grain wrap", "Vegetable soup"],
            "dinner": ["Grilled fish with vegetables", "Chicken with quinoa", "Lentil curry"],
            "snacks": ["Fresh fruits", "Nuts", "Vegetable sticks"]
        }
    }
    
    goal = health_goals.lower()
    if "weight" in goal and "loss" in goal:
        plan_key = "weight_loss"
    elif "muscle" in goal or "gain" in goal:
        plan_key = "muscle_gain"
    else:
        plan_key = "general_health"
    
    return {
        "goal": plan_key,
        "meal_plan": diet_plans[plan_key],
        "water_intake": "8-10 glasses per day",
        "tips": ["Eat at regular intervals", "Avoid processed foods", "Include variety in diet"]
    }

@tool
def analyze_symptoms(symptoms: List[str]) -> Dict[str, Any]:
    """Analyze symptoms and provide general guidance"""
    # This is a simplified version - real implementation would use medical databases
    severity_keywords = ["severe", "intense", "unbearable", "chest pain", "difficulty breathing"]
    
    is_severe = any(keyword in " ".join(symptoms).lower() for keyword in severity_keywords)
    
    return {
        "severity": "high" if is_severe else "moderate",
        "recommendation": "Seek immediate medical attention" if is_severe else "Monitor symptoms and consult a doctor if they persist",
        "general_advice": "Stay hydrated, rest, and track your symptoms"
    }

# List of all tools for the agent
health_tools = [
    get_health_information,
    get_exercise_recommendations,
    get_diet_recommendations,
    analyze_symptoms
]
