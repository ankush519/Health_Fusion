import google.generativeai as genai
from config import settings
from typing import Optional, Dict, Any
import json

from google.generativeai.types import HarmCategory, HarmBlockThreshold

class GeminiClient:
    """Wrapper for Google Gemini API"""
    
    def __init__(self):
        genai.configure(api_key=settings.gemini_api_key)
        self.model = genai.GenerativeModel('gemini-2.5-flash-lite')
        self.chat_sessions: Dict[str, Any] = {}
        self.safety_settings = {
            HarmCategory.HARM_CATEGORY_HARASSMENT: HarmBlockThreshold.BLOCK_NONE,
            HarmCategory.HARM_CATEGORY_HATE_SPEECH: HarmBlockThreshold.BLOCK_NONE,
            HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT: HarmBlockThreshold.BLOCK_NONE,
            HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT: HarmBlockThreshold.BLOCK_NONE,
        }
    
    async def generate_response(self, prompt: str, system_instruction: Optional[str] = None) -> str:
        """Generate a single response from Gemini"""
        try:
            full_prompt = f"{system_instruction}\n\n{prompt}" if system_instruction else prompt
            response = self.model.generate_content(full_prompt, safety_settings=self.safety_settings)
            return response.text
        except Exception as e:
            print(f"Error generating response: {e}")
            return f"I apologize, but I encountered an error: {str(e)}"
    
    def create_chat_session(self, session_id: str, history: list = None):
        """Create a new chat session with history"""
        self.chat_sessions[session_id] = self.model.start_chat(history=history or [])
        return self.chat_sessions[session_id]
    
    async def chat(self, session_id: str, message: str) -> str:
        """Send a message in an existing chat session"""
        try:
            if session_id not in self.chat_sessions:
                self.create_chat_session(session_id)
            
            response = self.chat_sessions[session_id].send_message(message)
            return response.text
        except Exception as e:
            print(f"Error in chat: {e}")
            return f"I apologize, but I encountered an error: {str(e)}"
    
    async def analyze_pdf_content(self, text_content: str) -> Dict[str, Any]:
        """Analyze medical report PDF content"""
        prompt = f"""You are a medical report analyzer. Analyze the following medical report and provide:
1. A brief summary (2-3 sentences)
2. Key findings (list of important points)
3. Any abnormal values or concerns
4. Recommendations for follow-up

Medical Report Content:
{text_content}

Provide the response in JSON format with keys: summary, key_findings, concerns, recommendations"""
        
        try:
            response = await self.generate_response(prompt)
            # Try to parse as JSON, if fails return structured text
            try:
                return json.loads(response)
            except:
                return {
                    "summary": response,
                    "key_findings": [],
                    "concerns": [],
                    "recommendations": []
                }
        except Exception as e:
            return {
                "error": str(e),
                "summary": "Error analyzing report",
                "key_findings": [],
                "concerns": [],
                "recommendations": []
            }

# Global instance
gemini_client = GeminiClient()
