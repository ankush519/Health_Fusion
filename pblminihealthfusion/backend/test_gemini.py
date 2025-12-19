import google.generativeai as genai
from config import settings
import os
import asyncio

# Ensure API key is set
os.environ["GOOGLE_API_KEY"] = settings.gemini_api_key
genai.configure(api_key=settings.gemini_api_key)

from google.generativeai.types import HarmCategory, HarmBlockThreshold

async def test_generation():
    print("Testing gemini-2.5-flash-lite...")
    try:
        model = genai.GenerativeModel('gemini-2.5-flash-lite')
        safety_settings = {
            HarmCategory.HARM_CATEGORY_HARASSMENT: HarmBlockThreshold.BLOCK_NONE,
            HarmCategory.HARM_CATEGORY_HATE_SPEECH: HarmBlockThreshold.BLOCK_NONE,
            HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT: HarmBlockThreshold.BLOCK_NONE,
            HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT: HarmBlockThreshold.BLOCK_NONE,
        }
        response = model.generate_content("bro i have cold tell how to cure and tell some medicine", safety_settings=safety_settings)
        print("SUCCESS: Model works.")
    except Exception as e:
        print(f"ERROR: {e}")

if __name__ == "__main__":
    loop = asyncio.get_event_loop()
    loop.run_until_complete(test_generation())
