import asyncio
import os
from dotenv import load_dotenv

# Load env before importing client which might configure genai at import time or init
load_dotenv()

from utils.gemini_client import gemini_client

async def test():
    try:
        print("Testing Gemini API key...")
        response = await gemini_client.generate_response("Say 'Hello, World!' if you can hear me.")
        print(f"Response: {response}")
        if "Hello, World!" in response or "Hello" in response:
            print("✅ API Key Verification Successful")
        else:
            print("⚠️ Response received but unexpected content")
    except Exception as e:
        print(f"❌ API Key Verification Failed: {e}")

if __name__ == "__main__":
    asyncio.run(test())
