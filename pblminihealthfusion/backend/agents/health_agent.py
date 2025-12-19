from typing import Dict, Any
from utils.gemini_client import gemini_client

class HealthAgent:
    """Simplified health agent using Gemini directly"""
    
    def __init__(self):
        self.system_prompt = """You are HealthFusion AI, an advanced health assistant. You help users with:
- General health information and guidance
- Personalized diet and workout recommendations
- Symptom analysis and health concerns
- Doctor consultation preparation

Always be empathetic, professional, and remind users to consult healthcare professionals for serious concerns.
Provide accurate, helpful health information."""
    
    async def chat(self, message: str, user_info: dict = None, context: dict = None):
        """Process a chat message through the agent"""
        try:
            response = await gemini_client.generate_response(
                message,
                system_instruction=self.system_prompt
            )
            return response
        except Exception as e:
            print(f"Error in health agent: {e}")
            return "I apologize, but I'm having trouble processing your request. Please try again."

# Global agent instance
health_agent = HealthAgent()
